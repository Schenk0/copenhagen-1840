import {playing} from './delivery'
import * as T from 'three'

const loader=new T.TextureLoader()
const cache=new Map<string,T.Texture>()

// The site starts with small versions of the large material maps. Only
// request full detail once a surface has actually reached the renderer.
declare const __PREVIEWS__: Record<string,string> | undefined
const previews = typeof __PREVIEWS__ === 'undefined' ? {} : __PREVIEWS__
const queue: {map:T.Texture; src:string}[] = []
let streaming = false
const pending: Promise<void>[] = []
let missing: string | undefined
export async function finishSurfaces() {
  await Promise.all(pending.splice(0))
  if (missing) throw new Error('Could not load a surface map: ' + missing.slice(0, 100))
}

async function refine() {
  if (streaming) return
  streaming = true
  await playing
  while (queue.length) {
    const {map,src} = queue.shift()!
    try {
      const file = await fetch(src, {priority:'low'})
      if(!file.ok) continue
      const bitmap = await createImageBitmap(await file.blob(), {
        imageOrientation:'flipY', premultiplyAlpha:'none', colorSpaceConversion:'none'
      })
      await new Promise(requestAnimationFrame)
      // WebGL storage is immutable. Release the smaller allocation before
      // handing the renderer the full-size, already decoded pixels.
      map.dispose()
      map.image = bitmap
      map.needsUpdate = true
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
  const ready=loader.loadAsync(preview??src).then(loaded=>{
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
  if(preview) t.onUpdate=()=>{
    t.onUpdate=null
    queue.push({map:t,src})
    void refine()
  }
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  if(colour) t.colorSpace=T.SRGBColorSpace
  cache.set(src,t)
  return t
}
