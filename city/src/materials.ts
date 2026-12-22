import * as T from 'three'
import turf from '../assets/trees/leafy_grass_diff_1k.jpg'
import { random } from './geometry'

type Paint = CanvasRenderingContext2D
const r = random(10061840)

export function paint(width: number, height: number, draw: (g: Paint) => void, noise = 0) {
  const c = document.createElement('canvas')
  c.width = width
  c.height = height
  const g = c.getContext('2d', { willReadFrequently: true })!
  draw(g)
  if (noise) {
    const bitmap = g.getImageData(0, 0, width, height)
    const p = bitmap.data
    for (let i = 0; i < p.length; i += 4) {
      const f = (r() + r() - 1) * noise
      p[i] += f
      p[i + 1] += f
      p[i + 2] += f
    }
    g.putImageData(bitmap, 0, 0)
  }
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 4
  return t
}

export function matte(map: T.Texture | null = null) {
  return new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, map })
}
export const solid = matte()

const blades = new T.TextureLoader().load(turf)
blades.colorSpace = T.SRGBColorSpace
blades.wrapS = blades.wrapT = T.RepeatWrapping
blades.anisotropy = 4
export const grass = matte(blades)
grass.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace(
    '#include <uv_vertex>',
    `
    #include <uv_vertex>
    vMapUv=position.xz*.5;
  `
  )
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <map_fragment>',
    `
    vec2 p = vMapUv+.11*sin(vMapUv.yx*.88);
    vec3 closeUp=texture2D(map,p).rgb;
    vec3 swath=texture2D(map,mat2(.034,-.045,.045,.034)*p).rgb;
    diffuseColor.rgb *= closeUp*vec3(1.08,1.67,1.55)*(.71+min(vec3(.92),swath*2.8));
  `
  )
}
export const waterTime = { value: 0 }
