import {portions} from './soundscape/soap'
import {cobbles,heels,passingFeet} from './soundscape/footwork'
import {marketLife} from './soundscape/market'
import {hearSales,oats} from './soundscape/sales'
import {hearLinenAndPaper,rustling} from './soundscape/cloth'
import {hearTrade,knittingJacks,swarm} from './soundscape/trade'
import {charcoal,hearMeasure} from './soundscape/charcoal'
import {reader as guest} from './hotel/salon-plan'
import {point as hotelAt,floor as hotelFloor} from './hotel/site'
import {clapAt,clapCycle,claps,danceAt,stepTime} from './blegedam/rhythm'
import {interval as farewell,parentAt} from './kladebo/plan'
import {sprayAt,spray} from './vestersoe/rhythm'
import {forge,steam} from './soundscape/forge'
import {swing} from './kalvebodsti/site'
import {turns as swingTurns,period as swingPeriod} from './kalvebodsti/rhythm'
import {churn,game,span} from './sundsti/site'
import {churnTurns,flight,hoop} from './sundsti/rhythm'
import {desk,point as inWorkshop} from './overgade/plan'
import {cabinetContacts,cabinetCycle,planeStroke} from './overgade/activity'
import {planing} from './soundscape/planing'
import {cycle as mouldCycle,contact as rest,spot as mould} from './oesterbroegade/plan'
import {wheel as spindle,wheelAngle} from './nyboder/rock'
import {seat} from './nyboder/elephant'
import {crankAngle} from './frimand/show'
import {point as inShop,wheel as handle} from './frimand/plan'
import {dredging} from './soundscape/dredge'
import {worker as saddler} from './sadel/plan'
import {tightened} from './sadel/stitch'
import {leather} from './soundscape/leather'
import {combStroke} from './paryk/coiffure'
import {bristles} from './soundscape/bristles'
import {rollerMotion} from './kobbertryk/turner'
import {point as inPrintshop,press as copperplate} from './kobbertryk/plan'
import {mortarPeriod,taps} from './svane/grind'
import {bookshop} from './soundscape/quill'
import {fishTrade} from './soundscape/quay'
import {shoemaker} from './soundscape/shoemaker'
import {centre as press} from './wahl/press'
import {brushAt} from './doorstep'
import {pictureTap} from './picturePose'
import {picture} from './ulfeldt'
import {tavernTap} from './tavernGuests'
import {sweepMotion} from './sweepMotion'
import {bakehouse} from './soundscape/bakehouse'
import {read} from './delivery'
import {theatre} from './soundscape/theatre'
import {flutter} from './soundscape/feathers'
import {hearDrill,ropeDrum} from './soundscape/parade'
import {punt} from './krudtloeb/passage'
import {tradeCalls} from './backyards/tradesCalls'
import {players,catchAt} from './garden/play'
import {svane,rim} from './garden/site'
import type {Species} from './grazing/rig'
import {pierHeight} from './glacis/plan'
import {jettyHeight} from './toejhus/jetty'
import {gammelholm} from './gammelholm/plan'
import {orlog} from './orlog/plan'
import {fountain,waterSound} from './waterwork'
import {hallLevel,roomCoords,stair} from './boursePlan'
import street from '../assets/sound/city.mp3'
import clips from '../assets/sound/clips.json'
import stone from '../assets/sound/stone01.wav'
import left from '../assets/sound/wood01.wav'
import right from '../assets/sound/wood02.wav'
import leaves from '../assets/sound/leaves01.wav'
import {type P, along, dist, clamp, random} from './geometry'
import {stoneLevel} from './ridebane/plan'
import {sandUnderfoot} from './ridebane/roomsPlan'
import {ridingSurface} from './ridebane/arena'
import {landing} from './landing'
import {bridge,wallDistance} from './world'
import type {Activity} from './people'
import {chamber,waterside} from './soundscape/space'
import {type Clip,work} from './soundscape/work'
import {centre as well} from './nytorv/well'
import {dokken} from './dokken/plan'
import {court,brewery} from './courts'

const letter=hotelAt(guest.x,guest.d)
const swan=svane.point(0,0)

const mugs=['mug0','mug1','mug2'] as const
const brushing=['sweep0','sweep1','sweep2','sweep3','sweep4','sweep5'] as const
const settingDown=['gilt0','gilt1','gilt2'] as const
const pictureRail=picture.point(0,0)
const chatter:Clip[]=['talk0','talk1','talk2','talk3']
const smith=[.656,1.376,2.214,3.682,4.47,5.184,5.891]
const paving=[.899,2.052,3.205]
const hooves:Clip[]=['hoof0','hoof1','hoof2','hoof3','hoof4','hoof5','hoof6','hoof7']
const pumps:Clip[]=['pump0','pump1','pump2']
const markets:P[]=[[-317,-526],[-199,-236],[-204,-224],[-182,-248],[21,-147],[69,-113],[68,-85],
  [81,-49],[93,-38],[60,-51],[37,-22],[5,-6],[-24,6],[-71,26],
  [268,177],[317,177],[348,186],[393,206],[465,231],[611,-364],[659,-345],[407,-441],[-397,-48],[-485,-53],[220,-102],[811,540],[736,291],[835,-311],[935,-221]]
const byre=court(16.37,48.139)
const breweryWall=brewery.workshop.p
const vat=along(breweryWall[0],breweryWall[1]).point(8.489,1.602)

