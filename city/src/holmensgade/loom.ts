import {along,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {floor,frame,point,pos} from './plan'

export const oak=0x875238,walnut=0x5c3726,brass=0xc39852,iron=0x3e4140,bright=0x938e7f
const f=along(point(frame.x,frame.d),point(frame.x-1,frame.d))
const p=(x:number,y:number,z:number):V=>pos(frame.x-x,floor+y,frame.d-z)
const {PI,sin,cos}=Math

function base({body,trim}:YardWork){
  const w=body.wood
  const block=(c:number,x:number,h:number,z:number,l:number,y:number,d:number)=>w.box(c,f,x,floor+h,-z,l,y,d)
  // Fit the stool close to the rails. The three treadles run back under
  // the seat, sharing the same pivot across the lower stretcher.
  for(const s of sides){
    for(const z of [-.169,.138]){
      beam(w,oak,p(s*.233,.016,z),p(s*.196,.471,z),.064,.065,.008)
    }
    block(walnut,s*.201,.396,-.015,.064,.111,.361)
    block(oak,s*.489,.233,.569,.097,.117,1.121)
    block(walnut,s*.489,.171,.143,.097,.342,.109)
    for(const z of [.411,1.046]){
      block(oak,s*.489,.407,z,.103,.814,.11)
      for(const y of [.041,.691]){
        block(walnut,s*.489,y,z,.117,.072,.126)
      }
      rod(trim.iron,iron,p(s*.526,.771,z),p(s*.556,.771,z),.026,7)
    }
    beam(w,0x72442c,p(s*.489,.275,.446),p(s*.489,.742,1.013),.079,.083,.01)
    block(walnut,s*.489,.784,.708,.128,.145,.883)
    for(const v of [.059,.621,.759,.942])block(oak,s*.489,.251,v,.113,.071,.089)
    for(const z of [.538,1.014]){
      block(oak,s*.436,1.069,z,.067,.516,.072)
      block(walnut,s*.436,.889,z,.094,.075,.105)
      const foot=f.point(s*.436,-z)
      trim.iron.post(brass,foot,floor+1.285,floor+1.348,.045,.045,10)
      trim.iron.post(iron,foot,floor+1.343,floor+1.414,.024,.017,8)
    }
    block(oak,s*.436,1.277,.766,.091,.087,.601)
    block(walnut,s*.436,1.224,.766,.062,.032,.583)
    rod(trim.iron,brass,p(s*.426,1.125,.52),p(s*.426,1.125,1.057),.016,7)
    rod(trim.iron,iron,p(s*.435,.814,.878),p(s*.435,1.234,.61),.012,6)
  }
  block(walnut,0,.409,0,.396,.103,.091)
  block(oak,0,.471,-.01,.536,.053,.373)
  block(0x916345,0,.499,-.012,.518,.015,.352)
  for(const z of [.156,1.043])block(walnut,0,.234,z,.961,.076,.064)
  block(oak,0,.703,1.046,.988,.183,.081)
  block(oak,0,1.283,.708,.877,.122,.099)
  block(0x57351f,0,1.207,.706,.833,.041,.08)
  rod(trim.iron,iron,p(-.49,.162,.148),p(.49,.162,.148),.024,9)
  // Cross-shaft, fixed needle bed and the take-up roll.
  block(iron,0,.854,.912,.973,.079,.186)
  block(0x694330,0,.798,.898,.931,.039,.127)
  block(brass,0,.907,.863,.721,.038,.113)
  rod(body.iron,iron,p(-.517,.553,.633),p(.517,.553,.633),.019,9)
  rod(w,0x844c2e,p(-.321,.553,.633),p(.321,.553,.633),.056,13)
  for(const s of sides){
    block(walnut,s*.453,.539,.623,.066,.136,.413)
    rod(trim.iron,brass,p(s*.421,.553,.633),p(s*.486,.553,.633),.047,11)
    rod(body.iron,iron,p(s*.332,.705,.474),p(s*.332,.705,.961),.014,7)
    rod(body.iron,iron,p(s*.334,.698,.53),p(s*.457,.776,.53),.016,6)
  }
}

export const teeth=48
export const pitch=.432/teeth

function stitchBed({body,trim}:YardWork,cloth:Textiles){
  const b=trim.iron
  for(let i=0;i<teeth;i++){
    const u=(i+.5-teeth*.5)*pitch
    rod(b,bright,p(u,.914,.817),p(u,.914,.599),.0025,4)
    rod(b,0xccc6ae,p(u,.914,.599),p(u,.929,.609),.0022,4)
    rod(b,0xb7af97,p(u,.929,.609),p(u,.922,.653),.0021,4)
  }
  // The frame makes an open, flat strip. It bends round the roller,
  // narrowing below the calf, ready to be seamed off the machine.
  const indigo=0x304459,flax=0xeddfba,madder=0x9b4435
  const edge=(u:number,v:number)=>{
    const x=(u-.5)*(.435-.093*v)
    if(v<.508)return p(x,.917-v*.717,.662-v*.167+.008*sin(u*PI))
    const a=PI*(v-.508)/.49
    return p(x,.553-.056*sin(a),.633-.057*cos(a))
  }
  const ends=[0,.076,.094,.128,.153,.17,.205,.48,1]
  const colours=[indigo,flax,indigo,flax,madder,flax,indigo,indigo]
  colours.forEach((c,i)=>{
    const start=ends[i],span=ends[i+1]-start
    cloth.patch(c,12,i===7?13:2,[.431,span*.7],(u,v)=>edge(u,start+span*v),i===7?2:0)
  })
  // Skein mounted on the spindle above the carrier.
  const at=f.point(.158,-.761)
  body.iron.post(iron,at,floor+1.323,floor+1.658,.014,.014,7)
  for(const t of [1.385,1.58])body.wood.post(walnut,at,floor+t,floor+t+.02,.078,.078,13)
  cloth.patch(indigo,16,13,[.352,.183],(u,v)=>{
    const r=.063-.009*cos(v*PI*2)+.0023*cos(61*v)
    return p(.158+r*cos(u*PI*2),1.401+.181*v,.761+r*sin(u*PI*2))
  })
  for(const y of [1.413,1.427,1.561])b.post(0x657785,at,floor+y,floor+y+.007,.058,.058,15)
  rod(b,brass,p(-.076,1.33,.711),p(-.076,1.601,.711),.009,6)
  rod(b,indigo,p(.156,1.486,.706),p(-.076,1.585,.709),.003,5)
}

export function loom(work:YardWork,cloth:Textiles){
  base(work)
  stitchBed(work,cloth)
}
