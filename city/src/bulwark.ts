import {pond} from './garden/site'
import {moat} from './rosenborg/water'
import * as T from 'three'
import {Batch,along,type Frame,type P,dist,random} from './geometry'
import {banks} from './coast'
import {fishWalk,strand,landingPosts} from './landing'
import {Docks,beam,ring} from './timbers'
import {redBrick} from './siding'
import {bridge} from './world'
import {rod} from './moulding'
import {groundContact} from './traffic'
import {oven,neden,canalEnd} from './rasphus/berths'

const iron=0x594d3f
const tar=0x3f332a
const pitch=0x493a30
const endWood=0x83684b
const oak=0x71583e

function ladder(d:Docks,f:Frame,u:number){
  const at=f.pos
  for(const s of [-1,1]){
    const x=u+s*.292
    beam(d.pine,0x92724d,at(x,.147,-.32),at(x,-1.47,-.639),.086,.092)
    rod(d.iron,iron,at(x,.02,-.147),at(x,.098,-.348),.027)
  }
  for(let i=0;i<5;i++){
    const h=-.44-i*.247,n=-.439-i*.05
    beam(d.pine,endWood,at(u-.337,h,n),at(u+.337,h,n),.094,.069,.009)
  }
}

function front(d:Docks,f:Frame,from:number,to:number,r:()=>number,detail:boolean){
  const p=f.pos
  const pine=r()>.5?0x594737:0x654e3a
  const l=to-from
  if(l<.01)return
  d.wall.box(0x443626,f,from+l*.5,-.867,.136,l+.064,1.718,.393)
  if(l<.76)return
  // The face of the revetment runs along the water. Retain the dark
  // backing behind the open joints between the horizontal planks.
  const intervals=Math.ceil(l/7.33)
  for(let i=0;i<intervals;i++){
    const a=from+l*i/intervals,b=from+l*(i+1)/intervals
    if(detail){
      for(let j=0;j<6;j++){
        const h=-.184-.226*j
        beam(d.pine,j%2?pine:pitch,p(a+.007,h,-.073),p(b-.007,h,-.073),.114,.221,.006)
      }
    }
    const ramp=bridge(f.point((a+b)*.5,0))
    const y=ramp?-.154:.016
    beam(d.pine,pine,p(a+.001,y,-.02),p(b-.008,y,-.02),.381,.172,.015)
    if(detail){
      beam(d.pine,0x47372b,p(a,-.822,-.16),p(b,-.823,-.16),.132,.172)
      if(!ramp)beam(d.pine,endWood,p(a,.014,.244),p(b,.01,.244),.159,.048,.006)
    }
  }
  const count=Math.ceil(l/(detail?1.914:3.37))
  for(let i=0;i<count;i++){
    const t=from+l*(i+.54)/count
    const cap=!bridge(f.point(t,0))&&(i%4===0||i%7===1)
    const n=-.171
    const top=cap?.396+r()*.292:.016+r()*.058
    const base=detail?-.338:n
    const lean=detail&&i%3!==2?.22+r()*.313:.033
    if(detail){
      beam(d.pine,pitch,p(t,-1.581,n),p(t,top,n),.208,.214,.016,f)
      beam(d.pine,i%2?pine:0x4d3c30,p(t,-1.661,base-lean),p(t,-.024,base+.061),.18,.187,.016)
      for(const h of [-.241,-.837]){
        const v=base+.06+h*(lean+.053)*.611
        rod(d.iron,iron,p(t,h,v+.12),p(t,h,v-.116),.034)
      }
      if(i%11===5&&l>13)ladder(d,f,t+l*.46/count)
      if(i%6===4){
        d.iron.box(iron,f,t,.103,.015,.187,.018,.153)
        ring(d.iron,iron,f,t,.129,.015,.055,.013)
        ring(d.iron,iron,f,t+.055,.125,.09,.089,.014,Math.PI*.493)
      }
    }else{
      d.pine.box(tar,f,t,top*.5-.76,n,.231,1.52+top,.249)
    }
    if(cap){
      d.iron.box(iron,f,t,top-.073,n,.228,.076,.228)
      d.pine.box(endWood,f,t,top+.011,n,.204,.023,.203)
    }
  }
}

