import * as T from 'three'
import {clamp} from './geometry'
import {bourse,exchangeAxis as axis,roomCoords} from './boursePlan'
import samples from '../assets/interiors/irradiance.bin'

// Two half-metre grids, incident energy and dominant direction. See
// scripts/art/irradiance.py for the diffuse bounce and sky integration.
const nx=253, nn=39, ny=20
export const volume=new T.Data3DTexture(samples,nx,nn,ny*2)
volume.format=T.RGBAFormat
volume.magFilter=volume.minFilter=T.LinearFilter
volume.needsUpdate=true

export const exchangeLight=`
  uniform highp sampler3D roomLight;
  const vec2 east=vec2(${axis.dx},${axis.dz});
  const vec2 north=vec2(east.y,-east.x);
  vec3 roomLocation(vec3 p){
    vec2 d=p.xz-vec2(${bourse[0]},${bourse[1]});
    return vec3(dot(d,east),dot(d,north),p.y);
  }
  float shelter(vec3 q){
    float wall=max(abs(q.x)-62.35,abs(q.y)-8.97);
    float base=q.x>50.&&abs(q.y)<2.57?-.14:3.806;
    wall=max(wall,max(q.z-10.063,base-q.z));
    return 1.-smoothstep(-.046,.39,wall);
  }
  vec3 fromRoom(vec3 p,vec3 n) {
    vec3 local=vec3(dot(n.xz,east),dot(n.xz,north),n.y);
    vec3 q=roomLocation(p)+local*.349;
    q.xy=clamp(q.xy,vec2(-62.02,-8.60),vec2(62.02,8.60));
    vec3 uvw=(vec3(126.5,19.5,.20)+2.*q)/vec3(${nx}.,${nn}.,${2*ny}.);
    uvw.z=clamp(uvw.z,.0125,.4875);
    vec4 colour=texture(roomLight,uvw);
    vec3 incident=colour.rgb*(255./237.)/max(.49,colour.a);
    vec3 dir=(texture(roomLight,uvw+vec3(0.,0.,.5)).rgb*255.-128.)/127.;
    float scattering=clamp(1.+1.53*dot(local,dir),.21,2.4);
    return vec3(.017,.016,.014)+incident*incident*scattering*vec3(2.22,2.17,2.08);
  }
`

// Exposure follows the delayed adaptation of the eye near the entrances.
// A broad average avoids pumping as a single post crosses the camera.
export function metering(camera:T.PerspectiveCamera){
  const {x,y,z}=camera.position
  const [u,n]=roomCoords([x,z])
  if(y>9.9||Math.abs(n)>9.31||Math.abs(u)>63.43)return 1
  const ix=Math.round((u+63)*2)
  const iz=Math.round((n+9.5)*2)
  const iy=Math.round((y-.15)*2)
  let ambient=0
  for(const a of [-2,0,2])for(const b of [-2,0,2])for(const c of [-1,0,1]){
    const cell=clamp(ix+a,2,nx-3)+nx*(clamp(iz+b,2,nn-3)+nn*clamp(iy+c,0,ny-1))
    ambient+=(samples[4*cell+1]/237)**2
  }
  const shade=clamp((63.43-Math.abs(u))*.607,0,1)
  return 1+shade*clamp(1.08*(.0028+ambient/27)**-.599-1,.216,13.16)
}
