import {clamp,type P} from '../geometry'
import {yardLevel} from './burials'
import {axis,core,floor,gallery,gate,local,steps,tau,tower,vase,west} from './site'
import {angleAt,atStep,edgeAt,entrance,heightAt,innerAt,middleAt,radius,rise,start,stepAt,treadCount,turns,widthAt} from './helix'
import {decks,halfRoom,insideBox,landing,loft,passage,runs,shaft,slope,stairDoor,stoneRun,vestibule,type Box} from './landings'

const near=([x,z]:P)=>Math.abs(x-shaft.x)<12&&Math.abs(z-shaft.z)<12
const polar=(a:number,r:number):P=>[Math.cos(a)*r,Math.sin(a)*r]
const full=tau*turns
const from=1.858

// Lift one longitude of the spire to the turn nearest the last step.
// Continuity through the gallery is shared by the feet and collision.
function wrap(a:number,y:number){
  const at=atStep((y-gallery)/rise)
  return (a-start+tau*Math.round((angleAt(at)-a)/tau))/full
}

function nearest(u:number,n:number,h:number,pad:number){
  let x=u,z=n,y=h,best=Infinity
  function test(l:number,r:number,v:number){
    const d=(l-u)**2+(r-n)**2
    if(d<best){best=d;x=l;z=r;y=v}
  }
  function box([l,r,a,b]:Box,h:number){
    test(clamp(u,l,r),clamp(n,a,b),h)
  }
  const cover=pad+.018
  if(h<landing+.54){
    const a=clamp(n,-passage-cover,-vestibule+cover)
    const span=stairDoor.r-pad
    if(Math.abs(h-stoneRun.slope(a))<.55){
      test(clamp(u,stairDoor.x-span,stairDoor.x+span),a,stoneRun.slope(a))
    }
  }
  if(Math.abs(h-loft)<.544)box([2.028+pad,3.484-pad,-passage-cover,-halfRoom+cover],loft)
  for(const r of runs){
    if(h<r.low-.554 || h>r.top+.554)continue
    const a=clamp(u,r.left-cover,r.right+cover)
    const value=slope(r,a)
    if(Math.abs(value-h)<.554)test(a,clamp(n,r.south+pad,r.north-pad),value)
  }
  for(const {box:[l,r,a,b],well,apothem,y,equipment} of decks){
    if(Math.abs(h-y)>.554)continue
    const rim=apothem&&y<gallery?pad+.228:pad
    let x=clamp(u,l+rim,r-rim),v=clamp(n,a+rim,b-rim)
    // Octagonal decks lose their four corners at 45 degrees.
    if(apothem){
      const cut=(Math.abs(x)+Math.abs(v)-Math.SQRT2*(apothem-rim))*.5
      if(cut>0){x-=Math.sign(x)*cut;v-=Math.sign(v)*cut}
    }
    const blocked=(x:number,v:number)=>
      well&&insideBox(x,v,well,pad-1e-6)||equipment?.some(q=>insideBox(x,v,q,pad-1e-6))
    if(!blocked(x,v)){test(x,v,y);continue}
    function edge([s,t,c,d]:Box){
      for(const q of [s-pad,t+pad]){
        if(q>=l+pad && q<=r-pad && !blocked(q,v))test(q,v,y)
      }
      for(const q of [c-pad,d+pad]){
        if(q>=a+pad && q<=b-pad && !blocked(x,q))test(x,q,y)
      }
    }
    if(well)edge(well)
    for(const q of equipment??[])edge(q)
  }
  if(h>gallery-.555){
    const a=Math.atan2(n,u),r=Math.hypot(u,n)
    if(Math.abs(h-gallery)<.554){
      box([-.507+pad,.507-pad,1.642,innerAt(gallery)+cover+.088],gallery)
      // The first part of the stair passes low over the gallery.
      // Under its high end the terrace is open to both sides of the door.
      let q=(a-start+tau)%tau
      if(q<from)q=q<from*.5?tau:from
      const angle=start+q
      const rim=Math.min(radius(angle)-.084,edgeAt(0)-.044+(tau-q)*.673)
      test(...polar(angle,clamp(r,innerAt(gallery)+pad+.045,rim-pad)),gallery)
    }
    const t=clamp(wrap(a,h),0,1),v=heightAt(t)
    if(Math.abs(v-h)<.554){
      const gap=Math.min(pad+.042,(widthAt(t)-.05)*.5)
      test(...polar(angleAt(t),clamp(r,innerAt(v)+gap,edgeAt(t)-gap)),v)
    }
  }
  return {x,z,y}
}

