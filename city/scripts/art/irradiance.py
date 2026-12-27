"""Bake diffuse light at the positions specified by the game in lightSurvey.ts.
Requires numpy, embreex, playwright and Chromium. Run from city.
"""

import argparse
import base64
import json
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
            lattice = view.evaluate('window.lattice')
            browser.close()
    return np.frombuffer(base64.b64decode(payload), np.float32).reshape(-1, 12), lattice


def norm(p):
    return p / np.maximum(1e-8, np.sqrt(np.sum(p * p, axis=-1, keepdims=True)))


def dot(a, b):
    return np.einsum('ij,ij->i', a, b)


def trace(rays, origin, rng):
    n = len(origin)
    energy = np.zeros((n, 3), np.float32)
    alive = np.arange(n)
    strength = np.ones_like(energy)
    for bounce in range(bounces):
        result = bvh.run(origin, rays, output=1)
        ids = result['primID']
        escape = ids < 0
        emissive = (~escape) & (albedo[ids, 0] < 0)
        if escape.any():
            q = rays[escape, 2:3]
            env = np.where(q > 0, (.75 + q * .39) * sky, (.154 - q * .161) * earth)
            energy[alive[escape]] += strength[escape] * env
        if emissive.any():
            energy[alive[emissive]] += strength[emissive] * overhead * -albedo[ids[emissive]]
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
            toward = bvh.run(origin[select], sun[None, :].repeat(len(select), axis=0))
            j = select[toward < 0]
            energy[alive[j]] += strength[j] * cosine[j, None] * direct
            if glazing:
                # The high cathedral windows transmit sunlight. Count it
                # on the surface it strikes, leaving direct light to WebGL.
                k = select[(toward >= 0) & (albedo[toward, 0] < 0)]
                energy[alive[k]] += strength[k] * cosine[k, None] * direct * .641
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


