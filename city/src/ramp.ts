import * as T from 'three'
import { Batch,type P,type V,random } from './geometry'
import { Work,sides } from './mason'
import { texture } from './surfaces'
import { dress } from './models'
import { westEnd as f,bourseTrees,approachHeight,parapet,porticoHeight,rampLength,rampRise,rampSegments,stepAt } from './boursePlan'
import { prop } from './world'
import earth from '../assets/stone/stony_dirt_path.webp'
import lumps from '../assets/stone/stony_dirt_path-n.webp'
import stones from '../assets/stone/setts.webp'
import stoneNormal from '../assets/stone/setts-n.webp'
import {groundContact} from './traffic'

const sand=0xbfad91
const course=0xb3a282
const dark=0x938777
const paving=new T.MeshStandardMaterial({map:texture(stones,true),normalMap:texture(stoneNormal),
  vertexColors:true,side:T.DoubleSide,roughness:.772,normalScale:new T.Vector2(.961,.917)})

// Build bare patches at the foot of the trees on the same gradient
// as the paving, with an uneven lip and shaded root flares.
function disturbedEarth(parent:T.Group){
  const soil=new Batch()
  const rnd=random(18401)
  for(const {u,d} of bourseTrees){
    const radii=Array.from({length:16},()=>.50+rnd()*.135)
    const ring=(j:number,t:number):V=>{
      const a=j*Math.PI/8
      const x=u+Math.cos(a)*radii[j%16]*t
      const n=d+Math.sin(a)*radii[j%16]*t
      return f.pos(x,approachHeight(n)+.021+.042*(1-t*t)+rnd()*.013,n)
    }
    const uv=([x,,z]:V):P=>[x*.64,z*.64]
    const draw=(p:V,q:V,s:V,ink:number)=>soil.tri(ink,p,q,s,uv(p),uv(q),uv(s))
    let inner=Array.from({length:16},(_,i)=>ring(i,.431))
    const centre=ring(0,0)
    for(let i=0;i<16;i++)draw(centre,inner[i],inner[(i+1)%16],0x72583d)
    for(const [t,col] of [[.82,0x99805b],[1,0xb69976],[1.31,0xb99d81]]){
      const edge=Array.from({length:16},(_,i)=>ring(i,t))
      for(let i=0;i<16;i++){
        const j=(i+1)%16
        draw(inner[i],edge[i],edge[j],col)
        draw(inner[i],edge[j],inner[j],col)
      }
      inner=edge
    }
  }
  soil.mesh(parent,new T.MeshStandardMaterial({map:texture(earth,true),normalMap:texture(lumps),
    vertexColors:true,side:T.DoubleSide,roughness:.961}))
}

function sculpture(b:Work,s:number){
  const n=rampLength-.123
  const x=s*parapet(n)
  const set=dress(f)
  for(const [w,d,y,h] of [
    [1.223,1.296,.096,.219],[1.073,1.144,.219,.114],[1.014,1.022,.31,.169],
    [.917,.953,.68,.728],[1.015,1.088,1.036,.069],[1.104,1.197,1.114,.105],[1.182,1.238,1.194,.094]
  ])b.stone.box(y<.3?dark:sand,f,x,y,n,w,h,d)
  const a=f.point(x,n)
  prop([f.point(x-.596,n-.628),f.point(x+.596,n-.628),f.point(x+.596,n+.628),f.point(x-.596,n+.628)])
  groundContact(a,-Math.atan2(f.dz,f.dx),1.2,1.31,.91)
  // The models face local positive Z. Face the entrance to the square.
  set(s>0?'mercury':'neptune',x,1.237,n,Math.PI+s*.186,s>0?1.175:1.209)
}

