import type {Group} from 'three'
import {type Frame,frame} from '../geometry'
import {pt,rect} from '../frelsers/site'
import {enclosure} from '../christianshavn/grounds'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {dress} from '../models'
import {stand,rectangle} from '../placement'
import {stableHorse} from '../rider'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'
import {boards,colours,guns,rig,smith,tents} from './site'

const {sin,cos,PI}=Math
const paint=0x5b6250,rust=0x81402e,iron=0x413730,hemp=0x947657,oak=0x67452e

// The cut of the canvas is shared. The ridge sags between its pins and the
// wind catches the two free door flaps much more than the pegged skirt.
function tent({body,trim}:YardWork,cloth:MarketCloth,f:Frame,i:number){
  const h=3.494+.103*sin(i*7),p=f.pos
  const spec={field:[0xd8c498,0xeee0bf,0xe6d9bb][i%3],trim:i%3===0?0x914c36:0xa58763,braid:0}
  const pin=(n:number,u:number)=>h-.131*sin(u*PI)-.052*sin(n+i)*sin(u*PI)
  for(const s of sides){
    body.wood.post(oak,f.point(0,s*2.39),s<0?.035:h-.188,h+.161,.084,.063)
    body.iron.post(iron,f.point(0,s*2.39),h+.148,h+.239,.071,.061)
    cloth.patch(18,9,5.2,spec,(u,v)=>{
      const n=(u-.5)*5.2
      const billow=sin(v*PI)*sin(u*PI)
      return {p:p(s*(2.271*v-.047*billow),pin(n,u)*(1-v)+v*1.221-billow*(.104+.025*sin(i+28*u)),n),
        grain:[5.2*u,3.17*v],slack:.274*billow,hem:(1-v)*3.17}
    })
    cloth.patch(18,5,5.2,spec,(u,v)=>{
      const slack=sin(v*PI)
      const n=(u-.5)*5.2
      return {p:p(s*(2.271+.133*v+.061*slack*sin(n*6+i)),1.221-v*1.186,n),
        grain:[5.2*u,1.19*v],slack:.247*slack,hem:v*1.19}
    })
    for(const n of [-2.57,0,2.57]){
      const x=s*2.239
      if(n)body.wood.post(oak,f.point(x,n),0,1.236,.05)
      trim.wood.post(oak,f.point(s*3.23,n*1.079),0,.319,.048)
      rod(trim.wood,hemp,p(x,1.23,n),p(s*3.23,.196,n*1.079),.016)
    }
    beam(body.wood,oak,p(s*2.26,1.176,2.39),p(0,h-.107,2.39),.086,.096)
    for(const end of sides){
      cloth.patch(9,12,2.271,spec,(u,v)=>{
        const lift=end>0?Math.min(1,2.66*v)*(1-u)*(1.067+.262*sin(PI*v)):0
        const reach=Math.min(v*1.5,1)
        return {p:p(s*(2.271*u*reach+lift),h-(h-1.223)*reach-1.187*Math.max(0,3*v-2),
          2.598*end+lift*.221+.039*sin(u*12)*v),
          grain:[u*2.27,v*h],slack:lift*.423,hem:(1-v)*h}
      })
    }
  }
  body.wood.box(oak,f,0,h-.136,0,.104,.119,5.246)
  overheadGate(rect(f,-2.46,2.46,-2.59,2.62),2.27)
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),5.113,5.46,.771)
  const put=stand(f)
  put(i%2?'case':'chest',-.879,-1.62,.118)
  put(i%3?'cask':'sack',1.033,-1.828,.117)
  if(i%2===0)put('tub',1.944,3.52)
}

// Field carriage. An axle, ringed wheel hubs and a long tapered trail keep
// the silhouette quite different from the delivery wagons out on the street.
export function gun({body,trim}:YardWork,f:Frame,i:number){
  const put=dress(f),p=f.pos
  const ink=i===0||i===5?0x77633d:0x5e563e
  const h=(x:number)=>1.164+.127*x
  for(const s of sides){
    put('hindwheel',0,.741,s*.875,s>0?PI:0,1.109,0,0,0xb6bbae)
    beam(body.wood,paint,p(.45,.911,s*.276),p(-1.215,.562,s*.239),.156,.375)
    beam(body.wood,paint,p(-1.18,.562,s*.239),p(-2.436,.154,s*.18),.148,.254)
    for(const x of [-1.612,-1.043,-.602,.216]){
      const y=x< -1.215?.572+(x+1.215)*.342:.834+x*.207
      beam(trim.iron,iron,p(x,y-.162,s*.245),p(x-.086,y+.185,s*.245),.217,.088)
    }
    rod(trim.wood,0x90623d,p(-2.24,.39,s*.396),p(.506,.82,s*.427),.032)
    sphere(trim.iron,iron,f,.522,.825,s*.427,.087)
    groundContact(f.point(0,s*.875),Math.atan2(f.dz,f.dx),.54,.195)
  }
  body.wood.box(0x443825,f,0,.735,0,.283,.226,1.926)
  body.iron.box(iron,f,-2.377,.168,0,.212,.244,.552)
  body.wood.box(paint,f,-.913,.686,0,.416,.19,.53)
  rod(body.iron,ink,p(-.145,1.093,-.472),p(-.145,1.093,.472),.107,10)
  const profile=[[-1.137,.036],[-.963,.067],[-.864,.214],[-.779,.242],[-.743,.216],
    [-.396,.207],[-.371,.225],[-.323,.225],[-.3,.201],[.278,.17],[.287,.181],[.348,.181],
    [.36,.164],[1.177,.131],[1.266,.174],[1.357,.171],[1.386,.158],[1.386,.084],[1.194,.08],[1.18,0]]
  const ring=(x:number,r:number,j:number)=>p(x,h(x)+r*cos(PI*j/8),r*sin(PI*j/8))
  for(let k=1;k<profile.length;k++){
    const [x,r]=profile[k-1],[u,d]=profile[k]
    for(let j=0;j<16;j++)body.iron.quad(k>17?0x181513:k===17?0xb19963:ink,
      ring(x,r,j),ring(u,d,j),ring(u,d,j+1),ring(x,r,j+1))
  }
  sphere(trim.iron,ink,f,-1.094,h(-1.094),0,.106,10)
  groundContact(f.point(-.833,0),Math.atan2(f.dz,f.dx),3.431,1.426,.641)
  if(i===1||i===4||i===5){
    stand(f)('pail',.848,1.674)
    onDuty(f.point(.174,1.518),f.point(.341,0),12,'tend')
    onDuty(f.point(-1.937,-1.612),f.point(-.1,1),13,'talk')
  }
}