def daylight_filter(values, valid):
    # A probe in the nave sees very little of the sky. Average the light
    # and its first moment over neighbouring probes, without diluting the
    # perimeter against vacant cells or giving dim samples an equal vote.
    weight = valid.astype(np.float32)[...,None]
    data = np.concatenate((values, weight), axis=-1)
    data[..., 3:6] *= data[..., :3].mean(axis=-1, keepdims=True)
    for axis in range(3):
        v = data.swapaxes(0, axis)
        padded = np.pad(v, ((2,2),(0,0),(0,0),(0,0)))
        v[:] = ((padded[:-4] + padded[4:]) + (padded[1:-3]+padded[3:-1])*4 + padded[2:-2]*6) / 16
    data[..., 3:6] /= np.maximum(data[..., :3].mean(axis=-1, keepdims=True), .00001)
    data[..., :3] /= np.maximum(data[..., 6:7], .002)
    mix = .98 if samples < 512 else .868
    values[valid] = values[valid]*(1-mix) + data[valid, :6]*mix


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--room', choices=('exchange','vestibule','pavilions','vorFrue','petri','kapel','nikolaj','spirit','hospital','domhus','lodging','school','north','amager','west','east','cottages','garrison','arsenal','theatre','magasin','spring','drill','holms','garnison','kunst','ward','society','enghave','bager','vaertshuus','wahl','sophiegade','frelsers','christians','holm','study','academy','stables'),default='exchange')
    parser.add_argument('--cache', type=Path)
    parser.add_argument('--samples', type=int, default=768)
    parser.add_argument('--workers', type=int, default=8)
    parser.add_argument('--out', type=Path)
    args = parser.parse_args()
    if args.out is None:
        args.out = Path('assets/interiors') / ('irradiance.bin' if args.room == 'exchange' else args.room+'.bin')
    start = time.monotonic()
    if args.cache and args.cache.exists() and args.cache.with_suffix('.json').exists():
        triangles = np.load(args.cache)
        lattice = json.loads(args.cache.with_suffix('.json').read_text())
    else:
        triangles, lattice = collect(args.room)
        if args.cache:
            np.save(args.cache, triangles)
            args.cache.with_suffix('.json').write_text(json.dumps(lattice))
    bvh = EmbreeScene()
    model = TriangleMesh(bvh, triangles[:, :9].reshape(-1,3,3).copy())
    albedo = np.minimum(.85, triangles[:, 9:]).copy()
    dx,dz = lattice['dx'], lattice['dz']
    sun = norm(np.array([85*dx+34*dz,85*dz-34*dx,81], np.float32))
    glazing = args.room in ('vorFrue', 'petri', 'kapel', 'nikolaj', 'spirit', 'hospital','domhus','lodging','school','north','amager','west','east','cottages','garrison','arsenal','theatre','magasin','spring','drill','holms','garnison','kunst','ward','society','enghave','bager','vaertshuus','wahl','sophiegade','frelsers','christians','holm','study','academy')
    bounces = 6 if glazing or args.room == "stables" else 4
    sky = np.array([.887,.949,1.05],np.float32)
    earth = np.array([1.13,1.,.876],np.float32)
    overhead = np.array([1.56,1.61,1.62] if args.room=='exchange' else [1.13,1.02,.92],np.float32)
    if glazing:
        overhead = np.array([.887,1.,1.074], np.float32)
    direct = np.array([2.31,2.127,1.92],np.float32)
    # Commit the accelerator before sharing its read-only pages via fork.
    bvh.run(np.zeros((1,3),np.float32), sun[None,:])
    samples = args.samples
    nx,nn,ny = lattice['size']
    u0,n0 = lattice['origin']
    valid = np.zeros((ny,nn,nx),bool)
    valid.reshape(-1)[lattice['cells']] = True
    z,y,x = np.nonzero(valid)
    positions = np.stack([u0+x*.5,n0+y*.5,z*.5+.15],axis=-1).astype(np.float32)
    print(len(albedo),'triangles',len(positions),'probes',samples,'paths per cell',flush=True)
    jobs = list(enumerate(np.array_split(positions,max(1,len(positions)*samples//60000))))
    out = np.zeros((*valid.shape,6),np.float32)
    chunks = []
    with multiprocessing.get_context('fork').Pool(args.workers) as pool:
        for i,chunk in enumerate(pool.imap(calculate,jobs)):
            chunks.append(chunk)
            if (i+1) % 100 == 0:
                print(i+1,'of',len(jobs),'chunks', round(time.monotonic()-start,1),'s',flush=True)
    out[valid] = np.concatenate(chunks)
    if glazing or args.room == 'stables':
        daylight_filter(out, valid)
    print('irradiance quantiles', np.quantile(out[valid,0], [0.05,0.25,0.5,0.75,.95,1]))
    data = np.zeros((*valid.shape,4),np.uint8)
    data[..., :3] = np.clip(np.sqrt(out[..., :3]) * 237 + .5,0,255)
    data[..., 3] = np.where(valid,255,0)
    direction = np.zeros_like(data)
    direction[..., :3] = np.clip(out[..., 3:] * 127 + 128.5,0,255)
    if args.room in ('stables','nikolaj','spirit','hospital','domhus','lodging','school','north','amager','west','east','cottages','garrison','arsenal','theatre','magasin','spring','drill','holms','garnison','kunst','ward','society','enghave','bager','vaertshuus','wahl','sophiegade','frelsers','christians','holm','study','academy'):
        # A large part of each atlas contains open air.
        # Store only contiguous runs of occupied half-metre cells.
        rows = np.diff(np.pad(valid.ravel().astype(np.int8), 1))
        spans = np.stack((np.where(rows == 1)[0], np.where(rows == -1)[0]), axis=-1).astype('<u4')
        args.out.write_bytes(b'VOL1' + np.array([len(rows)-1,len(spans)], '<u4').tobytes() +
                             spans.tobytes() + data[valid].tobytes() + direction[valid].tobytes())
    else:
        args.out.write_bytes(data.tobytes()+direction.tobytes())
    print('baked in', round(time.monotonic()-start,1),'s')
