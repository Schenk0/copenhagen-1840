import * as T from 'three'

const loader=new T.TextureLoader()
const cache=new Map<string,T.Texture>()

// Colour maps are stored in sRGB. Normals, wear, and heights are linear data.
export function texture(src:string,colour=false){
  const found=cache.get(src)
  if(found) return found
  const t=loader.load(src)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  if(colour) t.colorSpace=T.SRGBColorSpace
  cache.set(src,t)
  return t
}
