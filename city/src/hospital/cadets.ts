import type {Group} from 'three'
import {promenade} from '../company'
import {axis,pt,route} from '../frederiksstad/site'
import {hull} from '../gammelholm/boatyard'
import {type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Chapel,brass} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {ensign} from '../toldbod/works'
import {sphere} from '../trinity/carving'
import {prop} from '../world'
import {finish} from './buildings'
import {turn} from './site'

const {PI,cos,sin}=Math
const black=0x3e382e,oak=0x895d3a,rope=0xb89764,pine=0xbc915a
const flax=0xebe0c1

// Enough of a rig to trace a line from the yardarm through a block to
// a belaying pin. The nets meet the beams at the sides of the platform.
function rig(w:Chapel,f:Frame){
  const {body,trim}=w
  const p=f.pos
  const cloth=new MarketCloth()
  body.stone.box(0x887968,f,0,.197,0,8.314,.389,3.257)
  body.wood.box(black,f,0,.431,0,8.217,.129,3.151)
  for(let i=0;i<14;i++)body.wood.box(i%3?oak:pine,f,0,.516,(i-6.5)*.216,8.067,.073,.207)
  prop(rectangle(f,0,0,8.314,3.233))
  body.wood.post(pine,f.point(0,0),.419,11.154,.319,.167,15)
  body.wood.post(pine,f.point(0,-.214),9.16,16.269,.144,.073,12)
  sphere(body.iron,brass,f,0,16.32,-.214,.123)
  for(let y=.677;y<=10.933;y+=.784){
    const r=.34-y*.014
    trim.iron.post(black,f.point(0,0),y,y+.077,r,r,13)
  }
  for(const s of sides){
    body.wood.box(oak,f,0,10.148,s*.479,2.407,.166,.134)
    beam(body.wood,black,p(0,9.277,0),p(.917*s,10.067,0),.149,.119)
    body.wood.box(black,f,3.871*s,.791,0,.277,.448,2.939)
    for(let i=-2;i<=2;i++){
      const n=i*.561
      const x=3.649*s
      trim.iron.post(black,f.point(x,n),.539,.82,.039,.037,6)
      const mark=p(x,.798,n)
      rod(trim.wood,black,mark,p(x,1.151,n),.034)
      const pivot=p(x,1.169,n)
      sphere(trim.wood,0x68411f,f,x,1.173,n,.124,7,.149)
      rod(trim.wood,black,pivot,p(.174*s,10.054,n*.129),.036)
    }
    for(let j=0;j<20;j++){
      const t=j/20
      const x=(3.649-3.475*t)*s,n=1.122*(1-t*.871),h=1.413+t*8.885
      rod(trim.wood,rope,p(x,h,-n),p(x,h,n),.014,4)
    }
    rod(body.wood,black,p(3.802*s,1.269,-1.426),p(.519*s,10.121,-.497),.034)
    rod(body.wood,black,p(.519*s,10.121,-.497),p(.027*s,15.872,-.188),.028)
    for(const n of [-1.416,1.416]){
      body.wood.box(oak,f,2.509*s,.979,n,.152,.964,.144)
      body.wood.box(black,f,1.512*s,1.337,n,2.327,.098,.097)
      for(let j=0;j<6;j++){
        const point=f.point(s*(.732+j*.257),n)
        trim.wood.post(pine,point,1.216,1.481,.027,.039)
      }
    }
  }
  for(const [h,l,d] of [[7.136,6.807,.371],[12.697,4.173,.11]]){
    const high=h>10
    rod(body.wood,oak,p(-l,h,d),p(l,h,d),high?.099:.154,10)
    for(const s of sides){
      const x=s*(l-.344)
      sphere(trim.wood,black,f,x,h,d,.169,8,.219)
      rod(body.wood,black,p(x,h,d),p(0,high?16.071:10.542,-.037),.031)
      rod(trim.wood,rope,p(x,h,d),p(s*(high?1.126:1.757),1.348,1.419),.023)
      rod(trim.wood,rope,p(x,h,d),p(s*(high?1.408:1.968),1.348,1.419),.021)
    }
    const tack=high?1.895:.317
    cloth.patch(44,8,l*2,{field:high?0xe0d5b9:0xc9b996,trim:0x9b805f,braid:0},(u,v)=>{
      const x=(l-.578)*(u*2-1),k=sin(PI*u)
      const fold=.034*sin(59*u+v)+.041*sin(97*u)
      const dip=(tack+.488*k+fold)*v
      return {p:p(x*(1+v*.061),h-.05-dip,d+.231*k+.36*k*sin(v*PI)+.061*fold),
        grain:[x,v*tack],slack:.18*v*k,hem:1-v}
    })
    for(let i=-4;i<=4;i++){
      const x=i*(l-.776)*.25
      rod(trim.wood,rope,p(x,h+.136,d+.029),p(x,h-.41,d+.517),.019)
    }
  }
  for(const s of sides){
    const u=f.point(3.682*s,1.38)
    body.wood.post(black,u,.553,1.27,.161,.136)
    trim.wood.post(pine,u,1.276,1.329,.181,.181)
  }
  cloth.mesh(body.group)
  const put=dress(f)
  put('hawser',1.607,.567,.311,.122,.726)
  put('hawser',-2.077,.567,-.519,.821,.666)
}

