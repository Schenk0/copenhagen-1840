import {barrow} from '../carts'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact,iron,oak,pine,rope as line,tar} from '../gammelholm/timber'
import {frame,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {anchor} from '../holmen/yard/forge'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'
import {rope,span} from './passage'
import {boards,bore,heat,kiln,pt,roll,shear,yard} from './site'

const {PI,sin}=Math
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)

// A small yard signal and bell give a sight line across the water.
// Both cloths stream with the prevailing wind, independent of the quay.
function signal(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  const side=frame(f.point(0,0),.924,-.382)
  b.post(0xae8a56,f.point(0,0),-.116,8.651,.217,.079,10)
  b.post(tar,f.point(0,0),-.112,.86,.302,.276)
  contact(f,0,0,.92,1.14)
  prop(box(f,0,0,.509,.554))
  for(let i=0;i<5;i++)ring(w.trim.wood,line,f,0,.947+i*.064,0,.209,.029,PI/2)
  sphere(w.body.iron,0xba9561,f,0,8.697,0,.111)
  const cloth=new MarketCloth()
  for(const [j,c] of [0xa73928,0xece1c3,0x365568].entries()){
    cloth.patch(16,3,2.447,{field:c,trim:c,braid:0},(u,v)=>{
      const s=(v+j)/3
      const x=2.447*u+.113
      const y=8.386-.734*u-s*1.217*(1-u)
      return {p:side.pos(x,y,u*.258*sin(10.47*u+.47*s)),slack:2.469*u,grain:[x,s],hem:1}
    })
  }
  cloth.mesh(w.body.group)
  for(const x of [-.138,.117])rod(b,line,p(0,8.461,-.099),p(x,1.241,-.211),.017,5)
  b.box(oak,f,0,2.988,0,2.467,.144,.139)
  for(const s of sides)beam(b,oak,p(0,2.066,0),p(.783*s,2.974,0),.116,.123)
  const brass=0xb99454
  b.box(iron,f,-.859,2.821,0,.124,.297,.101)
  turnings(w.trim.iron,brass,f,-.859,0,[[2.336,.229],[2.381,.229],[2.426,.179],[2.611,.126],[2.697,.103],[2.718,0]],12)
  sphere(w.trim.iron,iron,f,-.859,2.318,0,.062)
  rod(b,line,p(-.859,2.3,0),p(-.758,1.496,-.042),.024)
  sphere(w.trim.wood,oak,f,-.758,1.496,-.042,.059)
}

// The tallyman's small canvas shade is open on three sides.
function desk(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  const cloth=new MarketCloth()
  const shade={field:0xd9bf83,trim:0x894435,braid:1}
  for(const s of sides){
    const x=s*1.866
    for(const n of [-1.822,.921]){
      const h=2.817-n*.209
      b.box(oak,f,x,h/2,n,.143,h,.146)
      b.box(tar,f,x,.297,n,.195,.614,.217)
      prop(box(f,x,n,.198,.217))
      beam(b,tar,p(x,h-.827,n),p(x-s*.693,h,n),.112,.125)
      beam(b,oak,p(x,h,n),p(0,h,n),.126,.133)
    }
    beam(b,pine,p(x,3.193,-1.899),p(x,2.573,1.224),.124,.142)
  }
  for(let j=0;j<20;j++){
    b.box(j%3?0x816248:0x704e32,f,(j-9.5)*.181,1.105,-1.87,.178,2.132,.073)
  }
  prop(box(f,0,-1.87,3.749,.136))
  b.box(tar,f,0,2.173,-1.87,3.884,.123,.143)
  b.box(oak,f,0,1.272,-1.62,3.743,.074,.375)
  const put=dress(f)
  put('volumes',1.224,1.313,-1.626,.019,.976)
  put('lantern',-1.339,1.312,-1.618)
  put('case',.632,1.311,-1.624,0,.71)
  cloth.patch(21,14,4.027,shade,(u,v)=>{
    const x=(u-.5)*4.027,n=-2.073+v*3.569
    const y=2.958-.214*n-.182*sin(v*PI)*sin(u*PI)+.028*sin(44*u)
    return {p:p(x,y,n),grain:[u*4.027,v*3.569],slack:.115+.38*sin(PI*u)*v,hem:v*3.569}
  })
  cloth.patch(21,4,4.027,shade,(u,v)=>{
    const x=(u-.5)*4.027,n=1.496
    const y=2.958-.214*n+.028*sin(44*u)-.326*v
    return {p:p(x,y,n+.096*v),grain:[u*4.027,v*.326],slack:.115+.38*sin(PI*u)+.516*v,hem:.326*(1-v)}
  })
  cloth.mesh(w.body.group)
  overheadGate(box(f,0,-.183,3.937,3.568),2.271)
  tally(f)
}

