import type {Batch,V} from '../../geometry'
import {MarketCloth} from '../../marketCloth'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import {beam,ring} from '../../timbers'
import type {YardWork} from '../../wing'
import {iron} from '../stonework'
import {pine,soot,tar} from './exterior'
import {lines} from './hull'
import type {Slip} from './slips'

const {sin,PI}=Math
const flax=0x9f8050

function cord(b:Batch,c:number,a:V,d:V,thick:number,sag:number){
  let start=a
  for(let i=1;i<=12;i++){
    const u=i/12
    const end:V=[a[0]+(d[0]-a[0])*u,a[1]+(d[1]-a[1])*u-sag*4*u*(1-u),a[2]+(d[2]-a[2])*u]
    rod(b,c,start,end,thick,5)
    start=end
  }
}

// A pair of sheer legs standing clear of the sternpost. The purchase
// hangs under the crossing, two after guys tied down beside the ways.
function sheers({body,trim}:YardWork,q:Slip,oak:Batch,covered:boolean){
  const {f,edge,shore,water,bed}=q,p=f.pos
  const heel=shore-.618,peak=heel+1.516,height=13.241
  const foot=(s:number)=>p(heel,bed(heel),s*(edge-.715))
  const cross=(s:number)=>p(peak+s*.154,height,0)
  for(const s of sides){
    body.wood.box(soot,f,heel,bed(heel)+.064,s*(edge-.715),1.028,.298,.714)
    beam(oak,0x896441,foot(s),cross(s),.297,.349,.049)
    beam(oak,0x8f6849,cross(s),p(peak+.159*s+.129,height+1.308,-s*.594),.289,.337,.044)
    const z=(3.257-bed(heel))/(height-bed(heel))
    const knee=p(heel+(1.516+s*.154)*z,3.257,s*(edge-.715)*(1-z))
    beam(oak,0x725335,p(31.731,bed(31.731),s*(edge-.821)),knee,.207,.232)
    const cleat=p(water-1.339,.473,s*1.541+.84)
    body.wood.post(tar,f.point(water-1.339,s*1.541+.84),.041,.682,.174,.179)
    rod(body.wood,soot,cross(s),cleat,.034,6)
    // Keep the side stays outside the unfinished topsides.
    const belay=p(13.18,7.435,s*(edge-.289))
    body.wood.box(soot,f,13.18,3.811,s*(edge-.289),.208,7.503,.201)
    // At Nyholm a second upright keeps the guys clear of the roof.
    const lead=covered?p(heel-7.75,8.448,s*(edge-.289)):belay
    if(covered){
      beam(oak,pine,p(heel-7.75,bed(heel-7.75),s*(edge-.289)),lead,.196,.212)
      cord(body.wood,soot,lead,belay,.032,.316)
    }
    cord(body.wood,soot,cross(s),lead,.032,.323)
    cord(body.wood,soot,belay,p(2.718,bed(2.718),s*4.952),.03,.102)
    beam(oak,0x775436,p(13.18,4.412,s*(edge-.291)),p(15.432,bed(15.432),s*(edge-.247)),.202,.187)
  }
  for(const y of [12.891,12.974,13.054,13.136,13.22,13.311,13.392]){
    ring(trim.wood,flax,f,peak,y,0,.409,.043,Math.PI*.5)
  }
  const at=lines(q)
  const head=12.719,block=Math.max(8.91,at(1,.961,1)[1]+1.092)
  for(const h of [head,block]){
    body.wood.box(0x514433,f,peak,h,0,.293,.51,.464)
    trim.iron.box(iron,f,peak,h,0,.331,.12,.49)
    ring(trim.iron,iron,f,peak,h-.31,0,.118,.023)
  }
  for(const s of sides){
    rod(body.wood,flax,p(peak,head,.166*s),p(peak,block,.166*s),.026,6)
    rod(body.wood,flax,p(peak+.135,head,.156*s),p(peak+.125,block,.133*s),.022,5)
  }
  rod(body.wood,flax,p(peak+.135,head,.152),foot(1),.029,6)
  // Two slings around the upper transom, with enough slack to show that
  // the transom is already sitting on its supporting timbers.
  for(const s of sides)cord(body.wood,flax,p(peak,block-.362,0),at(1,.961,s),.032,.177)
}

function cover({body}:YardWork,q:Slip){
  const cloth=new MarketCloth(),at=lines(q)
  const {corvette,f,bow,length}=q
  const s=corvette?-1:1
  const t0=corvette?.577:.143,span=corvette?.173:.231
  const width=span*length
  const colour=corvette?0xdbc49e:0xd9c298
  const trim=corvette?0x9c5e41:0x826445
  const upper=(u:number)=>at(t0+span*u,1,s,.07)
  const rail=(u:number,v:number):V=>{
    const a=upper(u)
    const fold=sin(u*33+.196*sin(v*4))+.334*sin(u*81-v*6)
    const depth=corvette?1.713:1.381
    const out=s*(.151*fold*v+.26*sin(v*PI*.674)+v*.117)
    return [a[0]+f.dz*out,a[1]+.164-v*(depth+.191*sin(PI*u)+.054*fold),a[2]-f.dx*out]
  }
  const spec={field:colour,trim,braid:0}
  cloth.patch(61,14,width,spec,(u,v)=>({
    p:rail(u,v),grain:[u*width,v*1.61],slack:.843*v,hem:1.61*(1-v)
  }))
  cloth.patch(61,4,width,spec,(u,v)=>{
    const a=rail(u,0)
    return {p:[a[0]-f.dz*s*v*.516,a[1]-.191*v**3,a[2]+f.dx*s*v*.516],
      grain:[u*width,-v*.516],slack:0,hem:1.61+v*.516}
  })
  cloth.mesh(body.group)
  for(const u of [.029,.964]){
    const a=rail(u,0)
    rod(body.wood,pine,[a[0]+f.dz*s*.082,a[1]+.035,a[2]-f.dx*s*.082],
      f.pos(bow+length*(t0+span*u),a[1]-.37,s*(q.half-.662)),.021)
  }
}

export function rig(work:YardWork,q:Slip,oak:Batch,covered=false){
  if(q.corvette)sheers(work,q,oak,covered)
  cover(work,q)
}
