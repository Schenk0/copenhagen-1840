import {playing} from './delivery'
import * as T from 'three'

const loader=new T.TextureLoader()
const cache=new Map<string,T.Texture>()

// The site starts with small versions of the large material maps. Only
// request full detail once a surface has actually reached the renderer.
declare const __PREVIEWS__: Record<string,string> | undefined
const previews = typeof __PREVIEWS__ === 'undefined' ? {} : __PREVIEWS__
const queue: {maps:T.Texture[]; src:string}[] = []
let streaming = false
const pending: Promise<void>[] = []
// Give the first model kits the connection while generating the street
// plan. The downloadable edition already has all its surface maps.
let resume:()=>void
const street=new Promise<void>(resolve=>{resume=resolve})
export function loadSurfaces(){resume()}

let missing: string | undefined
export async function finishSurfaces() {
  await Promise.all(pending.splice(0))
  if (missing) throw new Error('Could not load a surface map: ' + missing.slice(0, 100))
}

// A glTF scan can serve several texture transforms or material channels.
// Refresh every user of the same pixels together, after the first use.
export function refineOnUse(maps:T.Texture[], src:string) {
  const schedule = () => {
    for (const map of maps) map.onUpdate = null
    queue.push({maps,src})
    void refine()
  }
  for (const map of maps) map.onUpdate = schedule
}

// A 2K map is 16 MiB of pixels. Fill a new texture in strips across
// frames so a single transfer cannot stop a sprint. Keep every material
// on the old source until the last strip and its mipmaps are ready.
async function refineLarge(renderer:T.WebGLRenderer, map:T.Texture, image:ImageBitmap) {
  const pixels=new T.Texture(image)
  const next=map.clone()
  next.source=pixels.source
  next.source.dataReady=false
  const {width,height}=image
  const patch=new T.Box2()
  const step=256
  try {
    // Allocate and adopt the texture with the same sampler settings.
    // Suppress mip generation only for the intermediate copies.
    renderer.initTexture(next)
    for(let row=0; row<height; row+=step){
      await new Promise(requestAnimationFrame)
      patch.min.set(0,row)
      patch.max.set(width, Math.min(row+step,height))
      next.mipmapsAutoUpdate=patch.max.y===height
      renderer.copyTextureToTexture(pixels,next,patch,patch.min)
    }
    next.source.dataReady=true
    map.dispose()
    map.source=next.source
    renderer.initTexture(map)
  } finally {
    next.dispose()
  }
}

async function refine() {
  if (streaming) return
  streaming = true
  const renderer=await playing
  while (queue.length) {
    const {maps,src} = queue.shift()!
    try {
      const file = await fetch(src, {priority:'low'})
      if(!file.ok) continue
      const bitmap = await createImageBitmap(await file.blob(), {
        imageOrientation:maps[0].flipY?'flipY':undefined, premultiplyAlpha:'none', colorSpaceConversion:'none'
      })
      await new Promise(requestAnimationFrame)
      if(maps.length===1 && bitmap.width*bitmap.height>=2048*2048){
        await refineLarge(renderer,maps[0],bitmap)
        continue
      }
      // WebGL storage is immutable. Release the smaller allocation before
      // handing the renderer the full-size, already decoded pixels.
      for (const map of maps) map.dispose()
      for (const map of maps) {
        map.image = bitmap
        map.needsUpdate = true
      }
    } catch {
      // The preview stays usable if the connection drops.
    }
  }
  streaming = false
}

// Colour maps are stored in sRGB. Normals, wear, and heights are linear data.
export function texture(src:string,colour=false){
  const found=cache.get(src)
  if(found) return found
  const preview=previews[src]
  const t=new T.Texture()
  const source=typeof __PREVIEWS__==='undefined'
    ? loader.loadAsync(src)
    : street.then(()=>loader.loadAsync(preview??src))
  const ready=source.then(loaded=>{
    t.image=loaded.image
    t.needsUpdate=true
  }).catch(async()=>{
    // Retry a failed load once at full resolution, including the paving.
    const original=await loader.loadAsync(src)
    t.image=original.image
    t.onUpdate=null
    t.needsUpdate=true
  }).catch(()=>{ missing=src })
  pending.push(ready)
  if(preview) refineOnUse([t],src)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  if(colour) t.colorSpace=T.SRGBColorSpace
  cache.set(src,t)
  return t
}
