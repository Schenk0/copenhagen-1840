import {InstancedMesh,Matrix4,Mesh} from 'three'
import models from '../../assets/christian68/udrustning.glb'
import {playing,read} from '../delivery'
import type {Batch,V} from '../geometry'
import {sides} from '../mason'
import {dress,loadModel} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {wares} from '../ware'
import type {YardWork} from '../wing'
import {covers,height,length,posts,sheer,ship} from './gangway'

export const guns=[14.43,18.43,22.43,31.43,35.42,39.43,43.43]
export const channels=[
  [10.33,10.94,11.38,13.32,13.98,14.67],
  [26.78,27.47,28.13,30.23,30.9,31.53],
  [42.07,42.719,43.301,44.921,45.598]
]
export const lift=(u:number)=>.796*(1-u/length)**6+.818*(u/length)**6
const p=ship.pos,tar=0x392b23,oak=0x8c633e,iron=0x453832

// Each piece is mounted on the existing solid footprint. Leave the two
// gangways past the guns and the approach from the brow entirely clear.
function mount({trim}:YardWork){
  playing.then(()=>read(models,'low')).then(bytes=>loadModel(bytes)).then(kit=>{
    const material=wares()
    const angle=-Math.atan2(ship.dz,ship.dx)
    function place(u:number,h:number,n:number,turn=0){
      return new Matrix4().makeRotationY(angle+turn).setPosition(...p(u,h,n))
    }
    function fit(name:string,poses:Matrix4[]){
      const part=kit.getObjectByName(name)
      if(!(part instanceof Mesh))throw new Error('Missing deck fitting '+name)
      const mesh=new InstancedMesh(part.geometry,material,poses.length)
      mesh.name='Christian VIII · '+name
      mesh.renderOrder=-5
      mesh.castShadow=mesh.receiveShadow=true
      poses.forEach((m,i)=>mesh.setMatrixAt(i,m))
      trim.group.add(mesh)
    }
    fit('spil',[place(covers[0][0],height+.137,0)])
    fit('rat',[place(covers[3][0],height+.137,0)])
    fit('kanon',sides.flatMap(s=>guns.map(u=>place(u,height,s*(sheer(u)-.95),s*Math.PI/2))))
    fit('jomfru',sides.flatMap(s=>channels.flat().map(u=>place(u,height+.045+lift(u),s*(sheer(u)+.647)))))
  }).catch(error=>console.warn('Could not load the fittings of Christian VIII',error))
}

// Jog the boards into the curved margin. The deck stays level at the
// walk height. Dark backing shows only through the narrow caulked seams.
function boards(b:Batch){
  const planks=[0xc3a57d,0xc1a582,0xb99c77,0xceae86,0xc2a17a,0xc4a685,0xb79a73]
  const pitch=length/12
  for(let i=0;i<12;i++){
    const end=(u:number,s:number)=>p(u,height-.009,s*sheer(u))
    const a=i*pitch,d=a+pitch
    b.quad(tar,end(a,-1),end(a,1),end(d,1),end(d,-1))
  }
  // Split where the board meets an offset of the measured deck, as well
  // as at the butt joints. This keeps the grain straight at the bow.
  for(const s of sides)for(let i=0;i<34;i++){
    const l=i*.217+.004,r=l+.209
    const cuts=[0,length]
    for(let j=0;j<12;j++){
      const a=j*pitch,x=sheer(a),z=sheer(a+pitch)
      if(j&&x>=l&&x<=r)cuts.push(a)
      for(const n of [l,r])if((n-x)*(n-z)<0)cuts.push(a+pitch*(n-x)/(z-x))
    }
    const phase=i*37+(s+1)*9
    for(let a=1.5+(phase%29)*.234;a<length;a+=8.137)cuts.push(a)
    cuts.sort((a,b)=>a-b)
    for(let j=1;j<cuts.length;j++){
      const a=cuts[j-1],d=cuts[j],x=Math.min(sheer(a),r),z=Math.min(sheer(d),r)
      if(x<=l&&z<=l)continue
      const c=planks[(i*4+j+s+1)%planks.length]
      const start=a+.004,end=d-.004
      const k=(i+j*3)%5*.2+.009,o=phase*.025
      const face=(u:number,n:number)=>p(u,height,s*n)
      const u=o+a*.32,v=o+d*.32
      if(x>l)b.tri(c,face(start,l),face(start,x),face(end,l),[k,u],[k+.182,u],[k,v])
      if(z>l)b.tri(c,face(end,l),face(start,Math.max(x,l)),face(end,z),[k,v],[k+.182,u],[k+.182,v])
    }
  }
}

