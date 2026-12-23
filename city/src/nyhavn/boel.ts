import {barrow} from '../carts'
import {along} from '../geometry'
import {onDuty,pine} from '../holmen/yard/exterior'
import {office,timberHall} from '../holmen/yard/houses'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {north,quay as g} from './fronts'
import {enclosure} from './merchant'
import {eastStore,eastWing,gardenWing,partition,ravenStore,return283,side280,washHouse,westWing} from './quiet'
import {store} from './raven'
import {buildHouse} from './street'
import {yardWalls} from './yardPlan'

function washing(work:YardWork){
  const f=along(g(193.91,-74.643),g(201.614,-77.248))
  const width=8.087,height=(x:number)=>3.493+.064*x-.676*Math.sin(Math.PI*x/width)
  const p=(x:number)=>f.pos(x,height(x),0)
  const put=dress(f)
  for(const x of [0,width]){
    rod(work.body.wood,pine,f.pos(x,0,0),f.pos(x,height(x)+.211,0),.059,8)
    prop(rectangle(f,x,0,.119,.119))
  }
  for(let i=0;i<18;i++)rod(work.trim.wood,0x563e26,p(width*i/18),p(width*(i+1)/18),.013,5)
  for(let i=0;i<6;i++){
    const u=.671+1.336*i
    const a=Math.atan2(height(u+.5)-height(u-.5),1)
    put(i===2||i===4?'towel':'sheet',u,height(u),0,0,[.914,i===2?1.513:1.792,1.091],0,a,
      [0xeee7d3,0xfffcf6,0xc3cfce,0xeee3cc,0xe8c5a4,0xfffefa][i])
  }
}

function home(work:YardWork){
  buildHouse(work,gardenWing,{floors:3,bays:11,eave:10.166,rise:2.728,paint:0xc99754,
    roof:0x9a4930,door:5,join:0x573729,sash:0xe9dcba,stacks:[.236,.757]})
  office(work,side280,{bays:6,eave:7.127,rise:2.562,paint:0xdbb57b,door:4,wood:true})
  timberHall(work,washHouse,3,3.986,2.117,0x785038)
  washing(work)
  const set=stand(north),put=dress(north)
  set('washTub',193.826,-71.35,.711,1.177)
  set('waterPail',194.763,-71.642,.278)
  put('pail',193.817,.167,-71.31,.077)
  onDuty(g(194.112,-70.491),g(193.917,-71.355),8,'stoop')
  onDuty(g(195.091,-70.804),g(194.117,-70.594),11,'talk')
  set('case',194.134,-65.153,-.471)
  put('bundle',194.134,.361,-65.207,.532)
  set('plantpot',201.313,-59.143,.238,1.351)
  set('wicker',201.294,-60.098,.671)
  onDuty(g(199.841,-60.913),g(198.768,-59.972),10,'talk')
  onDuty(g(198.819,-59.843),g(199.911,-60.916),19,'watch')
}

function darkRaven(work:YardWork){
  const turn=Math.atan2(north.dz,north.dx)
  store(work,ravenStore,7,true)
  store(work,eastStore,5,false)
  office(work,westWing,{bays:9,eave:7.361,rise:2.294,paint:0xe3ab68,door:3,wood:true,chimney:[.133,.614]})
  office(work,eastWing,{bays:9,eave:7.294,rise:2.614,paint:0xdfb774,door:3,chimney:[.297,.73]})
  const set=stand(north),put=dress(north)
  barrow(g(155.079,-67.611),turn+1.778,'cargo')
  set('case',157.151,-76.441,.143)
  set('chest',156.679,-75.677,.147)
  set('cask',157.966,-75.684,.226,1.133)
  put('bundle',157.119,.354,-76.317,.273)
  set('cask',161.281,-59.176,.482,1.194)
  set('nested',160.141,-59.631,.114)
  onDuty(g(159.634,-60.318),g(160.122,-59.662),3,'stoop')
  onDuty(g(156.347,-74.633),g(157.441,-73.821),2,'talk')
  onDuty(g(157.392,-73.914),g(155.997,-74.414),3,'watch')

  set('roundwood',175.937,-66.815,1.527,.932)
  set('deals',175.997,-71.174,1.571)
  put('saw',175.984,.772,-71.176,.237)
  set('sack',175.68,-76.163,.581)
  set('chest',175.973,-76.886,-.174)
  onDuty(g(172.869,-73.532),g(174.137,-73.927),3,'talk')
  onDuty(g(174.187,-73.949),g(172.988,-73.522),5,'watch')
}

export function boel(work:YardWork){
  enclosure(work,partition.flatMap(yardWalls))
  darkRaven(work)
  home(work)
  buildHouse(work,return283,{floors:3,bays:5,eave:10.314,rise:3.531,paint:0xc8ab89,roof:0x675447,
    door:3,join:0x504537,dormers:[.244,.684],attic:'hip',stacks:[.428]})
}
