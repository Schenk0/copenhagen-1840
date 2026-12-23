import {resident} from '../crowd'
import {along,dist,type P,type V} from '../geometry'
import {type Chapel,cream} from '../latin/craft'
import {MarketCloth} from '../marketCloth'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {dormer} from '../pitched'
import {stand} from '../placement'
import {buildWing} from '../wing'
import {house,type Profile,stringCourse} from './houses'
import {grocerEast,grocerReturn,grocerStores,grocerWest} from './innPlan'
import {frontage} from './parcel'
import {axis,pt} from './site'
import {board} from './trade'

const high=12.271,tile=0x8e5846
function roof(w:Chapel){
  // The ridges meet above the mitre in the two shop fronts.
  const west=frontage(grocerWest),east=frontage(grocerEast)
  const [a,b,d,f]=grocerWest.p
  const [,c,e]=grocerEast.p
  const l=pt(-120.317,-48.587),m=pt(-120.139,-40.409),r=pt(-116.32,-34.817)
  const peak=high+4.12
  const top=(p:P):V=>[p[0],peak,p[1]]
  const low=(p:P):V=>[p[0],high,p[1]]
  function slope(a:P,b:P,c:P,d:P){
    const f=along(a,b)
    const uv=(p:P):P=>[((p[0]-f.x)*f.dx+(p[1]-f.z)*f.dz)/2.093,2.832]
    const right:P=[dist(a,b)/2.093,0]
    w.body.roof.tri(tile,low(a),top(c),low(b),[0,0],uv(c),right)
    w.body.roof.tri(tile,top(c),top(d),low(b),uv(c),uv(d),right)
    rod(w.body.wood,tile,top(c),top(d),.103,9)
  }
  slope(a,b,l,m)
  slope(b,c,m,r)
  slope(e,d,r,m)
  slope(d,f,m,l)
  for(const [u,v,wedge] of [[f,a,l],[e,c,r]]){
    w.body.get('red').tri(0x95513a,low(u),low(v),top(wedge))
  }
  for(const p of [d,b])rod(w.body.wood,tile,low(p),top(m),.099,8)
  for(const x of [2.171,5.799])dormer(w.body,west.f,x,high,-.496,39+x,false,tile)
  dormer(w.body,east.f,4.7,high,-.418,49,false,tile)
  for(const [x,z] of [[-120.371,-46.289],[-117.744,-37.01]]){
    w.body.get('red').box(0x9a5c4c,axis,x,peak-.013,z,.819,2.713,.73)
    w.body.stone.box(0xa18567,axis,x,peak+1.348,z,.933,.187,.871)
  }
}

export function spices(w:Chapel){
  const style:Profile={
    id:39,bays:5,rows:[[2.044,4.149],[5.357,7.739],[8.982,11.037]],high,
    masonry:'red',shade:0x9f6452,paint:0x493932,sash:0xeeebd7,cellar:1.829,
  }
  const west=house(w,grocerWest,{...style,door:0})
  const east=house(w,grocerEast,{...style,bays:4,basementDoor:2,
    shop:i=>i===0?'tea':i===1?'jars':undefined})
  for(const side of [west,east]){
    const {f,l}=side
    stringCourse(w,f,0,l,4.657,cream)
    for(const s of sides)course(w.body.stone,0xd7c8b3,f,s<0?0:l*.542,s<0?l*.451:l,8.371,[
      [-.143,-.06],[-.137,.034],[.139,.034],[.152,-.063],
    ])
  }
  board(w,east.f,1.976,4.443,3.722,'G. F. HOLM',0x584131,.32)
  dress(east.f)('oil',4.037,3.693,.028)
  const shade=new MarketCloth()
  shade.awning(w.trim.wood,w.trim.iron,shifted(east.f,1.978,0),.015,3.618,3.729,18)
  shade.mesh(w.trim.group)
  const set=stand(east.f),put=dress(east.f)
  set('cask',.648,.654,-.276,.931)
  put('pitcher',.651,.814,.623,.572)
  set('basket',3.832,.883,.421)
  const p=east.f.point(2.346,1.933)
  resident(p,Math.atan2(-east.f.dz,east.f.dx)+.127,9,'watch')
  roof(w)
  for(const [i,p] of [grocerReturn,grocerStores].entries()){
    buildWing(w,p,{front:{family:'render',colour:0xb39d75,bays:i?2:3,rows:[[1.512,3.188],[4.824,6.724],[8.127,9.755]]},
      roof:{high:10.843,rise:i?1.727:3.325,tile:0xa34632,stacks:[.331],hip:.154}},1647+i*47)
  }
}
