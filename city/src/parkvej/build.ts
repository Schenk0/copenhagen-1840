import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {dist,type P} from '../geometry'
import {legend,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {blower} from './bellows'
import {house} from './house'
import {cycle,floor} from './motion'
import {axis,axle,centre,gate,smithy as f} from './plan'
import {quenching} from './quenching'
import {strake} from './rim'
import {shoeing} from './shoeing'

function vise(w:Work){
  const b=w.iron,iron=0x494237,edge=0x968673,x=-2.004,p=f.pos
  for(const s of [-1,1]){
    w.iron.box(iron,f,x+s*.176,.963,-.122,.053,.054,.283)
    w.iron.box(iron,f,x+s*.176,.853,.065,.053,.178,.035)
    rod(b,edge,p(x+s*.176,.855,.069),p(x+s*.176,.855,.094),.016,6)
  }
  beam(b,iron,p(x,.047,.142),p(x,1.219,.088),.083,.116)
  beam(b,iron,p(x,.596,.137),p(x,1.191,.238),.079,.099)
  for(const n of [.083,.237]){
    b.box(iron,f,x,1.188,n,.196,.091,.106)
    b.box(edge,f,x,1.231,n,.194,.026,.076)
  }
  rod(b,iron,p(x,1.051,-.091),p(x,1.051,.367),.045,9)
  rod(b,edge,p(x-.097,.843,.326),p(x+.109,1.268,.326),.012,8)
  rod(b,iron,p(x-.104,.828,.326),p(x-.087,.866,.326),.027,7)
  for(let i=0;i<3;i++)strake(b,(u,y,z)=>p(-2.586+u,1.543-y,-.448+.111*i+z))
}

function furnishings(parent:Group){
  const w=new Work()
  vise(w)
  legend(w,axis,8.611,3.813,.204,4.534,.502,['P. JACOBSEN  ·  SMEDEMESTER'])
  legend(w,axis,gate.x,3.924,.327,.749,.267,['No. 6'],true)
  dress(axis)('lantern',4.114,2.117,.244,-.073)
  const put=dress(f)
  put('cask',-2.743,floor,-3.276,.216,1.173)
  put('cask',-1.837,floor,-3.357,-.368,.969)
  put('saw',-2.546,.943,-.057,.041)
  put('hindwheel',-1.281,.67,-.364,-.949,1,.142,0,0x92745b)
  put('ladder',2.691,floor,-3.624,.13,1.247)
  w.finish(parent,'Smedemester Jacobsen',centre,48)
}

export function buildParkvej(parent:Group){
  house(parent)
  furnishings(parent)
  const root=new Activity('Hjulbeslaget')
  parent.add(root)
  root.position.set(axle[0],floor,axle[1])
  root.rotation.y=Math.atan2(f.dz,-f.dx)
  const hammer=shoeing(root),pump=blower(root),hiss=quenching(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(axle,eye)
    root.visible=d<37
    if(!root.visible||d>14&&time-last<.084)return
    last=time
    const t=time%cycle
    hammer(time,t,d)
    hiss(t)
    pump(time,d)
  }
}
