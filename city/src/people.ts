import {shoes} from './contact'
import {trader} from './saebe/trader'
import {apron} from './skomager/apron'
import {windowGuest} from './windowGuest'
import {cobble} from './skomager/worker'
import {splice} from './peblinge/line'
import {keys} from './peblinge/keys'
import {coiffure} from './paryk/coiffure'
import {grinding} from './svane/grind'
import {kneading} from './bager/knead'
import {playing,stature} from './garden/play'
import {shoeing} from './rasphus/school/shoeing'
import {motion as gait,landing,carryingArms,drape,walkStyle} from './stride'
import {skirtEdge,marketBasket,foldedHands,atEase,footingPose,greeting,marketPose,survey,sling,passerBy,shapeFingers,type Meeting} from './posture'
import {sell,dip,makePosy} from './seller'
import {framedView} from './picture'
import {picturePose} from './picturePose'
import {chooseFlowers} from './posy'
import {fetchWater} from './waterwork'
import * as T from 'three'
import {clamp,random,type P} from './geometry'
import {brewWork,driveTeam,carryTimber,sentryPose} from './handwork'
import {flight} from './steps'
import {accounts} from './ledger'
import {fishScale} from './fishScale'
import {fishBaskets} from './fisk/carry'
import {sweeping} from './sweeping'
import {tavernGuests} from './tavernGuests'
import {painting} from './nyhavn/academy/painter'
import {demonstrate} from './kongens/study/demonstrator'
import {pavingStones} from './kongens/rammer'
import {draughtsman} from './nyhavn/academy/pencil'
import {dressed} from './costume'
import {fitClothes,streetDye} from './wardrobe'

const {sin,cos,hypot,atan2,acos,PI}=Math
const tau=2*PI
const thigh=hypot(.429,.035),shin=hypot(.415,.036)
const upperRest=atan2(-.035,.429),lowerRest=atan2(.036,.415)

export type Activity='porter'|'walk'|'talk'|'tend'|'wait'|'watch'|'brew'|'drive'|'carter'|'haul'|'sentry'|'write'|'bookkeeper'|'paint'|'draw'|'forge'|'armourer'|'ram'|'demonstrate'|'pump'|'sell'|'flowers'|'offer'|'choose'|'net'|'browse'|'stoop'|'greet'|'catch'|'throw'|'splice'|'keys'|'grind'|'coif'|'knead'|'sweep'|'sip'|'listen'|'weigh'|'wave'|'shade'|'cobble'|'portion'|'showPicture'|'seePicture'|'fishwife'

export type Partner={start:number;rate:number;turn:number;side:1|-1}

// Turn the near shoulder back as two pedestrians pass abreast. Anticipate
// the gap in front and unfold again just after the other shoulder clears.
function shoulderRoom(x:number,z:number,yaw:number,other:P){
  const dx=other[0]-x,dz=other[1]-z
  if(dx*dx+dz*dz>3.61)return 0
  const sn=sin(yaw),cs=cos(yaw)
  const side=dx*cs-dz*sn,ahead=dx*sn+dz*cs
  const gap=1-T.MathUtils.smoothstep(Math.abs(side),.65,1.21)
  return clamp(side*1.67,-1,1)*gap*T.MathUtils.smoothstep(ahead,-.582,.067)*(1-T.MathUtils.smoothstep(ahead,.354,1.55))
}

