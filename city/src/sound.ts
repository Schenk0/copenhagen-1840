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
import {bridge,green,inside,nearest,wallDistance} from './world'
import {banks} from './coast'
import {court,brewery} from './courts'

type Clip=keyof typeof clips
const hooves:Clip[]=['hoof0','hoof1','hoof2','hoof3','hoof4','hoof5','hoof6','hoof7']
const pumps:Clip[]=['pump0','pump1','pump2']
const heels:Clip[]=['heel0','heel1','heel2','heel3','heel4','heel5']
const markets:P[]=[[-199,-236],[-204,-224],[-182,-248],[21,-147],[69,-113],[68,-85],
  [81,-49],[93,-38],[60,-51],[37,-22],[5,-6],[-24,6],[-71,26],
  [268,177],[317,177],[348,186],[393,206],[465,231],[611,-364],[659,-345],[407,-441]]
const smed:P=[-209.39,-192.64]
const byre=court(16.37,48.139)
const breweryWall=brewery.workshop.p
const vat=along(breweryWall[0],breweryWall[1]).point(8.489,1.602)

function shoreline(p:P){
  let distance=65,edge=p
  for(const {a,b} of banks){
    if(p[0]+distance<Math.min(a[0],b[0])||p[0]-distance>Math.max(a[0],b[0])||
       p[1]+distance<Math.min(a[1],b[1])||p[1]-distance>Math.max(a[1],b[1]))continue
    const q=nearest(p,a,b),d=dist(q,p)
    if(d<distance){
      edge=q
      distance=d
    }
  }
  return {distance,edge}
}

