"""Diffuse irradiance for the exchange or Christiansborg in June morning light.
Use --room vestibule for the palace, otherwise the exchange is baked.
Requires numpy, embreex, playwright and Chromium. Run from city.
"""

import argparse
import base64
import multiprocessing
import os
from pathlib import Path
import subprocess
import tempfile
import time

import numpy as np
from embreex.mesh_construction import TriangleMesh
from embreex.rtcore_scene import EmbreeScene


def collect(room):
    from playwright.sync_api import sync_playwright
    with tempfile.TemporaryDirectory() as work:
        page = Path(work) / 'room.html'
        subprocess.run(['node', 'scripts/art/room_geometry.mjs', str(page), room], check=True)
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
            view = browser.new_page(offline=True)
            view.on('pageerror', lambda e: print(e))
            view.goto(page.as_uri())
            payload = view.evaluate('window.roomGeometry')
            browser.close()
    return np.frombuffer(base64.b64decode(payload), np.float32).reshape(-1, 12)


def norm(p):
    return p / np.maximum(1e-8, np.sqrt(np.sum(p * p, axis=-1, keepdims=True)))


def dot(a, b):
    return np.einsum('ij,ij->i', a, b)


def trace(rays, origin, rng):
    n = len(origin)
    energy = np.zeros((n, 3), np.float32)
    alive = np.arange(n)
    strength = np.ones_like(energy)
    for bounce in range(4):
        result = bvh.run(origin, rays, output=1)
        ids = result['primID']
        escape = ids < 0
        emissive = (~escape) & (albedo[ids, 0] < 0)
        if escape.any():
            q = rays[escape, 2:3]
            env = np.where(q > 0, (.75 + q * .39) * sky, (.154 - q * .161) * earth)
            energy[alive[escape]] += strength[escape] * env
        if emissive.any():
            energy[alive[emissive]] += strength[emissive] * overhead
        fixed = ~(escape | emissive)
        if not fixed.any():
            break
        alive = alive[fixed]
        nrm = norm(result['Ng'][fixed])
        incoming = rays[fixed]
        nrm[dot(incoming, nrm) > 0] *= -1
        origin = origin[fixed] + incoming * result['tfar'][fixed, None] + nrm * .002
        strength = strength[fixed] * albedo[ids[fixed]]
        # Next event estimate for the sun at every diffuse hit.
        cosine = np.einsum('ij,j->i', nrm, sun)
        select = np.flatnonzero(cosine > .001)
        if len(select):
            lit = bvh.run(origin[select], sun[None, :].repeat(len(select), axis=0)) < 0
            j = select[lit]
            energy[alive[j]] += strength[j] * cosine[j, None] * direct
        # The sum of a uniform sphere sample and the surface normal
        # gives a cosine-weighted ray after normalisation.
        rays = norm(norm(rng.standard_normal(origin.shape, dtype=np.float32)) + nrm)
        if bounce > 0:
            keep = np.max(strength, axis=1) > .005
            alive, strength, origin, rays = (a[keep] for a in (alive, strength, origin, rays))
            if not len(alive):
                break
    return energy


