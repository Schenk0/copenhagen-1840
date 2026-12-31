import type {Group} from 'three'
import {promenade} from '../company'
import {resident} from '../crowd'
import {Activity} from '../exercits/activity'
import {dist,frame,type P} from '../geometry'
import {Market,peatSurface} from '../kultorv/fuel'
import {laden} from '../kultorv/loads'
import {team} from '../kultorv/teams'
import {Chapel} from '../latin/craft'
import {house} from '../nytorv/houses'
import {stand} from '../placement'
import {centre,fronts} from './site'
import {firewood,pavers,workshop} from './work'

function perimeter(parent:Group){
  const w=new Chapel()
  for(const [i,wing] of fronts.entries()){
    const {bays,floors,shade,style}=wing
    const width=dist(wing.p[0],wing.p[1])
    const tier=floors===5?2.95:3.26
    const sill=style?.cellar??1.6
    house(w,wing,{id:2991+i,bays,shade,high:sill+tier*floors-.59,
      rows:Array.from({length:floors},(_,k)=>[sill+k*tier,sill+k*tier+tier*.64]),
      door:i%2?1:bays-2,
      roof:{tile:i%4===0?0x74675b:0xab6044,rise:width>19?4:3.48,
        stacks:width>11?[.199,.8]:[.67],dormers:i%3===0&&width>10?[width*.29,width*.71]:[]},
      ...style})
  }
  w.body.finish(parent,'Hauser Plads',centre,396)
  w.trim.finish(parent,'Hauser Plads · Gesimser',centre,144)
  w.fine.finish(parent,'Hauser Plads · Vinduer',centre,83)
}

type Stop=[p:P,heading:number,coat:number,load:'peat'|'coal'|'empty',driver:number]
const waiting:Stop[]=[
  [[-236.5,-575],-2.15,5,'empty',3],
  [[-241.5,-572.2],-1.97,1,'coal',4],
  [[-236.1,-561.1],-2.04,3,'peat',1],
  [[-213.3,-566.5],-1.77,0,'empty',5],
  [[-212.9,-577.1],1.29,4,'peat',2],
  [[-216.3,-588.4],1.46,2,'empty',3]
]

export function buildHauser(parent:Group){
  perimeter(parent)
  const yard=new Market(),root=new Activity('Hauser Plads')
  parent.add(root)
  firewood(yard)
  workshop(yard)
  pavers(yard)
  const harness=waiting.map(([p,heading,coat,load,driver],i)=>{
    const f=frame(p,Math.cos(heading),Math.sin(heading))
    laden(yard,f,load==='coal',false,617+19*i,load==='empty')
    const s=i%2?1:-1
    const [x,z]=f.point(i%3===0?3.73:.72,s*1.52)
    resident([x,z],Math.atan2(-s*f.dz,s*f.dx),driver,i%3===0?'tend':'watch',0)
    if(i===0||i===3)stand(f)('pail',4.42,s*.92)
    return team(root,f,coat)
  })
  yard.peat.mesh(yard.trim.group,peatSurface)
  yard.finish(parent,'Bøndervogne',frame(centre,1,0),131,78)
  promenade([[-284,-572],[-256,-583],[-244,-586.5],[-231,-587.3],
    [-223,-568],[-222,-555],[-229,-566],[-234,-581.7],[-247,-583.6],
    [-263,-578.2],[-282,-569.6],[-292,-566.7]],115,[
    {at:11,clothes:[2,8]},{at:37,clothes:[4],pause:[52,8]},{at:78,clothes:[3,7]}
  ])
  return (time:number,eye:P)=>{
    root.visible=dist(eye,centre)<105
    if(root.visible)for(const move of harness)move(time,eye)
  }
}
