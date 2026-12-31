import {barrow} from '../carts'
import {line,pt,yard as f} from '../gammelholm/layout'
import {contact,iron,oak,tar} from '../gammelholm/timber'
import {dist,random,type Frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {runoff} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'

// Low, weathered boards enclose the slaking yard but leave both
// the limehouse gable and a cart entrance open towards the basin.
const walls=[
  [26.922,-56.661,26.922,-46.232],
  [26.922,-46.232,39.027,-46.232],
  [39.027,-46.232,39.027,-51.846],
  [39.027,-58.63,39.027,-62.799]
].map(([x,n,u,v])=>({f:line(x,n,u,v),w:dist([x,n],[u,v])}))
const lime=0xeeddbb,edge=0xd4bea1

function hurdle({body,trim}:YardWork,f:Frame,w:number,id:number){
  const rand=random(587212+id*173)
  const n=Math.ceil(w/2.479),bay=w/n
  const p=f.pos
  const h=id===3?1.147:id===2?1.334:1.757
  const wood=[0x6b5140,0x775942,0x705038,0x845d43,0x856445,0x675341]
  for(let i=0;i<=n;i++){
    const x=i*bay
    const cap=h+.193+.043*rand()
    if(i>0||id===0||id===3){
      body.wood.box(tar,f,x,cap*.5,0,.172,cap,.179)
      trim.iron.box(iron,f,x,cap-.12,0,.189,.064,.186)
    }
    if(i===n)continue
    for(const y of [.29,h-.223])
      body.wood.box(oak,f,x+bay/2,y,0,bay,.115,.129)
    const s=i%2?1:-1
    beam(body.wood,0x855c38,p(x+.094,s>0?.346:h-.298,-.089),
      p(x+bay-.081,s>0?h-.298:.346,-.089),.078,.123,.009)
    const count=Math.ceil(bay/.204)
    for(let j=0;j<count;j++){
      const u=x+bay*(j+.5)/count
      const top=h+.077*rand()-.044
      const c=wood[Math.floor(rand()*wood.length)]
      body.wood.box(c,f,u,top*.5+.039,.094,bay/count-.024,top-.069,.054)
      if((j+id)%4===1)trim.wood.box(0x9b8064,f,u,top+.001,.094,bay/count-.025,.009,.054)
    }
  }
  prop(rectangle(f,w/2,.016,w+.161,.289))
  contact(f,w/2,0,w,.331)
}

// The plank box drains through a chute into a masonry settling pit.
// A thicker crust of lime clings to the boards at the rim.
function pits({body,trim}:YardWork){
  const rand=random(8283)
  const x=32.136,n=-51.412
  const w=4.376,d=2.416
  const p=(u:number,h:number,v:number)=>f.pos(x+u,h,n+v)
  body.stone.box(0x88755e,f,x,.089,n,w+.387,.216,d+.334)
  for(const s of sides){
    for(let i=0;i<4;i++){
      const h=.294+.178*i,t=i>2?0xa4896b:i===0?0x69543c:oak
      body.wood.box(t,f,x,h,n+s*d*.5,w+.084,.172,.088)
      body.wood.box(t,f,x+s*w*.5,h,n,.099,.172,d-.044)
    }
    for(const u of [-2.083,-.93,.958,2.079]){
      const at=f.point(x+u,n+s*(d*.5+.101))
      body.wood.post(tar,at,.017,1.001,.076,.071,7)
      trim.iron.post(iron,at,.862,.914,.079,.077,7)
    }
    for(const v of [-1.12,1.103]){
      const at=f.point(x+s*(w*.5+.097),n+v)
      body.wood.post(tar,at,.017,.962,.072,.062,8)
    }
  }
  for(const [a,d0] of [[-2.139,-.636],[-.406,2.181]]){
    const u=(a+d0)/2
    body.wood.box(edge,f,x+u,.922,n-1.216,d0-a,.048,.118)
  }
  const pt=(i:number,j:number):V=>{
    const u=i/12,v=j/9
    const high=.782+.031*Math.sin(u*19.31+v*6.28)+.023*Math.cos(v*16.19+u*5.313)
    const crust=Math.max(Math.abs(u-.5),Math.abs(v-.5))
    return p((u-.5)*(w-.065),high+.118*(2*crust)**6,(v-.5)*(d-.053))
  }
  for(let i=0;i<12;i++)for(let j=0;j<9;j++)
    body.stone.quad(rand()>.26?lime:0xe6d6b3,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1))
  prop(rectangle(f,x,n,w+.397,d+.389))
  contact(f,x,n,w+.461,d+.496)
  const low=n-2.877
  body.stone.box(0xb1a082,f,x-.516,.222,low,3.407,.477,2.162)
  body.stone.box(0xebe0cb,f,x-.516,.477,low,3.323,.055,2.116)
  for(const s of sides){
    body.stone.box(edge,f,x-.516,.498,low+.992*s,3.459,.249,.215)
    body.stone.box(edge,f,x-.516+1.619*s,.498,low,.225,.249,2.036)
  }
  for(const s of sides)beam(trim.wood,oak,p(-.497+s*.132,.923,-1.238),p(-.497+s*.132,.549,-2.309),.048,.136)
  beam(body.wood,0x9a8160,p(-.497,.864,-1.238),p(-.497,.477,-2.309),.273,.041)
  prop(rectangle(f,x-.516,low,3.497,2.231))
  contact(f,x-.516,low,3.567,2.31)
  runoff([f.point(x+2.28,n-.86),f.point(x+2.914,n-1.144),f.point(x+3.492,n-1.141)])
  runoff([f.point(x-1.81,low-1.06),f.point(x-2.15,low-1.5),f.point(x-2.04,low-2.09)])
}

