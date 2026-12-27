import {along,random,type Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {axis,bays,point,shelf} from './plan'
import {cabinet,dressing,longWall,rear,top} from './salon'
import type {Sculpture} from './sculpture'

const {sin,cos,PI}=Math
const walnut=0x613720,brass=0xc58b4c,gilt=0xe6bc78
const ribbon=0x9b4e43,linen=0xeedabc,moss=0x657d77
const hair=[0x4a2d24,0x985737,0xb98551,0x34221c,0x744431,0xd1a66e,0x574138]
const steel=0xaaa79c

// Hair is doubled over a collecting hook, tied near the head and left
// in separate switches. The colour and the fall can be compared at a glance.
function switches(b:Work,locks:Sculpture){
  const r=random(3174),f=longWall
  const hooks=[[1.426,1.805,2.104,2.984,3.376,3.728],[1.593,1.938,2.411,2.78,3.306,3.66]]
  for(const [row,positions] of hooks.entries()){
    const y=row?2.917:2.208
    for(const [i,u] of positions.entries()){
      const tone=hair[(i+3*row)%hair.length]
      const length=(row?.411:.493)+r()*(row?.158:.292)
      const n=.255,drift=.033*(r()-.5)
      const at=(t:number)=>f.pos(u,y+.041*cos(PI*t),.211+.047*sin(PI*t))
      for(let j=0;j<6;j++)rod(b.iron,brass,at(j/6),at((j+1)/6),.007,5)
      rod(b.iron,brass,at(.5),f.pos(u,y-.072,n),.008)
      for(const s of sides){
        const curve=(t:number)=>{
          const a=4.2*PI*t*s
          const plait=i===1||i===4
          const dx=plait?.017*cos(a):.013*sin(t*8+s)
          const dz=plait?.013*sin(a):.017*cos(t*5)
          return f.pos(u+s*(.014+dx)+drift*t,y-.066-(length+.029*s)*t,n+dz)
        }
        locks.lock(tone,curve,t=>.002+.025*(1-t**4),13,6)
      }
      b.wood.post((i+row)%3===1?moss:(i%2?ribbon:linen),f.point(u,n),y-.113,y-.084,.044,.042,10)
      b.iron.post(brass,f.point(u,n),y-.084,y-.072,.029,.015,8)
    }
  }
}

// A weft in progress. Strands wrap the three taut threads on a pair
// of turned posts and are progressively worked across the frame.
function frame(b:Work,hair:Sculpture){
  const f=along(point(4.036,3.552),point(4.036,4.109))
  const h=top+.468
  for(const s of sides){
    const p=f.point(.327*s,0)
    b.wood.post(walnut,p,top,top+.036,.076,.059,10)
    b.iron.post(brass,p,top+.036,top+.049,.055,.036,10)
    b.wood.post(0x9d6136,p,top+.049,h+.071,.032,.02,10)
    b.iron.post(brass,p,h+.069,h+.085,.028,.026,10)
    for(const dy of [-.032,0,.032]){
      rod(b.wood,walnut,f.pos(s*.327,h+dy,-.044),f.pos(s*.327,h+dy,.047),.01,6)
    }
  }
  for(const dy of [-.032,0,.032])rod(b.wood,linen,f.pos(-.327,h+dy,.022),f.pos(.327,h+dy,.022),.0025,4)
  for(let i=0;i<17;i++){
    const u=-.298+i*.019
    const len=.288+.031*sin(4.17*i)
    hair.lock(i%3?0x643624:0x734029,t=>f.pos(u+.008*sin(12*t+i*.34)*t,h+.029-t*len,
      .027+.019*sin(PI*t)+.002*cos(i+13*t)),t=>.002+.011*(1-t**4),8,5)
  }
}

function shears(b:Work,f:Frame,x:number,h:number,n:number){
  const p=(u:number,v:number,y=0)=>f.pos(x+u,h+y,n+v)
  for(const s of sides){
    const y=.004+s*.002
    const at=(i:number)=>p(-.066+.023*cos(i*PI/6),s*.022+.016*sin(i*PI/6),y)
    for(let i=0;i<12;i++)rod(b.iron,gilt,at(i),at(i+1),.003,5)
    rod(b.iron,brass,p(-.049,s*.018,y),p(.006,0,y),.005)
    b.iron.tri(steel,p(-.006,-.007,y),p(.124,-.026*s,y),p(.003,.007,y))
  }
  b.iron.post(brass,f.point(x,n),h,h+.011,.006,.007)
}

function powder(b:Work,f:Frame,x:number,y:number,n:number,tint:number,r=.062){
  const p=f.point(x,n)
  b.wood.post(tint,p,y,y+r*1.41,r*.863,r,12)
  b.iron.post(brass,p,y+r*1.41,y+r*1.52,r*1.046,r*1.046,12)
  b.wood.post(tint,p,y+r*1.52,y+r*1.708,r,r*.49,12)
  b.iron.post(brass,p,y+r*1.708,y+r*1.924,r*.124,r*.193,8)
}

function hatbox(b:Work,f:Frame,x:number,y:number,n:number,c:number,r:number,h:number){
  const p=f.point(x,n)
  b.wood.post(c,p,y,y+h-.033,r,r,16)
  b.wood.post(c,p,y+h-.035,y+h,r+.007,r+.007,16)
  b.iron.post(brass,p,y+h-.035,y+h-.027,r+.009,r+.009,16)
  b.wood.box(linen,f,x,y+h*.46,n+r,.129,.058,.006)
  b.wood.box(walnut,f,x,y+h*.46,n+r+.004,.059,.009,.003)
}

function supplies(b:Work){
  const {h}=cabinet
  hatbox(b,rear,1.673,h,.279,ribbon,.182,.218)
  hatbox(b,rear,1.693,h+.218,.282,moss,.169,.169)
  hatbox(b,rear,2.166,h,.276,0xb88552,.186,.281)
  hatbox(b,rear,3.012,h+.475,.304,linen,.17,.164)
  hatbox(b,rear,3.009,h+.639,.3,ribbon,.161,.191)
  hatbox(b,rear,3.443,h+.475,.291,moss,.148,.246)
  hatbox(b,rear,4.141,h+1.042,.292,0xc1894f,.179,.249)
  hatbox(b,rear,4.583,h+1.042,.289,0x44655e,.171,.196)
  hatbox(b,rear,4.597,h+1.238,.288,0xa76648,.164,.228)
  const put=dress(rear)
  put('wicker',3.064,h,.297,.068,1.058)
  put('basket',3.498,h,.313,-.287,.902)
  put('basket',2.147,h+.475,.268,.227,1.311)
  put('pitcher',4.052,h+.475,.318,.437,1.263)
  put('bowl',4.491,h+.475,.307,-.116,1.127)
  put('volumes',1.928,h+1.042,.296,-.043,1.481)
  put('wicker',3.157,h+1.042,.29,-.018,1.034)
  for(let i=0;i<4;i++){
    const u=3.968+.253*i
    put('flagon',u,h,.253,.83*i,1+.07*cos(i))
    powder(b,rear,u-.031,h,.392,i%2?linen:ribbon,.067)
  }
  powder(b,rear,1.567,h+.475,.31,moss,.106)
  const side=dress(longWall)
  side('basket',3.48,h-.112,.212,.117,1.135)
  side('decanter',1.459,h-.112,.253,.3)
  side('coffeeCup',1.693,h-.112,.307,.69)
}

export function fittings(b:Work,locks:Sculpture){
  supplies(b)
  switches(b,locks)
  frame(b,locks)
  const put=dress(axis)
  put('ledger',3.986,top,-4.336,-.079,1.017)
  put('inkstand',3.785,top,-4.612,.1,.79)
  put('bell',4.258,top,-4.577,-.36,1.068)
  put('saucers',3.846,top,-1.319,-.286,.869)
  put('coffeeCup',3.938,top,-1.577,.347,.878)
  put('wicker',2.833,top-.005,-4.478,-.028,.879)
  put('basket',1.895,top-.005,-4.457,.113,.841)
  shears(b,axis,4.109,top+.001,-1.933)
  powder(b,axis,4.203,top,-1.244,ribbon,.101)
  powder(b,axis,4.192,top,-1.499,linen,.079)
  powder(b,axis,3.764,top,-1.846,moss,.068)
  const {x,h}=dressing
  const console=dress(rear)
  console('bowl',x+.019,h,.334,.032,1.316)
  console('ewer',x-.479,h,.309,-.636,1.427)
  console('flagon',x-.837,h,.241,-.912,.924)
  console('decanter',x+.817,h,.253,.135,.783)
  powder(b,rear,x+.487,h,.233,moss,.107)
  powder(b,rear,x+.674,h,.401,linen,.073)
  powder(b,rear,x+.939,h,.382,ribbon,.082)
  shears(b,rear,x-.79,h+.001,.439)
  // The visiting customer can reach the ribbon boxes from the inside.
  for(let i=0;i<3;i++)powder(b,axis,bays[1]+.58+i*.179,shelf,-.803,[ribbon,linen,moss][i],.074)
}
