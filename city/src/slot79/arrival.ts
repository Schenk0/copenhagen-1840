import type {Group} from 'three'
import bodywork from '../../assets/slot79/kalesche.bin'
import {pair,wheel} from '../exercits/coach'
import {box,performer,piece,smooth,staging} from '../gadeliv/stage'
import type {Frame,P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {barouche} from './tracks'
import {shapeFingers} from '../posture'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'

const leather=0x392824,red=0x8e3724,brass=0xb38245,iron=0x362b24,green=0x264434

// Blender bakes the swept side panels, upholstery, carry case and folding
// leather head. The pole and wheel sizes are set by the horses' harness.
function coachwork(w:Work,f:Frame,paint:number){
  if(typeof bodywork==='string')throw new Error('Missing barouche')
  const cut=new Int16Array(bodywork.buffer,bodywork.byteOffset,bodywork.byteLength/2)
  const v=Array.from({length:cut[0]},(_,i)=>{
    const a=3*i+1
    return f.pos(.0005*cut[a],.0005*cut[a+2],.0005*cut[a+1])
  })
  let j=3*v.length+1
  while(j<cut.length){
    const c=(cut[j++]&65535)|(cut[j++]<<16),count=cut[j++]
    const b=c>0xffffff?w.iron:w.wood
    const colour=c===0x244439?paint:c&0xffffff
    for(let i=0;i<count;i++)b.tri(colour,v[cut[j++]],v[cut[j++]],v[cut[j++]])
  }
}

function carriage(w:Work,f:Frame,paint:number){
  coachwork(w,f,paint)
  const p=f.pos
  for(const [x,r] of [[-1.119,.714],[1.274,.521]]){
    const y=r+.008
    rod(w.iron,iron,p(x,y,-.854),p(x,y,.854),.049,8)
    w.wood.box(red,f,x,y+.069,0,.203,.122,1.202)
    for(const s of sides){
      wheel({body:w,trim:w},f,x,y,s*.79,r,red,true)
      // Flattened elliptic springs with a brass stirrup at the centre.
      const rise=x<0?.153:.225
      const leaf=(a:number)=>p(x+.462*Math.cos(a),y+rise+.057+.115*Math.sin(a),s*.456)
      for(let i=0;i<16;i++)
        beam(w.iron,iron,leaf(i*Math.PI/8),leaf((i+1)*Math.PI/8),.044,.063,.008)
      w.iron.box(brass,f,x,y+.118,s*.456,.152,.113,.11)
      w.wood.box(iron,f,x,y+rise+.228,s*.456,.206,.121,.092)
    }
  }
  for(const s of sides){
    const n=s*.617
    beam(w.wood,green,p(-1.48,.841,s*.321),p(1.575,.612,s*.331),.094,.088)
    rod(w.iron,brass,p(-1.462,.828,s*.373),p(1.51,.611,s*.383),.01,5)
    rod(w.iron,iron,p(1.059,1.299,.448*s),p(1.026,1.598,n),.027,6)
    turnings(w.iron,brass,f,1.026,n,[[1.466,.044],[1.526,.044],[1.579,.102],[1.611,.104]],6)
    turnings(w.get('crownGlass'),0xe0c593,f,1.026,n,[[1.608,.091],[1.789,.11]],6)
    turnings(w.iron,iron,f,1.026,n,[[1.782,.115],[1.81,.116],[1.877,.037],[1.919,.038],[1.925,0]],6)
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3
      rod(w.iron,brass,p(1.026+.091*Math.cos(a),1.609,n+.091*Math.sin(a)),
        p(1.026+.11*Math.cos(a),1.789,n+.11*Math.sin(a)),.009,4)
    }
    for(const t of sides){
      const z=s*.533+t*.348
      beam(w.wood,leather,p(2.583,.722,z),p(4.883,1.018,z),.027,.058,.005)
    }
    rod(w.wood,leather,p(1.848,1.79,.186*s),p(1.988,1.458,.293*s),.012,5)
  }
  beam(w.wood,green,p(1.249,.577,0),p(5.326,.924,0),.083,.076)
  rod(w.iron,brass,p(5.305,.927,-.278),p(5.305,.927,.278),.037)
  rod(w.wood,iron,p(2.583,.724,-.912),p(2.583,.724,.912),.052)
}