function heap({body}:YardWork){
  const rand=random(92392)
  const x=37.056,n=-49.235
  const b=body.stone
  const rings:V[][]=[]
  const cuts=19
  for(let j=0;j<6;j++){
    const r=1-j*.172
    const ring:V[]=[]
    for(let k=0;k<cuts;k++){
      const a=k*2*Math.PI/cuts
      const d=r*(.88+.187*rand())
      const h=j===0?-.045:j*.287+.252*rand()
      ring.push(f.pos(x+1.423*d*Math.cos(a)-j*.042,h,n+2.041*d*Math.sin(a)))
    }
    rings.push(ring)
  }
  const chips=[0xdac5a5,0xe6d4ad,0xc0ad95,0xdfd5c3,0xe0cebb]
  for(let j=1;j<6;j++)for(let k=0;k<cuts;k++){
    const next=(k+1)%cuts,h=rings[j],l=rings[j-1]
    b.tri(chips[Math.floor(rand()*5)],l[k],h[k],h[next])
    b.tri(chips[Math.floor(rand()*5)],l[k],h[next],l[next])
    if(j===5)b.tri(lime,h[k],h[next],f.pos(x-.211,1.663,n))
  }
  for(let j=0;j<44;j++){
    const [u,y,v]=rings[1+j%4][11*j%cuts]
    const r=.096+.138*rand()
    const peak:V=[u,y+r*.721,v]
    const c=chips[j%chips.length]
    for(let k=0;k<5;k++){
      const at=(a:number):V=>[u+r*Math.sin(a),y-r*.941,v+r*.94*Math.cos(a)]
      b.tri(c,at(k*1.257),peak,at((k+1)*1.257))
    }
  }
  prop(rectangle(f,x,n,2.861,4.211))
  contact(f,x,n,3.268,4.527)
}

export function limeYard(w:YardWork){
  walls.forEach(({f,w:width},i)=>hurdle(w,f,width,i))
  pits(w)
  heap(w)
  const cart=line(29.041,-48.196,34.522,-48.071)
  barrow(cart.point(0,0),Math.atan2(cart.dz,cart.dx),'empty')
  for(let i=0;i<4;i++)dress(cart)('sack',-.784+.472*i,.717,i%2?.146:-.163,i*.76,1.16)
  const set=stand(f)
  set('waterPail',35.628,-52.553,.293)
  set('washTub',36.719,-53.668,-.287,1.123)
  set('sack',34.628,-55.239,-1.233,1.117)
  set('sack',34.941,-55.53,-.093)
  onDuty(pt(34.85,-51.281),pt(33.443,-51.311),1,'brew')
  onDuty(pt(33.309,-56.338),pt(32.873,-55.117),3,'stoop')
  onDuty(pt(37.819,-53.071),pt(36.719,-53.668),11,'browse')
}
