import {footingPose, marketPose, survey} from './posture'
import {sell,dip} from './seller'
import {fetchWater} from './waterwork'
import * as T from 'three'
import {clamp,random} from './geometry'
import {brewWork,driveTeam,carryTimber,sentryPose} from './handwork'
import {flight} from './steps'
import {accounts} from './ledger'
import {dressed} from './costume'

const {sin,cos,hypot,atan2,acos,PI}=Math
const tau=2*PI
const thigh=hypot(.429,.035),shin=hypot(.415,.036)
const upperRest=atan2(-.035,.429),lowerRest=atan2(.036,.415)

export type Activity='walk'|'talk'|'tend'|'wait'|'watch'|'brew'|'drive'|'haul'|'sentry'|'write'|'pump'|'sell'|'flowers'|'net'|'browse'|'stoop'

export function createPerson(seed:number,id:number,activity:Activity='walk') {
  const player=id===0
  const rand=random((seed+9)*712121)
  const root=new T.Group()
  root.renderOrder=-4
  const carry=id===7||id===11
  const dress=(id>=6&&id<=11)||id>=14
  const watch=activity==='sentry'
  const seated=activity==='drive'
  const sitting=activity==='net'||activity==='sell'||activity==='flowers'
  const trade=activity==='browse'||activity==='stoop'
  const matched=trade||player||sitting||watch||activity==='brew'||seated||activity==='write'||activity==='pump'
  const scale=matched?1:(.937+(rand()-.5)*.084+(dress?-.018:.026))
  const {actor,pose,detail}=dressed(id,player||watch||seed%3===0?0:1+seed%5)
  root.add(actor)
  const casting=activity==='net'?dip(root,pose):null
  const selling=sitting&&!casting?sell(root,pose,activity==='flowers',seed):null
  const pump=activity==='pump'?fetchWater(root,pose):null
  const work=activity==='write'?accounts(root,pose):watch?sentryPose(pose):activity==='brew'?brewWork(root,pose):activity==='haul'?carryTimber(root,pose):null
  root.scale.set(scale*(matched?1:.95+rand()*.138),scale,scale)
  const driver=seated?driveTeam(pose):null
  const vendor=trade?marketPose(pose,activity==='stoop',seed):null
  const plant=footingPose(pose)
  const {pelvis,spine,chest,head,lids,jaw,bag}=pose
  const limbs=pose.sides.map(side=>({...side,lift:.093,forward:0,pitch:0}))
  const age=id===2||id===9||id===14||id===18
  const world=new T.Quaternion(),local=new T.Quaternion(),sway=new T.Euler()
  const offset=rand()*11,period=2.78+rand()*2.9
  const gesture=rand(),attention=.047+rand()*.365
  let phase=rand(),pace=0
  const stance=player?-.98:rand()>.51?-1:1
  const loose=player||activity==='walk'||activity==='talk'||activity==='wait'||activity==='watch'||activity==='tend'||trade
  const glance=rand()
  const separation=player?.109:.068+.079*rand()
  const amount=player?.971:.644+.347*rand()

  function update(time:number,speed:number,dt:number,distance=0,look=0){
    detail(distance)
    const t=time+offset
    pace+=(speed/scale-pace)*(1-Math.exp(-dt*17))
    const walk=T.MathUtils.smoothstep(pace,.02,.78)
    const run=dress?0:T.MathUtils.smoothstep(pace,1.89,3.98)
    const {x,y,z}=root.position
    const stairs=(player||activity==='walk')&&distance<19?flight([x,z]):undefined
    const weight=stairs?.weight??0
    const heading=root.rotation.y
    const along=stairs?sin(heading)*stairs.dx+cos(heading)*stairs.dz:0
    const across=stairs?cos(heading)*stairs.dx-sin(heading)*stairs.dz:0
    const planar=dress?.764+.265*pace:1.027+.234*pace+Math.max(0,pace-1.71)*.252
    const stride=planar+weight*(Math.min(1.021,2*(stairs?.depth??0)/scale)-planar)
    const prev=phase
    phase=(phase+Math.max(0,pace)*dt/stride)%1
    const usual=Math.min(.611,(dress?.544:.703+.10*run)/stride)
    const contact=usual+(.537-usual)*weight
    if(stairs&&stairs.depth<.48&&Math.abs(along)>.719){
      // Ease into a step per tread. Either foot can lead on arrival.
      const centre=(stairs.station+.048*scale*along)/stairs.depth
      const desired=(centre-.5)*Math.sign(along)/2+contact/2
      const drift=desired-phase
      phase=(1+phase+(drift-.5*Math.round(2*drift))*weight*walk*(1-Math.exp(-dt*17)))%1
    }
    const reach=contact*stride*.5*walk
    const a=phase*tau
    const swing=cos(a-.19+run*.31)*walk
    const wave=sin(a)*walk
    const cycle=cos(a*2)
    const idle=1-walk
    const rest=loose?idle*(1-weight):0
    const shift=stance*(.752+.127*sin(t*.71)+.211*sin(.394*t+1.9))
    const twist=-swing*.078+rest*stance*.135
    const cycleAt=(t*.19+offset)%1
    const serve=activity==='tend'?Math.max(0,sin(cycleAt*tau))**2:0
    const speech=sitting||activity==='talk'||activity==='tend'
    const talk=speech?Math.max(0,sin(t*.97))*(.77+.22*sin(t*4.82)):0
    let yHip=.937+walk*(-.028-.05*run+cycle*(.045*run-.021))
    for(const limb of limbs){
      const step=(phase+(limb.s<0?.5:0))%1
      const u=step/contact,v=Math.max(0,(step-contact)/(1-contact))
      const toe=.489+.56*run
      const pitch=walk*(u<=1?
        -.227*Math.max(0,1-u*5.7)+toe*T.MathUtils.smoothstep(u,.59,1):
        toe-(toe+.227)*T.MathUtils.smoothstep(v,.14,.832))
      const travel=u<=1?reach*(1-2*u):
        reach*(2*v*v*(3-2*v)-1)-sin(tau*v)*(.044+.062*run)*walk
      limb.pitch=pitch*(1-.672*weight)
      limb.forward=travel+idle*(player?.029:.056)*limb.s+.092*limb.s*sin(twist)
      limb.lift=.093*cos(limb.pitch)+(limb.pitch>0?.173:-.052)*sin(limb.pitch)
        +walk*(.058+.203*run+.094*weight)*sin(PI*v)**2
      if(stairs){
        const centre=stairs.station+.095*limb.s*across*root.scale.x+.048*scale*along
        const fixed=centre-(step-contact/2)*stride*scale*along*walk
        const lift=stairs.height(fixed),land=stairs.height(fixed+stride*scale*along*walk)
        const blend=T.MathUtils.smoothstep(v,land>lift?.002:.573,land>lift?.533:1)
        limb.lift+=(lift+(land-lift)*blend-y)*weight/scale
        limb.forward+=(.015*along-.013)*weight*walk
      }
      if(sitting){
        limb.forward=.408+.052*limb.s
        limb.lift=.093
        limb.pitch=0
        yHip=.521
      }
      if(seated){
        limb.forward=.463+.017*limb.s
        limb.lift=.366
        limb.pitch=-.031
      }
      yHip=Math.min(yHip,limb.lift+Math.sqrt((thigh+shin-.001)**2-limb.forward**2))
    }
    pelvis.bone.position.set(.006*sin(t*1.07)*idle+.023*wave,yHip,-.011)
    const ease=shift*rest*amount
    pelvis.bone.position.x+=ease*.051
    pelvis.bone.position.z+=rest*.026
    pelvis.bone.rotation.set(0,twist,.048*ease)
    pelvis.bone.position.y-=rest*(player?.014:.022)
    const breath=.005*sin(t*2.39)
    spine.bone.rotation.set(.019+weight*walk*(.068-.078*along)+.051*walk+.13*run+(age?.079:0)+serve*.238,.132*swing+serve*.13,.032*wave)
    chest.bone.rotation.set(breath,.077*swing+idle*.056*sin(t*.71),-.012*wave+.009*sin(t))
    const glanceAt=survey(t+glance*10.48)
    spine.bone.rotation.z+=ease*.061
    spine.bone.rotation.y-=rest*(stance*.111-glanceAt*.165)
    chest.bone.rotation.x+=rest*.047
    chest.bone.rotation.z-=ease*.144
    chest.bone.rotation.y-=rest*(stance*.149-glanceAt*.221)
    const attentionTo=clamp(look,-.89,.89)
    const nod=sin(t*1.113)*sin(t*1.42)
    head.bone.rotation.set(-.031-.041*walk-.117*run+cycle*walk*.019+nod*idle*.045+serve*.119+talk*.064,
      -.112*swing+.04*sin(t*.52)+idle*(player?.047:attention)*sin(t*.72)+attentionTo,
      -.014*wave+.024*sin(t*1.61))
    head.bone.rotation.y+=glanceAt*rest*(player?.822:.519)
    head.bone.rotation.x+=rest*(.032-.112*glanceAt)
    head.bone.rotation.z+=ease*.031
    const blink=T.MathUtils.smoothstep(Math.abs(t%period-period*.5),0,.098)
    lids.bone.scale.y=.024+.976*blink
    lids.bone.position.z=lids.position.z-head.position.z+.0024*(1-blink)
    jaw.bone.rotation.x=.072*talk*(1+sin(t*16.1))*.5
    bag.bone.rotation.set(.012+.07*walk*sin(a*2-1.3)+run*.06,-swing*.036,.026*wave)
    for(const [i,{s,hip,knee,shoe,shoulder,elbow,hand,knuckle,tips,parcel,hem,train,forward,lift,pitch}] of limbs.entries()){
      // Inverse kinematics for the planted heel and the lifted toe.
      const dy=yHip-lift
      const bend=acos(clamp((dy*dy+forward*forward-thigh**2-shin**2)/(2*thigh*shin),-1,1))
      const upper=atan2(-forward,dy)-atan2(shin*sin(bend),thigh+shin*cos(bend))
      hip.bone.rotation.set(upper-upperRest,0,0)
      knee.bone.rotation.set(bend-lowerRest+upperRest,0,0)
      shoe.bone.rotation.set(pitch-hip.bone.rotation.x-knee.bone.rotation.x,.051*s-twist*.65,0)
      const off=sin(a-.59)*walk*s
      hem.bone.rotation.x=dress?
        Math.min(-.002,hip.bone.rotation.x*.44)-off*.064:
        Math.min(-.007,hip.bone.rotation.x*.76)-.021*walk
      train.bone.rotation.x=Math.max(.023,hip.bone.rotation.x*.69)+.079*walk+.046*off
      hem.bone.rotation.z=off*.032
      train.bone.rotation.z=off*.042
      const motion=idle*Math.max(0,sin(t*.81+s*2))*gesture
      const emphasis=s<0?talk:talk*gesture*.4
      const lurch=s*walk*cos(a-.36+run*.26)
      shoulder.bone.rotation.set(.024+.258*run+lurch*(.378+.315*run)+breath*3+.06*motion,0,
        s*((dress?.087:.04)+(dress?.034:.057)*walk+.019*run+.047*motion))
      elbow.bone.rotation.set(-.039-.123*walk-.881*run-.036*lurch-.44*motion,0,-s*.074*motion)
      hand.bone.rotation.set(.024+sin(t*1.463)*.039+.083*lurch,.14*s,s*(.092+.061*run))
      const comfortable=rest*(.09+.175*(s===1?1:.4)+.06*sin(.524*t+s*1.12))
      shoulder.bone.rotation.x+=comfortable*.376
      shoulder.bone.rotation.z+=s*rest*(.015+.025*sin(t*.986+s*.969))
      elbow.bone.rotation.x-=comfortable+.092*walk
      elbow.bone.rotation.z-=s*rest*(.054+.033*motion)
      // Counter the lean so that the relaxed hand misses the full skirt.
      const close=rest*Math.max(0,stance*s)
      shoulder.bone.rotation.z+=s*.063*close
      elbow.bone.rotation.z+=s*.059*close
      hand.bone.rotation.z-=s*(.126+.057*comfortable)
      hand.bone.rotation.y-=.318*s
      knuckle.bone.rotation.z=-s*(.388+.126*comfortable+.203*run)
      tips.bone.rotation.z=-s*(.394+.151*sin(t*1.62+s)+.291*run)
      if(carry&&s===1){
        shoulder.bone.rotation.set(.164+.084*lurch,0,.312)
        elbow.bone.rotation.set(-.495,.041,.045)
        hand.bone.rotation.set(.091,.005,-.179)
        // The basket hangs from the hand, with a small delayed pendulum swing.
        let ancestor:T.Object3D|null=hand.bone
        local.identity()
        while(ancestor!==actor && ancestor){
          local.premultiply(ancestor.quaternion)
          ancestor=ancestor.parent
        }
        world.setFromEuler(sway.set(.105*wave-.026,.072,.057*off))
        parcel.bone.quaternion.copy(local.invert()).multiply(world)
      }else if(speech){
        shoulder.bone.rotation.x-=.31*serve+.127*emphasis
        elbow.bone.rotation.x-=.54*serve+1.034*emphasis
        elbow.bone.rotation.y-=.406*s*emphasis+.14*s*serve
        hand.bone.rotation.z-=.44*s*emphasis
      }
    }
    vendor?.(t)
    if(rest>0){
      for(const [i,limb] of limbs.entries()){
        const {s}=limb
        const x=s*(.12+.017*amount)
        const z=-separation*s*stance+.015
        plant(i,x,.093,z,0,s*(.184+.132*(s*stance<0?1:0)),rest)
        if(activity==='stoop'){
          const bend=Math.max(0,-limb.hip.bone.rotation.x)
          limb.hem.bone.rotation.x=dress?-.315*bend:-.69*bend
          if(dress){
            limb.hem.bone.position.z=.084*bend-.012
            limb.train.bone.position.y=.943-pelvis.bone.position.y
          }
        }
      }
    }
    selling?.(t,distance)
    const splash=casting?.(t,distance)
    work?.(t)
    pump?.(time,distance)
    return {splash,step:pace>.3&&(prev<.5)!==(phase<.5),bob:-.011*walk*cycle}
  }
  return {root,update,actor,driver}
}
