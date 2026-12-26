import {Group} from 'three'
import {occupy} from '../backyards/domesticPlants'
import {trade} from '../backyards/trades'
import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress,propModel} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand} from '../placement'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {path,pt,spot} from './site'
import {airing,angle,axis,chat,garden,iron,leaf,oak,pine,plank,seat,set} from './yard'

const {PI,sin,cos}=Math
const lift=spot(192.951,20.114,-PI*.5)
const at=lift.point(0,3.126),rope=0x9e7746
let move:((time:number,dt:number)=>void)|undefined

export function updateHoist([x,z]:P,time:number,dt:number){
  if((x-at[0])**2+(z-at[1])**2<53*53)move?.(time,dt)
}

function hoist(w:YardWork){
  const f=lift,b=w.trim.wood,p=f.pos
  const height=4.294
  for(const s of sides){
    b.box(oak,f,1.099*s,height/2,.281,.227,height,.24)
    beam(b,pine,p(1.099*s,1.733,.281),p(.104*s,height-.118,2.669),.168,.181)
    b.box(leaf,f,.608*s,2.986,.118,1.076,1.944,.127)
    for(const y of [2.361,3.727]){
      b.box(oak,f,.608*s,y,.191,1.061,.132,.066)
      w.trim.iron.box(iron,f,.728*s,y,.234,.79,.066,.049)
    }
    beam(b,oak,p(.136*s,2.306,.182),p(.989*s,3.626,.182),.114,.055)
    b.box(oak,f,s*.106,height,1.839,.134,.193,3.569)
  }
  occupy(f,0,.257,2.473,.514)
  b.box(pine,f,0,height-.191,.31,3.139,.246,.296)
  b.box(oak,f,0,1.95,.162,2.821,.126,.381)
  rod(w.trim.iron,iron,p(-.222,height,3.126),p(.222,height,3.126),.073,10)
  rod(b,rope,p(0,height+.131,.14),p(0,height+.131,3.126),.026,7)
  const root=new Group()
  root.position.set(...p(0,height,3.126))
  root.rotation.y=-Math.atan2(f.dz,f.dx)
  w.trim.group.add(root)
  const cargo=new Group()
  cargo.add(propModel('cask'))
  root.add(cargo)
  const tackle=component(m=>{
    const v=unit.pos
    rod(m,iron,v(-.091,1.275,0),v(.091,1.275,0),.116,11)
    for(const s of sides){
      m.box(pine,unit,.088*s,1.291,0,.043,.363,.222)
      for(const d of sides)rod(m,rope,v(.296*s,.494,.244*d),v(.081*s,1.209,0),.024)
    }
    m.post(rope,[0,0],.469,.532,.389,.39,15)
  })
  tackle(cargo)
  const runner=component(m=>{
    for(const d of sides)rod(m,rope,unit.pos(0,0,d*.084),unit.pos(0,-1,d*.084),.021,6)
  })(root)
  occupy(lift,0,3.126,1.148,1.076)
  move=(time,dt)=>{
    const phase=time%18.61
    // A long wait at either end of the throw, then the block takes up.
    const z=phase<6?phase/6:phase<8?1:phase<14?1-(phase-8)/6:0
    const h=.357+1.527*(.5-.5*cos(PI*z))
    const roll=.093*sin(time*1.854)
    cargo.position.set(roll,h-height,0)
    cargo.rotation.y=.118*sin(time*1.43)
    runner.scale.y=height-h-1.312
    runner.rotation.z=roll/runner.scale.y
    if((phase<6||phase>8&&phase<14)&&phase%2.02<Math.min(.163,dt))tradeCue(time,at,'pulley',.142,.838+.07*sin(time),14)
  }
  move(0,0)
}

function casks(f:Frame,x:number,v:number,across:number,deep:number){
  const rng=random(Math.round(31*x+98*v+761)),place=dress(f)
  for(let i=0;i<deep;i++){
    for(let j=0;j<across;j++){
      const u=x+(j-(across-1)/2)*.883,z=v+(i-(deep-1)/2)*.889
      place('cask',u,.003,z,rng()*PI)
      if(i===deep-1&&j%3)place('cask',u,.879,z,.781+j,.884)
    }
  }
  occupy(f,x,v,across*.874,deep*.882)
}

