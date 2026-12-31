import {errands} from '../errands'
import {marketCart} from '../farm'
import {line,pt,route,yard} from '../gammelholm/layout'
import {contact,iron,oak,pine,rope,tar} from '../gammelholm/timber'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {launch} from './signals'

const {sin,PI}=Math
const shop=line(52.927,-2.116,50.794,15.519)
const tone=[0xa77444,0xb98551,0xb4986d,0xc39965]

// An open rack under a length of canvas. Leave the long middle bay
// clear to carry a spar from the ropewalk to the dock head.
export function sparRack({body,trim}:YardWork,cloth:Textiles){
  const f=shop,p=f.pos,b=body.wood
  const side=3.176,apex=5.891
  const roof=(u:number,v:number)=>{
    const x=(u-.5)*12.712,n=6.874*(v-.5)
    const sag=sin(PI*u*2)**2
    const belly=sin(PI*v*2)**2
    const fold=.038*sin(47*u-2.95*v)+.023*sin(92*u+v)
    const y=apex-Math.abs(n)*.533-.348*sag-.243*belly+.13*sag*belly+fold
    return p(x,y,n)
  }
  cloth.patch(0xdac6a0,68,24,[12.712,7.672],roof)
  for(const s of sides){
    const n=s*side
    beam(b,tar,p(-6.421,3.718,n),p(6.421,3.718,n),.161,.171)
    for(const x of [-6.109,0,6.109]){
      const at=f.point(x,n)
      b.post(0x714932,at,.013,4.173,.132,.093,10)
      for(const h of [.399,3.533,3.715])
        trim.iron.post(iron,at,h,h+.079,h<1?.137:.108,h<1?.137:.108,10)
      beam(b,oak,p(x,3.952,n),p(x,apex-.091,0),.137,.14,.01)
      beam(b,tar,p(x,2.407,n),p(x,4.411,n*.641),.136,.135)
      for(const dir of sides)if(Math.abs(x+dir)<6.109)
        beam(b,oak,p(x,2.712,n),p(x+dir*1.323,3.707,n),.118,.114)
      prop(rectangle(f,x,n,.474,.477))
      contact(f,x,n,.732,.749)
    }
    const edge=s<0?0:1
    for(let i=0;i<34;i++)rod(trim.wood,rope,roof(i/34,edge),roof((i+1)/34,edge),.023)
    // Keep an irregular fold below the eaves and let its free edge move.
    cloth.patch(s<0?0xc0ad8e:0xd9c298,64,3,[12.712,.382],(u,v)=>{
      const [x,y,z]=roof(u,edge)
      const off=v*(.053*sin(u*81.3)+.043*sin(25*u)+.033)
      return [x+off*f.dz,y-v*(.374+.091*sin(PI*u*7)),z-off*f.dx]
    },0,.813)
    for(const x of [-4.63,0,4.63]){
      const u=x-.093*s
      b.box(tar,f,u,.163,2.384*s,.324,.337,1.581)
      b.box(oak,f,u,.744,2.988*s,.17,1.437,.157)
      beam(b,oak,p(u,.216,s*1.848),p(u,1.178,s*2.914),.147,.111)
      contact(f,u,2.386*s,.539,1.621)
      for(const y of [.429,1.217,2.041]){
        b.box(pine,f,u,y,s*2.457,.159,.119,1.399)
        b.post(oak,f.point(u,s*1.838),y-.091,y+.364,.054,.056,8)
      }
    }
    prop(rectangle(f,0,2.473*s,11.754,1.719))
  }
  beam(b,tar,p(-6.398,apex-.461,0),p(6.383,apex-.461,0),.211,.218)
  for(const x of [-6.109,0,6.109]){
    b.box(0x67452b,f,x,3.702,0,.183,.209,6.492)
    b.box(oak,f,x,4.633,0,.174,1.963,.177)
  }
  // The tenons and sawn ends face the visitor on the lane.
  // Eliminate daylight through the ends of the stacked roundwood.
  function ends(x:number,y:number,n:number,r:number){
    const edge=(i:number)=>p(x,y+r*Math.cos(i*PI/5),n+r*sin(i*PI/5))
    for(let i=0;i<10;i++)trim.wood.tri(0xc69b69,p(x,y,n),edge(i),edge(i+1))
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const s=(i+j)%2?1:-1
    const n=2.1+j*.339,h=.655+i*.806
    const start=-5.697+.338*sin(i*3.13+j*2)
    const end=5.722+.306*sin(i+j*.834)
    const tone0=tone[(i*3+j)%4]
    rod(b,tone0,p(start,h,s*n),p(end,h,s*n),.164,10)
    for(const x of [start,end])ends(x,h,s*n,.164)
    if(i===2&&j===2)continue
    for(let k=0;k<2;k++){
      const n0=-s*n,y=h-.097+k*.181
      rod(trim.wood,k?pine:oak,p(start+.173,y,n0),p(end-.084,y,n0),.071,10)
      for(const x of [start+.173,end-.084])ends(x,y,n0,.071)
    }
  }
  const rack=dress(f)
  rack('hawser',.217,.038,2.502,.148,.968)
  stand(f)('lumber',3.804,4.411,-.013)
  rack('axe',3.137,.969,4.52,-.126)
  rack('saw',4.518,.982,4.192,.048)
  stand(f)('waterPail',1.066,4.723,.581)
  onDuty(f.point(3.21,5.475),f.point(3.449,4.036),3,'tend')
  onDuty(f.point(4.721,5.781),f.point(3.21,5.475),4,'talk')
}