export function baroucheTeam(parent:Group,f:Frame,name:string,paint=0x244439){
  const p=f.point(0,0),yaw=-Math.atan2(f.dz,f.dx)
  const at=(x:number,z:number)=>f.point(x,-z)
  const team=pair(parent,f)
  const {root,work,cue,occupy,finish:close}=staging(parent,{p,yaw,f,at},name)
  carriage(work,f,paint)
  occupy(.19,0,4.013,1.79)
  occupy(4.56,0,2.973,1.939)
  const seat=(x:number,z:number,h:number,id:number,dye:number)=>{
    const a=performer(root,id,dye)
    a.actor.position.set(x,h,z)
    a.actor.rotation.y=Math.PI/2
    a.pose.pelvis.bone.position.set(0,.562,0)
    for(const [i,{s,hem,train}] of a.pose.sides.entries()){
      a.plant(i,.168*s,.107,.547,-.072,.174*s,1)
      hem.bone.rotation.x=id>=14&&id<=16?-.68:-1.227
      train.bone.rotation.x=id>=14&&id<=16?.023:.242
    }
    return a
  }
  const coachman=seat(1.364,0,.985,5,0)
  const reins=shapeFingers(coachman.pose,false,true)
  const drive=(t:number,d:number,listen:number)=>{
    coachman.pose.head.bone.rotation.set(.094+.123*listen,-.967*listen+.092*Math.cos(t),-.061*listen)
    coachman.pose.spine.bone.rotation.set(.174+.036*Math.cos(1.157*t),-.281*listen,.034*listen)
    for(const [i,{s}] of coachman.pose.sides.entries())coachman.grasp(i,s*.186,.805,.484,-1.412,-.08*s,.234*s)
    coachman.expression(t,d,.164,listen)
    if(d<9)reins(t,0,0)
  }
  return {at,root,cue,seat,drive,finish(){
    const visitors=close()
    return (time:number,pos:P)=>{
      team(pos,time)
      visitors(time,pos)
    }
  }}
}

// The guest raises a folded letter towards the man at the step. The
// coachman looks back to see if he has been given the word to move off.
export function arrival(parent:Group){
  const {at,root,cue,seat,drive,finish}=baroucheTeam(parent,barouche,'Kaleschen i Slotsgaarden')
  onDuty(at(.132,1.346),at(-.589,.173),2,'talk')
  onDuty(at(-.517,1.892),at(.126,1.373),6,'watch')
  onDuty(at(5.662,-1.421),at(5.612,-.557),3,'tend')
  const guest=seat(-.797,.223,.732,2,2)
  const letter=shapeFingers(guest.pose,false,false)
  const paper=piece(root,b=>{
    box(b,0xeee2c9,0,0,0,.147,.097,.012)
    box(b,0x922d1b,0,0,.008,.021,.022,.006)
  })
  cue((t,d)=>{
    const s=t%13.44
    const reply=smooth(s,1.23,2.552)-smooth(s,5.183,6.42)
    const listen=smooth(s,5.57,6.73)-smooth(s,9.97,11.86)
    const nod=Math.sin(6.6*s)*reply
    drive(t,d,listen)
    guest.pose.spine.bone.rotation.set(.148+.171*reply,-.368-.207*reply,.122*reply)
    guest.pose.head.bone.rotation.set(.163+.103*nod,-.633+.174*reply,.057*Math.sin(t))
    guest.grasp(1,.119,.712,.349,-1.253,.213,.275)
    const u=.312+.117*reply,v=.759+.257*reply+.027*nod,x=.345+.031*reply
    guest.grasp(0,-u,v,x,-1.47,-.224,-.397)
    paper.position.set(-.797+x,v+.759,.223+u+.032)
    paper.rotation.set(.466-.731*reply,-.678,.114*nod)
    if(d<9)letter(t,.14,-reply)
    guest.expression(t+.633,d,.297+.369*reply,reply)
  })
  return finish()
}