export function deck(w:YardWork,b:Batch){
  mount(w)
  boards(b)
  const {body,trim}=w
  const put=dress(ship)
  for(const [i,[u,r]] of covers.entries()){
    const open=i===1||i===2
    const h=height+(open?.209:.113)
    body.wood.box(0x261d17,ship,u,height+.047,0,2*r,.092,2.994)
    if(open){
      // Framed grates, in separate liftable panels.
      for(let j=-10;j<=10;j++){
        const n=.131*j
        beam(b,0x956a41,p(u-r,h-.023,n),p(u+r,h-.023,n),.061,.111,0)
      }
      const count=Math.floor(2*r/.141)
      for(let j=1;j<count;j++){
        const a=u-r+2*r*j/count
        beam(b,0xae8353,p(a,h,1.4),p(a,h,-1.4),.072,.075,0)
      }
      for(const x of [u-r/3,u+r/3]){
        beam(b,oak,p(x,h-.012,1.4),p(x,h-.012,-1.4),.134,.148)
      }
    }else{
      for(let j=-5;j<=5;j++){
        beam(b,i===0?0x9a7850:0xa27547,p(u-r,h,.268*j),p(u+r,h,.268*j),.261,.048,0)
      }
    }
    for(const s of sides){
      const z=1.431*s,x=u+(r-.071)*s
      beam(b,oak,p(u-r,h-.029,z),p(u+r,h-.029,z),.149,.17)
      beam(b,oak,p(x,h-.029,-1.36),p(x,h-.029,1.36),.138,.17)
      for(const d of sides){
        trim.iron.box(iron,ship,x,h+.063,1.287*d,.125,.022,.384)
        trim.iron.post(0x91703f,ship.point(x,1.168*d),h+.073,h+.087,.022,.022,6)
      }
    }
  }
  for(const u of posts){
    for(let i=0;i<12;i++){
      const t=i*Math.PI/6
      trim.iron.post(iron,ship.point(u+.523*Math.cos(t),.523*Math.sin(t)),height+.119,height+.157,.036,.036,6)
    }
  }
  // The missing pair of guns leaves room for stores alongside the
  // mainmast. The men can still pass abreast of the hatches.
  for(const s of sides){
    put('hawser',26.24,height+.01,s*5.652,.71*s,1.052)
    put('cask',25.163,height,s*6.324,.257,.894)
    put('hawser',16.32,height+.01,s*5.977,-.421,.826)
    put('hawser',37.689,height+.01,s*5.691,.242*s,.775)
  }
  // Lines belayed at the rail, and timber pins waiting for running rigging.
  for(const feet of channels)for(const s of sides){
    const a=feet[0],d=feet[feet.length-1],n=s*(Math.min(sheer(a),sheer(d))-.424)
    const h=height+.593
    beam(b,oak,p(a,h,n),p(d,h,n),.21,.095)
    for(const u of [a,d])beam(b,oak,p(u,height,n),p(u,h,n),.138,.126)
    for(let i=0;i<11;i++){
      const u=a+(i+.5)*(d-a)/11
      rod(trim.wood,0xb98852,p(u,h-.165,n),p(u,h+.226,n),.028,5)
      if(i%4!==1)continue
      const coil=(t:number):V=>p(u+.114*Math.cos(t),h-.162+.314*Math.sin(t),n-s*.095)
      for(let j=0;j<10;j++)rod(trim.wood,0xa58354,coil(j*.6283),coil((j+1)*.6283),.038,5)
    }
  }
}