// A few oars stand on a foot rail while the ash blades are dressed.
// Two trestles carry bundles of finished shafts to the water's edge.
function oars({body,trim}:YardWork){
  const f=line(62.189,-36.479,71.16,-31.237)
  const p=f.pos
  for(const x of [0,4.354]){
    body.wood.box(tar,f,x,.111,0,.282,.242,1.927)
    body.wood.box(oak,f,x,1.366,0,.143,2.781,.159)
    for(const s of sides)beam(body.wood,oak,p(x,.204,.871*s),p(x,1.776,0),.117,.12)
  }
  body.wood.box(tar,f,2.177,.108,-.491,4.624,.175,.391)
  body.wood.box(tar,f,2.177,2.186,-.197,4.624,.147,.245)
  for(let i=0;i<12;i++){
    const u=.302+i*.334,x=u+.079*sin(i*2.14),y=4.181+.221*sin(i*1.426)
    const t=tone[i%4]
    beam(body.wood,t,p(u,.04,-.619),p(x,y,-.062),.059,.063,.012)
    const v=p(x,y-.946,-.19),top=p(x,y,-.078)
    beam(body.wood,t,v,top,.179,.046,.012)
    beam(trim.wood,i%3?0x723e2a:0xdfc79c,p(x,y-.331,-.117),p(x,y-.228,-.104),.191,.062,.007)
  }
  prop(rectangle(f,2.177,0,4.712,1.947))
  contact(f,2.177,0,4.945,1.838)
  for(const x of [1.052,3.562])dress(f)('trestle',x,.004,-1.812,1.573,1.68)
  for(let i=0;i<8;i++){
    const h=.753+Math.floor(i/4)*.105,n=-1.613-.131*(i%4)
    rod(body.wood,tone[i%4],p(.219+.119*sin(i),h,n),p(4.571+.071*i,h,n),.052,8)
  }
  prop(rectangle(f,2.413,-1.812,4.878,1.015))
  onDuty(f.point(1.945,-2.915),f.point(1.701,-1.729),3,'stoop')
}

function porter(){
  const cart=line(30.071,-37.761,43.866,-34.246)
  marketCart(cart.point(0,0),Math.atan2(cart.dz,cart.dx),3,'tubs')
  onDuty(cart.point(2.94,-1.141),cart.point(3.571,-.152),5,'watch')
  onDuty(cart.point(-1.031,-1.632),cart.point(-.863,-.19),3,'tend')
  const set=stand(yard)
  for(const [x,n,k] of [[22.22,-54.817,1.164],[23.109,-55.072,1.096],[22.716,-53.957,.971],
    [24.394,-55.783,1.141],[25.247,-55.264,1.093],[24.232,-54.712,1.102]])
    set('cask',x,n,x*.33,k)
  dress(yard)('hawser',24.791,.974,-55.118,.394,.791)
  onDuty(pt(25.414,-54.096),pt(25.21,-55.145),2,'stoop')
}

export function fittings(w:YardWork){
  oars(w)
  porter()
  const f=launch,set=stand(f),at=dress(f)
  set('hawser',-4.468,2.326,.416,.886)
  set('cask',4.044,-2.448,.423,1.13)
  at('pail',4.046,.974,-2.493,.541)
  set('case',3.086,-2.561,.079)
  set('sack',2.639,-2.154,.148)
  set('deals',1.824,2.922,-.069)
  at('saw',.991,.774,2.846,.277)
  at('axe',2.09,.779,3.117,.181)
  onDuty(f.point(-4.204,3.841),f.point(-2.772,1.743),3,'watch')
  onDuty(f.point(1.316,4.092),f.point(1.498,2.736),4,'tend')
  // An outward circuit to the ropewalk and a return between the stocks
  // and lime pit. Porters carry boards through the clear middle bay.
  errands(route([39.738,-33.276],[43.091,-28.129],[52.318,-26.277],[59.627,-29.182],
    [66.388,-26.129],[58.735,-18.151],[55.271,-14.187],[53.731,-9.33],[53.037,-3.586],[51.995,4.35],
    [46.417,10.36],[38.973,8.774],[38.443,-.113],[36.563,-12.019],[32.315,-22.624],
    [31.564,-28.938],[35.87,-33.204],[38.413,-39.976],[41.783,-43.403],[42.407,-38.347]),
    [3,11,4,3,7,5,3,5],1.109,[0,3,6])
}