// Prepare the room response and short effects while the recordings
// download. Let the street draw between the more expensive audio jobs.
async function prepare(ctx:AudioContext){
  await new Promise(requestAnimationFrame)
  const rng=random(842612)
  const {shore,lawn}=waterside()
  await new Promise(requestAnimationFrame)
  const reverb=ctx.createConvolver()
  const tail=ctx.createBuffer(2,Math.floor(ctx.sampleRate*2.39),ctx.sampleRate)
  for(const c of [0,1]){
    const a=tail.getChannelData(c)
    for(let i=0;i<a.length;i++){
      const t=i/ctx.sampleRate
      a[i]=t<.042?0:(rng()-.5)*(.67*Math.exp(-t*10)+.33*Math.exp(-t*2.97))
    }
  }
  await new Promise(requestAnimationFrame)
  reverb.buffer=tail
  await new Promise(requestAnimationFrame)
  const drum=ropeDrum(ctx)
  const hide=leather(ctx)
  await new Promise(requestAnimationFrame)
  const wings=flutter(ctx),hair=bristles(ctx)
  await new Promise(requestAnimationFrame)
  const shaving=planing(ctx),hiss=steam(ctx)
  await new Promise(requestAnimationFrame)
  const pieces=charcoal(ctx)
  await new Promise(requestAnimationFrame)
  const jacks=knittingJacks(ctx),bees=swarm(ctx)
  await new Promise(requestAnimationFrame)
  const paper=rustling(ctx,false),linen=rustling(ctx,true),grain=oats(ctx)
  return {shore,lawn,rng,reverb,drum,wings,hair,hide,shaving,hiss,pieces,jacks,bees,paper,linen,grain}
}

