import type {Group} from 'three'
import {resident} from '../crowd'
import {Activity} from '../exercits/activity'
import {turn} from '../faelled/site'
import {dist,type Frame,type P} from '../geometry'
import {stand} from '../placement'
import type {Activity as Action} from '../people'
import {farmer} from './bargain'
import {Market,peatSurface} from './fuel'
import {laden} from './loads'
import {half,pitch,sack,sample} from './pitch'
import {sale} from './sale'
import {at,east,north,turf,wagon} from './site'
import {team} from './teams'

function face(f:Frame,x:number,n:number,u:number,v:number,id:number,action:Action='watch'){
  const p=f.point(x,n),q=f.point(u,v)
  resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),id,action,0)
}

function buyers(yard:Market){
  sack(yard,turn(wagon,-.886,-1.298,-.176),.975)
  sack(yard,turn(wagon,-.438,-1.606,.29),.798)
  half(yard,turn(wagon,-.031,-1.321))
  face(wagon,-4.837,-1.461,-2.14,-1.732,5)
  face(wagon,-3.996,-2.345,-2.36,-1.711,11,'talk')

  sample(yard,turn(turf,-1.421,-1.865,.09))
  face(turf,-1.936,-1.889,-.479,-1.394,7,'talk')
  face(turf,-2.611,-1.147,-.594,-1.364,2)
  face(turf,1.367,-1.388,.368,-1.496,10)
  face(turf,.639,-1.826,1.367,-1.388,4,'talk')
  stand(turf)('pail',3.964,-.842,-.42)

  sack(yard,turn(north,-.716,-1.374),1.137)
  sack(yard,turn(north,-1.321,-1.508),1.064)
  sack(yard,turn(north,.033,-1.298,-.63),.881)
  face(north,-1.949,-1.749,-.671,-1.343,1,'tend')
  face(north,-.563,-2.221,-.716,-1.378,9,'browse')
  face(north,.439,-2.123,-1.561,-1.746,2,'talk')
  face(north,3.54,1.185,3.924,.045,4)

  sample(yard,turn(east,-1.166,1.472,.126))
  face(east,-1.829,1.256,-.243,1.767,3,'talk')
  face(east,-.178,1.743,-1.829,1.256,6,'talk')
  face(east,.222,2.422,-1.657,1.432,11)
  face(east,2.347,-1.046,2.912,-1.639,5)
  face(east,2.911,-1.822,2.347,-1.046,8,'talk')
}

export function buildKultorv(parent:Group){
  const yard=new Market()
  laden(yard,wagon,true,true,307)
  laden(yard,turf,false,true,359)
  laden(yard,north,true,false,203)
  laden(yard,east,false,false,181)
  pitch(yard)
  buyers(yard)
  yard.peat.mesh(yard.trim.group,peatSurface)
  yard.finish(parent,'Kul og tørv',wagon,133,67)

  const root=new Activity('Kultorvet')
  parent.add(root)
  const market=at(0,0)
  const harness=[team(root,wagon,5),team(root,north,1),team(root,east,0),team(root,turf,3)]
  const sell=sale(root),show=farmer(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(eye,market)
    root.visible=d<102
    if(!root.visible){last=-1;return}
    if(d>27&&last>=0&&time-last<(d>58?.111:.05))return
    last=time
    for(const move of harness)move(time,eye)
    sell(time,d)
    show(time,d)
  }
}
