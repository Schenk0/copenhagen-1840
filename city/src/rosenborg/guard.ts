import {MathUtils,type Group} from 'three'
import {dist,type P} from '../geometry'
import {Activity} from '../exercits/activity'
import {recruit} from '../exercits/kit'
import {drum} from '../exercits/drum'
import type {Contact} from '../exercits/signals'
import {guardDrum,guardRanks} from './signals'
import {caps} from './guardCap'
import {axis,pt} from './site'
import {local} from './walks'
import {course,inspection} from './orders'

const {PI,sin}=Math
const {smoothstep}=MathUtils
const facing=Math.atan2(axis.dx,axis.dz)
const centre=pt(-11,-132)
const seconds=60/102,hold=20,period=course.count+hold

function beat(cue:Contact,p:P,time:number,phase:number){
  cue.p=p
  const at=time-(phase%1)*seconds
  if(at-cue.at>.2)cue.at=at
}

export function exercises(parent:Group){
  const group=new Activity('Livgarden til Fods')
  parent.add(group)
  const front=guardRanks.length*course.files
  const total=front+inspection.ranks*inspection.files+2
  // Prepare the two new materials with the rest of the city. Arrange
  // the ranks a pair at a time as the walker approaches the garden.
  const drummer=recruit(front+55,false)
  group.add(drummer.root)
  const play=drum(drummer),fit=caps(group,total)
  const members:ReturnType<typeof recruit>[]=[]
  const steps=Array.from({length:total},()=>({x:0,n:0,u:0,v:0}))
  let previous=-1
  return (pos:P,time:number)=>{
    const range=dist(centre,pos)
    group.visible=range<226
    if(range<262){
      const target=group.visible?total:Math.min(members.length+2,total)
      while(members.length<target){
        const i=members.length
        const soldier=i===front?drummer:recruit(i+55,true)
        members.push(soldier)
        if(soldier!==drummer)group.add(soldier.root)
      }
    }
    if(!group.visible){previous=-1;return}
    if(previous>=0&&time>=previous&&time-previous<(range>119?.099:range>78?.05:0))return
    previous=time
    step(pos,time)
  }
  function step(pos:P,time:number){
    const [visitor,along]=local(pos)
    // The lines pivot in place at the ends. The rear rank
    // becomes the front rank, and the drummer stays on the same flank.
    const count=time/seconds+hold+course.count/2
    const t=count%period
    const sign=count%(period*2)<period?1:-1
    const turn=smoothstep(t,hold-4.1,hold-1.6)
    const advance=smoothstep(t,hold,hold+.81)*(1-smoothstep(t,period-.81,period))
    const y=course.n+sign*course.step*(Math.max(0,t-hold)-course.count*.5)
    let i=0
    function pose(x:number,n:number,a:number,phase:number,walk:number,pivot:number,
        present:number,stride:number,cue?:Contact){
      // At approach, choose the side perpendicular to the relative
      // direction of travel. Keep it until the visitor clears the rank.
      const d=x-visitor,e=n-along,pass=steps[i]
      const distance=Math.hypot(d,e)
      if(distance>1.55)pass.u=pass.v=0
      else if(!pass.u&&!pass.v){
        const du=e-pass.n,dv=pass.x-d,length=Math.hypot(du,dv)
        const sign=d*du+e*dv<0?-1:1
        pass.u=length?sign*du/length:d<0?-1:1
        pass.v=length?sign*dv/length:0
      }
      // A walker may curve round during the encounter. Keep the
      // sidestep tangent instead of closing back across their path.
      if(pass.u*d+pass.v*e<-.014){
        const sign=pass.u*e-pass.v*d<0?-1:1
        pass.u=sign*e/distance
        pass.v=-sign*d/distance
      }
      pass.x=d
      pass.n=e
      const gap=(1-smoothstep(distance,.615,1.55))*MathUtils.clamp(.691-d*pass.u-e*pass.v,0,.699)
      const here=pt(x+gap*pass.u,n+gap*pass.v)
      const soldier=members[i]
      soldier.root.position.set(here[0],.017,here[1])
      soldier.root.rotation.y=facing+a
      const height=soldier.update(time,(phase/2)%1,stride*2,walk,pivot,present,present,dist(here,pos))
      if(i===front)play(phase,height,walk)
      if(cue&&walk>.39)beat(cue,here,time,phase)
      fit(i++,soldier)
    }
    const heading=(sign>0?0:PI)+PI*(turn-.5)
    for(let r=0;r<guardRanks.length;r++)for(let j=0;j<course.files;j++){
      const n=y+(1-r)*course.space
      const late=r*.033+.007*j
      const at=t-late
      const present=smoothstep(at,2.4,4.7)*(1-smoothstep(at,10.2,12.4))
      pose(course.u+(j-(course.files-1)/2)*course.interval,n,heading,count-late,advance,
        sin(PI*turn),present,course.step,j===Math.floor(course.files/2)?guardRanks[r]:undefined)
    }
    pose(course.u-course.interval*(course.files+2)/2,y,heading,count,advance,sin(PI*turn),0,course.step,guardDrum)

    // One instructor walks the front of the smaller party. As he
    // faces in, the men bring the stocks round to the centre together.
    const pace=time/.63+5,leg=pace%29,out=pace%58<29?1:-1
    for(let r=0;r<inspection.ranks;r++)for(let j=0;j<inspection.files;j++){
      const at=leg-.073*j-.112*r
      const present=smoothstep(at,17.4,19.5)*(1-smoothstep(at,23.41,26.72))
      pose(inspection.u+r*1.791,inspection.n+(j-(inspection.files-1)/2)*inspection.interval,PI,pace,0,0,present,0)
    }
    const yaw=1-smoothstep(leg,14.33,16.9)-smoothstep(leg,26.83,28.96)
    const walking=smoothstep(leg,0,.7)*(1-smoothstep(leg,13.3,14))
    pose(inspection.u-3.78,inspection.n+out*(Math.min(14,leg)-7)*.666,
      out*yaw*PI*.5,pace,walking,sin(PI*yaw),0,.666)
  }
}
