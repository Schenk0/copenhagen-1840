import {Group} from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {dist,random,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {bench} from '../nikolaj/station'
import {passenger} from '../nyhavn/ferryman'
import {rectangle,stand} from '../placement'
import {skiff} from '../udenfor/strand'
import {prop} from '../world'
import {coast,shore} from './site'

const {sin,cos,PI}=Math

function flagRush(w:Work){
  const r=random(31925),p=coast.pos
  for(let i=0;i<82;i++){
    const x=12+2.557*i+1.681*r()
    if(x>118&&x<154)continue
    for(let k=0;k<11;k++){
      const u=x+3*r(),n=.343+1.925*r(),h=.313+.827*r()
      leafy(w,coast,u,n,0,.873*r()+.54,h,k%2?0xcad892:0x9ca965)
      if(k<7)continue
      const t=p(u+.123,h+.171,n-.14)
      rod(w.wood,0x897644,p(u,0,n),t,.014,4)
      rod(w.wood,0x765034,t,p(u+.149,h+.313,n-.17),.025,5)
    }
  }
  finishDomestic(w)
}

function party(w:Work){
  const put=dress(coast),set=stand(coast)
  const cloth=new MarketCloth()
  cloth.patch(16,12,3.376,{field:0xc2b598,trim:0x354868,braid:2},(u,v)=>{
    const x=(u-.5)*3.376,n=(v-.5)*2.16
    return {p:coast.pos(139.741+x+.3*n,.039+.011*cos(24*u)*sin(21*v),3.512+n-.3*x),
      grain:[u*3.376,v*2.16],hem:2.16*v,slack:0}
  })
  cloth.mesh(w.group)
  put('hamper',140.171,.051,3.417,.28)
  put('rye',139.643,.055,3.959,.13)
  put('board',139.107,.046,3.315,-.6)
  put('cheese',139.219,.08,3.26,-.127)
  put('flagon',138.784,.046,3.59)
  prop(rectangle(coast,139.643,3.614,1.862,1.019,-.24))
  set('basket',142.036,3.383,.274)
  set('stool',141.547,4.282,1.316)
  onDuty(shore(141.547,4.282),shore(138.24,2.074),5,'sell')
  onDuty(shore(138.331,4.883),shore(139.07,3.739),8,'stoop')
  onDuty(shore(138.345,1.101),shore(144.969,-4.271),19,'greet')
  onDuty(shore(136.883,2.857),shore(138.534,.875),10,'watch')
  bench(w,coast,121,3.861,.006,2.471,0x557064)
  prop(rectangle(coast,121,3.861,2.467,.479))
  onDuty(shore(121.442,3.861),shore(122.035,.868),7,'sell')
  onDuty(shore(120.569,3.861),shore(121.432,2.192),2,'sell')
  onDuty(shore(122.788,2.883),shore(121.199,3.764),14,'talk')
  const loop:P[]=[[58,8.751],[88,8.206],[130,9.315],[178,7.364],[209,7.765],[217,5.13],
    [211,3.67],[187,3.221],[165,7.386],[139,11.254],[113,10.427],[87,9.732],[62,10.436],[53,12.611]]
  promenade(loop.map(([x,n])=>shore(x,n)),296,[
    {at:18,clothes:[3]},{at:79,clothes:[7,2],pause:[100,5]},
    {at:162,clothes:[6]},{at:207,clothes:[14,8],pause:[223,12]},{at:261,clothes:[4]}
  ])
}

// The two half-circuits pass in opposite directions, turning far out
// beyond the ends of the bank. The sail follows the boat's heading.
export function strand(parent:Group){
  const work=new Work()
  flagRush(work)
  party(work)
  work.finish(parent,'Ved Vænget',shore(130,3),236)
  const boats=[0,1,1].map((kind,i)=>{
    const boat=skiff(kind)
    boat.userData.moving=true
    const seat=new Group()
    seat.position.set(.785,-.069,0)
    boat.add(seat)
    const sit=passenger(seat,i===1?4:3,true,2+i)
    parent.add(boat)
    return {boat,sit,i}
  })
  const course=-Math.atan2(coast.dz,coast.dx)
  return (time:number,p:P)=>{
    for(const {boat,sit,i} of boats){
      const t=time+9.77*i
      const a=PI*.021-.0118*time+(i-1)*1.153
      const u=i?154+177*sin(a):108.122
      const n=i?-59-18*(i-1)+31*cos(a):-6.127
      const [x,z]=shore(u,n)
      const d=dist([x,z],p)
      boat.visible=d<273
      if(!boat.visible)continue
      const yaw=i?Math.atan2(-31*sin(a),-177*cos(a)):.071
      boat.position.set(x,waterline+.041*sin(t*1.41),z)
      boat.rotation.set(.041*sin(t*1.12),course+yaw,.021*cos(t*1.67),'YXZ')
      sit(t,d)
    }
  }
}
