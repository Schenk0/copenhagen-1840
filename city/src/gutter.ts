import * as T from 'three'
import { Batch,type Frame, type V, random } from './geometry'
import {texture} from './surfaces'
import gravel from '../assets/stone/stony_dirt_path.webp'
import {waterTime} from './materials'

// Dark, shallow water visible between individually set kerb stones.
export const channel=new T.MeshStandardMaterial({map:texture(gravel,true),roughness:.205,side:T.DoubleSide})
channel.onBeforeCompile=shader=>{
  shader.uniforms.seconds=waterTime
  shader.fragmentShader='uniform float seconds;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 channelAt=vMapUv;
      vec3 mud=texture2D(map,channelAt).rgb;
      float rim=abs(fract(channelAt.y)-.5);
      float dirty=smoothstep(.22,.51,rim+.17*mud.r);
      diffuseColor.rgb=(vec3(.015,.0175,.013)+mud*(.19+dirty*.95))*(1.-dirty*.42);
    `)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=.16+.64*dirty;')
    .replace('#include <normal_fragment_maps>',`
      vec2 ripple=.007*vec2(cos(channelAt.x*52.-seconds*1.6)+sin(channelAt.y*11.+seconds*.97),
        sin(channelAt.y*15.+channelAt.x*21.-seconds*.73));
      normal=normalize(mat3(viewMatrix)*vec3(ripple.x,1.,ripple.y));
    `)
}

export function gutter(wood:Batch,stone:Batch,stream:Batch,bits:Batch,face:Frame,width:number,door:number,seed:number){
  const r=random(7654+seed)
  const {pos}=face
  const centre=1.39
  const colours=[0x887969,0x72695f,0x9d9080,0x706966,0x786f62,0x786f69]
  stream.quad(0xffffff,pos(0,.009,centre-.16),pos(0,.009,centre+.16),pos(width,.009,centre+.16),pos(width,.009,centre-.16),width,.995)
  for(const s of [-1,1]){
    let left=0
    while(left<width-.011){
      const size=.41+r()*.68
      const end=left+size+.26<width?left+size:width
      const right=end-.008
      const n=centre+s*(.185+.018*r())
      const h=.053+r()*.021,half=.058+r()*.026
      const c=colours[Math.floor(r()*colours.length)]
      const corners=[
        [left,n-half],[left+.015*r(),n+half],[right,n+half-.012*r()],[right-.024*r(),n-half+.01*r()]
      ]
      const ring=(y:number,k:number)=>corners.map(([p,q],i)=>pos(p+(i<2?k:-k),y-.009*r(),q+(q<n?k:-k)))
      const base=ring(-.035,0),sides=ring(h-.017,0),cap=ring(h,.012)
      stone.quad(c,cap[0],cap[1],cap[2],cap[3])
      for(let j=0;j<4;j++){
        const i=(j+1)%4
        stone.quad(c,cap[j],sides[j],sides[i],cap[i])
        stone.quad(c,sides[j],base[j],base[i],sides[i])
      }
      left=end+.002
    }
  }

  if(door>=0 && seed%3===0 && width>3){
    for(let i=-2;i<=2;i++){
      const colour=i%2?0x8c785f:0x75634f
      const u=door+i*.171
      const h=.085+r()*.004
      wood.box(colour,face,u,h,centre,.161,.044,.687+r()*.117)
      if(r()<.74)for(const s of [-1,1])bits.post(0x413b2c,face.point(u+.012,s*.244+centre),h+.019,h+.027,.012,.009,5)
    }
  }
  for(let j=0;j<width*1.4;j++){
    const u=r()*width,n=centre+r()*.194-.097
    const w=.025+.035*r()
    const c=r()>.56?0x786437:0x4e4731
    bits.tri(c,pos(u,.013,n),pos(u+w,.028,n+.019),pos(u+w*2,.011,n-.027))
  }
  for(let j=0;j<width*.82;j++){
    const u=r()*width,n=r()<.5?1.664+r()*.183:.08+r()*.155
    const h=.008+r()*.043
    const c=r()>.5?0x7d705d:0x5c5044
    bits.post(c,face.point(u,n),-.019,h,.022+r()*.037,.012,5)
    if(r()<.31)straw(bits,face,u,n,.11+r()*.241,r)
  }
}

// Chaff and slivers shed by loads of hay. The blades are two tapered
// faces, bent at the centre, with a distribution concentrated near the feet.
export function straw(bits:Batch,f:Frame,u:number,n:number,radius:number,r:()=>number){
  const palette=[0xac8346,0xc0a270,0xb3935a,0x786036,0xe2c189,0x9a7849]
  const count=10+Math.floor(r()*21)
  for(let i=0;i<count;i++){
    const theta=6.28*r()
    const length=.03+r()*.203
    const dx=Math.cos(theta),dz=Math.sin(theta)
    const x=u+(r()-.5)*radius,z=n+(r()-.5)*radius
    const width=.0024+.0046*r()
    const height=.012+r()*.022
    const at=(d:number,q:number,h:number):V=>f.pos(x+d*dx+q*dz,h,z+d*dz-q*dx)
    const l=length*.52
    const a=at(0,-width,height),b=at(0,width,height)
    const c=palette[Math.floor(r()*palette.length)]
    bits.tri(c,at(-l,r()*.028,.007),a,b)
    bits.tri(c,b,a,at(l,r()*.017,.011))
  }
}