export function cargo(w:YardWork){
  const tallyhouse=at(rope,-7.771,-8.115)
  desk(w,tallyhouse)
  signal(w,at(rope,-2.14,4.349,PI*.5))
  const set=stand(rope)
  set('tub',-2.224,3.41)
  set('cask',-1.267,5.634,.161,1.074)
  set('cask',-1.892,6.261,-.773)
  set('cask',-2.456,5.547,-.311)
  set('hawser',-3.654,4.782,.099,1.286)
  set('hawser',-1.48,-4.692,.094)
  set('chest',-1.461,-6.607,.081)
  set('pail',-10.375,-7.311)
  onDuty(rope.point(-3.291,3.513),rope.point(-3.721,4.823),4,'stoop')
  onDuty(rope.point(-3.592,-2.192),rope.point(.416,.251),3,'watch')
  barrow(rope.point(-9.831,6.691),heading(rope)-.176,'cargo')
  onDuty(rope.point(-10.539,5.316),rope.point(-10.444,6.121),1,'tend')

  const a=at(rope,span,0)
  const ready=stand(a)
  anchor(w,at(a,2.934,-7.943,PI*.5),0,0)
  prop(box(a,2.88,-7.943,2.324,3.232))
  ready('roundwood',4.211,4.688,-.12)
  ready('hawser',2.52,3.524,.448,1.21)
  ready('case',2.444,-4.814,.28)
  ready('case',2.719,-4.197,-.112)
  ready('cask',1.318,-5.839,-.191,1.241)
  ready('chest',1.354,-4.573,.126)
  ready('tub',1.223,4.317)
  ready('ladder',5.128,3.42)
  onDuty(a.point(3.783,-4.533),a.point(2.719,-4.197),1,'tend')
  onDuty(a.point(2.714,-2.414),a.point(3.382,-3.117),4,'talk')
  onDuty(a.point(3.617,2.351),a.point(-.682,-.445),12,'sentry')
  const wagon=at(a,6.948,-5.863,1.534)
  marketCart(wagon.point(0,0),heading(wagon),2,'tubs')
  onDuty(wagon.point(.541,-1.46),wagon.point(.493,-.817),4,'watch')
}

function lengths(f:Frame){
  const put=stand(f)
  put('lumber',0,0,.056)
  put('roundwood',-.527,2.168,-.089)
  put('ladder',3.467,.072)
  put('stool',-3.273,1.213,-.167)
  dress(f)('saw',.447,.966,-.063,.138)
  dress(f)('axe',-1.276,.965,.078,-.247)
  onDuty(f.point(.254,-1.116),f.point(.433,-.152),1,'tend')
  onDuty(f.point(-1.346,1.068),f.point(-1.201,.017),3,'stoop')
}

export function deliveries(){
  const cart=at(boards,41.879,16.314,-.143)
  marketCart(cart.point(0,0),heading(cart),3,'bundles')
  onDuty(cart.point(-.517,-1.416),cart.point(-.47,-.718),4,'tend')
  onDuty(cart.point(-2.282,-.528),cart.point(-.822,-1.47),19,'watch')
  lengths(yard(46.256,322.37,.063))
  lengths(yard(67.46,193.281,-.264))
  lengths(at(roll,18.717,2.684,.612))
  const timber=stand(shear)
  timber('case',-5.486,4.372,.041)
  timber('hawser',-5.35,3.234)
  timber('cask',-6.314,3.631)
  barrow(shear.point(19.877,10.461),heading(shear)-.218,'empty')
  onDuty(shear.point(19.555,12.075),shear.point(19.877,10.461),4,'watch')
  const supplies=stand(bore)
  supplies('roundwood',3.136,7.354)
  supplies('hawser',-.442,6.81,.238,1.265)
  supplies('pail',5.761,5.317)
  supplies('chest',4.877,5.296)
  onDuty(bore.point(3.972,6.014),bore.point(4.039,6.961),3,'stoop')
  barrow(heat.point(-10.264,-5.685),heading(heat)+.777,'cargo')
  marketCart(kiln.point(10.646,5.864),heading(kiln)+.493,4,'tubs')
  onDuty(kiln.point(10.613,4.124),kiln.point(10.646,5.597),4,'watch')
  barrow(pt(-210,251),heading(roll)-.211,'cargo')
}