function cooper(w:YardWork,f:Frame){
  const p=f.pos,b=w.trim.wood,put=dress(f),set=stand(f)
  for(let i=0;i<3;i++){
    const u=.882*(i-1)
    for(let j=0;j<13+2*i;j++){
      const a=PI*j/9
      const part=(r:number,h:number,t:number)=>p(u+r*cos(t),h,r*sin(t))
      for(const [h,y,r,d]of [[0,.45,.297,.373],[.45,.911,.373,.296]]){
        b.quad((i+j)%3?pine:0xaf8758,part(r,h,a),part(d,y,a),part(d,y,a+.331),part(r,h,a+.331))
      }
    }
    for(const y of [.113,.263,.564]){
      const r=.301+.165*Math.min(y,.911-y)
      turnings(w.trim.iron,iron,f,u,0,[[y,r],[y+.048,r+.008]],18)
    }
  }
  occupy(f,0,0,2.598,.712)
  onDuty(f.point(-.573,-.591),f.point(-.739,0),3,'tend')
  set('case',1.816,.113,.349)
  put('axe',1.825,.366,.132,.373)
  set('pail',-1.832,-.041)
  set('stool',1.192,-.69)
}

function loaves(w:YardWork,f:Frame){
  const place=dress(f)
  place('table',0,0,0,0,[2.496,1.072,1.156])
  occupy(f,0,0,2.767,.771)
  for(let i=0;i<7;i++){
    const u=(i-3)*.361
    const tone=i<4?0x446281:0xe9d5a5
    turnings(w.trim.get('chips'),tone,f,u,0,[[.856,.164],[1.381,.054],[1.462,.019],[1.467,0]],13)
    if(i<4)w.trim.wood.post(0xc5a171,f.point(u,0),1.029,1.049,.135,.131,13)
  }

  onDuty(f.point(-.264,-.69),f.point(-.314,0),1,'browse')
  onDuty(f.point(-.924,.811),f.point(.09,.043),5,'talk')
}