function mix(ctx:AudioContext,bank:AudioBuffer,steps:AudioBuffer[],roomSound:Awaited<ReturnType<typeof prepare>>){
  const {shore,lawn,rng,reverb,drum,wings,hair,hide,shaving,hiss,pieces,jacks,bees,paper,linen,grain}=roomSound
  const output=ctx.createGain(),dry=ctx.createGain()
  output.gain.value=1
  dry.connect(output)
  const guard=ctx.createDynamicsCompressor()
  guard.threshold.value=-6
  guard.ratio.value=8
  guard.knee.value=6
  guard.attack.value=.003
  guard.release.value=.141
  output.connect(guard).connect(ctx.destination)

  // A pair of early reflections and a short, decorrelated decay. Their
  // levels depend on nearby buildings rather than named street zones.
  const echoes=[-1,1].map(s=>{
    const delay=ctx.createDelay(.18),volume=ctx.createGain(),pan=ctx.createStereoPanner()
    const cut=ctx.createBiquadFilter()
    cut.frequency.value=3700
    pan.pan.value=s*.61
    volume.gain.value=0
    dry.connect(delay).connect(cut).connect(volume).connect(pan).connect(output)
    return {s,volume,delay}
  })
  const wet=ctx.createGain(),damp=ctx.createBiquadFilter()
  damp.frequency.value=3280
  wet.gain.value=.2
  dry.connect(damp).connect(reverb).connect(wet).connect(output)

  let pos:P=[0,0],dx=1,dz=0
  function bearing(q:P){
    return clamp(((q[0]-pos[0])*dx+(q[1]-pos[1])*dz)/Math.max(dist(q,pos),1.6),-.93,.93)
  }
  function behind(q:P){
    if(room?.within)return !room.within(q)
    const d=dist(q,pos)
    return d>1&&wallDistance(pos,(q[0]-pos[0])/d,(q[1]-pos[1])/d,d)<d-.15
  }
  // The wall takes the brightness out of an offscreen voice as well
  // as its level. Share the low-pass path across all screened sources.
  const screened=ctx.createBiquadFilter()
  screened.frequency.value=1270
  screened.Q.value=-2
  screened.connect(dry)
  function voice(buffer=bank,muffled=false){
    const src=ctx.createBufferSource(),pan=ctx.createStereoPanner(),gain=ctx.createGain()
    src.buffer=buffer
    src.connect(gain).connect(pan).connect(muffled?screened:dry)
    return {src,level:gain.gain,pan:pan.pan}
  }
  type Voice=ReturnType<typeof voice>
  const tails=new Map<Voice,{q?:P,gain:number,range:number,end:number}>()
  let height=0
  function hit(name:Clip|number,gain:number,pan:number,pitch=1,delay=0,q?:P){
    if(gain<.002)return
    const v=voice(typeof name==='number'?steps[name]:bank,!!q&&name!=='bell'&&behind(q))
    v.pan.value=clamp(pan,-1,1)
    v.level.value=gain
    v.src.playbackRate.value=pitch
    const t=ctx.currentTime+delay
    if(typeof name==='number'){
      v.src.start(t)
    }else{
      const [start,duration]=clips[name]
      if(duration>.65)tails.set(v,{q,gain,range:q?dist(q,pos):0,end:t+duration/pitch})
      if(name==='wagon')v.pan.setValueAtTime(pan,t).linearRampToValueAtTime(-pan,t+duration/pitch)
      v.src.start(t,start,duration)
    }
  }
  // Release the source entirely after its fade. In particular a long
  // walk should not leave a silent wheel loop running for every cart.
  function loop(name:Clip|AudioBuffer,rate=1,phase=rng(),attack=.185){
    let v:Voice|undefined
    const buffer=typeof name==='string'?bank:name
    const [start,duration]=typeof name==='string'?clips[name]:[0,name.duration]
    return (gain:number,pan=0,pitch=rate)=>{
      const t=ctx.currentTime
      if(gain<.0009){
        if(!v)return
        v.level.setTargetAtTime(0,t,.109)
        v.src.stop(t+.767)
        v=undefined
        return
      }
      if(!v){
        v=voice(buffer)
        v.src.loop=true
        v.src.loopStart=start
        v.src.loopEnd=start+duration
        v.src.playbackRate.value=pitch
        v.level.value=0
        v.pan.value=pan
        v.src.start(t,start+(phase*duration+t*rate)%duration)
      }
      v.level.setTargetAtTime(gain,t,attack)
      v.pan.setTargetAtTime(pan,t,.156)
      if(Math.abs(pitch-rate)>.001||name==='rumble')v.src.playbackRate.setTargetAtTime(pitch,t,.222)
    }
  }
  const breeze=loop('breeze',1.045),trees=loop('leaves',.876)
  const drench=loop('water',1.41,.349,.067)
  const pour=loop('water',.927),spouts=loop('water',.721)
  const docks=loop('mooring',.952)
  const babble=loop('distant',.936),square=loop('market',1,.67,.53)
  const lap=loop('lap',.943),wash=loop('wash',.767,.225)
  // The roof recording contains a conspicuous repeated call. Let birds
  // answer from different eaves, with actual silence between phrases.
  function eaves(power:number){
    const [start,duration]=clips.roofs
    const t=ctx.currentTime,span=1.86+rng()*2.75
    const v=voice()
    v.pan.value=(rng()-.5)*1.58
    v.src.playbackRate.value=.893+.238*rng()
    v.level.setValueAtTime(0,t).linearRampToValueAtTime(power,t+.487)
      .setValueAtTime(power,t+span-.659).linearRampToValueAtTime(0,t+span)
    v.src.start(t,start+rng()*(duration-span*1.14))
    v.src.stop(t+span)
    tails.set(v,{gain:power,range:0,end:t+span})
  }
  const cabinet=desk.point(0,.281),bench=inWorkshop(6.817,1.999)
  const scrape=loop(shaving,1,0,.026)
  const dairy=churn.point(0,-.478)
  const field=game.point(0,0)
  const ropes=swing.point(0,0)
  const treadle=seat.point(spindle.x,-spindle.z)
  const crank=inShop(handle.x,handle.d)
  const contact=inPrintshop(copperplate.x,copperplate.d)
  const rollers=loop('rumble',.683,.338)
  const carts=new Map<number,{rumble:ReturnType<typeof loop>;last:number;creak:number;heel:number}>()
  let tick=0,due=-1,heel=0,lastPress=-1
  let tweet=0,cry=0,dog=0,rig=0,horse=0,swirl=-1
  let caught=-1
  let lastDraw=-1,pigeon=0,reply=0,shift=0,lastSmith=-1,lastRam=-1,lastMortar=-1
  let weight=0,leftRight=0,room:ReturnType<typeof chamber>
  let lastEar:P|undefined,roofCall=false
  let gathered=false
  const near=(q:P,r:number)=>{
    const d=room?.within?dist(q,pos):Math.hypot(dist(q,pos),height)
    return d<r?(1-d/r)**1.39*(behind(q)?.188:1):0
  }
  const local=marketLife(ctx,dry,hit,near,bearing)
  const baker=bakehouse(hit,loop('embers',.947,.723),near,bearing)
  const drill=hearDrill(hit,steps.push(drum)-1,near,bearing)
  const sounds=work(hit,rng,near,bearing)
  const acts=theatre(hit,near,bearing)
  const mill=dredging(hit,near,bearing)
  const sheets=hearLinenAndPaper(hit,steps.push(paper)-1,steps.push(linen)-1,near,bearing)
  const trade=hearTrade(hit,steps.push(jacks)-1,loop(bees,1,.214,.121),near,bearing)
  const measure=hearMeasure(hit,steps.push(pieces)-1,near,bearing)
  const iron=forge(hit,steps.push(hiss)-1,near,bearing)
  const books=bookshop(hit,near,bearing)
  const fish=fishTrade(hit,near,bearing)
  const cobble=shoemaker(hit,near,bearing)
  const soap=portions(hit,near,bearing)
  const comb=steps.push(hair)-1
  const lastStroke=new WeakMap<P,number>()
  let lastSweep=-1,swish=0,lastTankard=-1,lastPicture=-1
  let response:P|undefined,voicePower=0,previousTalk=0
  const feather=steps.push(wings)-1,stitch=steps.push(hide)-1
  const sales=hearSales(hit,steps.push(grain)-1,stitch,near,bearing)
  // Stretch just the first downstroke of the pigeon flutter. Each
  // impulse follows the larger bird's own wing, including on landing.
  function wingBeat(q:P,power:number){
    const gain=near(q,24)*power
    if(gain<.012)return
    const v=voice(steps[feather])
    v.level.value=.427*gain
    v.pan.value=bearing(q)
    v.src.playbackRate.value=.397+.061*rng()
    v.src.start(ctx.currentTime,0,.142)
  }
  let longFlight=true
  function flush(q:P,to:P,delay:number){
    const power=near(q,20)
    if(power<.018)return
    const pitch=.921+rng()*.179
    // Both recordings contain a group lifting off. Follow the first
    // bird across the aisle, with one recording per flock.
    const [start,duration]=clips[longFlight?'takeoff':'flurry']
    longFlight=!longFlight
    const v=voice(bank,behind(q))
    const t=ctx.currentTime+delay
    v.level.value=.211*power
    v.pan.setValueAtTime(bearing(q),t)
      .linearRampToValueAtTime(bearing(to),t+duration/pitch)
    v.src.playbackRate.value=pitch
    v.src.start(t,start,duration)
  }

  // This is fed by the cast already in earshot. No extra walk through
  // the city population. Use the same gesture time as the figure's rig.
  function hear(q:P,ground:number,action:Activity,localTime=tick,speaker?:number){
    if(Math.abs(height-ground)>4.1)return
    if(action==='write'||action==='bookkeeper'){
      if(dist(q,pos)<5.2)books.writing(q,localTime,action==='bookkeeper')
      return
    }
    if(action==='sweep'){
      if(dist(q,pos)>11)return
      const {x,z,progress,stroke}=sweepMotion(localTime)
      if(stroke===undefined||stroke===lastSweep||progress<.056||progress>.33)return
      lastSweep=stroke
      swish=(swish+1+Math.floor(rng()*(brushing.length-1)))%brushing.length
      const brush=brushAt(x,z)
      hit(brushing[swish],near(brush,10)*(.12+.063*rng()),bearing(brush),.776+.198*rng(),0,brush)
      return
    }
    if(action==='showPicture'&&dist(q,pos)<8){
      const tap=pictureTap(localTime)
      if(tap!==undefined&&tap!==lastPicture){
        lastPicture=tap
        hit(settingDown[tap%settingDown.length],near(pictureRail,8)*.238,bearing(pictureRail),.788+.09*rng(),0,pictureRail)
      }
    }
    if(action==='sip'&&dist(q,pos)<7){
      const tap=tavernTap(tick)
      if(tap!==undefined&&tap!==lastTankard){
        lastTankard=tap
        hit(mugs[tap%mugs.length],near(q,7)*(.15+rng()*.042),bearing(q),.924+rng()*.15,0,q)
      }
    }
    if(action==='weigh'&&dist(q,pos)<11)fish.weigh(localTime)
    if(action==='coif'){
      const mark=combStroke(localTime)
      if(mark===undefined||mark===lastStroke.get(q)||dist(q,pos)>5.6)return
      lastStroke.set(q,mark)
      hit(comb,near(q,5.6)*.081,bearing(q),.968+rng()*.078,0,q)
      return
    }
    if(action==='grind'){
      const phase=localTime%mortarPeriod
      if(lastMortar>=0&&phase-lastMortar<.22&&dist(pos,q)<8&&taps.some(t=>lastMortar<t&&phase>=t)){
        const power=near(q,8),pan=bearing(q)
        hit('board',power*(.137+rng()*.048),pan,1.33+rng()*.121,0,q)
        hit('tap',power*.061,pan,1.225+rng()*.116,.009,q)
      }
      lastMortar=phase
      return
    }
    if(action==='knead')return baker.knead(q,localTime)
    if(action==='cobble')return cobble(q,localTime,pos)
    if(action==='portion')return soap(localTime,pos)
    if(action==='forge'||action==='ram'){
      const forge=action==='forge'
      const period=forge?7.814:5.172
      const phase=localTime%period,last=forge?lastSmith:lastRam
      if(forge)lastSmith=phase
      else lastRam=phase
      if(last>=0&&phase-last<.27&&(forge?smith:paving).some(at=>last<at&&phase>=at)){
        hit(forge?'ring':'ram',near(q,37)*(forge?.61:.846),bearing(q),
          (forge?.845:.923)+rng()*.147,dist(q,pos)/343,q)
      }
      return
    }
    if(!gathered)return
    const distant=dist(q,pos)
    if(distant>20)return
    if(action==='sentry'){
      if(tick>shift&&distant<9){
        const power=near(q,14)
        hit('cloth',power*.194,bearing(q),.815)
        hit('buckle',power*.173,bearing(q),.79+rng()*.151,.157)
        hit(heels[heel%6],power*.173,bearing(q),.844,.302)
        shift=tick+6+rng()*12
      }
      return
    }
    if(speaker===undefined&&action!=='talk'&&action!=='tend'&&action!=='flowers'&&action!=='sell'&&action!=='browse')return
    const strength=(1-distant/20)**1.65*(behind(q)?.087:1)
    weight+=strength
    leftRight+=strength*bearing(q)
    // Pick a speaker after the whole group has been heard. Prefer the
    // person taking a turn in the conversation over an incidental gesture.
    const speaking=speaker??Math.max(0,Math.sin(.97*localTime))*.64
    const power=strength*speaking
    if(tick>reply&&speaking>.4&&power>Math.max(.127,voicePower)){
      response=q
      voicePower=power
    }
  }
  function update(clock:number,p:P,yaw:number,overhead:boolean,y=0){
    tick=clock
    height=y
    pos=p
    dx=Math.cos(yaw)
    dz=Math.sin(yaw)
    gathered=false
    acts(clock,p)
    mill(clock,lastPress,p)
    iron(clock,lastPress,p)
    measure(clock,lastPress,p)
    trade(clock,lastPress,p)
    sheets(clock,lastPress,p)
    sales(clock,lastPress,p)
    if(dist(p,bench)<9){
      const cut=planeStroke(clock)
      scrape(near(bench,9)*.488*cut,bearing(bench),.584+.625*cut)
    }else scrape(0)
    if(lastPress>=0&&clock-lastPress<.19){
      if(Math.abs(y-hotelFloor)<.19&&dist(p,letter)<8){
        const lift=(t:number)=>Math.floor((clock-t)/13.517)!==Math.floor((lastPress-t)/13.517)
        if(lift(4.12)||lift(7.08))hit('cloth',.148*(1-dist(letter,p)/8),bearing(letter),1.332,0,letter)
      }
      if(dist(p,danceAt)<19){
        const cue=(cycle:number,t=0)=>Math.floor((clock-t)/cycle)!==Math.floor((lastPress-t)/cycle)
        if(cue(stepTime)){
          const side=Math.floor(clock/stepTime)%2===0?1:-1
          const level=near(danceAt,10),pan=bearing(danceAt)
          hit(3,level*.514,pan+.172*side,.978+.048*side,0,danceAt)
          hit('cloth',level*.057,pan-.082*side,.886+rng()*.273,.05,danceAt)
        }
        for(const at of claps)if(cue(clapCycle,at)){
          hit(rng()<.53?'hand0':'hand1',near(clapAt,13)*.348,bearing(clapAt),1.146+rng()*.207,0,clapAt)
        }
      }
      if(dist(p,parentAt)<6){
        const lift=(t:number)=>Math.floor((clock-t)/farewell)!==Math.floor((lastPress-t)/farewell)
        if(lift(.57)||lift(7.68))hit('cloth',near(parentAt,6)*.164,bearing(parentAt),1.142,0,parentAt)
      }
      if(dist(p,ropes)<12){
        const half=(t:number)=>Math.floor(swingTurns(t)*2)
        const top=half(clock)
        if(top!==half(lastPress)){
          const pan=bearing(ropes),gain=near(ropes,12)
          hit('squeal',gain*.106,pan,top%2?1.115:1.381,0,ropes)
          hit('sail',gain*.185,pan,1.176,swingPeriod*.25-.53,ropes)
        }
      }
      if(dist(p,field)<17){
        const {turn,age,side}=hoop(clock)
        const launch=turn!==hoop(lastPress).turn
        // At release and catch the sticks reach inward from the two players.
        if(launch||age>=flight&&age-(clock-lastPress)<flight){
          const q=game.point((launch?side:-side)*(span-.787),0)
          const strength=near(q,13),pan=bearing(q)
          hit('board',strength*(launch?.166:.216),pan,1.61+side*.116,0,q)
          if(!launch)hit('board',strength*.097,pan,1.478-side*.107,.043,q)
        }
      }
      if(dist(p,dairy)<9){
        const stroke=Math.floor(churnTurns(clock))
        if(stroke!==Math.floor(churnTurns(lastPress))){
          const strength=near(dairy,9),pan=bearing(dairy)
          hit('tap',strength*.141,pan,.802+.076*Math.sin(stroke*2.35),0,dairy)
          hit('swirl',strength*.124,pan,1.637+.159*Math.sin(stroke*5.2),.027,dairy)
        }
      }
      if(dist(p,cabinet)<8){
        for(const t of cabinetContacts){
          if(Math.floor((clock-t)/cabinetCycle)!==Math.floor((lastPress-t)/cabinetCycle)){
            hit('board',near(cabinet,8)*.127,bearing(cabinet),t===cabinetContacts[0]?.965:1.168,0,cabinet)
          }
        }
      }
      // The plaster round settles on its wooden bed.
      if(dist(p,mould)<9&&Math.floor((clock-rest)/mouldCycle)!==Math.floor((lastPress-rest)/mouldCycle)){
        hit('board',near(mould,9)*.262,bearing(mould),1.115,0,mould)
      }
      // Knock at the foot of the stroke. The spinner varies her tempo.
      if(dist(p,treadle)<5){
        const beat=(t:number)=>Math.floor(wheelAngle(t)/(2*Math.PI)+.25)
        const turn=beat(clock)
        if(turn!==beat(lastPress))hit('board',near(treadle,5)*.094,bearing(treadle),1.284+.078*Math.sin(turn*7),0,treadle)
      }
      // A runner changes direction twice per turn, slowing with the crank.
      if(dist(p,crank)<5){
        const slide=Math.floor(crankAngle(clock)/Math.PI)
        if(slide!==Math.floor(crankAngle(lastPress)/Math.PI)){
          hit('tap',near(crank,5)*.143,bearing(crank),slide%2?1.248:1.591,0,crank)
        }
      }
    }
    if(dist(p,press)<8)books.binding(clock,lastPress)
    // The plate and blanket are pulled between the two cylinders in
    // four pushes. The sound follows the pressure on the star's handle.
    if(dist(p,contact)<9){
      const {effort,direction,local,index}=rollerMotion(clock)
      const power=near(contact,9),pan=bearing(contact)
      rollers(power*effort*.312,pan,.577+.067*direction+.227*effort)
      if(local>=.857&&local-(clock-lastPress)<.857&&clock-lastPress<.19){
        hit('board',power*(index===3?.133:.076),pan,.695+.061*direction,.016,contact)
      }
    }else rollers(0,0)
    if(clock-lastPress<.19&&dist(p,saddler)<7&&tightened(clock,lastPress)){
      hit(stitch,near(saddler,7)*.213,bearing(saddler),.86+.25*rng(),0,saddler)
    }
    lastPress=clock
    if(tick<due&&tick>due-.18)return
    due=tick+.127
    gathered=true
    const t=ctx.currentTime
    output.gain.setTargetAtTime(overhead?.146:1,t,.29)
    const jump=lastEar&&dist(lastEar,p)>18
    // Enabling sound late must not trigger every overdue call at once.
    if(!lastEar||jump){
      tweet=tick+2.6+rng()*6
      dog=tick+24+rng()*42
      cry=tick+1.3+rng()*4
      reply=tick+.43+rng()*1.7
      pigeon=tick+7+rng()*9
    }
    lastEar=p
    if(jump)weight=leftRight=0
    if(response&&!jump&&dist(p,response)<15){
      previousTalk=(previousTalk+1+Math.floor(rng()*(chatter.length-1)))%chatter.length
      hit(chatter[previousTalk],voicePower*(room?.church?.033:.127),bearing(response),.954+rng()*.095,0,response)
      reply=tick+4.3+rng()*5.6
    }
    voicePower=0
    response=undefined
    for(const [v,track] of tails){
      if(t>track.end){tails.delete(v);continue}
      if(jump){
        v.level.cancelScheduledValues(t)
        v.level.setTargetAtTime(0,t,.038)
        v.src.stop(t+.266)
        tails.delete(v)
        continue
      }
      if(!track.q)continue
      const d=dist(track.q,p)
      v.pan.setTargetAtTime(bearing(track.q)*.89,t,.109)
      v.level.setTargetAtTime(track.gain*clamp((track.range+4)/(d+4),0,1.156),t,.139)
    }
    let w=0
    for(const {s,delay,volume} of echoes){
      const d=wallDistance(p,dx*s,dz*s,24)
      delay.delayTime.setTargetAtTime(clamp(d*2/343,.007,.137),t,.399)
      volume.gain.setTargetAtTime(.32/(1+d*.3),t,.18)
      w+=clamp(1-d/19,0,1)*.5
    }
    room=chamber(p,height+1.43)
    baker.oven(tick,p)
    const high=clamp((height-8)/28,0,1)
    const outdoors=room?(room.passage?.487:room.church?.058:.139):1
    const outside=outdoors*(1-high*.83)
    const {edge,distance,park}=shore(p)
    const street=w*(1-high)
    wet.gain.setTargetAtTime(room?.tail??(.086+.327*street),t,.254)
    damp.frequency.setTargetAtTime(room?3750:2490,t,.216)
    const gust=1+.184*Math.sin(t*.357)+.098*Math.cos(t*.88)
    breeze((.081-.039*street+.139*high)*outdoors*gust,.354*Math.sin(t*.087))
    trees((park?.128:.011)*outside*gust,.312)
    const sea=distance<51?outside*(1-distance/51)*(behind(edge)?.19:1):0
    // Both the fixed stalls and the conversations contribute to one
    // crowd. Blend their bearings as the listener walks between stalls.
    let vendors=0,sides=0,total=0
    for(const q of markets){
      if(Math.abs(q[0]-p[0])>47||Math.abs(q[1]-p[1])>47)continue
      const level=near(q,47)
      if(!level)continue
      vendors=Math.max(vendors,level)
      total+=level
      sides+=level*bearing(q)
    }
    const marketPan=sides/Math.max(.25,total)
    const mood=clamp(weight*.37,0,1)
    const groupPan=leftRight/Math.max(.246,weight)
    const market=vendors*.221+mood*.048
    const swell=1+.125*Math.sin(t*.713)+.09*Math.sin(t*1.082)
    square(market*outside*(1-.38*sea)*swell,.52*marketPan+.23*mood*groupPan,.988+.031*Math.sin(t*.29))
    const dispersed=(park?.011:.023+.017*street)+vendors*.104
    babble(dispersed*(room?.within?.447:outside)*(1-.42*sea),-.31*marketPan+.133*Math.sin(t*.217))
    local(tick,p,outside,street,sea)
    weight=leftRight=0
    const haven=p[0]>505&&p[1]>-1300&&p[1]<550||p[0]>104&&p[0]<330&&p[1]>219&&p[1]<470
    const shorePan=bearing(edge)
    lap(.217*sea**1.88,shorePan*.692,.93+.043*Math.cos(t*.37))
    wash(.203*sea**1.59,shorePan*.376,.777+.049*Math.sin(t*.197))
    docks(haven?.172*sea**1.483:0,.571*bearing(edge))
    // The fountain's collision ring surrounds the spouts. Project
    // towards the listener so its own kerb never silences the water.
    const origin=park?swan:well
    const radius=park?rim+.36:6.8,d=dist(p,origin)
    const splash=d<35?near([origin[0]+(p[0]-origin[0])*radius/Math.max(radius,d),
      origin[1]+(p[1]-origin[1])*radius/Math.max(radius,d)],27):0
    spouts(splash*(park?.196:.278),bearing(origin))
    const receiver=catchAt(tick)
    if(receiver>=0&&receiver!==caught&&dist(p,players[receiver])<13){
      const q=players[receiver],volume=near(q,13)
      hit(3,volume*.446,bearing(q),1.422,0,q)
      hit('cloth',volume*.197,bearing(q),1.251,.039,q)
    }
    caught=receiver
    drill(tick)
    sounds(tick,p,outside,park,street)
    tradeCalls(tick,hit,near,bearing)
    if(tick>pigeon){
      hit('pigeon',outside*(.043+.078*street),rng()*1.8-.9,.884+rng()*.197)
      pigeon=tick+16+rng()*32
    }
    if(tick>tweet){
      const volume=outside*(park?.095:.052)*(1-.75*sea)*(.68+.74*rng())
      if(!roofCall&&rng()<.43){
        if(volume>.008)eaves(volume)
        roofCall=true
      }else{
        hit(rng()<.61?'chirp':'sparrows',volume,rng()*1.8-.9,.871+rng()*.243)
        roofCall=false
      }
      tweet=tick+(park?4.7:9.58)+rng()*(park?8:18)
    }
    if(tick>cry&&sea>.085){
      const group=rng()<.467
      hit(group?'gulls':'gull',sea*(group?.054:.082)*(.8+rng()*.67),bearing(edge)*.61+rng()*.56-.28,.893+rng()*.165)
      cry=tick+11+rng()*19
    }
    if(tick>rig&&sea>.228&&haven){
      hit(rng()<.53?'pulley':'hull',.159*sea,bearing(edge),.879+rng()*.196,0,edge)
      rig=tick+6.23+rng()*12.85
    }
    if(tick>dog){
      hit('bark',outside*(.063+rng()*.036),rng()*1.6-.8,.832+rng()*.146)
      dog=tick+34+rng()*67
    }
    if(tick>horse&&dist(p,byre)<21){
      hit(rng()<.43?'snort':'breathe',near(byre,22)*.389,bearing(byre),.912+rng()*.157)
      horse=tick+2.331+rng()*7.229
    }
    if(tick>swirl&&dist(p,vat)<12){
      hit('swirl',near(vat,13)*.318,bearing(vat),.712+rng()*.31)
      swirl=tick+1.86+rng()*.51
    }
    const pumping=dist(p,fountain)<18
    const {draw,flow}=waterSound(tick)
    const power=pumping?near(fountain,18):0
    const pan=bearing(fountain)
    if(draw!==lastDraw&&draw>=0&&pumping)hit(pumps[draw%pumps.length],.274*power,pan,.839+.103*rng())
    lastDraw=draw
    pour(.462*flow*power,pan)
    drench(.215*spray(tick)*near(sprayAt,11),bearing(sprayAt))
    for(const [id,c] of carts)if(clock-c.last>.32||clock<c.last){
      c.rumble(0)
      carts.delete(id)
    }
  }

  let snuffle=false
  function wheel(q:P,d:number,pace:number,step:boolean,i:number,breath?:P){
    let c=carts.get(i)
    if(!c){
      c={rumble:loop('rumble'),last:0,creak:tick+1.31+rng()*4.273,heel:Math.abs(i)*2}
      carts.set(i,c)
    }
    // A passing horse breathes between footfalls. Use the muzzle for
    // direction, before the slower wagon and harness update.
    if(breath&&dist(breath,pos)<13){
      snuffle=!snuffle
      hit(snuffle?'snuffle':'blow',.313*near(breath,13),bearing(breath),.966+rng()*.078,0,breath)
    }
    if(tick-c.last<.084&&tick>=c.last&&!step)return
    const gain=near(q,34)/(1+.147*d)
    if(tick-c.last>.084||tick<c.last){
      if(i>=0)c.rumble(gain*.334*pace,bearing(q),.48+pace*.416)
      c.last=tick
    }
    if(step){
      c.heel=(c.heel+1)%8
      hit(hooves[c.heel],gain*(.252+rng()*.136),bearing(q),.875+rng()*.192,d/343,q)
      if(c.heel%3===0)hit('buckle',gain*.067,bearing(q),.8+rng()*.377,.07+d/343,q)
    }
    if(tick>c.creak&&pace>.39){
      hit('squeal',gain*.164,bearing(q),.847+rng()*.233,0,q)
      c.creak=tick+4+rng()*7.71
    }
  }

  let shoe=0
  function millStep(q:P){
    const gain=near(q,23),pan=bearing(q)
    shoe=(shoe+3)%hooves.length
    hit(hooves[shoe],gain*.234,pan,.852+.16*rng(),0,q)
    hit(shoe%2?1:2,gain*.533,pan,.759+.137*rng(),.012,q)
  }
  function hoof(left:boolean,trot:number,soft:boolean){
    const pan=(left?-1:1)*(.109+.064*rng())
    const sand=soft||lawn(pos)||sandUnderfoot(pos)
    const deck=bridge(pos)
    const gain=(.383+.085*rng()+.052*trot)*(sand?.44:deck?.66:1)
    const pitch=(.842+.19*rng())*(sand?.86:1)
    shoe=(shoe+3)%hooves.length
    hit(hooves[shoe],gain,pan,pitch)
    if(trot>.38)hit(hooves[(shoe+2)%hooves.length],gain*trot*.58,-pan,pitch*1.061,.026)
    if(sand)hit(3,1.317,pan,.83+rng()*.235)
    if(deck)hit(left?1:2,.91,pan,.714+rng()*.133)
    if(shoe%2===0)hit('buckle',.059+trot*.073,pan*.5,.84+rng()*.246,.047)
    if(shoe%3===0)hit('cloth',.093,-pan*.87,.74+rng()*.273,.063)
  }

  const soles=cobbles(ctx,bank,steps[0]).map(b=>steps.push(b)-1)
  const audible=passingFeet(),shoeRandom=random(7129)
  let own=0,other=2,lastStep=-1
  function step(q:P,player:boolean,speed:number){
    const d=dist(q,pos)
    if(!player){
      // A hard shoe reads clearly up close. More distant walkers belong
      // in the crowd bed. Leave a little space around the player's attack.
      if(speed<.24||d>6.2||height>10&&!room||tick-lastStep<.098&&d>1.75)return
      if(!audible(tick,d,bearing(q),q,behind))return
    }else lastStep=tick
    const side=player?++heel%2:Math.floor(shoeRandom()*2)
    const pan=player?(side-.5)*.24:bearing(q)
    const run=clamp((speed-1.6)/2,0,1)
    const pitch=(player?.884+shoeRandom()*.128:.865+shoeRandom()*.334)+.034*side+.047*run
    const strength=player?.353+.063*run:.224*(1-d/6.2)**1.4
    const gain=strength*(.806+shoeRandom()*.278)
    const upper=hallLevel(q)!==undefined
    if(upper&&roomCoords(q)[0]<stair.start){
      hit(1+side,gain*(side?4.51:3.72),pan,pitch*.874)
      hit(heels[Math.floor(shoeRandom()*heels.length)],gain*.284,pan,pitch*1.063)
    }else if(room?.wood||punt.level(q)!==undefined||dokken.level?.(q)!==undefined||jettyHeight(q)!==undefined||pierHeight(q)!==undefined||
      height>.24&&(gammelholm.level?.(q,height)!==undefined||orlog.level?.(q,height)!==undefined)||landing(q)||bridge(q)&&stoneLevel(q)===undefined){
      hit(1+side,gain*(side?4.94:3.93),pan,pitch)
    }else if(ridingSurface(q)!==undefined||sandUnderfoot(q)){
      hit(3,gain*4.29,pan,pitch*.826)
    }else if(!room&&lawn(q))hit(3,gain*5.25,pan,pitch)
    else {
      const n=(player?own:other)+1+Math.floor(shoeRandom()*(soles.length-1))
      const index=n%soles.length
      if(player)own=index
      else other=index
      hit(soles[index],gain,pan,pitch,player?0:d/343)
    }
    if(player&&shoeRandom()<.36+.27*run)hit('cloth',(.027+.028*run)*(.73+.52*shoeRandom()),pan,.79+shoeRandom()*.409,.033+.043*shoeRandom())
  }
  // The grazing rig offers only animals with raised heads. Allow a reply
  // from a different part of the flock before a longer, uneven silence.
  let previous:P|undefined,answer=false,nextCall=0
  function call(q:P,species:Species){
    if(tick<nextCall||previous===q&&tick<nextCall+1.728)return
    const cow=species==='cow',lamb=species==='lamb'
    const power=near(q,cow?46:37)
    if(power<.031)return
    const name=cow?rng()<.54?'cow':'bellow':lamb?'lamb':rng()<.61?'ewe':'flock'
    const level=(cow?.364:lamb?.238:.297)*power
    hit(name,level,bearing(q),(lamb?1.267:.924)+.132*rng(),dist(pos,q)/343,q)
    previous=q
    answer=!answer&&!cow&&rng()<.354
    nextCall=tick+(answer?1.41+rng()*1.42:cow?9.27+rng()*19:5.76+rng()*10.62)
  }
  function strain(q:P){
    fish.strain(q,tick)
  }
  function greet(q:P){
    hit('goddag',.521*near(q,9),bearing(q),1,0,q)
    reply=tick+2.1
    response=undefined
  }
  function slide(open:boolean){
    hit('board',open?.213:.157,-.216,open?.967:1.174)
    hit('buckle',.084,.159,open?1.216:.964,.082)
  }
  return {step,wheel,update,splash:fish.splash,strain,hear,greet,call,hoof,millStep,flush,wingBeat,slide}
}

