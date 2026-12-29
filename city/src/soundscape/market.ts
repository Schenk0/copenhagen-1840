import recording from '../../assets/sound/life/market.mp3'
import {read} from '../delivery'
import {dist,random,type P} from '../geometry'
import {strand} from '../landing'
import {faber,vaertshuus} from '../shopfront'
import type {Hit} from './work'

// Each cut has its own fades and a silent guard on both sides.
const clips={
  greeting:[.12,3.8],woman:[4.04,4.62],bargain:[8.78,4.95],question:[13.85,4.23],
  family:[18.2,4.32],aside:[22.64,3.91],company:[26.67,4.51],doorway:[31.3,3.93],
  parting:[35.35,3.71],passers:[39.18,4.28],answer:[43.58,4.53],call:[48.23,3.8],
  buyers:[52.15,4.76],nearby:[57.03,3.83],when:[60.98,4.25],voices:[65.35,3.8],
  exchange:[69.27,4.62],crowd:[74.01,4.27],
  change:[78.4,1.49],coins:[80.01,.94],pot:[81.07,.821],pitcher:[82.011,.873],
  bundle:[83.004,1.54],cloth:[84.664,1.97],pail:[86.754,2.68],tub:[89.554,2.11],slosh:[91.784,1.84]
} as const
type Cut=keyof typeof clips
type Place={points:P[],range:number,volume:number,voices:Cut[],goods:Cut[]}
const square:Place={
  points:[[-204.31,-225.12],[-208.88,-232.11],[-196.45,-239.48],[-186.74,-235.9],
    [-189.31,-247.09],[-181.74,-258.15],[-177.82,-246.68]],
  range:32,volume:.31,voices:['nearby','woman','bargain','question','family','crowd','buyers','exchange'],
  goods:['change','pot','coins','bundle','pitcher','cloth']
}
const lane:Place={
  points:[[-147.4,-276.2],vaertshuus.pt(vaertshuus.entry.x,1.4),[-125.1,-306.5],
    [-119.7,-314.3],faber.pt(faber.entry.x,1.4),[-105.86,-330.98]],
  range:21,volume:.212,voices:['company','doorway','parting','passers','answer','woman','aside','greeting'],
  goods:['pitcher','bundle','pot','cloth']
}
const quay:Place={
  points:[strand.point(13.612,1.981),strand.point(24.213,1.511),strand.point(29.152,1.454),
    strand.point(39.178,1.758),strand.point(43.554,1.715),strand.point(55.697,1.518),
    strand.point(66.763,2.111)],
  range:30,volume:.315,voices:['call','buyers','nearby','when','voices','exchange','crowd','bargain'],
  goods:['pail','coins','tub','change','slosh']
}

export function marketLife(ctx:AudioContext,dry:GainNode,hit:Hit,near:(q:P,r:number)=>number,bearing:(q:P)=>number){
  const rng=random(27683)
  // The main street mix keeps playing if this optional bank is unavailable.
  let bank:AudioBuffer|undefined
  async function load(){
    const bytes=typeof recording==='string'?await read(recording):recording.slice()
    bank=await ctx.decodeAudioData(bytes.buffer)
  }
  void load().catch(()=>{})

  function draw(cuts:Cut[]){
    const left:Cut[]=[]
    let last:Cut|undefined
    return ()=>{
      if(!left.length)left.push(...cuts)
      let i=Math.floor(rng()*left.length)
      if(left[i]===last)i=(i+1)%left.length
      return last=left.splice(i,1)[0]
    }
  }
  const places=[square,lane,quay].map(place=>({
    place,talk:draw(place.voices),trade:draw(place.goods),speech:0,work:0
  }))
  const playing=new Set<{
    src:AudioBufferSourceNode,level:AudioParam,pan:AudioParam,cut:AudioParam,
    q:P,range:number,power:number,end:number,speech:boolean
  }>()

  return (t:number,p:P,outside:number,street:number,sea:number)=>{
    if(!bank)return
    const now=ctx.currentTime
    for(const scene of places){
      const {place}=scene
      const {points,range}=place
      if(outside<.15||t<scene.speech&&t<scene.work)continue
      // Choose a nearby counter, occasionally letting a second group answer
      // from across the aisle. Walls and height count in the choice.
      let q:P|undefined,best=.062
      for(const point of points){
        if(dist(point,p)>=range)continue
        const score=near(point,range)*(.55+rng()*.66)
        if(score>best){best=score;q=point}
      }
      if(!q)continue
      if(!scene.work)scene.work=t+1.39+rng()*1.8
      const speech=t>=scene.speech
      const name=speech?scene.talk():scene.trade()
      const [start,duration]=clips[name]
      const rate=speech?.972+rng()*.056:.861+rng()*.233
      const src=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner()
      const filter=ctx.createBiquadFilter()
      src.buffer=bank
      src.playbackRate.value=rate
      filter.Q.value=-3
      gain.gain.value=0
      pan.pan.value=bearing(q)*.8
      src.connect(filter).connect(gain).connect(pan).connect(dry)
      src.start(now,start,duration)
      const fabric=name==='bundle'||name==='cloth'
      const power=speech?place.volume:fabric?.116:.232
      playing.add({src,level:gain.gain,pan:pan.pan,cut:filter.frequency,q,range,power,
        end:now+duration/rate,speech})
      if(speech)scene.speech=t+duration/rate+.36+rng()*(place===lane?5.4:2.7)
      else{
        scene.work=t+4.1+rng()*5.7
        if(name==='pail'||name==='slosh'||name==='tub')
          hit('board',.136*near(q,16)*sea,bearing(q),.658+rng()*.25,.039,q)
        else if(fabric)
          hit('tap',.128*near(q,13)*outside,bearing(q),.76+rng()*.33,.092,q)
      }
    }
    for(const v of playing){
      if(now>=v.end){playing.delete(v);continue}
      const level=near(v.q,v.range)*outside
      if(level<.008){
        v.level.setTargetAtTime(0,now,.034)
        v.src.stop(now+.22)
        playing.delete(v)
        continue
      }
      v.level.setTargetAtTime(v.power*level*(1-.18*street),now,.066)
      v.pan.setTargetAtTime(bearing(v.q)*(v.speech?.78:.91),now,.088)
      v.cut.setTargetAtTime(775+level*(v.speech?2520:6130),now,.113)
    }
  }
}