export function hedemanns(w:YardWork){
  const {bed,bloom,home,herb,finish}=garden(w,748)
  hoist(w)
  casks(axis,191.454,-15.217,2,3)
  casks(axis,196.627,-14.413,4,2)
  casks(axis,207.621,-13.328,7,3)
  casks(axis,191.993,-23.507,1,2)
  set('case',189.665,-17.313,.417)
  set('bundle',189.971,-16.646,.481)
  set('chest',188.567,-17.303,.128)
  onDuty(pt(191.833,22.407),pt(189.177,20.562),3,'watch')
  set('sack',195.917,-24.691,.74)
  set('stand',196.783,-24.852,.15)
  set('ladder',199.866,-24.81,PI)
  set('deals',203.676,-15.304,.008)
  chat(188.277,12.493,5,4,1.668)
  barrow(pt(184.471,23.783),angle(-1.805),'cargo')
  marketCart(pt(179.516,21.173),angle(1.694),3,'bundles')
  casks(axis,178.458,-14.237,4,2)
  set('cask',182.371,-16.038,.311)
  set('sack',182.832,-14.864)
  set('broom',181.131,-28.546,.447)
  set('stand',183.714,-28.39,.314)
  home(167.713,11.947,3)
  plank(w,175.941,11.43,175.877,17.093)
  set('deals',217.101,-18.512,PI/2)
  set('ladder',215.927,-22.146,PI/2)
  errands(path([184.814,18.305],[189.63,18.422],[191.258,19.232],[191.54,20.933],
    [188.34,22.706],[188.046,26.857],[183.08,26.844],[181.793,22.997],[182.128,18.096]),[3,4],1.054,[1])

  casks(axis,203.182,-30.224,1,3)
  casks(axis,203.211,-37.221,1,5)
  set('case',198.537,-38.128,.391,1.134)
  set('sack',196.49,-38.079,.248)
  set('sack',195.638,-38.233,.271)
  set('sack',196.16,-39.173,.822)
  loaves(w,spot(200.516,43.406,-1.554))
  tally(spot(192.646,40.119,-.417))
  casks(axis,211.394,-30.974,2,4)
  casks(axis,214.142,-30.917,3,4)
  barrow(pt(217.287,40.312),angle(.618),'cargo')
  set('chest',211.617,-34.174,.236)
  set('cask',210.921,-40.356,.482)
  set('cask',211.106,-41.218,.482)
  onDuty(pt(215.76,41.279),pt(217.371,40.012),1,'watch')
  plank(w,219.647,11.911,219.748,30.216)
  seat(w,200.921,45.692,0)
  bed(170.913,38.326,180.327,45.78)
  herb(173.976,39.248,179.149,43.726,4)
  bloom(171.547,38.817,171.731,45.124,1.087)
  home(166.834,41.943,3,0)
  home(184.231,47.244,2,PI)
  set('waterPail',183.321,-37.566)
  set('pump',182.214,-36.873)
  plank(w,182.811,47.671,195.731,47.648,1.111)
  chat(188.589,44.221,7,10)
  errands(path([182.039,39.287],[185.876,38.396],[189.721,38.494],[192.994,42.688],
    [197.033,44.622],[197.454,41.534],[191.872,37.511],[185.231,37.788]),[5,3],.991)

  // Porters move past the count-house and the shed where hoops are fitted.
  casks(axis,223.114,-60.844,4,4)
  casks(axis,224.953,-72.374,2,6)
  casks(axis,223.328,-78.34,4,3)
  cooper(w,spot(222.988,65.541,-PI/2))
  set('deals',222.327,-71.24,PI/2)
  set('case',222.671,-74.392,.185)
  set('cask',222.461,-75.528,.993)
  set('lumber',219.491,-62.821,PI/2)
  set('cask',218.579,-60.029,.251)
  set('sack',217.737,-59.693,.157)
  barrow(pt(218.364,69.844),angle(-.353),'cargo')
  onDuty(pt(218.772,71.25),pt(218.267,69.141),4,'talk')
  onDuty(pt(219.839,71.734),pt(218.438,70.876),3,'watch')
  casks(axis,209.021,-61.788,2,4)
  casks(axis,209.377,-72.923,3,2)
  casks(axis,209.433,-84.612,2,2)
  set('waterPail',209.917,-76.332)
  tally(spot(209.935,80.473,1.331))
  loaves(w,spot(218.571,79.892,-1.231))
  marketCart(pt(209.822,66.988),angle(1.417),4,'tubs')
  seat(w,215.132,85.916,.013)
  set('wicker',217.147,-83.128,.347)
  errands(path([211.482,59.472],[216.671,60.111],[215.706,65.296],[216.212,71.183],
    [216.19,76.163],[213.532,81.511],[211.583,77.52],[212.006,66.321]),[6,1,3],1.041,[2])

  // The next two allotments belong to households off the working lane.
  home(181.813,49.074,0)
  home(184.652,60.147,1,PI)
  bed(176.391,62.551,184.95,69.257)
  herb(176.499,62.776,184.389,69.191,5)
  herb(188.274,58.991,197.118,64.311,2)
  bloom(166.813,46.283,167.414,60.517,1.451)
  bloom(188.949,82.599,191.033,82.623,.711)
  seat(w,189.313,70.054,0)
  set('pail',189.761,-71.064,.548)
  set('nested',189.974,-72.526)
  barrow(pt(189.757,75.318),angle(1.588),'cloth')
  airing(w,spot(176.841,72.626,PI/2),10.994,8)
  trade(w.trim,spot(170.671,69.394),2,584)
  seat(w,172.649,82.167,PI)
  chat(172.846,78.601,9,7)
  set('basket',173.447,-77.59,.41)
  errands(path([178.334,54.136],[184.421,54.958],[186.811,62.077],[186.657,68.461],
    [188.23,74.353],[187.04,81.684],[186.022,79.138],[186.038,70.766],[185.924,58.716],[183.647,54.836],[178.32,54.929]),[7,10,5],1.167)
  finish()
}
