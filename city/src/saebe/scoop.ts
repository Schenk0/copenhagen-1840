import * as T from 'three'
import {Batch,frame,type V} from '../geometry'
import type {Work} from '../mason'
import {timber} from '../siding'
import {turnings,sphere} from '../trinity/carving'
import {counter,f,keeper,pt} from './plan'

const {sin,cos,PI}=Math
export const tub={x:-.203,z:.637}
export const pot={x:.136,z:.538}
const cream=0xe6cc9e,blue=0x354f6a
const top=counter.top
// Work in the keeper's coordinates. Her right hand is toward the windows.
const bench=frame(pt(keeper.u,keeper.n),-f.dz,f.dx)

// Two swaths pulled with the ladle and a small meniscus at the wood.
// A shared smooth mesh keeps the window light on the curls of paste.
function paste(parent:T.Group){
  const vertices:number[]=[],index:number[]=[],colours:number[]=[]
  function fill({x,z}:typeof tub,y:number,r:number,count:number){
    const first=vertices.length/3
    for(let i=0;i<=count;i++)for(let j=0;j<=count;j++){
      const a=i*2/count-1,b=j*2/count-1
      const u=a*Math.sqrt(1-b*b*.5),v=b*Math.sqrt(1-a*a*.5)
      const reach=u*u+v*v
      const wave=sin(9*u+3*v)+.55*cos(7*v-5*u)+.36*sin(16*v-9*u)
      const drag=v+.26+.48*u-.29*u*u+.049*wave
      const drift=.53-v-.28*u+.41*u*u+.071*wave
      const furrow=.14*Math.exp(-3.16*u*u-18*drag*drag)
      const folds=.079*Math.exp(-46*(drag-.291)**2-2*u*u)+.066*Math.exp(-71*drift*drift)
      const height=.05*reach**6+(folds-furrow)*(1-reach)+.022*wave+.011*cos(14*u+26*v+wave)
      vertices.push(...bench.pos(x+r*u,y+r*height,-z-r*v))
      if(i<count&&j<count){
        const k=first+i*(count+1)+j,l=k+count+1
        index.push(k,k+1,l,l,k+1,l+1)
      }
    }
  }
  fill(tub,top+.196,.186,36)
  fill(pot,top+.114,.092,18)
  const g=new T.BufferGeometry().setIndex(index)
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  const normal=g.getAttribute('normal')
  const colour=new T.Color(),body=new T.Color(0x898455),light=new T.Color(0xd8c48a)
  for(let i=0;i<normal.count;i++){
    const x=normal.getX(i),z=normal.getZ(i)
    const towardWindow=-x*bench.dx-z*bench.dz
    const front=z*bench.dx-x*bench.dz
    const shine=Math.max(0,.513*towardWindow+.781*normal.getY(i)+.354*front)**17
    colour.copy(body).multiplyScalar(.924+.317*towardWindow+.053*front).lerp(light,.617*shine)
    colours.push(colour.r,colour.g,colour.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  const surface=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.245,vertexColors:true,side:T.DoubleSide}))
  surface.receiveShadow=surface.castShadow=true
  parent.add(surface)
}