function guidon({body}:YardWork,cloth:MarketCloth,f:Frame,big:boolean){
  const a=f.point(0,0),h=big?10.583:3.446,w=big?3.293:.983
  const p=frame(a,.954,-.3).pos
  body.wood.post(big?0xb7a787:0xd9c699,a,0,h+.164,big?.157:.05,big?.057:.039)
  body.iron.post(iron,a,0,big?1.662:.66,big?.168:.071)
  sphere(body.iron,0xa48b54,f,0,h+.186,0,big?.124:.065)
  prop(rect(f,-.118,.118,-.118,.118))
  for(const [x,r] of big?[[0,3],[3,4],[4,9]]:[[0,9]]){
    for(const [t,b] of big?[[0,3],[3,4],[4,7]]:[[0,7]]){
      const c=x===3||t===3?0xffefdc:rust
      cloth.patch(Math.ceil((r-x)*3),6,w,{field:c,trim:c,braid:0},(u,v)=>{
        const d=(x+u*(r-x))/9,z=(t+v*(b-t))/9
        const n=.091*w*sin(d*10+z*2)*d
        return {p:p(.063+w*d,h-w*(big?z:(.39+(z-.39)*(1-d))*.55)-d*w*.153,n),
          grain:[w*d,w*z],hem:.31,slack:d*1.94}
      })
    }
  }
}

function smithy({body,trim}:YardWork,parent:Group,f:Frame){
  const a=f.point(0,0),p=f.pos
  body.wood.post(oak,a,0,.54,.32,.27,12)
  for(const y of [.137,.427])trim.iron.post(iron,a,y,y+.056,.324-y*.081,.321-y*.081,12)
  body.iron.box(iron,f,0,.573,0,.306,.088,.352)
  body.iron.box(iron,f,0,.679,0,.15,.143,.236)
  body.iron.box(0x736658,f,0,.783,0,.189,.083,.46)
  rod(body.iron,0x635749,p(0,.762,.119),p(0,.762,.331),.062,8)
  prop(rectangle(f,0,0,.457,.622))
  onDuty(f.point(.651,0),a,1,'forge')
  const put=stand(f)
  put('pail',-.729,-.18,.261)
  put('case',-2.082,1.741,.08)
  put('stool',1.926,-.897)
  put('tub',-.828,-2.278)
  stableHorse(parent,f.point(-1.671,-3.242),.034,-Math.atan2(f.dz,f.dx),3)
  onDuty(f.point(-.733,-4.05),f.point(-.877,-3),24,'tend')
}

export function encampment(w:YardWork,parent:Group){
  const cloth=new MarketCloth()
  for(const [i,t] of tents.entries())tent(w,cloth,t,i)
  for(const [i,g] of guns.entries())gun(w,g,i)
  guidon(w,cloth,colours,true)
  for(const [x,n] of [[145,-87],[146,-115],[173,-71],[238,-71],[261,-89],[262,-112],[178,-132],[245,-132]])
    guidon(w,cloth,rig(x,n),false)
  for(const row of boards)enclosure(w.body,w.trim,row,1.184,false)
  smithy(w,parent,smith)
  cloth.mesh(w.body.group)
  for(let i=0;i<5;i++){
    const p=pt(289.63+.055*sin(i),-96+i*1.172)
    onDuty(p,pt(286,-93),12,i===2?'watch':'sentry')
  }
  onDuty(pt(286,-93),pt(290,-94),13,'talk')
  onDuty(pt(183.37,-72.15),pt(176,-87),13,'watch')
  onDuty(pt(153.43,-71.94),pt(173,-83),12,'sentry')
  onDuty(pt(186.19,-53.44),pt(184.95,-53.59),13,'talk')
  onDuty(pt(184.95,-53.59),pt(186.19,-53.44),12)
  onDuty(pt(309.34,-131.36),pt(310.47,-134.24),4,'haul')
  onDuty(pt(280.72,-118.67),pt(283,-117),12,'watch')
}
