import {along,type Frame} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {raised,rod} from '../moulding'
import type {YardWork} from '../wing'
import {overheadGate} from '../world'
import {court} from './site'
import {clear,floor,gateway} from './roomsPlan'

const green=0x536257,lead=0x383630,wood=0x584330,bronze=0xad8240
const high=3.507

// Open both heavy leaves into the gate. The hinge straps, braces and
// diagonal weather boards are faced differently on the two sides.
export function openGate({body,trim}:YardWork,inside:Frame){
  const f=along(inside.point(0,clear-.699),inside.point(1,clear-.699))
  for(const s of sides){
    const hinge=f.point(s*(gateway-.041),.004)
    const door=along(hinge,f.point(s*(gateway+.274),-1.6))
    const half=gateway*.5
    body.wood.box(wood,door,half,high*.5+floor,0,gateway,high,.117)
    for(let i=0;i<10;i++){
      const u=(i+.5)*gateway/10
      body.wood.box(i%4===0?0x5d7065:green,door,u,high*.5+floor,-s*.074,gateway/10-.007,high,.041)
    }
    for(const z of [.076,gateway-.076]){
      body.wood.box(0x513b28,door,z,high*.5+floor,s*.079,.15,high,.089)
    }
    for(const j of [0,1,2]){
      const h=.244+j*1.567
      trim.wood.box(0x825c3b,door,half,h,s*.108,gateway-.221,.181,.119)
      trim.iron.box(lead,door,.517,h,-s*.108,1.122,.094,.042)
      body.iron.post(lead,hinge,h-.123,h+.168,.069,.069,8)
      for(let k=0;k<4;k++){
        const u=.163+k*.249
        rod(trim.iron,0x645344,door.pos(u,h,-s*.113),door.pos(u,h,-s*.144),.022,7)
      }
      if(j===2)continue
      rod(trim.wood,0x805b3b,door.pos(.148,h+.077,s*.095),door.pos(gateway-.148,h+1.501,s*.095),.084,4)
    }
    const u=gateway-.226
    raised(trim.iron,lead,door,u,1.348,s*.132,.099,.324,.04,.021)
    for(let j=0;j<2;j++)rod(trim.iron,bronze,door.pos(u,1.276+j*.168,s*.127),door.pos(u,1.276+j*.168,s*.267),.021,7)
    rod(trim.iron,bronze,door.pos(u,1.276,s*.267),door.pos(u,1.444,s*.267),.026,9)
  }
  overheadGate(court(f,-gateway,gateway,-1.7,.898),3.48)
}

export function closedGate({body,trim}:YardWork,f:Frame,n:number){
  const at=f.pos
  body.wood.box(0x332a1f,f,0,1.962,n,gateway*2,3.91,.132)
  for(const s of sides){
    for(let i=0;i<11;i++){
      const x=s*(i+.5)*gateway/11
      body.wood.box(0x685239,f,x,1.982,n+.064,gateway/11-.007,3.892,.042)
    }
    for(const h of [.295,1.923,3.677]){
      body.wood.box(green,f,s*gateway*.5,h,n+.125,gateway-.044,.211,.137)
      trim.iron.box(lead,f,s*(gateway-.633),h,n+.213,1.195,.078,.04)
    }
    for(const x of [.089,gateway-.087])body.wood.box(green,f,x*s,1.99,n+.12,.167,3.869,.182)
    for(let i=0;i<2;i++){
      const h=.381+1.72*i
      rod(trim.wood,0x5c6356,at(s*1.441,h,n+.149),at(s*.126,h+1.483,n+.149),.089,4)
    }
  }
  trim.iron.box(0x493630,f,0,1.42,n+.244,.685,.137,.064)
  const p=archFace(f,0,3.913,gateway,1.327)
  bead(body.stone,0xdacbb0,p,-.074,n-.036,.281,22)
}
