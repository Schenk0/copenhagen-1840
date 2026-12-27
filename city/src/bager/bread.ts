import * as T from 'three'
import {clamp,random,type Frame} from '../geometry'
import type {Work} from '../mason'

type Kind='rye'|'sifted'|'roll'|'kringle'
const loaves={
  // Width, height, depth, shoulder colour, crown, exposed crumb.
  rye:[.385,.135,.218,0xa4653b,0x632f18,0xc88d57],
  sifted:[.309,.145,.202,0xdb984d,0x984116,0xf4c376],
  roll:[.101,.066,.094,0xeaa258,0xb85018,0xffd597],
} as const
const trays=new WeakMap<Work,{position:number[],color:number[],uv:number[],index:number[]}>()
const {smoothstep}=T.MathUtils

// Make a little tile of blistered crust. Pits and flour change the colour
// and the surface relief together. The same two maps serve the entire shop.
function crust(){
  const size=128,r=random(1241840),height=new Float32Array(size*size)
  const dye=new Uint8ClampedArray(size*size*4),relief=new Uint8ClampedArray(dye.length)
  const pixel=(x:number,y:number)=>(x&(size-1))+size*(y&(size-1))
  for(let i=0;i<height.length;i++)height[i]=(r()-.5)*.49
  for(let i=0;i<1450;i++){
    const x=r()*size,y=r()*size,rad=i<137?3+11*r():.52+1.6*r()
    const depth=i<137?(r()-.5)*1.45:r()<.32?-1.14:.62
    for(let j=Math.ceil(y-rad);j<y+rad;j++)for(let k=Math.ceil(x-rad);k<x+rad;k++){
      const falloff=1-((x-k)**2+(y-j)**2)/(rad*rad)
      if(falloff>0)height[pixel(k,j)]+=depth*falloff*falloff
    }
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=pixel(x,y),h=height[i],ash=clamp(h-.12,0,.8)
    dye[4*i]=167+77*h
    dye[4*i+1]=159+94*h+35*ash
    dye[4*i+2]=152+108*h+74*ash
    relief[4*i]=128+31*(height[pixel(x-1,y)]-height[pixel(x+1,y)])
    relief[4*i+1]=128+31*(height[pixel(x,y-1)]-height[pixel(x,y+1)])
    relief[4*i+2]=dye[4*i+3]=relief[4*i+3]=255
  }
  function tile(data:Uint8ClampedArray){
    const t=new T.DataTexture(new Uint8Array(data.buffer),size,size)
    t.wrapS=t.wrapT=T.RepeatWrapping
    t.generateMipmaps=true
    t.magFilter=T.LinearFilter
    t.minFilter=T.LinearMipmapLinearFilter
    t.needsUpdate=true
    return t
  }
  return new T.MeshStandardMaterial({map:tile(dye),normalMap:tile(relief),color:new T.Color().setScalar(1.41),
    vertexColors:true,roughness:.846,side:T.DoubleSide})
}