export function soapCounter({wood,iron,group}:Work){
  paste(group)
  const count=20,tones=[0xb88148,0xb27540,0xc3894e,0x966437,0xb77a3b,0xb98955,0xa36c36]
  const {x,z}=tub
  for(let i=0;i<count;i++){
    const side=(s:number,h:number,r:number)=>{
      const a=2*PI*(i+s)/count
      return bench.pos(x+r*cos(a),top+h,-z+r*sin(a))
    }
    const height=.222+.0015*sin(i*9.5)
    const a=side(0,0,.175),l=side(0,height-.004,.203),m=side(0,height,.2),n=side(0,height,.186)
    const b=side(1,0,.175),u=side(1,height-.004,.203),v=side(1,height,.2),w=side(1,height,.186)
    wood.quad(tones[i%tones.length],a,l,u,b)
    wood.quad(0xd2995b,l,m,v,u)
    wood.quad(0xe4b67c,m,n,w,v)
    wood.quad(0x87532b,n,side(0,.162,.18),side(1,.162,.18),w)
    wood.quad(0x653c23,a,l,side(.021,height-.004,.2031),side(.021,0,.1751))
  }
  for(const h of [.027,.17]){
    const r=.18+h*.127
    turnings(iron,0x4b4232,bench,x,-z,[[top+h,r-.005],[top+h,r],[top+h+.022,r+.003],[top+h+.022,r-.002]],count)
    for(const i of [1,8,13,16]){
      const a=2*PI*(i+.48)/count
      sphere(iron,0xa47742,bench,x+cos(a)*(r-.001),top+h+.011,-z+sin(a)*(r-.001),.0045)
    }
  }

  // A small earthenware crock with a broad foot, rolled rim and matching lid.
  const u=pot.x,n=-pot.z
  const lathe=(c:number,profile:[number,number][],lid=false)=>
    turnings(wood,c,bench,lid?u+.22:u,lid?n-.215:n,profile.map(([h,r])=>[top+h,r]),32)
  lathe(cream,[[0,.079],[.009,.083],[.012,.079],[.025,.084],[.048,.101],[.086,.108],[.118,.103],[.138,.099]])
  for(const h of [.017,.116,.127])lathe(blue,[[h,h<.03?.082:.104],[h+.004,h<.03?.084:.104]])
  lathe(blue,[[.135,.098],[.14,.108],[.149,.109],[.153,.105],[.153,.095],[.149,.091],[.14,.091]])
  lathe(0xac7945,[[.141,.091],[.084,.092]])
  lathe(cream,[[0,.082],[.009,.082],[.013,.111],[.019,.111],[.025,.105],[.039,.061],
    [.041,.022],[.047,.015],[.058,.019],[.063,.024],[.072,.022],[.074,0]],true)
  lathe(blue,[[.017,.112],[.023,.111],[.028,.105],[.028,.095]],true)
  lathe(blue,[[.067,.024],[.073,.022],[.075,0]],true)
}

const grain=timber.clone()
grain.onBeforeCompile=timber.onBeforeCompile
grain.userData.actor=true
const soap=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.251})
soap.userData.actor=true

function carve(){
  const b=new Batch(),body=new T.Group()
  // The heel of the bowl continues into an oval rising handle.
  const profile=[
    [-.029,0],[-.026,.49],[-.018,.81],[-.007,.968],[.003,1],[.006,.984],
    [.006,.904],[-.005,.854],[-.014,.632],[-.02,.37],[-.021,0]]
  const bowl=(i:number,j:number):V=>{
    const [y,r]=profile[j],a=i*2*PI/28
    return [.048*r*cos(a),y,-.069*r*sin(a)]
  }
  for(let j=1;j<profile.length;j++)for(let i=0;i<28;i++){
    const colour=j===6?0xf0cd88:j>6?0x976032:0xbd8343
    if(profile[j-1][1])b.tri(colour,bowl(i,j-1),bowl(i,j),bowl(i+1,j-1))
    if(profile[j][1])b.tri(colour,bowl(i,j),bowl(i+1,j),bowl(i+1,j-1))
  }
  const neck=[
    [-.016,.028],[.008,.026],[.036,.016],[.071,.012],[.147,.013],[.197,.015],
    [.215,.014],[.219,.014],[.228,.017],[.243,.016],[.248,.012],[.249,0]]
  const handle=(i:number,j:number):V=>{
    const [u,r]=neck[j],a=i*2*PI/12
    return [r*cos(a),.002+.815*u+.579*r*sin(a),-.055-.579*u+.815*r*sin(a)]
  }
  for(let j=1;j<neck.length;j++)for(let i=0;i<12;i++)
    b.quad(j===7?0x653d22:j<3?0xa96d36:0xce9652,handle(i,j-1),handle(i,j),handle(i+1,j),handle(i+1,j-1))
  b.mesh(body,grain)!.layers.enable(1)
  return body
}

function portion(){
  const g=new T.SphereGeometry(1,24,16),p=g.attributes.position
  const c=new T.Color(),gold=new T.Color(0xb3a368),green=new T.Color(0x716942),colors=[]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const fold=.091*sin(9*z-3*y+cos(6*x))+.026*cos(13*x-6*z)
    const r=1+fold-.279*y
    // Fit the lower surface to the hollow inside the ladle.
    const u=r*x,v=r*z-.269*y
    const radius=Math.min(1,Math.hypot(.875*u,.058+.797*v))
    p.setXYZ(i,u,Math.max(y+fold+.176*x,-.933+.821*radius**2.57),v)
    c.copy(green).lerp(gold,.323+fold*2.33+.271*y)
    colors.push(c.r,c.g,c.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,soap)
  mesh.castShadow=mesh.receiveShadow=true
  mesh.layers.enable(1)
  return mesh
}

let paddle:T.Group|undefined,soft:T.Mesh|undefined
export function scoop(root:T.Group){
  const ladle=(paddle??=carve()).clone(),load=(soft??=portion()).clone()
  root.add(ladle,load)
  return {ladle,load}
}
