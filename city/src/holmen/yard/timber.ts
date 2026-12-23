import {Batch,type Frame,random} from '../../geometry'
import {waterline} from '../../landing'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {stand} from '../../placement'
import {beam,Docks} from '../../timbers'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {grasses,ground} from '../garden'
import {baulks,fruitTrees,island,orchard,orchardFence,skids,timberQuay} from './basin'
import {onDuty,soot,tar} from './exterior'

const {PI,sin,cos}=Math
const bark=[0x67513a,0x806340,0x7d5f46,0x927453]

function spar(b:Batch,c:number,f:Frame,l:number,r:number,n:number,y:number,radius:number){
  const at=(u:number,k:number)=>{
    const a=PI*.2*(k+.5),d=u===l?radius:radius*.836
    return f.pos(u,y+d*cos(a),n+d*sin(a))
  }
  for(let i=0;i<10;i++){
    const a=at(l,i),d=at(l,i+1),e=at(r,i),g=at(r,i+1)
    const u=.021+.2*(i%5),v=l*.41+i*.132,x=u+.153,t=v+(r-l)*.282
    b.tri(c,a,d,g,[u,v],[x,v],[x,t])
    b.tri(c,a,g,e,[u,v],[x,t],[u,t])
    b.tri(0xc19661,a,d,f.pos(l,y,n))
    b.tri(0xb78d59,g,e,f.pos(r,y,n))
  }
}

function logs({body,trim}:YardWork,dock:Docks){
  const rng=random(1829),{pine:stock}=dock,f=timberQuay
  for(const [u,v,z,n,depth] of baulks){
    const l=v-u,angle=Math.atan2(f.dz,f.dx)
    groundContact(f.point((u+v)*.5,z+n*.271),angle,l,n*.712,.645)
    for(const x of [u+1.757,(u+v)*.5,v-1.819]){
      beam(stock,tar,f.pos(x,.121,z-.121),f.pos(x,.121,z+n*.536+.057),.262,.241)
      for(const d of [z-.041,z+n*.536]){
        const h=.489*depth+.542
        body.wood.box(soot,f,x,h*.49,d,.174,h,.166)
        trim.iron.box(0x413b30,f,x,h-.241,d,.188,.095,.182)
      }
    }
    for(let i=0;i<depth;i++){
      for(let j=0;j<n-i;j++){
        const d=z+.259+.536*(j+i*.5)
        const left=u+rng()*.639,right=v-rng()*.953
        const c=bark[Math.floor(rng()*4)]
        spar(stock,c,f,left,right,d,.499+i*.411,.256)
      }
    }
  }
  // Prepared mast pieces lie on low trestles in front of the work house.
  for(const [u,v,n] of skids){
    const p=f.pos
    groundContact(f.point((u+v)*.5,n),Math.atan2(f.dz,f.dx),v-u,1.411,.521)
    for(let x=u+2.031;x<v-.981;x+=6.319){
      for(const s of sides)beam(stock,0x765437,p(x,0,n+s*.718),p(x,.819,n+s*.233),.176,.176)
      beam(stock,soot,p(x,.738,n-.671),p(x,.738,n+.671),.209,.233)
    }
    spar(stock,0xa67c4e,f,u,v,n,1.114,.277)
    for(let i=1;i<=5;i++){
      const x=u+(v-u)*i/6
      rod(trim.iron,0x674f39,p(x,1.114,n),p(x+.142,1.114,n),.294-i*.006,10)
    }
  }
}

// Mast timber was kept submerged in the inner basin. Only the heads of a
// few baulks and the booms keeping the rafts together catch the sunlight.
function pond(dock:Docks){
  const b=dock.pine,rng=random(14309)
  for(const [x,z,width,count] of [[4,21.7,27,11],[37.31,26.24,29.3,18],[79.32,22.07,29.7,10],
    [13.35,67.17,33.44,14],[74.12,76.21,27.56,13],[42.64,55.437,36.27,8],[21.21,89.41,24.3,9]]){
    const h=waterline+.115
    for(let j=0;j<count;j++){
      const n=z+.532*j,offset=rng()*1.892
      const y=waterline-.211+rng()*.09
      spar(b,bark[j%4],island,x+offset,x+width-rng()*3,n,y,.242)
    }
    for(const a of [-.358,count*.532-.119]){
      const n=z+a
      spar(b,soot,island,x-.433,x+width+.491,n,waterline-.026,.165)
    }
    for(const u of [x-.114,x+width+.112]){
      const from=z-.59,end=z+count*.532+.261
      beam(b,tar,island.pos(u,h,from),island.pos(u,h,end),.212,.253)
      for(const n of [from,end])b.post(tar,island.point(u,n),waterline-.47,waterline+.461,.134)
    }
  }
}

function fruitGround(work:YardWork){
  const turf=new Batch()
  turf.surface(0xffffff,orchard,()=>.0157,p=>p)
  turf.mesh(work.body.group,ground,false)
  const rng=random(1235),grass=grasses(work,timberQuay,rng)
  const {x,z,dx,dz}=timberQuay
  for(const [a,b] of fruitTrees){
    const u=(a-x)*dx+(b-z)*dz,n=(a-x)*dz-(b-z)*dx
    for(let i=0;i<48;i++){
      const r=rng()**1.734*2.087,t=2*PI*rng()
      grass.tussock(u+r*sin(t),n+r*cos(t),.859+.811*rng())
    }
  }
  grass.finish()
  for(const {g,span} of orchardFence){
    const parts=Math.round(span/2.63)
    for(let i=0;i<=parts;i++){
      const u=span*i/parts
      work.body.wood.box(0x785f45,g,u,.622,0,.142,1.313,.139)
      if(!i)continue
      for(const y of [.284,.873,1.112])work.body.wood.box(0x907451,g,u-span/parts*.5,y,0,span/parts,.134,.069)
    }
  }
}

export function mastShop(work:YardWork){
  const dock=new Docks(),f=timberQuay
  logs(work,dock)
  pond(dock)
  dock.finish(work.body.group)
  fruitGround(work)
  const at=dress(f),load=stand(f)
  for(const [u,n] of [[25.617,19.445],[68.304,16.139],[109.319,37.28]]){
    const v=n-1.181
    load('case',u,v,.031)
    load('cask',u+1.632,v+.067,.83)
    at('axe',u+.126,.361,v,.063,.844)
    at('saw',u+.374,1.368,n,.047)
    onDuty(f.point(u-.519,v-.541),f.point(u,v),3,'stoop')
  }
  onDuty(f.point(20.614,16.44),f.point(19.518,16.003),2,'talk')
  onDuty(f.point(19.463,16.031),f.point(20.614,16.44),3,'watch')
  onDuty(f.point(18.687,22.081),f.point(18.61,18.402),19,'watch')
}