def calculate(args):
    idx, cells = args
    rng = np.random.default_rng(idx + 1840)
    count = len(cells)
    first = np.arange(samples, dtype=np.float32)
    h = np.float32(2.) * ((first + .5) / samples) - 1
    r = np.sqrt(1-h*h)
    a = first * np.float32(2.39996323) + rng.random((count, 1), dtype=np.float32) * np.float32(6.283185)
    rays = np.stack((r * np.cos(a), r * np.sin(a), np.broadcast_to(h, a.shape)), axis=2)
    result = trace(rays.reshape(-1,3), np.repeat(cells, samples, axis=0), rng).reshape(count, samples, 3)
    # First-order irradiance, encoded as RGB energy + direction. Hardware
    # trilinear filtering works on both halves of the same volume.
    power = result.mean(axis=1)
    flux = result.mean(axis=2)
    vector = np.einsum('ijk,ij->ik', rays, flux) / np.maximum(flux.sum(axis=1, keepdims=True), .001)
    return np.concatenate((power, vector), axis=1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--room', choices=('exchange','vestibule'),default='exchange')
    parser.add_argument('--cache', type=Path)
    parser.add_argument('--samples', type=int, default=768)
    parser.add_argument('--workers', type=int, default=8)
    parser.add_argument('--out', type=Path)
    args = parser.parse_args()
    palace = args.room == 'vestibule'
    if args.out is None:
        args.out = Path('assets/interiors') / ('vestibule.bin' if palace else 'irradiance.bin')
    start = time.monotonic()
    if args.cache and args.cache.exists():
        triangles = np.load(args.cache)
    else:
        triangles = collect(args.room)
        if args.cache:
            np.save(args.cache, triangles)
    bvh = EmbreeScene()
    model = TriangleMesh(bvh, triangles[:, :9].reshape(-1,3,3).copy())
    albedo = np.minimum(.85, triangles[:, 9:]).copy()
    a = np.arctan2(93.3,67.5) if palace else np.radians(19.2)
    sun = norm(np.array([85*np.cos(a)+34*np.sin(a),85*np.sin(a)-34*np.cos(a),81], np.float32))
    sky = np.array([.887,.949,1.05],np.float32)
    earth = np.array([1.13,1.,.876],np.float32)
    overhead = np.array([1.13,1.02,.92] if palace else [1.56,1.61,1.62],np.float32)
    direct = np.array([2.31,2.127,1.92],np.float32)
    # Commit the accelerator before sharing its read-only pages via fork.
    bvh.run(np.zeros((1,3),np.float32), sun[None,:])
    samples = args.samples
    if palace:
        z,y,x = np.meshgrid(np.arange(17)*.50+.15,np.arange(61)*.50-27,np.arange(79)*.50-19.5,indexing='ij')
        valid = ((np.abs(x)<2.33) | ((np.abs(x)<9.55)&(np.abs(y+13.1435)<8.05))
                 | ((np.abs(x)<=19)&(np.abs(y+13.1435)<2.24))) & (y>=-26.5) & (y<=2.5)
        for i in [-8.978,-17.309]:
            valid &= (np.abs(y-i)>1.074) | (np.abs(x)<2.19) | ((np.abs(x)>4.106)&(np.abs(x)<7.39))
        valid &= z > 2.863*np.clip((np.abs(x)-11.226)/5.872,0,1)
        # Extend the palace bake into the empty niches either side of the arch.
        offset = np.minimum(np.abs(np.abs(x)-4.439),np.abs(np.abs(x)-8.878))
        valid |= ((z>2.25) & (z<7.3) & (y>=1.5) & (offset**2+np.minimum(y-2.41,0)**2
                  +np.maximum(z-6.204,0)**2 < .91**2))
    else:
        z,y,x = np.meshgrid(np.arange(20)*.50+.15,np.arange(39)*.50-9.5,np.arange(253)*.50-63,indexing='ij')
        valid = ((z > 4.77) | ((x > 50) & (np.abs(y)<2.57)) | ((z>3.74) & ((x+25.024)**2+(y+2.85)**2<72))) & (np.abs(y)<9.42)
    positions = np.stack([x,y,z],axis=-1)[valid].astype(np.float32)
    print(len(albedo),'triangles',len(positions),'probes',samples,'paths per cell',flush=True)
    jobs = list(enumerate(np.array_split(positions,max(1,len(positions)*samples//60000))))
    out = np.zeros((*x.shape,6),np.float32)
    chunks = []
    with multiprocessing.get_context('fork').Pool(args.workers) as pool:
        for i,chunk in enumerate(pool.imap(calculate,jobs)):
            chunks.append(chunk)
            if (i+1) % 100 == 0:
                print(i+1,'of',len(jobs),'chunks', round(time.monotonic()-start,1),'s',flush=True)
    out[valid] = np.concatenate(chunks)
    print('irradiance quantiles', np.quantile(out[valid,0], [0.05,0.25,0.5,0.75,.95,1]))
    data = np.zeros((*x.shape,4),np.uint8)
    data[..., :3] = np.clip(np.sqrt(out[..., :3]) * 237 + .5,0,255)
    data[..., 3] = np.where(valid,255,0)
    direction = np.zeros_like(data)
    direction[..., :3] = np.clip(out[..., 3:] * 127 + 128.5,0,255)
    args.out.write_bytes(data.tobytes()+direction.tobytes())
    print('baked in', round(time.monotonic()-start,1),'s')
