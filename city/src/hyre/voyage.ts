import {clamp,dist,type P} from '../geometry'
import {stages,type Stage} from './stages'
import {traffic} from './channel'

// A suggested circuit, not a reconstruction of a commercial service.
// Keep the bends out from the bow moorings and away from the swing of
// the great ships at anchor. All coordinates are in the town survey.
const itinerary:[from:number,to:number,...P[]][]=[
  [0,1,[512,207],[504,190],[482,177],[466,172]],
  [1,6,[466,174],[486,184],[551,194],[659,193]],
  [6,2,[688,165],[779,79],[851,5],[907,-90],[936,-136]],
  [2,3,[949,-177],[968,-203]],
  [3,7,[973,-279],[988,-394],[976,-486],[971,-521]],
  [7,8,[978,-527],[1016,-572],[1083,-668],[1117,-767],[1091,-808]],
  [8,9,[1098,-821],[1161,-935],[1208,-1059],[1194,-1096]],
  [9,12,[1206,-1114],[1244,-1183],[1260,-1245]],
  [12,10,[1296,-1235],[1457,-1198],[1521,-1148],[1536,-1033],[1594,-1022]],
  [10,11,[1603,-997],[1551,-872],[1481,-814],[1407,-716],[1358,-534],[1381,-464]],
  [11,13,[1399,-433],[1347,-389],[1322,-354],[1335,-314]],
  [13,4,[1354,-290],[1338,-325],[1285,-357],[1224,-367],[1192,-342]],
  [4,5,[1121,-271],[1034,-178],[940,-87],[891,-24],[869,35]],
  [5,0,[831,62],[768,93],[694,149],[560,206],[519,211]]
]

export const voyages=itinerary.map(([a,b,...via])=>({
  from:stages[a],to:stages[b],path:[stages[a].berth,...via,stages[b].berth]
}))

export function firstCourse(stage:Stage){
  const route=voyages.find(r=>r.from===stage)
  if(!route)return stage.heading
  const p=route.path[1]
  return Math.atan2(p[0]-stage.berth[0],stage.berth[1]-p[1])
}

export function fairway(a:P,b:P,clear=traffic.clear){
  const n=Math.ceil(dist(a,b)/.8)
  for(let i=1;i<=n;i++){
    const t=i/n
    if(!clear(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false
  }
  return true
}

// Offer to resume a crossing in open water. Project onto a stretch the
// boat can actually reach without cutting across a quay or moored ship.
export function joinCourse(p:P){
  let nearest=56
  let leg:typeof voyages[number]|undefined,index=0
  let target:P=p
  for(const candidate of voyages){
    const path=candidate.path
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1]
      const dx=path[i][0]-x,dz=path[i][1]-z
      const t=clamp(((p[0]-x)*dx+(p[1]-z)*dz)/(dx*dx+dz*dz),0,1)
      const aim:P=[x+t*dx,z+t*dz]
      const d=dist(aim,p)
      if(d<nearest&&fairway(p,aim)){
        nearest=d
        target=aim
        leg=candidate
        index=i
      }
    }
  }
  if(!leg)return
  const path=leg.path.slice(index)
  if(nearest>3.41&&dist(path[0],target)>3.41)path.unshift(target)
  return {path,to:leg.to}
}

export function pilot(){
  let next:P[]=[]
  let destination:Stage|undefined
  function stop(){
    next=[]
    destination=undefined
  }
  function begin(stage:Stage){
    const leg=voyages.find(v=>v.from===stage)
    if(!leg)return
    next=leg.path.slice(1)
    destination=leg.to
  }
  function resume(p:P){
    const leg=joinCourse(p)
    if(!leg)return
    next=leg.path
    destination=leg.to
  }
  function control(p:P,angle:number){
    if(!destination)return
    while(next.length>1&&dist(p,next[0])<3.41)next.shift()
    const goal=next[0],d=dist(p,goal)
    if(next.length===1&&d<2.1){
      stop()
      return {ahead:0,turn:0}
    }
    const a=Math.atan2(goal[0]-p[0],p[1]-goal[1])-angle
    const turn=Math.atan2(Math.sin(a),Math.cos(a))
    const speed=next.length===1?clamp((d-1.6)*.18,.18,1):clamp(d*.21,.641,1)
    return {ahead:speed*clamp(1.197-Math.abs(turn)*1.24,0,1),turn:clamp(turn*2.166,-1,1)}
  }
  return {begin,resume,control,stop,get to(){return destination},get course(){return next}}
}