export function bread(work:Work,f:Frame,kind:Kind,u:number,bottom:number,n:number,seed:number,yaw=0,scale=1){
  let tray=trays.get(work)
  if(!tray){
    tray={position:[],color:[],uv:[],index:[]}
    trays.set(work,tray)
  }
  const {position,color,uv,index}=tray,r=random(seed)
  const dx=scale*Math.cos(yaw),dn=scale*Math.sin(yaw),start=position.length/3
  const offset=r(),phase=r()*Math.PI*2,bake=.87+r()*.26
  const sides=kind==='kringle'?8:kind==='roll'?14:16
  const pigment=new T.Color()
  function vertex(x:number,y:number,z:number,s:number,t:number){
    position.push(...f.pos(u+dx*x-dn*z,bottom+scale*y,n+dn*x+dx*z))
    color.push(pigment.r,pigment.g,pigment.b)
    uv.push(offset+s/.113,phase+t/.113)
  }

  if(kind==='kringle'){
    // Follow one strand from one pressed-down end to the other. The
    // second pass rises over the first in the centre of the knot.
    const knots=[
      [-42,17,39],[-20,17,17],[0,9,-7],[30,11,-46],[57,11,-48],
      [72,11,-25],[64,11,8],[39,12,39],[0,13,50],[-39,12,39],
      [-64,11,8],[-72,11,-25],[-57,11,-48],[-30,11,-46],[0,31,-7],
      [20,23,17],[42,17,39],
    ].map(([x,y,z])=>new T.Vector3((x+r()*3-1.5)*.001,y*.001,(z+r()*3-1.5)*.001))
    const path=new T.CatmullRomCurve3(knots).getPoints(48)
    const gold=new T.Color(0xeaa051),caramel=new T.Color(0x9f4219)
    let length=0
    for(let j=0;j<path.length;j++){
      const a=path[j-1]??path[j],b=path[j+1]??path[j],p=path[j]
      const angle=Math.atan2(b.z-a.z,b.x-a.x)
      length+=p.distanceTo(a)
      const end=Math.min(j,path.length-1-j)
      const rad=(.0116+.0031*smoothstep(p.z,.017,.05)+.0008*Math.sin(phase+length*93))*
        (.61+.39*smoothstep(end,0,2))
      for(let k=0;k<=sides;k++){
        const theta=Math.PI*(2*k/sides-1),side=rad*Math.sin(theta),top=Math.cos(theta)
        const h=Math.max(0,p.y+rad*.921*top)
        pigment.copy(gold).lerp(caramel,smoothstep(top,-.12,1))
          .multiplyScalar(bake*(.34+.66*smoothstep(h,0,.012))*(.93+.14*r()))
        vertex(p.x-side*Math.sin(angle),h,p.z+side*Math.cos(angle),length,theta*.012)
      }
    }
  }else{
    const [width,height,depth,edge,top,inside]=loaves[kind]
    const shoulder=new T.Color(edge),crown=new T.Color(top),crumb=new T.Color(inside)
    const flour=new T.Color(0xe6d6b3)
    const rye=kind==='rye',roll=kind==='roll',roundness=rye?3.2:roll?2:2.48
    const cuts=roll?Number(r()>.32):rye?(r()<.32?3:4):2+Math.floor(1.47*r())
    const slant=roll?.05:rye?.024+r()*.16:.222+r()*.152
    const dust=(rye?.112:roll?.071:.254)*(.47+r())
    const rise=height*(.963+.048*r())

    // The cross sections follow the knife so every cut has a toasted
    // lip, a narrow crease, exposed crumb, and a raised edge.
    function section(at:number,lip=0,spread=0){
      for(let k=0;k<=sides;k++){
        const theta=Math.PI*(2*k/sides-1),a=Math.sin(theta),b=Math.cos(theta)
        const tear=smoothstep(b,.34+.14*Math.sin(phase+at*7),.951)
        const x=at+spread*(.64+.47*tear+.19*Math.cos(8*a+phase+at*34))
        const t=x+(1-x*x)*(slant*a+.034*Math.sin(3*theta+phase+2*x))
        const radius=(1-Math.abs(t)**roundness)**(1/roundness)
        const wave=.028*Math.sin(phase+t*8+a*5)+.013*Math.sin(t*21-3*theta)
        const ridge=lip===-1?.038:lip===1?.019:lip===2?-.043:lip===-2?-.094:0
        const h=Math.max(0,.353+radius*(.635*b+wave+tear*ridge))
        const z=depth*.5*radius*a*(1+wave)
        const streak=Math.sin(phase+11*t-3*theta)+Math.sin(7*theta+t*8)
        pigment.copy(shoulder).lerp(crown,smoothstep(h+.081*streak,.21,.87))
        if(lip===2)pigment.lerp(crumb,tear)
        else if(lip===-2)pigment.multiplyScalar(1-.66*tear)
        else{
          if(lip)pigment.multiplyScalar(1-tear*(lip===-1?.39:.18))
          pigment.lerp(flour,dust*smoothstep(streak+r(),-.25,2.38)*smoothstep(h,.28,.8))
        }
        pigment.multiplyScalar(bake*(.28+.72*smoothstep(h,0,.24))*(.85+.29*r()))
        vertex(width*t*.5,rise*h,z,width*(t*.35+.15*Math.asin(t)),theta*depth*radius*.434)
      }
    }
    // Include a few unscored rolls, with just the irregular rise of the dough.
    let previous=-1
    function shoulderTo(x:number){
      const count=Math.ceil((x-previous)/.27)
      for(let k=1;k<count;k++)section(previous+(x-previous)*k/count)
      section(x)
      previous=x
    }
    for(const t of [-.997,-.962,-.854])shoulderTo(t)
    for(let j=0;j<cuts;j++){
      const x=((j+.5)/cuts-.5)*1.47+(r()-.5)*.066
      const w=(rye?.048:roll?.155:.094)*(.76+.33*r())
      shoulderTo(x-2*w)
      section(x,-1,-w)
      section(x,-2,-.37*w)
      section(x,2,.26*w)
      section(x,1,w)
      previous=x+2*w
      section(previous)
    }
    for(const t of [.854,.962,.997])shoulderTo(t)
  }

  const last=position.length/3-sides-1
  for(let a=start;a<last;a+=sides+1)for(let k=0;k<sides;k++){
    const i=a+k,j=i+sides+1
    index.push(i,j,i+1,i+1,j,j+1)
  }
  for(let k=1;k<sides-1;k++)index.push(start,start+k,start+k+1,last,last+k+1,last+k)
}

export function finishBread(work:Work){
  const tray=trays.get(work)
  if(!tray)return
  trays.delete(work)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(tray.position,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(tray.uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(tray.color,3))
  geometry.setIndex(tray.index)
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,crust())
  mesh.name='Faber · brød og kringler'
  mesh.castShadow=mesh.receiveShadow=true
  work.group.add(mesh)
}