// A brass octant, a pair of dividers and a marine compass accompany
// the open book. The octant reads from a ninety degree graduated limb.
function instruments({body,trim,fine}:Chapel,f:Frame){
  const put=dress(f),p=f.pos
  body.wood.box(oak,f,0,.94,-.295,2.47,.101,.826)
  for(const s of sides)for(const d of sides)body.wood.box(black,f,s*1.081,.491,d*.289-.295,.103,.974,.126)
  prop(rectangle(f,0,-.295,2.47,.826))
  const centre=.539
  const point=(i:number,r:number)=>p(centre+r*cos(i*PI/48),1.528+r*sin(i*PI/48),-.103)
  for(let i=60;i<84;i++){
    for(const [a,b,c] of [[.476,.511,brass],[.511,.556,black]]){
      trim.iron.quad(c,point(i,a),point(i,b),point(i+1,b),point(i+1,a))
    }
    rod(fine.iron,black,point(i,.476),point(i,i%3?.492:.505),.0027,4)
  }
  for(const i of [60,84])beam(trim.wood,black,p(centre,1.528,-.103),point(i,.543),.044,.056)
  rod(trim.iron,brass,p(centre,1.528,-.1),point(67,.556),.017)
  sphere(trim.iron,brass,f,centre,1.528,-.103,.04)
  rod(trim.wood,black,p(centre,1.53,-.112),p(centre,.983,-.417),.018)
  const disc=f.point(.841,-.517)
  body.wood.post(black,disc,.991,1.078,.137,.137,14)
  trim.iron.post(brass,disc,1.074,1.084,.144,.144,20)
  trim.get('whitewash').post(flax,disc,1.082,1.088,.123,.123,20)
  fine.iron.tri(black,p(.782,1.089,-.422),p(.862,1.089,-.526),p(.828,1.089,-.543))
  lettering(fine.iron,brass,f,0,.922,.127,'NAVIGATION',.059,.763)
  put('ledger',-.198,.992,-.347,0,1.114)
  put('inkstand',.275,.992,-.486,PI)
  put('books',-.833,.992,-.439)
  for(const s of sides)rod(trim.iron,brass,p(-.858,1,-.114),p(-.608,1,-.114+s*.093),.009)
  const at=f.point
  onDuty(at(-.198,-.862),at(-.198,.113),23,'write')
  onDuty(at(.446,.673),at(.487,0),24,'browse')
  onDuty(at(-.385,.813),at(-.198,-.862),2,'talk')
}

export function exercises(parent:Group){
  const w=new Chapel()
  rig(w,turn(axis,331.672,85.728,1,0))
  const f=turn(axis,328.647,105.325,.994988,.1)
  hull(w,{f,x:0,n:0,l:8.884,b:2.156,framed:false})
  prop(rectangle(f,0,0,8.816,2.351))
  const set=stand(axis)
  set('hawser',326.023,102.732,.191,.743)
  set('barrelBasket',326.717,102.817,.772,.855)
  set('case',331.008,103.378,-.276)
  set('pot',332.111,103.447)
  set('deals',352.967,115.981,.411,.814)
  const g=turn(axis,336.629,95.338,1,0)
  instruments(w,g)
  const flag=turn(axis,344.529,150.117,1,0)
  ensign(w,flag)
  prop(rectangle(flag,0,0,.291,.291))
  const box=pt(343.677,175.774),facing=pt(343.677,181)
  sentryBox(w.body,box,Math.atan2(facing[0]-box[0],facing[1]-box[1]))
  onDuty(pt(344.817,176.499),pt(347.681,179.113),13,'sentry')
  onDuty(pt(331.027,103.967),pt(331.715,103.551),4,'stoop')
  onDuty(pt(332.321,102.708),pt(332.151,103.166),3,'talk')
  onDuty(pt(330.142,87.963),pt(331.113,89.537),24,'talk')
  for(let i=0;i<5;i++)onDuty(pt(328.747+i*1.042,89.584+.411*sin(i*.671)),pt(330.14,87.96),23,'watch')
  onDuty(pt(335.277,83.385),pt(335.472,84.611),4,'browse')
  onDuty(pt(327.138,103.501),pt(327.201,105.176),19,'watch')
  promenade(route([344.121,143],[348.426,141.719],[348.601,119.133],[344.171,105.473],
    [343.194,89.605],[342.742,66.828],[340.317,63.299],[333.812,64.171],
    [325.917,70],[322.652,81],[322.691,93],[326.115,97],[335.116,99.327],
    [340.223,110.235],[345.687,120.874],[347,137.133]),172,[
      {at:3.74,clothes:[3,5],pause:[37.44,7.01]},{at:42.6,clothes:[23],pause:[91.616,3.773]},
      {at:96.86,clothes:[24],pause:[126.42,6.591]}
    ])
  finish(w,parent,'Kadethaven',333,106)
}