function landing(d:Docks,g:T.Group){
  const f=strand,p=f.pos
  const {start:a,end:b,width,run,deck,stair,steps}=fishWalk
  const r=random(1823)
  // Museum of Copenhagen, KBM 3828, figs. 333 and 336. The count and
  // scantlings of the posts are excavated. Deck and steps are estimates.
  for(let i=0;i<26;i++){
    const u=a+.153+(b-a-.306)*i/25
    for(let j=0;j<3;j++){
      if(j===1&&[0,1,24,25].includes(i))continue
      const n=-.398-j*1.193+r()*.036
      const top=deck-(i<2||i>23?.254:.22)
      beam(d.pine,tar,p(u,top-3.18,n),p(u,top,n),.2,.2,.009,f)
    }
    beam(d.pine,0x604731,p(u,deck-.166,-.077),p(u,deck-.166,-width-.074),.208,.14)
  }
  for(let j=0;j<3;j++){
    const n=j===0?.146:j===1?-1.449:-width+.092
    beam(d.pine,pitch,p(a-.026,deck-.282,n),p(b+.027,deck-.282,n),.16,.193)
  }
  const m=a+stair,l=b-stair
  const wall=new Batch()
  wall.box(0xb78d63,f,(a+b)*.5,-.68,.112,b-a,1.351,.315)
  // The brick wall continues behind both flights. Only the coping stops.
  wall.quad(0xd0a47a,p(a,deck-.272,-.11),p(a,.004,-.11),p(b,.004,-.11),p(b,deck-.272,-.11))
  wall.mesh(g,redBrick)
  const blockCount=Math.round((l-m)/1.01)
  for(let i=0;i<blockCount;i++){
    const h=(l-m)/blockCount
    d.wall.box(i%3?0xb7aa94:0x9c9486,f,m+(i+.5)*h,.017,.024,h-.006,.156,.421)
  }
  for(let i=0;i<10;i++){
    const u=m+.65+i*(l-m-1.3)/9
    d.iron.box(iron,f,u,-.336,-.122,.087,.433,.026)
    for(const v of [-.219,-.446])rod(d.iron,tar,p(u,v,-.124),p(u,v,-.165),.029,7)
  }
  for(const side of [-1,1]){
    const centre=side<0?a+stair*.5:b-stair*.5
    const at=centre-stair*.5
    beam(d.pine,endWood,p(at,-.059,.103),p(at+stair,-.059,.103),.415,.162)
    d.pine.box(tar,f,centre,deck-.145,.134,stair,.314,.391)
    for(let j=0;j<steps;j++){
      const n=-(j+.5)*run/steps
      const y=deck*(j+1)/steps
      beam(d.pine,j%2?0x937557:0x886e51,p(at,y-.042,n),p(at+stair,y-.042,n),run/steps+.014,.087,.013)
      beam(d.pine,tar,p(at,y+.021,n+run/steps*.5),p(at+stair,y+.021,n+run/steps*.5),.092,.218)
    }
    for(const s of [-1,1]){
      const u=centre+(stair*.5-.036)*s
      beam(d.pine,oak,p(u,-.033,.098),p(u,deck-.118,-run),.169,.226)
      for(const t of [0,1]){
        const y=t*deck,n=-t*run
        beam(d.pine,oak,p(u,y-.222,n),p(u,y+.836,n),.099,.103,.011,f)
        d.iron.box(iron,f,u,y+.756,n,.119,.047,.118)
      }
      beam(d.pine,endWood,p(u,.841,.149),p(u,deck+.691,-run-.215),.102,.097)
    }
    groundContact(f.point(centre,0),Math.atan2(f.dz,f.dx),stair,.36)
  }
  const count=114
  for(let i=0;i<count;i++){
    const h=(b-a)/count,u=a+(i+.5)*h
    const start=u<m||u>l?run-run/steps-.021:-.012
    const y=deck-.048+r()*.004
    beam(d.pine,i%3?0x896e51:0x765d46,p(u,y,-start),p(u,y,-width),h-.004,.094,.007)
    for(const n of [.284,1.561,width-.12]){
      if(n<start+.014)continue
      d.iron.post(iron,f.point(u-.022,-n),deck-.002,deck+.004,.014,.014,6)
    }
  }
  beam(d.pine,tar,p(a,deck-.108,-width),p(b,deck-.108,-width),.12,.195)
  for(const u of landingPosts){
    beam(d.pine,tar,p(u,-1.947,-width-.097),p(u,deck+.19,-width-.097),.177,.194,.013,f)
    d.iron.box(iron,f,u,deck+.131,-width-.097,.213,.045,.194)
  }
}

export function harbourWalls(g:T.Group){
  const r=random(2953828)
  const dock=random(18400522)
  const canal=random(18400610)
  const southBanks=[oven,neden,canalEnd]
  const areas=new Map<string,Docks>()
  const zone=([x,z]:P)=>{
    const key=Math.floor(x/93)+','+Math.floor(z/93)
    let d=areas.get(key)
    if(!d){d=new Docks();areas.set(key,d)}
    return d
  }
  for(const {a,b} of banks){
    if(moat.includes(a)||pond.includes(a))continue
    const len=dist(a,b),f=along(b,a)
    const south=southBanks.some(bank=>bank.x===f.x&&bank.z===f.z)
    const point=f.point(len*.5,0)
    if(len<.01)continue
    if(dist(point,strand.point(39,0))<39.36&&Math.abs((point[0]-strand.x)*strand.dz-(point[1]-strand.z)*strand.dx)<.014)continue
    for(let i=0;i<len;i+=48){
      const p=f.point(i,0)
      const detailed=Math.abs(p[0]-30)<254&&Math.abs(p[1]-32)<155||
        p[0]>510&&p[0]<1030&&p[1]>-486&&p[1]<-130||
        p[0]>463&&p[0]<841&&p[1]>73&&p[1]<333
      const next=Math.min(i+48,len),mid=(i+next)*.5
      const d=zone(p)
      if(south)front(d,f,i,next,canal,true)
      // Run a continuous timber cap past the ways and the battery.
      // On Bradbænken the ship lies alongside a braced plank face.
      else if(p[0]>1602&&p[0]<1826&&p[1]<-1006&&p[1]>-1416)
        front(d,f,i,next,dock,p[0]<1664&&p[1]<-1160&&p[1]>-1370)
      else if(detailed||p[0]>.23*p[1]-140&&p[0]<1250&&p[1]<490&&p[1]>-927)
        front(d,f,i,next,r,detailed)
      else d.wall.box(0x75624b,f,mid,-.847,.053,next-i+.264,1.688,.554)
    }
  }
  const d=zone(strand.point(34,0))
  front(d,strand,0,fishWalk.start,r,true)
  front(d,strand,fishWalk.end,dist([strand.x,strand.z],[53.44,-24.98]),r,true)
  landing(d,g)
  for(const d of areas.values())d.finish(g)
}