function onStair(u:number,n:number,h:number,pad:number){
  return h>floor+.073 || n< -vestibule+pad+.011 && n> -vestibule-.574 &&
    Math.abs(u-stairDoor.x)<stairDoor.r-pad+.001
}
export function level(p:P,h=0){
  if(near(p)){
    const [x,n]=local(p),u=x-tower
    if(onStair(u,n,h,0))return nearest(u,n,Math.max(h,floor),0).y
    if(u>=-core&&u<halfRoom+.056&&Math.abs(n)<vestibule+.01)return floor
  }
  return yardLevel(p)
}
export function limit(p:P,h:number,pad:number){
  if(!near(p))return
  const [x,n]=local(p),u=x-tower
  if(!onStair(u,n,h,pad))return
  const q=nearest(u,n,Math.max(h,floor),pad)
  return shaft.point(q.x,q.z)
}

export function flight(p:P,y:number){
  if(!near(p))return
  const [x,n]=local(p),u=x-tower
  if(y<floor+.092 && x< -west+.761&&x> -west-steps-.761&&Math.abs(n)<gate+.319){
    return {station:-west-x,dx:-axis.dx,dz:-axis.dz,top:floor,run:steps,drop:floor-.044,count:4,first:0}
  }
  if(y<landing+.297 && Math.abs(u-stairDoor.x)<stairDoor.r && n< -vestibule+.824 && n> -passage-.824){
    return {station:n+passage,dx:axis.dz,dz:-axis.dx,top:landing,run:passage-vestibule,drop:landing-floor,count:stoneRun.steps,first:.5}
  }
  for(const r of runs){
    if(n<r.south||n>r.north||Math.abs(y-slope(r,u))>.492)continue
    const sign=Math.sign(r.tread),run=r.right-r.left,station=(r.end-u)*sign
    if(station<-.826||station>run+.826)continue
    return {station,dx:-sign*axis.dx,dz:-sign*axis.dz,top:r.top,run,drop:r.top-r.low,count:r.count,first:.5}
  }
  if(y<gallery-.024)return
  const a=Math.atan2(n,u),t=wrap(a,y),r=Math.hypot(u,n)
  if(t<-.009||t>1.003||r<innerAt(y)||Math.abs(y-heightAt(t))>.446)return
  const depth=full*r/(stepAt(t+.0005)-stepAt(t-.0005))*.001
  const dx=Math.sin(a)*axis.dx-Math.cos(a)*axis.dz
  const dz=Math.sin(a)*axis.dz+Math.cos(a)*axis.dx
  return {station:(treadCount-stepAt(t))*depth,dx,dz,top:vase,run:depth*treadCount,drop:vase-gallery,count:treadCount,first:.5}
}

// Reference path down the middle of the free space. Head to the southern
// stair from the porch, then follow each return landing to the next run.
function waypoint(u:number,n:number,y:number){return {p:shaft.point(u,n),y}}
export const ascent=[
  waypoint(-core-steps-.496,0,.044),waypoint(-core,0,floor),
  waypoint(stairDoor.x,0,floor),waypoint(stairDoor.x,-vestibule,floor),
  waypoint(stairDoor.x,-passage,landing),
  ...runs.flatMap(({index:i,x,mid,low,end,top,tread})=>{
    const f=i<5?.638:i<13?.603:i<16?.563:.47
    return [
      waypoint(i===13?2.65:x-(i===0?.795:f)*Math.sign(tread),mid,low),waypoint(x,mid,low),
      waypoint(end,mid,top),waypoint(end+f*Math.sign(tread),mid,top),
    ]
  }),
  waypoint(1.71,.295,gallery),waypoint(.018,.924,gallery),waypoint(0,3.564,gallery),
  ...Array.from({length:31},(_,i)=>waypoint(...polar(entrance+(start+tau-entrance)*(i+1)/31,3.556),gallery)),
  ...Array.from({length:treadCount},(_,i)=>{
    const t=atStep(i+1)
    return waypoint(...polar(angleAt(t),middleAt(t)),heightAt(t))
  })
]