export function createPerson(seed:number,id:number,activity:Activity='walk',partner?:Partner) {
  const porter=activity==='porter'
  if(porter)activity='talk'
  const laden=activity==='fishwife'
  if(laden)activity='walk'
  const player=id===0
  const boy=id===19
  const playingBall=activity==='catch'||activity==='throw'
  const participant=activity==='catch'?1:0
  const atCart=activity==='greet'
  const rand=random((seed+9)*712121)
  const root=new T.Group()
  root.renderOrder=-4
  const dress=(id>=6&&id<=11)||(id>=14&&id<=18)
  const watch=activity==='sentry'
  const carter=activity==='carter'
  const seated=carter||activity==='drive'
  const sketch=activity==='draw'
  const breakfast=activity==='sip'||activity==='listen'
  const cobbler=activity==='cobble'
  const sitting=cobbler||sketch||breakfast||activity==='net'||activity==='sell'||activity==='flowers'||activity==='offer'
  // Only the three seated trader patterns have the fabric gathered
  // over the knees and the stool. Walking skirts hang from the waist.
  if(dress&&sitting&&(id<14||id>16))id=14+id%3
  const carry=id===7||id===11
  const trade=activity==='browse'||activity==='stoop'||activity==='choose'
  const easel=activity==='paint'
  const writing=activity==='write'||activity==='bookkeeper'
  const upstairs=activity==='wave'||activity==='shade'
  const picture=activity==='showPicture'||activity==='seePicture'
  const serves=activity==='portion'
  const hammering=activity==='forge'||activity==='armourer'
  const matched=serves||picture||upstairs||playingBall||activity==='weigh'||activity==='sweep'||activity==='splice'||activity==='keys'||activity==='grind'||activity==='coif'||activity==='knead'||hammering||activity==='ram'||activity==='demonstrate'||easel||boy||trade||player||sitting||watch||activity==='brew'||seated||writing||activity==='pump'
  const scale=porter?(id===4?1.063:.914):playingBall?stature[participant]:boy?(atCart?.756:.697+.112*rand()):matched?1:(.937+(rand()-.5)*.116+(dress?-.018:.026))
  const style=porter?6:player||atCart||watch?0:streetDye(seed)
  const {actor,pose,detail,face}=dressed(id,style,activity==='bookkeeper'||activity==='sip'||activity==='shade'||cobbler,carter)
  if(player||dress||!matched)fitClothes(pose,id,style)
  root.add(actor)
  if(cobbler)apron(actor,pose)
  const ladle=serves?trader(root,pose):null
  const inspect=picture?picturePose(pose,activity==='showPicture'?framedView(root):undefined):null
  const catchBall=playingBall?playing(pose,participant):null
  const casting=activity==='net'?dip(root,pose):null
  const weighing=activity==='weigh'?fishScale(root,pose):null
  const guest=breakfast?tavernGuests(root,pose,activity==='sip'):null
  const selling=activity==='sell'||activity==='flowers'?sell(root,pose,activity==='flowers',seed):null
  const posy=activity==='offer'?chooseFlowers(pose,makePosy(root,.911)):
    activity==='choose'?chooseFlowers(pose):null
  const pump=activity==='pump'?fetchWater(root,pose):null
  const atWindow=upstairs?windowGuest(pose,activity==='wave'):null
  const work=easel?painting(root,pose):sketch?draughtsman(root,pose):
    activity==='splice'?splice(root,pose):
    activity==='keys'?keys(root,pose):
    activity==='grind'?grinding(root,pose):
    activity==='coif'?coiffure(root,pose):
    activity==='knead'?kneading(root,pose):
    cobbler?cobble(root,pose):
    activity==='sweep'?sweeping(root,pose):
    hammering?shoeing(root,pose,activity==='armourer'):
    activity==='ram'?pavingStones(root,pose):
    activity==='demonstrate'?demonstrate(pose):
    writing?accounts(root,pose,activity==='bookkeeper'):watch?sentryPose(pose):
    activity==='brew'?brewWork(root,pose):activity==='haul'?carryTimber(root,pose):null
  // A heavier build adds more depth through the waist than width at
  // the temples. Preserve the reach of every worker fitted to a tool.
  const build=porter?(id===4?-.128:.565):matched?0:rand()-.406
  root.scale.set(scale*(1+.233*build),scale,scale*(1+.274*build))
  const walker=activity==='walk'?walkStyle(seed,id,root.scale.z/scale):undefined
  if(!matched)pose.head.bone.scale.set(1-.136*build,1+.045*build,1-.181*build)
  const driver=seated?driveTeam(pose):null
  const free=!partner&&!laden&&(activity==='walk'||activity==='wait'||activity==='watch')
  const hold=!trade&&(id===10||free&&id===6&&style%2===0)?foldedHands(pose):null
  const stroll=free&&((id===2||id===5)&&style%2===0||(id===8||id===9)&&style%2===1)?
    atEase(pose,dress):null
  const vendor=trade&&!posy?marketPose(pose,activity==='stoop',seed,carry):null
  const plant=footingPose(pose)
  const adjust=player?sling(pose):null
  const encounter=player?passerBy(pose,root):null
  const flex=shapeFingers(pose,carry,seated)
  let near:readonly Meeting[]=[]
  function acknowledge(visible:readonly Meeting[]){
    near=visible
  }
  const welcome=atCart?greeting(pose,root):null
  const sweep=carryingArms(pose,player,dress)
  const settle=drape(pose,dress,player)
  const {pelvis,spine,chest,head}=pose
  if(player)head.bone.rotation.order='YXZ'
  const limbs=pose.sides.map(side=>({...side,lift:.093,forward:0,pitch:0,target:{x:0,z:0,lift:.093,pitch:0}}))
  const soleShade=seated||sitting?undefined:shoes(root,limbs.map(({shoe})=>shoe.bone))
  const age=id===2||id===9||id===14||id===18||id===23
  const brush=dress&&!serves&&!sitting&&!trade&&!hold?skirtEdge(pose):null
  const basket=carry?marketBasket(pose,id===11,free&&style%2===0):null
  const load=laden?fishBaskets(root,pose):null
  const offset=rand()*11,period=2.78+rand()*2.9
  const gesture=rand(),attention=.047+rand()*.365
  let phase=rand(),pace=0
  let stance=player?-.98:rand()>.51?-1:1
  const loose=player||activity==='walk'||activity==='talk'||activity==='wait'||activity==='watch'||activity==='tend'||trade
  const glance=rand()
  const separation=player?.109:.068+.079*rand()
  const amount=player?.971:.644+.347*rand()

  const expression=player?1:dress?.71+.218*rand():.835+.263*rand()
  const stepLength=player?1:.925+rand()*.147-(age?.036:0)
  const shiftRate=player?.554:.396+.327*rand()
  const lead=carry||gesture<.66?-1:1
  const sellingRate=.119+rand()*.058
  const speech=serves||picture||!!partner||!!posy||!!weighing||sitting&&!sketch&&!cobbler||activity==='talk'||activity==='tend'
  const lean=(age?.037:0)+(gesture-.476)*.153
  const shoulderLoad=player?.057:carry?-.076:.038*lead
  let striding=false,lastYaw=0,bank=0,entering=true,restTime=player?0:offset,passing=0

  function update(time:number,speed:number,dt:number,distance=0,look=0,exchange=0,hound?:P,other?:P,address=0,waveAge=-1){
    detail(upstairs?distance*.68:distance)
    const t=time+offset
    // Pedestrians enter the visible neighbourhood already mid-stride.
    // Starting every walker on the same heel caused a marching cadence.
    if(entering){
      pace=speed/scale
      lastYaw=root.rotation.y
      striding=pace>.085
      entering=false
    }
    pace+=(speed/scale-pace)*(1-Math.exp(-dt*17))
    const walk=T.MathUtils.smoothstep(pace,.024,.768)
    const run=dress?0:T.MathUtils.smoothstep(pace,1.797,2.911)
    const {x,y,z}=root.position
    const stairs=(player||activity==='walk')&&distance<19?flight([x,z],y):undefined
    const weight=stairs?.weight??0
    const heading=root.rotation.y
    const yaw=heading-lastYaw
    const turn=clamp(atan2(sin(yaw),cos(yaw))/Math.max(.001,dt),-5,5)
    bank+=(turn*.2*walk-bank)*(1-Math.exp(-dt*8))
    lastYaw=heading
    const along=stairs?sin(heading)*stairs.dx+cos(heading)*stairs.dz:0
    const across=stairs?cos(heading)*stairs.dx-sin(heading)*stairs.dz:0
    const planar=stepLength*(walker?.stride??1)*(dress?.817+.283*pace:1.02+.29*pace+Math.max(0,pace-1.6)*.208)
    const stride=planar+weight*(Math.min(1.021,2*(stairs?.depth??0)/scale)-planar)
    // Start from the foot now bearing the weight. On braking, keep
    // whichever foot is ahead so the knees never cross on the final step.
    if(!striding&&pace>.085&&!stairs)phase=stance<0?.025:.525
    if(walk===1&&!stairs)stance=cos(phase*tau)<0?1:-1
    striding=pace>(striding?.041:.085)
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
    // Support can move across both planted heels. Keep the stance itself
    // unchanged until the first step, so neither shoe slides on the stones.
    restTime=walk===1?0:restTime+dt
    const transfer=rest>0&&!trade?T.MathUtils.smoothstep(-cos(restTime*shiftRate),-.27,.27):0
    const support=stance*(1-2*transfer)
    const shift=support*(.901+.096*sin(t*.71)+.13*sin(.394*t+1.9))
    const flat=walk*(1-weight)
    const sample=gait(phase,pace,run,walker)
    const twist=T.MathUtils.lerp(-swing*.078,sample('yaw'),flat)+rest*stance*.135
    const roll=sample('roll')*.791*flat
    const cycleAt=(t*sellingRate+offset)%1
    const serve=activity==='tend'?T.MathUtils.smoothstep(cycleAt,.12,.33)*(1-T.MathUtils.smoothstep(cycleAt,.48,.76)):0
    const replying=Math.max(0,Math.abs(exchange)-.28)
    // Both sides hear the same uneven phrase. A listener nods before
    // answering, with a quiet gap between the last word and the reply.
    const phrase=partner?time*partner.rate+partner.start:0
    const beat=partner?phrase+.414*sin(.757*phrase)+.31*sin(.392*phrase):0
    const voice=partner?partner.side*sin(beat):0
    const answer=partner&&partner.side*cos(beat)>0?1-T.MathUtils.smoothstep(Math.abs(voice+.37),0,.341):0
    let talk=!speech?replying:(partner?T.MathUtils.smoothstep(voice,.127,.592):Math.max(0,sin(t*.97)))*(.77+.22*sin(t*4.82))
    let yHip=.937+walk*(-.028-.05*run+cycle*(.045*run-.021))
    let maxRise=1.1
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
      if(flat){
        const {s}=limb
        const foot=limb.target=landing(sample,s,step,stride,run,dress,walker)
        const nx=foot.x-s*.092-sample('sway')
        const nz=foot.z+.011+s*.092*sin(twist)
        const maxLeg=Math.sqrt(Math.max(.01,(thigh+shin-.001)**2-nx*nx-nz*nz))
        maxRise=Math.min(maxRise,foot.lift+maxLeg-s*.092*sin(roll))
      }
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
    // Approach full extension softly, avoiding a pop as the knee locks.
    const desired=sample('rise')+.017
    const gap=maxRise-desired
    const rise=(maxRise+desired-Math.sqrt(gap*gap+.00039))*.5
    yHip=T.MathUtils.lerp(yHip,rise,flat)
    pelvis.bone.position.set(.006*sin(t*1.07)*idle+T.MathUtils.lerp(.023*wave,sample('sway'),flat),yHip,-.011)
    const ease=shift*rest*amount
    pelvis.bone.position.x+=ease*.051
    pelvis.bone.position.z+=rest*.026
    pelvis.bone.rotation.set(0,twist,.048*ease+roll)
    pelvis.bone.position.y-=rest*(player?.014:.022)
    const breath=.005*sin(t*2.39)
    spine.bone.rotation.set(.019+weight*walk*(.068-.078*along)+.051*walk+.13*run+(age?.079:0)+serve*.238,.132*swing+serve*.13,.032*wave)
    chest.bone.rotation.set(breath,.077*swing+idle*.056*sin(t*.71),-.012*wave+.009*sin(t))
    const glanceAt=survey(t+glance*10.48)*(partner?.27:1)
    spine.bone.rotation.z+=ease*.061
    spine.bone.rotation.y-=rest*(stance*.111-glanceAt*.165)
    chest.bone.rotation.x+=rest*.047
    chest.bone.rotation.z-=ease*.144
    chest.bone.rotation.y-=rest*(stance*.149-glanceAt*.221)
    const attentionTo=clamp(look+(partner?.turn??0)*(1-Math.min(1,Math.abs(look)*1.6)),-.89,.89)
    const nod=sin(t*1.113)*sin(t*1.42)
    head.bone.rotation.set(-.031-.041*walk-.117*run+cycle*walk*.019+nod*idle*.045+serve*.119+talk*.064,
      -.112*swing+.04*sin(t*.52)+idle*(player?.047:attention)*sin(t*.72)+attentionTo,
      -.014*wave+.024*sin(t*1.61))
    head.bone.rotation.y+=glanceAt*rest*(player?.822:.519)
    head.bone.rotation.x+=rest*(.008-.096*glanceAt)
    head.bone.rotation.z+=ease*.031
    if(partner){
      spine.bone.rotation.x+=.057*talk+.037*answer
      chest.bone.rotation.z-=.054*lead*talk
      chest.bone.rotation.y+=.21*attentionTo
      head.bone.rotation.y-=.21*attentionTo
      head.bone.rotation.x+=.131*answer-.097*talk
    }
    if(flat){
      const tilt=sample('lean')+.112+(age?.067:0)
      const upperYaw=sample('twist')-twist
      const side=sample('side')
      const blend=T.MathUtils.lerp
      const spineAngle=spine.bone.rotation,shoulders=chest.bone.rotation
      spineAngle.set(blend(spineAngle.x,tilt,flat),blend(spineAngle.y,upperYaw*.603,flat),blend(spineAngle.z,side-roll,flat))
      shoulders.set(blend(shoulders.x,tilt*.355+breath,flat),blend(shoulders.y,upperYaw*.397,flat),
        blend(shoulders.z,sample('slant')-side,flat))
      head.bone.rotation.x=blend(head.bone.rotation.x,-1.23*tilt+sample('head')*.686-.027,flat)
      head.bone.rotation.y=blend(head.bone.rotation.y,-.821*sample('twist')+attentionTo+.071*sin(t*.71),flat)
      head.bone.rotation.z=blend(head.bone.rotation.z,-.54*sample('slant'),flat)
      // Shoulders commit to a turn a little after the head.
      spineAngle.z-=bank*(.048+.082*run)
      shoulders.y+=bank*.103
      head.bone.rotation.y+=bank*.302
    }
    if(player||other||passing){
      let pressure=other?shoulderRoom(x,z,heading,other):0
      if(player)for(const person of near){
        if(person.id<0||Math.abs(person.ground-y)>.64)continue
        const side=shoulderRoom(x,z,heading,person.p)
        if(Math.abs(side)>Math.abs(pressure))pressure=side
      }
      passing+=(pressure*flat*(1-run)-passing)*(1-Math.exp(-dt*9.2))
      if(Math.abs(passing)<.001)passing=0
      spine.bone.rotation.y+=.136*passing
      spine.bone.rotation.z+=.072*passing
      chest.bone.rotation.y+=.237*passing
      head.bone.rotation.y-=.302*passing
    }
    // Let the shoulders balance a basket or sling while the head stays
    // level. Between encounters, walkers also look across the street.
    if(player||!matched&&loose){
      const bearing=(1-run)*(1-weight)
      const incline=bearing*(player?.018:lean)
      const scan=free&&!player?glanceAt*flat*(1-T.MathUtils.smoothstep(Math.abs(look)+Math.abs(exchange),0,.41)):0
      spine.bone.rotation.x+=incline
      chest.bone.rotation.z+=bearing*shoulderLoad
      chest.bone.rotation.y+=.23*scan
      head.bone.rotation.x-=.718*incline
      head.bone.rotation.y+=.791*scan
      head.bone.rotation.z-=.64*bearing*shoulderLoad
    }
    const salute=encounter?.(time,pace,dt,near)??0
    for(const [i,{s,hip,knee,shoe,shoulder,elbow,hand,knuckle,tips,hem,train,forward,lift,pitch}] of limbs.entries()){
      // Inverse kinematics for the planted heel and the lifted toe.
      const dy=yHip-lift
      const bend=acos(clamp((dy*dy+forward*forward-thigh**2-shin**2)/(2*thigh*shin),-1,1))
      const upper=atan2(-forward,dy)-atan2(shin*sin(bend),thigh+shin*cos(bend))
      hip.bone.rotation.set(upper-upperRest,0,0)
      knee.bone.rotation.set(bend-lowerRest+upperRest,0,0)
      shoe.bone.rotation.set(pitch-hip.bone.rotation.x-knee.bone.rotation.x,.051*s-twist*.65,0)
      if(flat){
        const foot=limbs[i].target
        plant(i,foot.x,foot.lift,foot.z,foot.pitch,(.092-.061*run)*s,flat)
      }
      const off=sin(a-.59)*walk*s
      hem.bone.rotation.x=dress?
        Math.min(-.002,hip.bone.rotation.x*.44)-off*.064:
        Math.min(-.007,hip.bone.rotation.x*.76)-.021*walk
      train.bone.rotation.x=Math.max(.023,hip.bone.rotation.x*.69)+.079*walk+.046*off
      hem.bone.rotation.z=off*.032
      train.bone.rotation.z=off*.042
      const motion=idle*Math.max(0,sin(t*.81+s*2))*gesture
      const emphasis=s===lead?talk:talk*gesture*.4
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
      const close=rest*Math.max(0,support*s)
      shoulder.bone.rotation.z+=s*.063*close
      elbow.bone.rotation.z+=s*.059*close
      hand.bone.rotation.z-=s*(.126+.057*comfortable)
      hand.bone.rotation.y-=.318*s
      knuckle.bone.rotation.z=-s*(.388+.126*comfortable+.203*run)
      tips.bone.rotation.z=-s*(.394+.151*sin(t*1.62+s)+.291*run)
      if(flat)sweep(i,sample,run,expression,flat)
      if(laden||carry&&s===1)continue
      if(exchange*s>0){
        const beat=replying*(.792+.172*sin(t*5.87)+.119*sin(t*3.411))
        shoulder.bone.rotation.x-=.235*beat
        elbow.bone.rotation.x-=1.372*beat
        elbow.bone.rotation.y-=.432*s*beat
        hand.bone.rotation.z-=.71*s*beat
        hand.bone.rotation.x+=.237*sin(t*4.559)*beat
      }else if(speech){
        const offer=serve*(s===lead?1:.45)
        shoulder.bone.rotation.x-=.55*offer+.255*emphasis
        elbow.bone.rotation.x-=.53*offer+1.061*emphasis
        elbow.bone.rotation.y-=.406*s*emphasis+.14*s*serve
        hand.bone.rotation.z-=s*(.641*emphasis+.388*offer)
        hand.bone.rotation.x+=.241*sin(t*5.49)*emphasis
      }
      brush?.(i)
    }
    hold?.(t,partner?lead*talk:exchange)
    if(!exchange)stroll?.(t,address)
    vendor?.(t,partner?talk:0,attentionTo)
    const bouquet=posy?.(time)
    if(bouquet)talk=bouquet.voice
    const both=basket?.(t,a,walk,bank,dt,exchange)
    load?.(t,a,walk,bank)
    welcome?.(t,dt,hound)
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
    if(loose&&activity!=='stoop')settle(a,walk,run,bank,t,dt)
    adjust?.(time,rest,dt,Math.max(0,passing))
    selling?.(t,distance)
    if(guest)talk=guest(time,distance)
    if(inspect)talk=inspect(time)
    if(ladle)talk=ladle(time)
    if(weighing)talk=weighing(t)
    const splash=casting?.(t,distance)
    work?.(t)
    atWindow?.(t,waveAge,look)
    pump?.(time,distance)
    catchBall?.(time)
    if(face.visible)flex(t,speech?0:talk,speech?lead*talk:exchange,both)
    const weights=face.morphTargetInfluences
    if(face.visible&&weights){
      // A glance settles before the head. Longer rests alternate with a
      // pair of quick shifts to keep attention on a speaker or a purchase.
      const gaze=survey(t+glance*10.48+.172)
      const beat=t*.706+.051*sin(t*3.13)
      const snap=Math.tanh(14*sin(beat*3.31))
      const aside=.049*snap+.042*Math.tanh(18*sin(beat*5.61+glance))
      const pitch=(trade?.128:boy?-.045:-.017)+.043*Math.tanh(8*sin(t*1.272))
      const yaw=clamp(aside+.136*rest*gaze+.21*attentionTo+.112*bank,-.293,.293)
      const greet=atCart&&hound?1-T.MathUtils.smoothstep(hypot(hound[0]-x,hound[1]-z),1.187,2.4):0
      for(const {eye,s} of limbs)eye.bone.rotation.set(pitch+greet*.151,yaw-.044*s,0)
      const until=(t+.26*sin(t*1.462))%period-period*.5
      const blink=1-T.MathUtils.smoothstep(Math.abs(until),.014,until<0?.081:.129)
      const smile=watch?.018:.14+.37*gesture+.39*talk+.55*greet+.216*salute+.095*sin(t*1.824)
      const syllable=.48+.301*sin(17.27*t)+.221*sin(23.62*t+sin(t*3.23))
      // Shape key order in expression.py, identical at both distances.
      weights[0]=Math.max(blink,bouquet?.scent??0)
      const waveSmile=waveAge<0?0:T.MathUtils.smoothstep(waveAge,0,.7)*(1-T.MathUtils.smoothstep(waveAge,3.8,5.4))
      weights[1]=clamp(smile+.29*waveSmile,0,.931)
      weights[2]=clamp(Math.max(address,talk*syllable*1.36+greet*.193),0,1)
      weights[3]=Math.min(1,.12+.53*talk+.74*greet+.39*Math.max(0,sin(t*1.38+glance))**6)
    }
    soleShade?.(stairs?Infinity:distance)
    const speaker=speech&&!casting?talk:undefined
    return {stairs,splash,localTime:picture||serves?time:t,speaker,step:pace>.3&&(prev<.5)!==(phase<.5),bob:-.011*walk*cycle}
  }
  return {root,update,actor,driver,acknowledge}
}
