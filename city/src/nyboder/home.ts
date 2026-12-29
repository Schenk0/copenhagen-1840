import {dist,random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {box,elephant,home,inside,type Row,type yards} from './site'

const pine=0x886141,brown=0x61422c,tar=0x422e21
const linen=0xe3ccab,lime=0xdbc69e

function hearth({trim}:YardWork,f:Frame){
  const put=dress(f)
  const x=2.478,n=-3.711
  trim.get('whitewash').box(lime,f,x,1.968,n,1.942,.893,1.236)
  trim.get('red').box(0x865036,f,x,.167,n,1.903,.349,1.625)
  trim.stone.box(0x4c3b32,f,x,.386,n,1.942,.105,1.71)
  for(const s of sides){
    trim.get('red').box(0x7d4232,f,x+s*.796,.992,n,.282,1.194,1.222)
    trim.wood.box(brown,f,x,1.513,n+s*.621,2.079,.176,.198)
    trim.iron.box(0x251e19,f,x,.964,n+s*.098,1.604,1.214,.105)
    trim.iron.box(0x392d23,f,x,1.398,n+s*.406,.046,.404,.051)
    put('candles',x-.751,1.61,n+s*.61)
  }
  put('pot',x,.435,n+.413)
  put('pan',x-.224,.437,n-.433,-1.59)
  put('pail',x+.621,.026,n-.996)
  prop(box(f,x-.99,x+.99,n-.838,n+.838))
}

// Small open rooms on each side of the washing yard. The public route
// through the cottages stays on the same axis as both doorways.
export function cottage(w:YardWork,r:Row){
  const f=inside(r),p=f.pos
  const {trim}=w
  const span=r.width/r.count
  const l=-.192*span+.11,right=l+span-.22
  const u=(l+right)*.5
  const deep=r.deep
  const red=r===home.l
  const wood=trim.wood
  const wash=trim.get('whitewash')
  const put=dress(f),set=stand(f)
  trim.get('floorboards').quad(0xc39669,p(l,.024,0),p(l,.024,-deep),p(right,.024,-deep),p(right,.024,0),2.6,2.4)
  wash.box(lime,f,u,2.453,-deep/2,span-.108,.121,deep-.07)
  for(const x of [l,right]){
    wash.box(red?0xffebc8:0xe6dbbf,f,x,1.226,-deep*.5,.176,2.472,deep-.07)
    wood.box(pine,f,x,.166,-deep*.5,.227,.324,deep-.07)
  }
  for(const n of [-.136,.136-deep]){
    wood.box(red?0x834935:0x37534a,f,-.646,1.002,n< -1?n+.617:n-.617,.067,1.963,1.192)
    wood.box(tar,f,0,2.047,n,1.379,.143,.212)
  }
  for(let i=0;i<6;i++)wood.box(brown,f,u,2.314,-.347-i*1.381,span-.227,.173,.162)
  wash.box(lime,f,(right+1.522)/2,1.206,-3.711,right-1.522,2.413,.152)
  prop(box(f,1.522,right,-3.606,-3.814))
  hearth(w,f)
  const t=red?2.894:2.128
  set('table',t,-.754)
  set('stool',t+.259,-1.486,.37)
  set('stool',t-.894,-.81,-.43)
  put('board',t-.234,.804,-.685,.23)
  put(red?'rye':'cabbage',t-.273,.844,-.664,.136,.84)
  put('knife',t-.257,.807,-.986,.316)
  put(red?'pitcher':'candles',t+.361,.803,-.546)
  put('bowl',t+.204,.802,-.913)
  set('chest',right-.452,-1.309)
  put('rugs',right-.432,.463,-1.173,1.53)
  put('shawl',right-.181,1.039,-1.652,1.571)
  set('potatoes',right-.481,-2.841)
  const bed=right-.736
  wood.box(pine,f,bed,.396,-5.158,1.212,.612,2.074)
  wash.box(linen,f,bed,.732,-5.159,1.219,.166,2.036)
  wash.box(0xf4dfb8,f,bed,.871,-4.426,.841,.149,.395)
  for(const s of sides)for(const d of sides)wood.box(tar,f,bed+.568*s,1.063,-5.151+.977*d,.077,2.135,.069)
  rod(wood,brown,p(bed-.568,2.095,-4.132),p(bed-.568,2.095,-6.173),.038)
  put('sheet',bed-.568,2.095,-5.694,1.571,[.677,1.586,1],0,0,red?0xc19776:0x889c9e)
  prop(box(f,bed-.629,bed+.629,-4.12,-6.239))
  set('case',2.281,-6.998,.064)
  put('wicker',2.276,.353,-6.964,.041)
  put('broom',-.993,.026,-4.133,1.571)
  put('oilskin',l+.225,.676,-2.334,1.571)
}

function laundry(w:YardWork,f:Frame,x:number,n:number,id:number){
  const put=dress(f)
  const h=(t:number)=>2.358-.258*Math.sin(Math.PI*t)
  const q=(t:number)=>f.pos(x+t*6,h(t),n)
  for(const t of [0,1]){
    w.trim.wood.post(brown,f.point(x+t*6,n),0,2.513,.071,.053,6)
    prop(box(f,x+t*6-.061,x+t*6+.061,n-.061,n+.061))
  }
  for(let i=0;i<8;i++)rod(w.trim.wood,tar,q(i/8),q((i+1)/8),.013,4)
  for(let i=0;i<4;i++){
    const t=(i+.5)/4
    put(i===1?'towel':'sheet',x+t*6,h(t),n,0,[.916,1.166+.083*i,1.386],0,-.136*Math.cos(t*Math.PI),
      [0xf8f2d8,0x956351,0x7495a1,0xe4cfac][(i+id)%4])
  }
}

export function garden(w:YardWork,{f,lo,hi,depth,open,guard}:(typeof yards)[number],id:number){
  const rng=random(2669+id*197)
  const set=stand(f)
  const a=guard?lo+14:lo
  const wood=w.trim.wood
  // Leave a gap at alternating sides, with the most open yard on
  // the diagonal walk between the two kitchen doors.
  for(let u=a+.934;u<hi;u+=17+rng()*19){
    if(open&&u>45&&u<76)continue
    const l=rng()<.5?1.645:0,r=l?depth:depth-1.645
    const h=1.255+rng()*.467
    // Sample all the fittings before replacing the fence behind No. 29.
    // The following yards must keep their original sequence.
    const tub=depth>5&&rng()>.467?rng()>.48?'washTub':'tub':undefined
    const line=rng()<.337&&hi-u>8
    if(id===elephant.l.seed/2&&dist(f.point(u,0),inside(elephant.l).point(0,-elephant.l.deep))<2)continue
    wood.box(id%2?brown:0x736047,f,u,h*.5,(l+r)/2,.068,h,r-l)
    for(const n of [l+.057,(l+r)/2,r-.057])wood.box(tar,f,u,h*.531,n,.128,h*1.119,.123)
    for(const y of [.244,h-.18])wood.box(pine,f,u+.049,y,(l+r)/2,.073,.102,r-l)
    prop(box(f,u-.058,u+.058,l,r))
    if(tub)set(tub,u+.59,(l+r)*.5)
    if(line)laundry(w,f,u+1.14,depth*.698,id)
  }
  if(!open)return
  const beds=[[52,2.27,4.117,1.745],[67,7.63,4.17,1.922]]
  spread(w.trim.group,'Kaalhave',f,44,0,17,6,beds)
  const hedge=shrubs(w.trim,f,87819)
  for(const [x,n] of beds){
    for(let i=0;i<17;i++)hedge.plant(x+(rng()-.5)*6.182,n+(rng()-.5)*2.71,.324+rng()*.46,.982)
    for(const s of sides)wood.box(brown,f,x,.098,n+s*1.55,7.368,.189,.07)
  }
  hedge.plant(68.352,6.41,2.134,2.461)
  hedge.plant(49.17,3.54,1.912,1.864)
  hedge.finish()
  laundry(w,f,60.111,6.344,3)
  laundry(w,f,54.837,2.223,0)
  set('washTub',63.332,5.17)
  set('pail',64.116,5.343)
  set('barrelBasket',62.457,5.636)
  set('case',55.91,1.471)
  onDuty(f.point(63.081,4.469),f.point(63.332,5.17),7,'stoop')
  onDuty(f.point(64.42,4.016),f.point(63.081,4.469),19,'watch')
}
