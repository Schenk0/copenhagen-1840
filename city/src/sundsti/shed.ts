import {turn} from '../faelled/site'
import {floor,iron,oak,split,tar,type Yard} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {rafters,shed} from './site'

const {PI}=Math
const shades=[0x67554a,0x765d4c,0x846d57,0x776659,0x62544b,0x705543]

// The high side of the lean-to is open to the yard. Gaps above the
// bench on the opposite wall bring in air and a strip of morning sun.
export function shelter(yard:Yard){
  const {body,trim}=yard,p=shed.pos,r=random(984112)
  function boards(f:Frame,left:number,right:number,low:number,high:(u:number)=>number){
    const count=Math.ceil((right-left)/.214),pitch=(right-left)/count
    for(let i=0;i<count;i++){
      const u=left+pitch*(i+.5),end=high(u),tone=shades[Math.floor(r()*6)]
      body.wood.box(tone,f,u,(end+low)*.5,0,pitch-.011,end-low,.054)
      if(i)trim.wood.box(i%3?0x8c7861:0x735f4d,f,u-pitch*.5,(end+low)*.5,.04,.034,end-low,.029)
    }
  }
  boards(shed,-2.974,2.974,.122,x=>rafters(x)+.155)
  const back=turn(shed,0,-7.71,PI)
  // Leave the upper part of the end bay open above a low timber rail.
  // In the morning the opening admits sunlight onto the milk pans.
  boards(back,-2.974,-.565,.12,()=>.973)
  body.wood.box(split,back,-1.769,.987,-.024,2.411,.118,.218)
  body.wood.box(oak,back,-1.769,1.647,-.112,2.411,.091,.088)
  boards(back,2.429,2.974,.254,x=>rafters(-x)+.157)
  const left=turn(shed,-2.975,0,PI/2)
  const right=turn(shed,2.975,0,-PI/2)
  const hi=rafters(-2.975),lo=rafters(2.975)
  boards(left,-7.71,-6.122,.194,()=>hi+.113)
  boards(left,-2.018,0,.194,()=>hi+.113)
  boards(right,0,7.71,.074,()=>1.413)
  boards(right,0,7.71,2.098,()=>lo+.196)
  boards(right,0,2.258,1.413,()=>2.098)
  boards(right,5.584,7.71,1.413,()=>2.098)
  for(const z of [1.409,2.102])body.wood.box(oak,right,3.911,z,-.038,3.576,.087,.213)
  for(let i=0;i<=12;i++){
    const u=2.257+i*.277
    body.wood.box(i%4?split:oak,right,u,1.758,0,i%4?.034:.099,.682,.051)
  }
  for(const n of [-7.59,-6.178,-1.972,-.116]){
    for(const s of sides){
      const x=s*2.849,t=rafters(x)
      body.wood.box(tar,shed,x,(t+.087)/2,n,.184,t-.087,.187)
      const dx=x-.841*s
      beam(body.wood,oak,p(x,t-.781,n),p(dx,rafters(dx)+.083,n),.143,.127)
    }
    beam(body.wood,oak,p(-3.294,hi+.194,n),p(3.296,lo-.002,n),.149,.194)
  }
  for(const s of sides){
    const x=2.842*s
    body.wood.box(tar,shed,x,rafters(x)+.086,-3.855,.172,.177,8.35)
    body.wood.box(oak,shed,3.252*s,rafters(3.252*s)+.224,-3.855,.131,.224,8.524)
  }
  for(const n of [-8.061,.351])beam(body.wood,oak,p(-3.312,hi+.281,n),p(3.312,lo+.093,n),.103,.224)
  // Two overlapping courses of boards run with the fall of the roof.
  for(let j=0;j<35;j++){
    const n=.331-j*.246,c=shades[j%6]
    beam(body.wood,c,p(-3.3,hi+.343,n),p(3.3,lo+.138,n),.258,.088,0)
    beam(trim.wood,tar,p(-3.309,hi+.404,n-.123),p(3.309,lo+.192,n-.123),.047,.042,0)
  }
  for(const x of [-2.434,.564]){
    const h=rafters(x)
    body.wood.box(oak,shed,x,(h+.161)/2,-7.6,.165,h-.161,.205)
    for(const y of [.694,2.223])trim.iron.box(iron,shed,x,y,-7.728,.067,.167,.089)
  }
  for(const y of [.544,2.318])body.wood.box(tar,shed,0,y,-.111,5.94,.131,.154)
  bench(yard)
}

function bench({body,trim}:Yard){
  const right=turn(shed,2.173,-5.626,Math.PI/2)
  const top=1.071
  for(const s of sides){
    for(const n of [-.277,.277]){
      body.wood.box(oak,right,s*1.584,.602,n,.125,.887,.127)
      body.wood.box(oak,right,0,.466,n,3.214,.107,.079)
    }
    body.wood.box(split,right,0,top-.038,s*.211,3.689,.076,.417)
  }
  const put=dress(right)
  for(const [i,x]of [-1.311,-.642,.037].entries()){
    const n=.052-.088*i
    turnings(trim.wood,i===0?0x975536:0xb0754d,right,x,n,[
      [top,.186],[top+.104,.244],[top+.126,.261],[top+.132,.247],[top+.106,.233],
      [top+.014,.181],[top+.014,0]
    ],16)
    if(i===2)continue
    turnings(trim.get('chips'),0xf2e5b7,right,x,n,[[top+.084,0],[top+.084,.221]],16)
  }
  put('utensils',1.112,top,.048,.042,.874)
  put('pail',.632,floor(right,.632,.433),.433,.255,1.13)
  put('tub',-.782,floor(right,-.782,.454),.454,.088)
  // The head and curved teeth of a hay rake against the tarred rail.
  const p=shed.pos
  for(const [x,h]of [[-.539,1.944],[.343,1.672]]){
    const z=floor(shed,x,-.561)
    rod(body.wood,split,p(x,z,-.579),p(x+.388,z+h,-.201),.024)
    trim.wood.box(oak,shed,x,z+.061,-.591,.625,.067,.056)
    for(let j=-4;j<=4;j++)rod(trim.wood,split,p(x+j*.068,z+.074,-.587),p(x+j*.068,z+.143,-.741),.012,5)
  }
  const store=dress(shed)
  for(const [x,n]of [[1.229,-.593],[2.116,-.587]])store('cask',x,floor(shed,x,n),n,x,.9)
}
