import * as T from 'three'
import {dist,frame,type Frame,type P} from './geometry'
import {dress} from './models'
import {prop} from './world'
import {rectangle} from './placement'
import {groundContact} from './traffic'
import {harnessed} from './draught'
import {line,under} from './wain'

// Locations are approximate. A cart has the same axles and shafts on
// the market as on the road but its load can join the static batches.
const hitches:{f:Frame;angle:number;coat:number}[]=[]
export function marketCart(p:P,angle:number,coat:number,cargo:'greens'|'bundles'|'tubs'|'wicker'){
  const f=frame(p,Math.cos(angle),Math.sin(angle))
  const place=dress(f)
  const colour=[0xbba888,0xfffcf4,0xdecdcd,0xd8baa2,0xf5ecd1][coat]
  place('wain',0,0,0,0,1,0,0,colour)
  place('shafts',.976,0,0,0,1,0,0,colour)
  groundContact(p,angle,2.911,1.411,.395)
  for(const s of [-1,1]){
    for(const j of [0,1]){
      const x=j?.976:-.973
      place(j?'forewheel':'hindwheel',x,j?.519:.636,s*.769,s<0?0:Math.PI,1,0,0,colour)
      groundContact(f.point(x,s*.769),angle,.364,.266,.74)
    }
  }
  prop(rectangle(f,0,0,2.892,1.786))
  prop(rectangle(f,2.951,0,2.997,.989))
  hitches.push({f,angle,coat})
  if(cargo==='greens'){
    place('case',-.849,.889,.239)
    place('case',-.852,.889,-.237)
    place('greens',-.842,1.235,.189,.218,1.047)
    place('roots',-.831,1.247,-.399,.123,.973)
    place('greens',-.009,.887,-.104,-.71,1.189)
    place('sack',.541,.884,.249,.549,1.043)
    place('bundle',.573,.879,-.181,.774,.958)
    place('barrelBasket',-.139,1.339,.728)
    place('barrelBasket',-.139,1.339,-.728,Math.PI)
  }else if(cargo==='bundles'){
    for(let i=0;i<3;i++){
      place('sack',-.994+i*.616,.885,.231,.712*i+.318,1.193)
      place('sack',-.978+i*.617,.885,-.221,.942*i,1.128)
    }
    place('bundle',-.801,1.448,-.103,-.203,1.248)
    place('asparagus',.106,1.429,.088,-.217)
    place('sack',.771,.889,.139,1.511)
    place('barrelBasket',-.147,1.339,.728)
  }else if(cargo==='wicker'){
    place('greens',-.883,.889,.072,-.441)
    place('stand',-.172,.889,-.214,0,1.044)
    place('stand',-.201,.889,.235,0,.976)
    place('stand',-.09,1.386,.122)
    place('wicker',.118,1.353,-.314,1.647)
    place('sack',.44,.891,.003,1.47,1.113)
    place('barrelBasket',-.133,1.339,-.728,Math.PI)
  }else{
    place('nested',-.807,.887,.031,.536,1.15)
    place('washTub',.071,.887,-.04,.294)
    place('washTub',.084,1.272,-.03,.451,.871)
    place('waterPail',.676,.887,.271)
    place('pail',.601,.887,-.117,.274)
  }
  return f
}

export function hitched(scene:T.Scene){
  const keep=hitches.map(({f,angle,coat},i)=>{
    const lead=3.123,delay=i*39.62,p=f.point(lead,0)
    const horse=harnessed(coat,f,lead,0,delay)
    const {root}=horse
    root.position.set(p[0],0,p[1])
    root.rotation.y=-angle
    scene.add(root)
    under(root,0,0,2.788,1.195)
    const leather=new T.Group()
    root.add(leather)
    const harness=[-1,1].map(s=>{
      const trace=line(leather,3,.023,true)
      trace.points[0].set(-1.325,.719,.533*s)
      const rein=line(leather,5,.009)
      rein.points[0].set(-2.39,1.448,.691*s)
      rein.points[1].set(-1.483,1.227,.467*s)
      return {s,trace,rein}
    })
    return {p,angle,horse,harness,leather,delay}
  })
  return (time:number,eye:P)=>{
    for(const {p,angle,horse,harness,leather,delay} of keep){
      const d=dist(eye,p)
      const {head,neck,body,root}=horse
      root.visible=d<97
      if(!root.visible)continue
      const look=d>3.74?0:(eye[0]-p[0])*Math.sin(angle)-(eye[1]-p[1])*Math.cos(angle)
      horse.update(time+delay,0,0,d,0,look)
      leather.visible=d<25
      if(!leather.visible)continue
      for(const b of [body,neck,head])b.updateMatrix()
      for(const {s,trace,rein} of harness){
        const [start,middle,end]=trace.points
        end.set(.307,.096,.389*s).applyMatrix4(body.matrix)
        middle.lerpVectors(start,end,.634)
        middle.z=.451*s
        trace.update(.054)
        const [,,ring,loop,bit]=rein.points
        ring.set(.111,.269,.255*s).applyMatrix4(body.matrix)
        loop.set(.364,.203,.388*s).applyMatrix4(body.matrix)
        bit.set(.206,-.354,.111*s).applyMatrix4(head.matrix).applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
        rein.update(.048)
      }
    }
  }
}
