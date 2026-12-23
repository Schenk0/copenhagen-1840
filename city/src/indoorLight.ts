import * as T from 'three'
import {clamp,type Frame,type P} from './geometry'
import {exchangeAxis,roomCoords} from './boursePlan'
import {axis,local} from './palace/plan'
import {mid,gateAxis,hall,palace,flight} from './palace/castlePlan'
import exchangeSamples from '../assets/interiors/irradiance.bin'
import courtSamples from '../assets/interiors/vestibule.bin'

// Two half-metre grids per room, incident energy and dominant direction.
// Keep a single active volume so extra interiors cost no new texture units.
function grid(samples:Uint8Array<ArrayBuffer>,nx:number,nn:number,ny:number,u0:number,n0:number,f:Frame){
  const texture=new T.Data3DTexture(samples,nx,nn,ny*2)
  texture.format=T.RGBAFormat
  texture.magFilter=texture.minFilter=T.LinearFilter
  texture.needsUpdate=true
  const transform=new T.Vector4(f.x,f.z,f.dx,f.dz)
  const offset=new T.Vector3(.5-2*u0,.5-2*n0,.20)
  return {samples,nx,nn,ny,texture,transform,offset}
}
const market=grid(exchangeSamples,253,39,20,-63,-9.5,exchangeAxis)
const gallery=grid(courtSamples,79,61,17,-19.5,-27,axis(mid,0))
export const roomUniforms={
  roomLight:{value:market.texture},roomFrame:{value:market.transform},
  probeOffset:{value:market.offset},inPalace:{value:false}
}

export const interiorLight=`
  uniform highp sampler3D roomLight;
  uniform vec4 roomFrame;
  uniform vec3 probeOffset;
  uniform bool inPalace;
  vec3 roomLocation(vec3 p){
    vec2 d=p.xz-roomFrame.xy;
    return vec3(dot(d,roomFrame.zw),dot(d,vec2(roomFrame.w,-roomFrame.z)),p.y);
  }
  float shelter(vec3 q){
    float wall;
    if(inPalace){
      vec2 d=abs(q.xy-vec2(0.,${hall.centre}));
      wall=max(d.x-${palace.gate},max(q.y-${palace.nose},${palace.entrance}-q.y));
      wall=min(wall,max(d.x-${hall.edge},d.y-${(hall.from-hall.to)/2}));
      wall=min(wall,max(d.x-${flight.stop},d.y-${flight.half}));
      wall=max(wall,q.z-8.21);
      // The four concave niches sit too deep for a sky sample taken
      // behind the roof line. Use the same volume as the gate here.
      float niche=min(abs(d.x-${palace.nichePitch}),abs(d.x-${2*palace.nichePitch}));
      float profile=max(niche-.92,max(2.46-q.z,q.z-7.13));
      wall=min(wall,max(profile,abs(q.y-1.947)-.443));
    }else{
      wall=max(abs(q.x)-62.35,abs(q.y)-8.97);
      float base=q.x>50.&&abs(q.y)<2.57?-.14:3.806;
      wall=max(wall,max(q.z-10.063,base-q.z));
    }
    return 1.-smoothstep(-.046,.39,wall);
  }
  vec3 fromRoom(vec3 p,vec3 n) {
    vec3 local=vec3(dot(n.xz,roomFrame.zw),dot(n.xz,vec2(roomFrame.w,-roomFrame.z)),n.y);
    vec3 q=roomLocation(p)+local*.349;
    if(!inPalace)q.xy=clamp(q.xy,vec2(-62.02,-8.60),vec2(62.02,8.60));
    vec3 size=vec3(textureSize(roomLight,0));
    vec3 uvw=(probeOffset+2.*q)/size;
    uvw.z=clamp(uvw.z,.5/size.z,.5-.5/size.z);
    vec4 colour=texture(roomLight,uvw);
    vec3 incident=colour.rgb*(255./237.)/max(.49,colour.a);
    vec3 dir=(texture(roomLight,uvw+vec3(0.,0.,.5)).rgb*255.-128.)/127.;
    float scattering=clamp(1.+1.53*dot(local,dir),.21,2.4);
    vec3 baseline=inPalace?vec3(.008,.008,.009):vec3(.017,.016,.014);
    return baseline+incident*incident*scattering*vec3(2.22,2.17,2.08);
  }
`

// Exposure follows the delayed adaptation of the eye near the entrances.
// A broad average avoids pumping as a single post crosses the camera.
export function metering(camera:T.PerspectiveCamera){
  const {x,y,z}=camera.position
  const p:P=[x,z]
  const nearGate=(x-gateAxis[0])**2+(z-gateAxis[1])**2<95*95
  const area=nearGate?gallery:market
  const {samples,nx,nn,ny,texture,transform,offset}=area
  roomUniforms.roomLight.value=texture
  roomUniforms.inPalace.value=nearGate
  roomUniforms.roomFrame.value=transform
  roomUniforms.probeOffset.value=offset
  const [a,n]=nearGate?local(p):roomCoords(p)
  const u=nearGate?a-mid:a
  let shade=0
  if(nearGate){
    if(y>8.3||Math.abs(u)>flight.stop||n>palace.nose||n<palace.entrance)return 1
    const limit=Math.abs(n-hall.centre)
    if((Math.abs(u)>palace.gate&&limit>7.93)||(Math.abs(u)>hall.edge&&limit>flight.half))return 1
    shade=clamp(Math.min(palace.nose-n,n-palace.entrance)*.422,0,1)
  }else{
    if(y>9.9||Math.abs(n)>9.31||Math.abs(u)>63.43)return 1
    shade=clamp((63.43-Math.abs(u))*.607,0,1)
  }
  const ix=Math.floor(u*2+offset.x),iz=Math.floor(n*2+offset.y),iy=Math.floor(y*2+offset.z)
  let ambient=0
  for(const a of [-2,0,2])for(const b of [-2,0,2])for(const c of [-1,0,1]){
    const cell=clamp(ix+a,2,nx-3)+nx*(clamp(iz+b,2,nn-3)+nn*clamp(iy+c,0,ny-1))
    ambient+=(samples[4*cell+1]/237)**2
  }
  return 1+shade*clamp(1.08*(.0028+ambient/27)**-.599-1,.216,13.16)
}