export function approach(parent:T.Group) {
  const b=new Work(),stair=b.stone,bed=new Batch()
  const at=f.pos
  function section(s:number,j:number,d:number,t:number):V{
    const w=parapet(d)
    const y=d<=5.99?porticoHeight:d<8.091?
      porticoHeight-rampRise*(d-5.984)/(8.091-5.984):approachHeight(d)
    const profile:P[]=[
      [-.197,-y-.09],[-.197,y<.07?.46:.518],[-.236,.521],[-.272,.562],
      [-.274,.641],[0,.662],[.29,.641],[.29,.562],[.228,.521],[.211,.451],[.211,-y-.08]
    ]
    const [u,h]=profile[j]
    return at(s*(w+u),y+h+t,d)
  }
  for(const s of sides){
    sculpture(b,s)
    for(let i=1;i<rampSegments.length;i++){
      const d=rampSegments[i-1],e=rampSegments[i]
      for(let j=0;j<10;j++){
        const color=j===9||j===0?course:j===2?dark:sand
        stair.quad(color,section(s,j,d,0),section(s,j,e,0),section(s,j+1,e,0),section(s,j+1,d,0))
      }
      for(let j=3;j<=6;j++) {
        const a=section(s,j,e,0),end=section(s,j+1,e,0)
        const shift=(p:V):V=>[p[0]-.009*f.dx*s,p[1]+.002,p[2]-.009*f.dz*s]
        const other=(p:V):V=>[p[0]+.009*f.dz,p[1],p[2]-.009*f.dx]
        stair.quad(dark,shift(a),shift(end),other(end),other(a))
      }
    }
  }
  function pave(a:P,y:number,d:P,h:number,c:P,v:number,e:P,w:number,colour:number){
    const p=(u:P,z:number)=>at(u[0],z,u[1])
    const uv=([x,z]:P):P=>[x*.303,z*.322]
    bed.tri(colour,p(a,y),p(d,h),p(c,v),uv(a),uv(d),uv(c))
    bed.tri(colour,p(a,y),p(c,v),p(e,w),uv(a),uv(c),uv(e))
  }
  for(let i=1;i<rampSegments.length;i++){
    const d=Math.max(8.091,rampSegments[i-1]),e=rampSegments[i]
    if(e<=d)continue
    for(let j=0;j<12;j++){
      const x=(t:number,k:number):P=>[parapet(t)*(k/6-1),t]
      const a=approachHeight(d)+.013,z=approachHeight(e)+.013
      const c=j<1||j>10?0x877566:0xa69e9a
      pave(x(d,j),a,x(e,j),z,x(e,j+1),z,x(d,j+1),a,c)
    }
  }
  bed.mesh(b.group,paving)
  disturbedEarth(b.group)
  // Fill the mortar beneath the parapet and the joints between pavers.
  stair.box(dark,f,0,porticoHeight-.287,3.012,5.641,.521,6.025)
  const count=5
  const y=porticoHeight
  const landing=y-rampRise+.013
  for(let i=0;i<20;i++){
    const x=(i/20-.5)*4.84,end=x+.242
    const a=stepAt(x),d=stepAt(end)
    stair.quad(sand,at(x,y,5.866),at(x,y,a),at(end,y,d),at(end,y,5.866))
    for(let j=0;j<count;j++){
      const n=j*1.423/count,m=(j+1)*1.423/count
      const h=y-j*rampRise/count,z=y-(j+1)*rampRise/count
      stair.quad(j%2?course:sand,at(x,h,a+n),at(x,h,a+m),at(end,h,d+m),at(end,h,d+n))
      stair.quad(dark,at(x,h,a+m),at(x,z,a+m),at(end,z,d+m),at(end,h,d+m))
    }
    const l=parapet(8.091)*(i/10-1),r=parapet(8.091)*((i+1)/10-1)
    stair.quad(dark,at(x,landing,a+1.414),at(l,landing,8.102),at(r,landing,8.102),at(end,landing,d+1.414))
  }
  for(let i=0;i<8;i++){
    for(let j=0;j<4;j++)stair.box(i%2&&j%2?sand:course,f,(j-1.5)*1.434,y-.122,(i+.5)*.753,1.429,.236,.749)
  }
  b.finish(parent,'Børsrampen',f.point(0,12),389)
}
