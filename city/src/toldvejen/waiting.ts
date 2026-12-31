import type {Group} from 'three'
import {marketCart} from '../farm'
import {piece,smooth} from '../gadeliv/stage'
import type {V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import type {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {shapeFingers} from '../posture'
import {baroucheTeam} from '../slot79/arrival'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {delivery,front,stop} from './site'

const {sin,cos,PI}=Math

// A passenger waves to the man at the step. The
// coachman looks back when her hand goes up, then turns to his team.
export function coach(parent:Group){
  const {root,at,cue,seat,drive,finish}=baroucheTeam(parent,stop,'Ved Toldbodvejen',0x303e55)
  // Guard the exposed pole between body and traces, too.
  prop(rectangle(stop,2.635,0,.876,1.843))
  const {actor,pose,expression,grasp}=seat(-.756,.127,.732,14,1)
  const fingers=shapeFingers(pose,true,false)
  const linen=piece(root,b=>{
    function corner(i:number,j:number):V{
      const a=i/12-.5,t=j/7
      return [(.022+.254*t)*a,-.264*t+.048*Math.abs(a)*t,.043*t+.029*sin(18*a+2*t)*t]
    }
    for(let i=0;i<12;i++)for(let j=0;j<7;j++)
      b.quad(j===6?0xd4c19e:0xf9efdc,corner(i,j),corner(i,j+1),corner(i+1,j+1),corner(i+1,j))
  })
  cue((t,d)=>{
    const s=t%17.3
    const lift=smooth(s,.78,2.073)-smooth(s,5.334,6.869)
    const greet=lift*sin(6.11*s)
    drive(t,d,smooth(s,2.616,3.951)-smooth(s,5.751,7.53))
    pose.spine.bone.rotation.set(.103+.087*lift,-.276-.296*lift,.125*lift)
    pose.head.bone.rotation.set(.093+.074*sin(t*4.86)*lift,-.358-.413*lift,.051*cos(t))
    grasp(1,.126,.726,.339,-1.233,.264,.296)
    const x=.285+.141*lift+.052*greet,h=.745+.506*lift+.035*greet,z=.336-.134*lift
    grasp(0,-x,h,z,-1.364-1.189*lift,-.218,-.357+.23*greet)
    linen.position.set(-x,h,z).applyQuaternion(actor.quaternion).add(actor.position)
    linen.rotation.set(-.57-.476*lift+.19*greet,.32*sin(2.71*t),.236+.247*greet)
    if(d<9)fingers(t,.38,.14,true)
    expression(t+.6,d,.209+.626*lift,.87*lift)
  })
  onDuty(at(.248,1.52),at(-.59,.23),2,'talk')
  onDuty(at(5.491,1.451),at(5.367,.449),3,'tend')
  const set=stand(stop)
  set('chest',-1.646,-1.752,.517)
  set('bundle',-2.321,-1.846,.383)
  dress(stop)('rugs',-1.63,.468,-1.806,.116)
  return finish()
}

// Tubs travel under a short length of sailcloth. Three bent hoops
// leave the back open where the cooper is unloading beside the wheel.
export function stores(w:YardWork,linen:MarketCloth){
  const f=delivery,p=f.pos,put=dress(f)
  marketCart(f.point(0,0),Math.atan2(f.dz,f.dx),1,'tubs')
  const cover={field:0xd9bf8d,trim:0x8e3524,braid:2}
  const top=(u:number,v:number):V=>{
    const a=PI*(v-.5),drop=.047*sin(2*PI*u)**2
    return p(1.896*u-.758,1.685+.849*cos(a)-drop,.728*sin(a))
  }
  linen.patch(26,22,1.896,cover,(u,v)=>({
    p:top(u,v),grain:[1.896*u,2.417*v],slack:.095*sin(2*PI*u)**2,hem:.593
  }))
  for(let i=0;i<3;i++){
    const u=i*.5
    for(let j=0;j<14;j++)rod(w.body.wood,0x76513a,top(u,j/14),top(u,(j+1)/14),.026)
    for(const s of sides){
      const x=1.896*u-.758
      rod(w.body.wood,0x634429,p(x,1.037,.633*s),p(x,1.695,.728*s),.029)
      for(const d of sides)rod(w.trim.wood,0x927453,p(x+.094*d,1.158,.652*s),p(x,1.62,.742*s),.015)
    }
  }
  for(const s of sides){
    linen.patch(26,5,1.896,cover,(u,v)=>({
      p:p(1.896*u-.758,1.685-.213*v-.047*sin(2*PI*u)**2,s*(.728+.043*v*sin(14*u))),
      grain:[u*1.896,.213*v],slack:.26*v,hem:.213*(1-v)
    }))
  }
  const set=stand(f)
  set('cask',-2.197,.343,.337)
  put('hawser',-2.187,.871,.301,-.146,.754)
  set('nested',-1.967,1.449,.246)
  onDuty(f.point(-.67,1.354),f.point(-1.107,.436),3,'tend')
  onDuty(f.point(3.636,1.198),f.point(3.817,.04),4,'watch')
  onDuty(front.point(17.92,12.328),f.point(3.636,1.198),1,'talk')
}
