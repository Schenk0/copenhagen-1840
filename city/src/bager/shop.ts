import {hearthLight} from '../embers'
import type {Group} from 'three'
import {Work,arch,archFace,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {random,along,Batch} from '../geometry'
import {panelling,room,storefront} from '../openShop'
import {faber} from '../shopfront'
import {counter,partition,rack,hearth,windowShelf} from './plan'

const {f,w,pt,ceiling,floor,depth,thickness}=faber
const {pos}=f
const oak=0xa77849,walnut=0x613f29,sage=0x799081,baltic=0x465f51,ivory=0xeeddb7

function archway(work:Work){
  const n=partition,x=hearth.x,d=.266
  const rx=1.177,ry=.77,h=floor+2.185
  const at=archFace(f,x,h,rx,ry),lime=work.get('whitewash')
  for(const [l,r] of [[.12,x-rx],[x+rx,w-.12]])
    lime.box(0xf5ddb7,f,(l+r)/2,(ceiling+floor)/2,n,r-l,ceiling-floor,d)
  // Carry plaster to the arch on both sides, leaving an open sight line
  // from the street steps through the shop to the centre of the hearth.
  for(let i=0;i<24;i++){
    const a=i/24*Math.PI,b=(i+1)/24*Math.PI
    for(const s of sides){
      const offset=n+s*d/2
      lime.quad(0xf0e3c2,at(a,0,offset),at(b,0,offset),pos(x+rx*Math.cos(b),ceiling,offset),pos(x+rx*Math.cos(a),ceiling,offset))
    }
    lime.quad(0xdac6a0,at(a,0,n-d/2),at(a,0,n+d/2),at(b,0,n+d/2),at(b,0,n-d/2))
  }
  for(const side of sides){
    const u=x+side*(rx+.074)
    work.wood.box(sage,f,u,(h+floor)/2,n,.157,h-floor,d+.146)
    work.wood.box(baltic,f,u,h-.04,n,.217,.092,d+.206)
    work.wood.box(baltic,f,u,floor+.112,n,.2,.224,d+.177)
  }
  arch(work.wood,sage,at,0,.135,n+d/2,.055,13,1)
  arch(work.wood,baltic,at,.117,.037,n+d/2,.073,13,1)
  for(const u of [.292,w-.292]){
    for(const m of [-1.257,-3.912,partition,-7.856]){
      work.wood.box(walnut,f,u,ceiling-.273,m,.132,.467,.182)
    }
  }
  for(let i=0;i<7;i++){
    const m=-.614-i*1.215
    work.wood.box(i%3?0x876241:0x725135,f,w/2,ceiling-.097,m,w-.241,.221,.173)
    for(const side of sides){
      const u=w/2+side*(w/2-.397)
      work.wood.box(walnut,f,u,ceiling-.225,m,.416,.117,.218)
      work.wood.box(0x765034,f,u-.057*side,ceiling-.188,m,.479,.054,.236)
    }
  }
}

function counterwork(work:Work){
  const {wood,iron}=work
  const {l,r,n,depth:d,top}=counter,span=r-l
  const front=n+d*.5
  const centre=(l+r)/2
  wood.box(0x53432c,f,centre,(top+floor)/2,n,span-.086,top-floor-.058,d-.092)
  const panel=(a:number,b:number)=>{
    const x=(a+b)*.5
    raised(wood,0x806248,f,x,floor+.418,front-.05,b-a-.035,.576,.068,.018)
    raised(wood,0xb3875c,f,x,floor+.418,front+.011,b-a-.087,.515,.026,.014)
    raised(wood,0x765537,f,x,floor+.418,front+.035,b-a-.113,.494,.015,.006)
    raised(wood,0x90623a,f,x,floor+.418,front+.045,b-a-.184,.436,.027,.02)
  }
  for(let i=0;i<7;i++)panel(l+i*span/7,l+(i+1)*span/7)
  for(let i=0;i<3;i++){
    wood.box([0xc29161,0xb98251,0xcfa373][i],f,centre,top-.038,n+(i-1)*d/3,span+.106,.076,d/3-.003)
  }
  course(wood,oak,f,l-.033,r+.033,top,[[-.183,front-.056],[-.148,front+.011],[-.128,front+.011],[-.075,front+.044],[-.067,front+.044],[-.067,front-.066]])
  wood.box(walnut,f,centre,floor+.062,front,span,.124,.156)
  wood.box(0x4c311f,f,l+.039,floor+.407,n,.092,.82,d)
  for(const i of [0,2,4,6,7]){
    const x=l+span*i/7
    wood.box(0x6a462c,f,x,floor+.4,front+.032,.076,.78,.073)
    iron.box(0x92612f,f,x,floor+.737,front+.067,.052,.04,.019)
  }
}

export const rackHeights=[1.54,1.917,2.273,2.662,3.073]
export const displayHeight=1.79
function cupboards(work:Work){
  const {wood,iron}=work,{l,r,front}=rack
  const span=r-l,centre=(l+r)/2
  wood.box(0x513826,f,centre,2.084,partition+.162,span,2.91,.068)
  for(let i=0;i<26;i++){
    wood.box(i%3?0x835a35:0x916a45,f,l+span*(i+.5)/26,2.416,partition+.213,span/26-.008,1.911,.054)
  }
  wood.box(baltic,f,centre,floor+.47,front-.196,span,.94,.356)
  for(const h of rackHeights){
    wood.box(oak,f,centre,h-.022,front-.141,span,.044,.367)
    wood.box(walnut,f,centre,h-.033,front+.038,span,.061,.055)
  }
  for(let i=0;i<=3;i++){
    const x=l+span*i/3
    wood.box(walnut,f,x,2.062,front-.141,.079,2.946,.377)
    wood.box(sage,f,x,2.062,front+.043,.105,2.946,.062)
    wood.box(baltic,f,x,3.328,front+.059,.167,.092,.097)
    if(i===3)continue
    for(const a of [.25,.75]){
      const u=x+span*a/3
      raised(wood,sage,f,u,1.037,front-.033,span/6-.116,.754,.06,.02)
      iron.post(0xd1a045,pt(u,front+.057),1.283,1.321,.026)
    }
  }
  wood.box(baltic,f,centre,3.437,front-.111,span+.343,.179,.551)
  course(wood,sage,f,l-.211,r+.211,3.524,[[-.164,front+.105],[-.148,front+.183],[-.113,front+.172],[-.06,front+.221],[-.021,front+.203],[0,front+.248],[.031,front+.25],[.031,front-.292]])
  for(const u of windowShelf){
    wood.box(0x695038,f,u,floor+.528,-.407,1.591,1.046,.23)
    for(const h of [displayHeight,displayHeight+.442]){
      wood.box(oak,f,u,h-.023,-.113,1.421,.046,.733)
      wood.box(walnut,f,u,h-.011,.237,1.408,.049,.033)
      for(const side of sides){
        const x=u+side*.658
        rod(wood,oak,pos(x,h-.32,-.311),pos(x,h-.041,.071),.026)
      }
    }
    wood.box(baltic,f,u,1.126,-.486,1.626,.944,.099)
    const inside=along(pt(u,-.542),pt(u-1,-.542))
    for(const i of [-1,1])raised(wood,sage,inside,.393*i,1.118,0,.704,.726,.052,.014)
  }
}

function oven(work:Work){
  const {wood,iron}=work,brick=work.get('red'),lime=work.get('whitewash')
  const {x,n,y}=hearth
  const w=3.331,r=.631,spring=y+.281,ry=.27
  const dark=0x3c2f25
  const rng=random(2732)
  brick.box(0xc89368,f,x,(floor+y)/2,n-.38,w,y-floor,.782)
  brick.box(0x642e1c,f,x,spring,-8.076,w,1.282,.12)
  const opening=archFace(f,x,spring,r,ry)
  for(const side of sides){
    brick.box(0xd49176,f,x+side*(w/2+r)/2,spring-.043,n-.352,w/2-r,.763,.712)
    brick.box(0x984528,f,x+side*(r+.09),y+.136,n,.181,.306,.144)
  }
  arch(work.stone,0x85432e,opening,0,.191,n-.688,.773,13,1)
  arch(iron,dark,opening,-.018,.027,n-.068,.164,11,1)
  lime.box(0xe4c598,f,x,(ceiling+spring+ry)/2,n-.337,w,ceiling-spring-ry,.68)
  for(let i=0;i<18;i++){
    const a=i*Math.PI/18,b=(i+1)*Math.PI/18
    brick.quad(0xc8916b,opening(a,.086,n+.011),opening(b,.086,n+.011),pos(x+(r+.086)*Math.cos(b),spring+ry+.151,n+.011),pos(x+(r+.086)*Math.cos(a),spring+ry+.151,n+.011))
  }
  const sill=y-.071
  work.stone.box(0x837060,f,x,sill,n+.07,w+.083,.135,.55)
  work.stone.box(0x78594a,f,x,y-.166,n+.016,w+.019,.057,.408)
  const mantel=spring+.581
  lime.box(0xe4c598,f,x,mantel+.238,n,w+.042,.36,.474)
  const hood=work.stone
  hood.box(0x735139,f,x,mantel,n+.027,w+.167,.142,.536)
  hood.box(0xab8865,f,x,mantel+.064,n+.031,w+.113,.076,.558)
  course(lime,0xb89c79,f,x-w/2,x+w/2,mantel,[[.341,n+.251],[1.054,n+.046],[1.185,n+.046],[1.185,n-.018]])
  // A thin bed of banked coals under ash. Keep most of the opening dark.
  const heat=new Batch()
  for(let i=0;i<257;i++){
    const u=x+(rng()-.5)*1.091,z=n-.193-rng()*.485
    const radius=.012+.038*rng(),v=y+.033+.035*rng()+.021*Math.cos(4*(u-x))
    const tone=rng()<.362&&z<n-.251?(rng()<.34?0xe27724:0xb3421f):rng()<.5?0x4f4a40:0x382e28
    const rim=Array.from({length:6},(_,k)=>{
      const r=radius*(.68+.54*rng()),a=k*Math.PI/3
      return pos(u+r*Math.sin(a),v+radius*(rng()-.5),z+r*Math.cos(a))
    })
    for(let k=0;k<6;k++){
      const after=rim[(k+1)%6]
      heat.tri(tone,rim[k],pos(u,v+radius*.46,z),after)
      heat.tri(tone,rim[k],after,pos(u,y,z))
    }
  }
  heat.mesh(work.group,hearthLight(pos(x,y+.194,n-.301),.294))
  // Iron shutters folded back clear of the peel.
  for(const s of sides){
    const u=x+s*(r+.327)
    iron.box(0x463c32,f,u,y+.211,n+.119,.564,.394,.033)
    for(const dy of [.088,.346]){
      iron.box(0x362b21,f,u,y+dy,n+.155,.578,.045,.02)
      for(let j=-1;j<2;j++)iron.post(0x816341,pt(u+j*.223,n+.173),y+dy-.012,y+dy+.012,.013)
    }
    const latch=u+.197*s
    iron.box(0x9e6d3e,f,latch,y+.216,n+.188,.027,.175,.038)
    iron.box(0x503b28,f,u-.274*s,y+.213,n+.13,.054,.516,.057)
  }
  // Firewood stacked below the stone side shelf.
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const u=x+1.106+.112*j,v=floor+.082+i*.129
    rod(wood,i%2?oak:0x784934,pos(u,v,n-.011),pos(u+rng()*.084,v,n+.22+rng()*.061),.073,6)
  }
}

export function bakeryRoom(group:Group){
  const body=new Work()
  room(body,faber,0xffefd7,0xf5d2ab)
  storefront(body,faber,0x415039,ivory,[1,2])
  const l=thickness,r=w-l
  panelling(body,pt(l,-.366),pt(l,partition),floor,1.037,sage,baltic)
  panelling(body,pt(r,partition),pt(r,-.366),floor,1.037,sage,baltic)
  panelling(body,pt(r,-depth),pt(r,-5.117),floor,.931,oak,walnut)
  archway(body)
  counterwork(body)
  cupboards(body)
  oven(body)
  body.finish(group,'Fabers Brødbageri',faber.centre,96)
}
