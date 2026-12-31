import {keeper,floor as cellarFloor,pt as cellarPoint} from './saebe/plan'
import {upstairsWindows} from './upstairs'
import {skomager} from './shopfront'
import {worker} from './skomager/plan'
import {doorstep,brushAngle,brushAt} from './doorstep'
import {streetRounds} from './rounds'
import type {Meeting} from './posture'
import {company} from './company'
import {distantPeople} from './distantPeople'
import {flowerBuyer} from './posy'
import {harbourTraffic,passersBy,circuits} from './errands'
import * as T from 'three'
import {type P,clamp,dist,frame as atStall} from './geometry'
import {netTub} from './strandGear'
import type {teams} from './teams'
import {footing,length,move,onWalk,pedestrian,wallDistance} from './world'
import {createPerson,type Activity,type Partner} from './people'

export const boyAt:P=[-207.811,-225.137]

export const locals: [number, number, number][] = [
  flowerBuyer,
  [-203.938, -229.496, -2.11],
  [-191.689, -227.422, 1.48],
  [-196.651, -237.602, -2.15],
  [-191.894, -241.805, -2.31],
  [-182.44, -252.134, -2.27],
  [-205.884, -243.736, -3.65],
  [-198.38, -224.52, 1.43],
  [-122.5, -306.5, -0.7],
  [-93, 25, 1.4],
  [-92, 26, 4.2],
  [13, -147, 3.2],
  [11, -148, 1.2],
  [28, -148, -0.1],
  [6, -141, 1.5],
  [592, -370, 2.6],
  [593, -369, -0.6],
  [611, -365, 2.8],
  [623, -357, 1.9],
  [640, -350, 2.14],
  [658, -344, 1.94],
  [652, -345, 0.64],
  [645, -349, -0.4],
  [407, -441, 2.1],
  [406, -442, 1.5],
]

type SceneFigure={p:P;a:number;costume:number;action:Activity;elevation?:number}
const cast:SceneFigure[]=[]
export function resident(p:P,a:number,costume:number,action:Activity='wait',elevation?:number){
  cast.push({p,a,costume,action,elevation})
}

const fixedSeeds:Partial<Record<Activity,number>>={wave:4806,shade:4807,cobble:4808,portion:4817}
const outfits=[7,5,8,2,10,3,11,6,9,5,3,7,10,2,6,11,8,3,7,9]
const walkers=[7,5,3,8,11,2,10,5,6,7,3,9,11,10,3,5,2,6,8,4,11]
function angle(a:number){
  return Math.atan2(Math.sin(a),Math.cos(a))
}

type Walker=ReturnType<typeof createPerson>
type Neighbour={person:Walker; p:P; a:number; gaze:number;stamp:number;noticed:number}

// Match people once, while both shop counters and their customers are known.
// The two rigs keep the same conversation clock even if one has been culled.
function conversations(){
  const people=cast.map((figure,id)=>({...figure,id,action:figure.action==='porter'?'talk':figure.action}))
    .filter(({action})=>action==='talk'||action==='tend'||action==='watch'||action==='wait'||action==='browse')
    .sort((a,b)=>a.p[0]-b.p[0])
  const pairs=new Map<number,Partner>()
  for(const [i,a] of people.entries()){
    if(pairs.has(a.id))continue
    let best=2.24,turn=0,reply=0,match=-1
    for(let j=i+1;j<people.length;j++){
      const b=people[j],x=b.p[0]-a.p[0],z=b.p[1]-a.p[1]
      if(x>best)break
      if(pairs.has(b.id)||Math.abs(z)>best)continue
      const counter=a.action==='tend'||b.action==='tend'
      if(counter?a.action===b.action:a.action!=='talk'&&b.action!=='talk')continue
      const range=Math.hypot(x,z)
      if(range<.73||range>=best||Math.abs((a.elevation??0)-(b.elevation??0))>.5)continue
      const heading=Math.atan2(x,z)
      const toB=angle(heading-a.a),toA=angle(heading+Math.PI-b.a)
      if(Math.max(Math.abs(toB),Math.abs(toA))>1.06||wallDistance(a.p,x/range,z/range,range)<range)continue
      best=range
      match=b.id
      turn=toB
      reply=toA
    }
    if(match<0)continue
    const start=a.p[0]*2.39+a.p[1]*.792
    const rate=.989+.217*Math.sin(start*1.14)
    pairs.set(a.id,{start,rate,turn,side:1})
    pairs.set(match,{start,rate,turn:reply,side:-1})
  }
  return pairs
}

