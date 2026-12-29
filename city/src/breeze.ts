import type {reflectedLight} from './bounce'
import {fires} from './smoke'
import {lines} from './washing'
import {flights} from './flight'
import {pigeons,type Flush} from './pigeons'
import type {Obstacle} from './teams'
import type * as T from 'three'
import type {P} from './geometry'
import type {neighbours} from './crowd'

export const windTime = {value:0}

// The prevailing wind blows east and a little north. Small gusts propagate
// along the street, so neighbouring cloth moves a moment apart.
export const breezeShader = `
  uniform float windTime;
  float windAt(vec3 worldPoint) {
    vec2 p = worldPoint.xz;
    float phase = windTime - dot(p,vec2(.309,-.096));
    float flow = .52*sin(.82*phase+.86*sin(dot(p,vec2(.069,.213))+.29*windTime))
               + .35*sin(1.619*phase+worldPoint.y*.188)
               + .13*cos(3.127*phase+worldPoint.y*.124);
    return .18+.82*smoothstep(-.76,.81,flow);
  }
`

type UpdateBreeze = (time:number, dt:number, pos:P, camera:T.PerspectiveCamera, reach:number, hound?:P)=>void

export function breeze(scene:T.Scene, light:ReturnType<typeof reflectedLight>['uniforms'], people:ReturnType<typeof neighbours>['people'],traffic:Obstacle[],flush:Flush):UpdateBreeze {
  const smoke=fires(scene,light,windTime)
  const wash=lines(scene)
  const fly=flights(scene)
  const doves=pigeons(scene,people,traffic,flush)
  return (time,dt,pos,camera,reach,hound) => {
    windTime.value = time
    smoke(camera,reach)
    wash(time,dt,pos)
    fly(time,camera.position)
    doves(time,dt,pos,hound)
  }
}