// Decode only after a gesture. Suspend the whole graph while hidden or
// viewing the atlas or reading a paper so the looping sounds pause along with the street.
export function footsteps(button:HTMLElement){
  let context:AudioContext|undefined
  let sound:ReturnType<typeof mix>|undefined
  let loading:Promise<void>|undefined
  let enabled=false
  const atlas=document.getElementById('atlas')!
  const paper=document.querySelector<HTMLDialogElement>('#gazette')!
  function sync(){
    if(!context)return
    if(enabled&&atlas.hidden&&!paper.open&&!document.hidden)void context.resume()
    else void context.suspend()
  }
  async function setup(ctx:AudioContext){
    const recordings=Promise.all([street,stone,left,right,leaves].map(async b=>
      ctx.decodeAudioData(typeof b==='string'?(await read(b,'high')).buffer:b.slice().buffer)))
    const [[bank,...steps],roomSound]=await Promise.all([recordings,prepare(ctx)])
    sound=mix(ctx,bank,steps,roomSound)
  }
  async function toggle(){
    enabled=!enabled
    button.setAttribute('aria-pressed',String(enabled))
    button.innerHTML=enabled?'<b>F</b> Mute':'<b>F</b> Sound'
    try{
      const ctx=context??=new AudioContext()
      sync()
      await (loading??=setup(ctx))
    }catch{
      enabled=false
      loading=undefined
      sync()
      button.setAttribute('aria-pressed','false')
      button.textContent='Sound unavailable'
    }
  }
  button.onclick=toggle
  document.addEventListener('visibilitychange',sync)
  const panels=new MutationObserver(sync)
  panels.observe(atlas,{attributes:true,attributeFilter:['hidden']})
  panels.observe(paper,{attributes:true,attributeFilter:['open']})
  return {
    toggle,
    slide(open:boolean){
      if(enabled)sound?.slide(open)
    },
    update(clock:number,p:P,yaw:number,overhead:boolean,height=0){
      if(enabled)sound?.update(clock,p,yaw,overhead,height)
    },
    hear(p:P,ground:number,action:Activity,localTime?:number,speaker?:number){
      if(enabled)sound?.hear(p,ground,action,localTime,speaker)
    },
    greet(p:P){
      if(enabled)sound?.greet(p)
    },
    millStep(p:P){
      if(enabled)sound?.millStep(p)
    },
    hoof(left:boolean,trot:number,soft:boolean){
      if(enabled)sound?.hoof(left,trot,soft)
    },
    wingBeat(p:P,power:number){
      if(enabled)sound?.wingBeat(p,power)
    },
    flush(p:P,to:P,delay:number){
      if(enabled)sound?.flush(p,to,delay)
    },
    wheel(p:P,d:number,pace:number,step:boolean,i:number,breath?:P){
      if(enabled)sound?.wheel(p,d,pace,step,i,breath)
    },
    call(p:P,species:Species){
      if(enabled)sound?.call(p,species)
    },
    splash(p:P,action:'dip'|'drain'){
      if(enabled)sound?.splash(p,action)
    },
    strain(p:P){
      if(enabled)sound?.strain(p)
    },
    play(p:P,player:boolean,speed:number){
      if(enabled)sound?.step(p,player,speed)
    }
  }
}
