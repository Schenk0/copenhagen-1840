import {box,turn} from '../faelled/site'
import {iron,oak,split,type Yard} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {ember,heap,slab,type Market} from './fuel'
import {measure} from './site'

const {PI,sin,cos}=Math
const flax=0xbaa489
const seam=0x815439

// The top has been doubled back, leaving the inside of the bag visible.
// The customer's left hand rests on the raised fold above one seam.
export function sack({cloth,body,trim}:Yard,f:Frame,k:number,near=false){
  const r=random(73)
  const span=1.51*k
  const shoulder=(a:number)=>k*(.718+.017*sin(6*a)+.027*cos(3*a-.58)+.028*cos(a+2.55))
  const at=(u:number,h:number,extra:number)=>{
    const a=2*PI*u
    const base=sin(PI*h)
    const radius=.225+.038*base-.021*sin(4*PI*h)+extra
      +(.008+.012*h)*cos(8*a+base)+.014*sin(a*5-.67*h)
    return f.pos(k*radius*cos(a),h*shoulder(a),k*radius*sin(a))
  }
  const spec={field:flax,trim:seam,braid:3}
  cloth.patch(28,9,span,spec,(u,v)=>({
    p:at(u,v,0),grain:[u*span,v*.732*k],slack:.02*v,hem:v*.704
  }))
  cloth.patch(28,4,span,spec,(u,v)=>({
    p:at(u,1-v*(.136+.027*cos(6*PI*u)),.031*Math.sqrt(v)),
    grain:[u*span,v*.115*k],slack:.043*v,hem:(1-v)*.133
  }))
  body.wood.post(0x2b2626,[f.x,f.z],.008,.29*k,.163*k,.185*k,16)
  heap(trim.wood,r,f,0,k*(near?.313:.626),0,.193*k,.086*k,31)
  groundContact([f.x,f.z],0,.763*k,.756*k,.819)
  if(!near)prop(box(f,0,0,.49*k,.486*k))
}

// A low bin on crossed trestles lets the burner work at the tail of
// the cart without reaching up to the top of the load for each sale.
export function pitch(yard:Yard){
  const {body,trim}=yard
  const f=turn(measure,.338,-.467)
  const r=random(1840)
  for(const s of sides){
    const x=s*.276
    for(const t of sides){
      const offset=x+t*.031
      beam(body.wood,oak,f.pos(offset,.001,-.291*t),f.pos(offset,.699,.191*t),.057,.069,.004)
      body.wood.box(t>0?0x604431:0x714e33,f,0,.751+.057*t,.311*s,.789,.11,.029)
      body.wood.box(t<0?0x65492e:0x765336,f,.364*s,.751+.057*t,0,.035,.11,.596)
      trim.wood.box(split,f,x,.751,.333*t,.047,.236,.026)
      rod(trim.iron,iron,f.pos(x,.824,.343*t),f.pos(x,.824,.353*t),.01)
    }
    body.wood.box(oak,f,0,.534,.142*s,.702,.054,.047)
    beam(trim.wood,split,f.pos(.385*s,.264,0),f.pos(-.297*s,.609,0),.035,.051,0)
  }
  body.wood.box(0x3e3228,f,0,.703,0,.766,.099,.621)
  body.wood.box(0x29272b,f,0,.799,0,.706,.107,.606)
  for(let i=0;i<93;i++){
    const x=.616*(r()-.5),n=.528*(r()-.5)
    ember(trim.wood,r,f,x,.852+.048*cos(7*x)*cos(4*n),n,.053+.081*r())
  }
  sack(yard,turn(measure,-.328,-.616),1,true)
  groundContact([f.x,f.z],Math.atan2(f.dz,f.dx),1.016,.86,.598)
  prop(box(measure,.36,-.491,.807,.711))
  prop(box(measure,-.324,-.602,.524,.546))
  prop(box(measure,0,0,.612,.433))
  prop(box(measure,-.936,-.667,.496,.506))

  // A scatter only at the two points where fuel changes hands.
  for(let i=0;i<58;i++){
    const x=r()*1.739-.77
    const n=-.883-.279*r()+.372*r()
    const size=.017+.077*r()**2
    ember(trim.wood,r,measure,x,.171*size,n,size)
  }
}

// A smaller measure and a coil of rope on the stones.
export function half({trim}:Yard,f:Frame){
  const r=random(710)
  const p=f.point(0,0)
  trim.wood.post(oak,p,.016,.042,.149,.149,16)
  for(let i=0;i<16;i++){
    const a=i*PI/8,b=a+PI/8-.005
    const at=(t:number,h:number)=>f.pos(.148*cos(t),h,.148*sin(t))
    trim.wood.quad(i%3?split:oak,at(a,.021),at(a,.169),at(b,.169),at(b,.021))
  }
  for(const h of [.041,.151])ring(trim.iron,iron,f,0,h,0,.148,.009,PI/2,16)
  heap(trim.wood,r,f,0,.161,0,.139,.054,23)
  for(let i=0;i<3;i++)ring(trim.wood,0x927453,f,.276+.009*i,.021+.015*i,.172,.158,.014,PI/2,12)
  groundContact(p,0,.456,.454,.71)
}

export function sample({peat}:Market,f:Frame){
  const r=random(42)
  for(let j=0;j<4;j++)for(let i=0;i<3-j*.472;i++)for(let k=0;k<2;k++)
    slab(peat,r,f,i*.266+.053*j,.052+j*.097,k*.159)
  prop(box(f,.266,.078,.796,.313))
  groundContact(f.point(.266,.078),Math.atan2(f.dz,f.dx),1.052,.511,.764)
}