function mix(ctx:AudioContext,bank:AudioBuffer,steps:AudioBuffer[]){
  const rng=random(842612)
  const output=ctx.createGain(),dry=ctx.createGain()
  output.gain.value=.858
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
  const reverb=ctx.createConvolver()
  const tail=ctx.createBuffer(2,Math.floor(ctx.sampleRate*.89),ctx.sampleRate)
  for(const c of [0,1]){
    const a=tail.getChannelData(c)
    for(let i=0;i<a.length;i++){
      const t=i/ctx.sampleRate
      a[i]=t<.042?0:(rng()-.5)*Math.exp(-t*8.6)
    }
  }
  reverb.buffer=tail
  const wet=ctx.createGain(),damp=ctx.createBiquadFilter()
  damp.frequency.value=3280
  wet.gain.value=.2
  dry.connect(damp).connect(reverb).connect(wet).connect(output)

  let pos:P=[0,0],dx=1,dz=0
  function bearing(q:P){
    return clamp(((q[0]-pos[0])*dx+(q[1]-pos[1])*dz)/Math.max(dist(q,pos),1.6),-.93,.93)
  }
  function behind(q:P){
    const d=dist(q,pos)
    return d>1&&wallDistance(pos,(q[0]-pos[0])/d,(q[1]-pos[1])/d,d)<d-.15
  }
  function voice(buffer=bank){
    const src=ctx.createBufferSource(),pan=ctx.createStereoPanner(),gain=ctx.createGain()
    src.buffer=buffer
    src.connect(gain).connect(pan).connect(dry)
    return {src,level:gain.gain,pan:pan.pan}
  }
  function hit(name:Clip|number,gain:number,pan:number,pitch=1,delay=0){
    if(gain<.002)return
    const v=voice(typeof name==='number'?steps[name]:bank)
    v.pan.value=pan
    v.level.value=gain
    v.src.playbackRate.value=pitch
    const t=ctx.currentTime+delay
    if(typeof name==='number'){
      v.src.start(t)
    }else{
      const [start,duration]=clips[name]
      v.src.start(t,start,duration)
    }
  }
  function loop(name:Clip,rate=1,phase=rng()){
    const v=voice()
    const [start,duration]=clips[name]
    v.src.loop=true
    v.src.loopStart=start
    v.src.loopEnd=start+duration
    v.src.playbackRate.value=rate
    v.level.value=0
    v.src.start(0,start+phase*duration)
    return (gain:number,pan=0,pitch=rate)=>{
      const t=ctx.currentTime
      v.level.setTargetAtTime(gain,t,.185)
      v.pan.setTargetAtTime(pan,t,.156)
      v.src.playbackRate.setTargetAtTime(pitch,t,.222)
    }
  }
  const breeze=loop('breeze',1.045),trees=loop('leaves',.876)
  const pour=loop('water',.927)
  const lap=loop('lap',.943),swell=loop('lap',.754)
  const square=loop('market',1.034),far=loop('market',.879)
  const carts=new Map<number,{rumble:ReturnType<typeof loop>;last:number;creak:number;heel:number}>()
  let tick=0,due=-1,heel=0
  let tweet=1.53,cry=0,dog=24,rig=0,metal=4.79,horse=0,swirl=-1
  let ringing=0,lastDraw=-1
  const near=(q:P,r:number)=>clamp(1-dist(q,pos)/r,0,1)**1.39*(behind(q)?.188:1)

  function update(clock:number,p:P,yaw:number,overhead:boolean){
    tick=clock
    pos=p
    dx=Math.cos(yaw)
    dz=Math.sin(yaw)
    if(tick<due&&tick>due-.18)return
    due=tick+.127
    const t=ctx.currentTime
    output.gain.setTargetAtTime(overhead?.146:.858,t,.29)
    let w=0
    for(const {s,delay,volume} of echoes){
      const d=wallDistance(p,dx*s,dz*s,24)
      delay.delayTime.setTargetAtTime(clamp(d*2/343,.007,.137),t,.399)
      volume.gain.setTargetAtTime(.32/(1+d*.3),t,.18)
      w+=clamp(1-d/19,0,1)*.5
    }
    const room=hallLevel(p)!==undefined
    const outside=room?.13:1
    wet.gain.setTargetAtTime(room?.879:.142+.469*w,t,.287)
    damp.frequency.setTargetAtTime(room?4130:3280,t,.216)
    const park=green.some(poly=>inside(p,poly))
    breeze((.083-.043*w)*outside,.19*Math.sin(t*.087))
    trees(park?.137:.014*outside,.29)
    let centre=markets[0]
    for(const q of markets)if(dist(p,q)<dist(p,centre))centre=q
    const vendors=near(centre,47)
    square(vendors*.328,bearing(centre)*.73)
    far(room?.013:.014+.175*vendors,-.654*bearing(centre))
    const {edge,distance}=shoreline(p)
    const sea=outside*clamp(1-distance/51,0,1)*(behind(edge)?.19:1)
    lap(.414*sea**2,bearing(edge)*.78)
    swell(.217*sea**1.62,-.54*bearing(edge))
    if(tick>tweet){
      hit(rng()<.53?'chirp':'sparrows',outside*(.035+rng()*.084)*(park?1.7:1),rng()*1.8-.9,.871+rng()*.243)
      tweet=tick+3.46+rng()*(park?6:14)
    }
    if(tick>cry&&sea>.085){
      hit(rng()<.486?'gull':'gulls',sea*(.086+rng()*.134),bearing(edge)*.61+rng()*.56-.28,.857+rng()*.192)
      cry=tick+11+rng()*19
    }
    if(tick>rig&&sea>.318){
      hit('pulley',.141*sea,bearing(edge),.738+rng()*.194)
      rig=tick+5.23+rng()*14.85
    }
    if(tick>dog){
      hit('bark',outside*(.063+rng()*.036),rng()*1.6-.8,.832+rng()*.146)
      dog=tick+34+rng()*67
    }
    if(tick>metal&&dist(p,smed)<38){
      hit('ring',.331*near(smed,40),bearing(smed),.756+rng()*.07)
      if(!ringing)ringing=2+Math.floor(rng()*4)
      metal=tick+(--ringing?.416+rng()*.13:9+rng()*15)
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
    for(const c of carts.values())if(clock-c.last>.3)c.rumble(0)
  }

  function wheel(q:P,d:number,pace:number,step:boolean,i:number){
    let c=carts.get(i)
    if(!c){
      c={rumble:loop('rumble'),last:0,creak:tick+1.778,heel:Math.abs(i)*2}
      carts.set(i,c)
    }
    const gain=near(q,34)/(1+.127*d)
    if(tick-c.last>.084||tick<c.last){
      c.rumble(gain*.44*pace,bearing(q),.48+pace*.416)
      c.last=tick
    }
    if(step){
      c.heel=(c.heel+1)%8
      hit(hooves[c.heel],gain*(.53+rng()*.196),bearing(q),.89+rng()*.18,d/343)
    }
    if(tick>c.creak){
      hit(pace>.39?'squeal':'snort',gain*.214,bearing(q),.847+rng()*.233)
      c.creak=tick+4+rng()*7.71
    }
  }

  function step(q:P,player:boolean,speed:number){
    const d=dist(q,pos)
    if(d>13)return
    const side=player?++heel%2:Math.floor(rng()*2)
    const pan=player?(side-.5)*.216:bearing(q)
    const pitch=.87+rng()*.171+.043*side
    const gain=(player?.614:.371/(1+d*.39)*(behind(q)?.18:1))*(speed>2.3?1.14:.942)
    const upper=hallLevel(q)!==undefined
    if(upper&&roomCoords(q)[0]<stair.start){
      hit(1+side,gain*[2.19,2.38][side],pan,pitch*.874)
      hit(heels[(heel+3*side)%6],gain*.4,pan,pitch*1.063)
    }else if(landing(q)||bridge(q)&&stoneLevel(q)===undefined){
      hit(1+side,gain*[2.4,2.7][side],pan,pitch)
    }
    else if(ridingSurface(q)!==undefined||sandUnderfoot(q)){
      hit(3,gain*2.479,pan,pitch*.826)
      hit(0,gain*.351,pan,pitch*.721)
    }
    else if(green.some(poly=>inside(q,poly)))hit(3,gain*4,pan,pitch)
    else {
      hit(heels[(player?(heel*5):Math.floor(rng()*6))%6],gain,pan,pitch)
      hit(0,gain*.829,pan,pitch*.919)
    }
    if(player)hit('cloth',speed>2.3?.116:.064,pan,.834+rng()*.25,.052)
  }
  function splash(q:P){
    hit('swirl',.142*near(q,7),bearing(q),1.346+rng()*.23)
  }
  return {step,wheel,update,splash}
}

// Decode only after a gesture. Suspend the whole graph while hidden or
// viewing the atlas so the looping sounds pause along with the street.
export function footsteps(button:HTMLElement){
  let context:AudioContext|undefined
  let sound:ReturnType<typeof mix>|undefined
  let loading:Promise<void>|undefined
  let enabled=false
  const atlas=document.getElementById('atlas')!
  function sync(){
    if(!context)return
    if(enabled&&atlas.hidden&&!document.hidden)void context.resume()
    else void context.suspend()
  }
  async function setup(ctx:AudioContext){
    const [bank,...steps]=await Promise.all([street,stone,left,right,leaves].map(b=>ctx.decodeAudioData(b.slice().buffer)))
    sound=mix(ctx,bank,steps)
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
  new MutationObserver(sync).observe(atlas,{attributes:true,attributeFilter:['hidden']})
  return {
    toggle,
    update(clock:number,p:P,yaw:number,overhead:boolean){
      if(enabled)sound?.update(clock,p,yaw,overhead)
    },
    wheel(p:P,d:number,pace:number,step:boolean,i:number){
      if(enabled)sound?.wheel(p,d,pace,step,i)
    },
    splash(p:P){
      if(enabled)sound?.splash(p)
    },
    play(p:P,player:boolean,speed:number){
      if(enabled)sound?.step(p,player,speed)
    }
  }
}
