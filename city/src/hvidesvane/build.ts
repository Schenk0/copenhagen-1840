import * as T from 'three'
import {draught} from '../draught'
import {position} from '../gates/site'
import {along,clamp,dist,random,type P} from '../geometry'
import {legend,plankDoor,sides,wall,Work} from '../mason'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {notice} from '../shop'
import {line,under} from '../wain'
import {buildWing,type Exterior} from '../wing'
import {prop} from '../world'
import {front,inn,mid,point,stable,standing} from './plan'
import {swanSign} from './sign'

function stableWing(body:Work,trim:Work){
  pitched(body,stable,3.376,1.623,0x985139,.42)
  for(const [i,a] of stable.entries()){
    const b=stable[(i+1)%4],f=along(a,b),w=dist(a,b)
    wall(body.get('straw'),0xbf9967,f,0,w,-.03,3.376)
    body.stone.box(0x736359,f,w/2,.154,.016,w,.315,.095)
    for(const y of [.35,2.664,3.298])body.wood.box(0x644029,f,w/2,y,.046,w,.145,.117)
    for(const x of [.071,w-.071])body.wood.box(0x5b412f,f,x,1.879,.053,.158,3,.134)
    if(i===1||i===2)continue
    plankDoor(trim,f,w/2,2.313,.041,2.433,0x773f2a)
    trim.wood.box(0x4c3121,f,w/2,1.211,.123,2.34,.097,.077)
    for(const s of sides){
      rod(trim.wood,0x693b24,f.pos(w/2+s*1.091,.318,.118),f.pos(w/2+s*.096,1.182,.118),.056,4)
      trim.wood.box(0x29251e,f,w/2+s*.671,2.979,.026,1.165,.416,.072)
      for(let j=0;j<12;j++)trim.iron.box(0x6a5844,f,w/2+s*(.132+j*.097),2.979,.081,.021,.43,.042)
    }
  }
  const rng=random(1208)
  for(let i=0;i<237;i++){
    const u=11.94+rng()*3.991,d=19.679-3.177*rng()**2
    const a=front.pos(u,.012,-d),b=front.pos(u+.307*(rng()-.5),.016,-d+.268*(rng()-.5))
    trim.get('chips').tri(i%3?0xb99963:0x9c7d4a,a,b,[a[0]+.021,.009,a[2]-.009])
  }
}

function tether(parent:T.Group,trim:Work){
  const f=standing,size=1.07
  const horse=draught(6,'saddle','walk')
  const {root,head,neck,body}=horse
  root.name='Hesten i Studiestrædet'
  root.position.set(f.x,.006,f.z)
  root.rotation.y=-Math.atan2(f.dz,f.dx)
  root.scale.setScalar(size)
  parent.add(root)
  const post=f.point(size*1.947,-.224*size)
  trim.wood.post(0x573821,post,-.023,1.422,.129,.116,8)
  for(const y of [.137,1.262,1.405])trim.iron.post(0x504537,post,y-.056,y+.053,.135,.134,10)
  trim.wood.post(0x98603c,post,1.457,1.56,.127,.067,8)
  prop([f.point(-1.32,-.46),f.point(1.34,-.5),f.point(2.237,-.395),
    f.point(2.237,-.06),f.point(1.421,.479),f.point(-1.32,.46)])
  under(root,0,0,2.77,1.076)
  const tack=new T.Group()
  root.add(tack)
  const feet=horse.feet.map(foot=>{
    const spot=new T.Group()
    tack.add(spot)
    under(spot,0,0,.389,.286)
    return {spot,foot}
  })
  const reins=sides.map(s=>({s,rein:line(tack,5,.013,true)}))
  return (time:number,pos:P)=>{
    const d=Math.hypot(pos[0]-f.x,pos[1]-f.z)
    root.visible=d<54
    if(!root.visible)return
    const glance=clamp(position(f,pos)[1]*.21,-.31,.31)*clamp(2-d*.36,0,1)
    horse.update(time,0,0,d,0,glance)
    tack.visible=d<24
    if(!tack.visible)return
    for(const {foot,spot} of feet)spot.position.set(foot.position.x-.082*foot.rotation.z,-.003,foot.position.z)
    head.updateMatrix()
    neck.updateMatrix()
    body.updateMatrix()
    for(const {s,rein} of reins){
      const [a,,,,b]=rein.points
      a.set(.181,-.336,s*.111).applyMatrix4(head.matrix).applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
      b.set(1.838,1.171+.018*s,.224)
      for(let i=1;i<4;i++){
        const p=rein.points[i].lerpVectors(a,b,i/4)
        p.y-=(.213+.027*s)*Math.sin(i*Math.PI/4)
      }
      rein.update(.001)
    }
  }
}

export function buildHvideSvane(parent:T.Group){
  const body=new Work(),trim=new Work(),at=point(mid,7.63)
  const face:Exterior={family:'render',colour:0xb86c4e,cap:0xe6d9bb,sash:0xf0e3c4,wood:0x37534c,
    bays:9,centres:[.95,2.59,4.24,6.21,mid,10.42,12.34,14,15.65],
    rows:[[1.126,3.126],[4.746,6.763],[7.989,9.96],[11.004,12.626]],surrounds:true,cellar:true}
  buildWing({body,trim},inn,{
    front:face,back:{...face,bays:7,centres:[.95,3.05,5.21,7.46,9.721,12.362,15.24],
      colour:0xd9bf84,surrounds:false,door:[0,6]},
    entry:{spring:2.88,rise:.77,colour:0x31564f},
    roof:{high:13.392,rise:4.34,tile:0xa64e35,hip:.027,dormers:[2.59,6.21,10.42,14],stacks:[.16,.84]}
  },1208)
  for(const y of [4.584,7.436]){
    body.stone.box(0xe4cca7,front,mid,y,.047,2*mid,.102,.164)
    trim.stone.box(0xcbb796,front,mid,y-.083,.025,2*mid,.079,.117)
  }
  legend(trim,front,mid,4.228,.092,2.697,.384,['HVIDE SVANE'])
  swanSign(trim)
  notice(trim.group,'Nørre:62',trim.wood,trim.iron)
  stableWing(body,trim)
  const update=tether(parent,trim)
  body.finish(parent,'Hvide Svane',at,329)
  trim.finish(parent,'Hvide Svane · gården',at,61)
  return update
}
