import type {Sample} from './recordings'
import {anvil} from './forge'
import {randenSounds} from '../randen/signals'
import {soundsOnWater} from '../krudtloeb/signals'
import {lucie} from '../vestervold/site'
import {mill as citadel} from '../kastellet/plan'
import type clips from '../../assets/sound/clips.json'
import {type P,clamp,dist} from '../geometry'
import {centre as tower} from '../nikolaj/site'
import {mills} from '../defence/avenue'
import {mills as southern} from '../christiansvold/works'
import {pt} from '../rosenborg/site'
import {at} from '../dokken/site'
import {pump,radius} from '../dokken/pumpPlan'
import {boatRoutes} from '../nyhavn/crossing'
import {hayMuzzles} from '../porte/plan'

export type Clip=keyof typeof clips
export type Hit=(name:Clip|Sample,gain:number,pan:number,pitch?:number,delay?:number,point?:P)=>void
const gear=at(...pump)

const workshops:P[]=[
  [-209.39,-192.64],[590,38],[770,-245],[-419,-68],[-155,-378],
  [-15,89],[724,30],[898,95],[972,66],[745,-304],[844,-309],[1138,4],
  [1170,212],[667,254],[504,-1215],[366,-1330],[466,-1109],
  [648,-803],[539,-27],[565,-147],[687,-95],[1046,-657],[1057,-1100],
  [1271,28],[1406,-165],[1447,-484],[1667,-1034],[1690,-1135],[156,279],
]
const bellTowers:P[]=[tower,[-405,-147],[-205,-416],[989,481],[546,548],[-525,-221],[261,101],[832,-1602]]
const stables:P[]=[[0,318],[-83,198],[-487,-51],[-559,-51],[604,492],[960,528],[429,-266],[867,-674],[1229,354],[-754,60],[28,343],[972,-783],gear,...hayMuzzles]
const mallet=new Set(workshops.slice(5))

function nearest(p:P,sites:P[]){
  let best=sites[0]
  for(const s of sites)if(dist(p,s)<dist(p,best))best=s
  return best
}

// Machinery and harbour traffic use the same phase as the visible models.
// Skip missed blows after a map jump instead of playing them all at once.
export function work(hit:Hit,rng:()=>number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const blades=[mills,southern,[citadel]].flatMap(group=>group.map(({at,period,start},id)=>
    ({p:pt(...at),period,start,id}))).filter(m=>m.period)
  blades.push({p:pt(...lucie.at),period:lucie.period,start:lucie.start,id:12})
  let last=-1,tools=-1,cluck=0,stable=0,bell=0,wagon=0,shutter=0
  let blows=0,worker=workshops[0]
  const crossing=soundsOnWater(hit,near,bearing)
  const listen=randenSounds(hit,near,bearing)
  const poultry:P=[-395,-45]
  function update(t:number,p:P,outside:number,park:boolean,street:number){
    const delta=clamp(t-last,0,.252)
    if(last<0){
      bell=t+6.46
      wagon=t+7+rng()*5
      tools=t+.648
      shutter=t+1.86+rng()*2.2
    }
    last=t
    crossing(t,delta,p)
    listen(t,delta,p)
    for(const {p:q,period,id,start} of blades){
      if(dist(p,q)>45)continue
      const phase=(time:number)=>(time+.368*Math.sin(.42*time+id)+.103*Math.sin(.891*time-1.719*id))/period-start/(2*Math.PI)
      if(Math.floor(phase(t)*4)===Math.floor(phase(t-delta)*4))continue
      const power=clamp(1-dist(p,q)/45,0,1)*outside
      hit('sail',.286*power,bearing(q),.918+.12*rng(),0,q)
      hit('maul',.119*power,bearing(q),.536+rng()*.1,.37,q)
    }
    if(dist(p,gear)<37){
      const theta=(time:number)=>(.998*time+.164*Math.sin(time*.784))/3.82
      const a=theta(t),before=theta(t-delta)
      // The collision outline around the team is open timber, not a wall.
      const k=(radius+.22)/Math.max(dist(p,gear),radius+.22)
      const gain=near([gear[0]+k*(p[0]-gear[0]),gear[1]+k*(p[1]-gear[1])],31)
      if(Math.floor(a*28/Math.PI)!==Math.floor(before*28/Math.PI))
        hit('maul',gain*(.057+rng()*.063),bearing(gear),.528+rng()*.317)
      if(Math.floor(a*4/Math.PI)!==Math.floor(before*4/Math.PI)){
        hit('pump0',gain*.166,bearing(gear),.643+rng()*.184)
        hit('swirl',gain*.149,bearing(gear),.857+rng()*.157,.238)
      }
    }
    if(p[0]>507&&p[0]<1220&&p[1]>-435&&p[1]<-28||p[0]<-346&&p[1]<-981){
      for(const {id,path,offset,period} of boatRoutes){
        const beat=t/period+id*.349
        if(beat%1>delta/period)continue
        const {p:boat}=path.at(t+offset)
        const q:P=[boat.x,boat.z]
        hit('swirl',.285*near(q,34),bearing(q),.863+.243*rng(),0,q)
      }
    }
    if(t>stable){
      const q=nearest(p,stables)
      if(dist(p,q)<32){
        hit(rng()<.48?'breathe':'snort',near(q,33)*.316,bearing(q),.84+rng()*.194,0,q)
        stable=t+5+rng()*13
      }
    }
    if(t>cluck&&dist(p,poultry)<31){
      hit('hens',near(poultry,32)*.268,bearing(poultry),.902+rng()*.158,0,poultry)
      cluck=t+8+rng()*13
    }
    if(t>=tools){
      if(!blows)worker=nearest(p,workshops)
      if(dist(p,worker)<68){
        if(!blows)blows=2+Math.floor(rng()*4)
        const strength=.044*outside+.383*near(worker,69)
        const timber=mallet.has(worker)
        hit(timber?'maul':anvil[blows%anvil.length],strength*(.63+rng()*.37),bearing(worker),
          (timber?.93:.746)+rng()*.102,dist(p,worker)/343,worker)
        tools=t+(--blows?.419+rng()*.19:5.7+rng()*12.1)
      }else{
        blows=0
        tools=t+.68
      }
    }
    // A single, distant stroke. No recurring tune or accelerated clock.
    if(t>bell){
      const q=nearest(p,bellTowers),d=dist(p,q)
      const gain=.324/(1+d*.0093)*(.282+.718*outside)
      hit('bell',gain,.702*bearing(q),.781+(q[0]+537)*.000156,d/343,q)
      bell=t+136+rng()*109
    }
    // Coaches rumbling along a cross street beyond the visible traffic.
    if(t>wagon){
      const pan=(rng()>.5?1:-1)*.745
      hit('wagon',(.031+.091*street)*outside*(park?.37:1),pan,.84+rng()*.198)
      wagon=t+37+rng()*29
    }
    if(t>shutter){
      const s=rng()>.5?1:-1
      const pan=s*(.38+.431*rng())
      const power=street*outside*(park?.25:1)
      if(rng()<.46){
        hit('squeal',.098*power,pan,.716+rng()*.683)
        hit('maul',.133*power,pan,.756,1.51)
      }else{
        hit('cloth',.156*power,pan,.551)
        hit('cloth',.121*power,pan*.77,.749,.412)
      }
      shutter=t+10+rng()*19
    }
  }
  return update
}