export function neighbours(add:(root:T.Group)=>void,horses:ReturnType<typeof teams>,view:T.PerspectiveCamera){
  const camera=view.position,facing=new T.Vector3()
  const {lane,market}=upstairsWindows()
  resident(lane.face.point(lane.x,-.52),lane.angle,6,'wave',lane.sill-.926)
  resident(market.face.point(market.x,-.52),market.angle,2,'shade',market.sill-.926)
  resident(worker.p,worker.angle,4,'cobble',skomager.floor)
  resident(cellarPoint(keeper.u,keeper.n),keeper.angle,8,'portion',cellarFloor)
  const firstLocal=cast.length
  for(const [i,[x,z,a]] of locals.entries()){
    const sailor=i>=15&&i<23
    const costume=sailor?[4,3,5,8,3,2,11,3][i-15]:outfits[(i*13+2)%outfits.length]
    resident([x,z],a,costume,i===0?'choose':i%3?'talk':'watch')
  }
  resident(boyAt,1.255,19,'greet')
  harbourTraffic()
  streetRounds()
  resident(doorstep,brushAngle,8,'sweep')
  const speakers=conversations()
  const people=new Map<number,Neighbour>()
  const distant=distantPeople()
  // Extend past the width of Kongens Nytorv, including the street on
  // the far side. Only the original inner circle uses full animation.
  const reach=212
  const moving=64
  const firstGroup=cast.length+moving+circuits.reduce((n,c)=>n+c.walkers.length,0)
  const nearby:P[]=[]
  const meeting:Meeting[]=[]
  const pairs=new Set<P>()
  const standing:{p:P;ground:number}[]=[]
  // Let the walker slide past a stationary buyer's shoulder. Travellers
  // have their own avoidance below, so they never shove a stationary player.
  function pass(p:P,last:P,height=0){
    for(const {p:q,ground} of standing){
      const x=p[0]-q[0],z=p[1]-q[1]
      const r=x*x+z*z
      if(r>.344||r<1e-8||Math.abs(footing(p,height)-ground)>.93)continue
      const d=Math.sqrt(r)
      const prev=dist(last,q)
      if(prev<=d)continue
      const k=(Math.min(.586,prev)-d)/d
      if(k>0)p=move(p,x*k,z*k,height)
    }
    return p
  }
  let hound:P|undefined
  function greetHound(p:P|undefined){
    hound=p&&[p[0],p[1]]
  }
  // Look a few steps ahead as well as down the camera arm. Give the
  // camera time to clear a hat before it passes across the lens.
  function inCrowd(p:P,dx:number,dz:number,reach:number,ground:number){
    for(const {person,p:q} of people.values()){
      if(!person.root.visible||Math.abs(person.root.position.y-ground)>.88)continue
      const x=q[0]-p[0],z=q[1]-p[1]
      const along=x*dx+z*dz
      if(along> -2.63&&along<reach+1.15&&Math.abs(x*dz-z*dx-.17*along)<1.33)return true
    }
    return false
  }
  let frame=0
  let greeted=-Infinity

  // She leans just beyond the wall. Sight the street from there, since
  // a ray from her feet inside the house would always hit the facade.
  const sill=lane.face.point(lane.x,.128)
  let looking=-1,waved=-Infinity,returned=true
  function upstairsGreeting(time:number,eye:P){
    const age=time-waved
    if(age>=0&&age<5.6)return age
    const d=dist(sill,eye)
    if(d>13||age<0)returned=true
    const x=eye[0]-sill[0],z=eye[1]-sill[1]
    if(!returned||d<2.1||d>10.9||x*lane.face.dz-z*lane.face.dx<.45*d||camera.y>lane.sill){
      looking=-1
      return -1
    }
    facing.set(0,0,-1).applyQuaternion(view.quaternion)
    const u=sill[0]-camera.x,v=sill[1]-camera.z,h=lane.sill+.41-camera.y
    if(facing.y<.132||u*facing.x+v*facing.z+h*facing.y<.97*Math.hypot(u,v,h)||
       wallDistance(sill,x/d,z/d,d)<d){
      looking=-1
    }else if(looking<0||looking>time)looking=time
    else if(time-looking>.22){
      looking=-1
      returned=false
      waved=time
      return 0
    }
    return -1
  }

  function update(clock:number,dt:number,eye:P,footstep:(p:P,v:number)=>void,splash:(p:P,action:'dip'|'drain')=>void,
    hear:(p:P,ground:number,action:Activity,localTime:number,speaker?:number)=>void,
    greet:(p:P)=>void,mount?:P[],focus=eye){
    frame++
    distant.begin()
    nearby.length=standing.length=meeting.length=0
    if(hound&&dist(hound,eye)<4.2)meeting.push({p:hound,id:-1,eye:.754,ground:footing(hound)})
    nearby.push(eye)
    pairs.clear()
    if(mount)for(const at of mount){nearby.push(at);pairs.add(at)}
    function show(i:number,p:P,a:number,costume:number,action:Activity,speed=0,exchange=0,greets=false,elevation?:number){
      // A plate taken across the canal sees people on the opposite quay.
      // Anchor their visibility there but keep attention and audio at the player.
      const dx=p[0]-focus[0],dz=p[1]-focus[1]
      const radial=dx*dx+dz*dz
      if(radial>reach*reach)return
      // Separate seed ranges keep the square's clothes and gestures
      // stable when a distant room gains a resident.
      const seed=fixedSeeds[action]??(i>=firstGroup?727+i-firstGroup:i>=firstLocal?4775+i-firstLocal:i+132)
      if(radial>64*64){
        distant.show(seed,costume,p,a,speed,clock,elevation)
        return
      }
      const distance=dist(p,eye)
      let actor=people.get(i)
      if(!actor){
        const person=createPerson(seed,costume,action,speakers.get(i))
        add(person.root)
        actor={person,p,a,gaze:0,stamp:-1,noticed:-1}
        people.set(i,actor)
      }
      const {person}=actor
      const traveller=action==='walk'||action==='haul'||action==='fishwife'
      if(traveller&&actor.stamp===frame-1){
        const old=actor.p
        // Treat two shoulders abreast as one obstruction. Keep passing on
        // the side chosen last frame instead of aiming between companions.
        const sn=Math.sin(a),cs=Math.cos(a)
        let left=0,right=0
        for(const q of nearby){
          const x=q[0]-p[0],z=q[1]-p[1]
          const along=x*sn+z*cs,side=x*cs-z*sn
          const space=pairs.has(q)?1.291:.82
          if(along<-.43||along>3.1||Math.abs(side)>space)continue
          const weight=clamp(1.38+space*1.32-along,0,1)*clamp((along+.43)*3.2,0,1)
          left=Math.min(left,(side-space)*weight)
          right=Math.max(right,(side+space)*weight)
        }
        const past=(old[0]-p[0])*cs-(old[1]-p[1])*sn
        const shift=left+right>past*1.14?left:right
        // Ease back beside a companion over the next steps. Immediately
        // aiming at the original track can make the walker turn right
        // around as soon as the other person's shoulder goes past.
        const returning=shift*past>=0&&Math.abs(shift)<Math.abs(past)
        const side=returning?past+clamp(shift-past,-.051,.051):shift
        const target=horses.pass(side?move(p,cs*side,-sn*side):p,actor.p)
        const dx=target[0]-old[0],dz=target[1]-old[1]
        const d=Math.hypot(dx,dz)
        const mix=Math.min(1,1-Math.exp(-dt*13),dt*(speed+.56)/Math.max(.0001,d))
        p=horses.separate(move(old,dx*mix,dz*mix),horses.obstacles)
        // Project against the shoulders after steering. This catches
        // people crossing the path as well as a walker at a bend.
        for(const q of nearby){
          const x=p[0]-q[0],z=p[1]-q[1],r=x*x+z*z
          const room=pairs.has(q)?1.06:.673
          if(r>room*room||r<1e-8||Math.abs(footing(p)-footing(q))>.93)continue
          const k=room/Math.sqrt(r)-1
          if(k>0)p=move(p,x*k,z*k)
        }
        speed=Math.min(1.85,dist(p,old)/dt)
        if(speed>.29){
          const step=angle(Math.atan2(dx,dz)-a)
          a+=clamp(step*(returning?.74:.93),-.916,.916)
        }
        a=actor.a+clamp(angle(a-actor.a)*(1-Math.exp(-dt*7.7)),-dt*3.1,dt*3.1)
      }
      if(traveller)p=horses.separate(p,horses.obstacles)
      const ground=elevation??footing(p)
      if((!traveller||speed<.1)&&distance<2.8)standing.push({p,ground})
      const separation=traveller?dist(p,eye):distance
      const close=separation<4.2&&separation>.02&&Math.abs(camera.y-ground-1.6)<2.13
      const towards=close?angle(Math.atan2(eye[0]-p[0],eye[1]-p[1])-a):0
      const notice=close&&Math.abs(towards)<1.17&&seed%3!==2
        &&wallDistance(p,(eye[0]-p[0])/separation,(eye[1]-p[1])/separation,separation)===separation
      if(notice&&traveller&&speed>.39)meeting.push({p,id:i,eye:1.632*person.root.scale.y,ground})
      // A passer-by catches the eye briefly. A customer in the shop
      // should be able to stay and look around without the whole room staring.
      if(!notice)actor.noticed=-1
      else if(actor.noticed<0)actor.noticed=clock
      const attention=notice?1-T.MathUtils.smoothstep(clock-actor.noticed,1.15+.17*(seed%5),2.42):0
      const gaze=T.MathUtils.lerp(exchange*.839,towards*clamp(1.19-distance*.19,.12,.87),attention)
      actor.gaze+=(gaze-actor.gaze)*(1-Math.exp(-dt*5.2))
      actor.stamp=frame
      actor.p=p
      actor.a=a
      if(exchange<0){
        const companion=people.get(i-1)
        if(companion?.stamp===frame&&dist(companion.p,p)<1.32){
          const centre:P=[(p[0]+companion.p[0])*.5,(p[1]+companion.p[1])*.5]
          nearby.push(centre)
          pairs.add(centre)
        }
      }
      // A walker on the street cannot meet someone on a higher turn of the ramp.
      if(action==='sweep'){
        const sweptArea=brushAt(p,.314,.801)
        nearby.push(sweptArea)
        if(distance<3.6)standing.push({p:sweptArea,ground})
      }
      if(elevation===undefined)nearby.push(p)
      person.root.visible=true
      person.root.position.set(p[0],ground,p[1])
      person.root.rotation.y=a
      // The follow camera can be several metres closer to another walker
      // than the player. Aim detail at the actual viewpoint.
      const sight=Math.hypot(camera.x-p[0],camera.y-person.root.position.y-1.11,camera.z-p[1])
      const other=close&&separation<1.91&&action==='walk'?eye:undefined
      // One man in the sunlit aisle recognises the walker. Only answer
      // when the two actually meet, even if his circuit comes round again.
      let address=0
      if(greets){
        const age=clock-actor.noticed
        if(notice&&age>.156&&age<1.38&&separation>1.23&&separation<3.36&&clock-greeted>173){
          facing.set(0,0,-1).applyQuaternion(view.quaternion)
          if((p[0]-eye[0])*facing.x+(p[1]-eye[1])*facing.z>.55*separation){
            greet(p)
            greeted=clock
          }
        }
        const t=clock-greeted
        if(t<.61){
          const vowel=(at:number,width:number)=>1-T.MathUtils.smoothstep(Math.abs(t-at),0,width)
          address=.51*vowel(.155,.12)+.89*vowel(.383,.204)
        }
      }
      const greeting=action==='wave'?upstairsGreeting(clock,eye):-1
      const attentionYaw=greeting<0?actor.gaze:clamp(angle(Math.atan2(eye[0]-p[0],eye[1]-p[1])-a),-.6,.6)
      const motion=person.update(clock,speed,dt,sight,attentionYaw,exchange,hound,other,address,greeting)
      if(distance<24)hear(p,ground,action,motion.localTime,motion.speaker)
      if(motion.step)footstep(p,speed)
      if(motion.splash&&distance<9){
        const tub=atStall(p,Math.cos(a),-Math.sin(a)).point(netTub[0],-netTub[1])
        splash(tub,motion.splash)
      }
    }
    for(const [i,{p,a,costume,action,elevation}] of cast.entries())show(i,p,a,costume,action,0,0,false,elevation)
    company(clock,focus,firstGroup,show,reach)
    for(let i=0;i<moving;i++){
      const speed=1.006+(i%7)*.069
      const t=((i*length)/moving+(i%2?length:0)+clock*speed+15.94)%(2*length)
      const direction=t<length?1:-1
      const d=t<length?t:length*2-t
      if(dist(focus,onWalk(d))>reach+4)continue
      const normal=direction*(1.07+(i%4)*.26)
      // The booths project into the return lane around the plinth.
      const offset=direction<0?T.MathUtils.lerp(normal,-.673,
        T.MathUtils.smoothstep(d,6,12)*(1-T.MathUtils.smoothstep(d,43,59))):normal
      const p=pedestrian(d,offset)
      const ahead=pedestrian(d+direction*.48,offset)
      const heading=Math.atan2(ahead[0]-p[0],ahead[1]-p[1])
      show(cast.length+i,p,heading,i===0?5:walkers[i%walkers.length],'walk',speed)
    }
    passersBy(clock,focus,cast.length+moving,show,reach)
    distant.finish()
    // Retain a short overlap at the visibility boundary. Each person owns
    // one bone texture shared by their body, face and shadow. Clothes and
    // portraits are reused by the entire city and stay resident.
    for(const [id,{person,stamp}] of people){
      if(stamp===frame)continue
      person.root.visible=false
      if(frame-stamp<90)continue
      person.root.removeFromParent()
      person.actor.skeleton.dispose()
      people.delete(id)
    }
  }
  return {update,people,cast,circuits,pass,greetHound,meeting,inCrowd,distant:distant.group}
}
