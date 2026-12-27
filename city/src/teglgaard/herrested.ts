import type {Group} from 'three'
import {along,Batch,dist,type P} from '../geometry'
import {hip} from '../hip'
import {arch,archFace,bead,sides,wall,Work} from '../mason'
import {raised,rod} from '../moulding'
import {townhouse,type Elevation,type Frontage} from '../palazzi'
import {dormer} from '../pitched'
import {canvas} from '../shop'
import {sphere} from '../trinity/carving'
import {east,west} from './plan'

const buff:Frontage={
  id:142,pigment:0xd9b481,base:0xbf9261,trim:0xf0dfbb,sash:0xf1eddd,
  levels:[[1.474,3.519],[4.826,7.048],[8.143,10.177],[11.197,12.855]],roof:13.618,tile:0x48433e
}
const blue:Frontage={
  id:143,pigment:0x8eabb3,base:0x749296,trim:0xebe4cf,sash:0xeee9d9,
  levels:[[1.444,3.574],[4.831,7.237],[8.627,10.681]],roof:11.758,tile:0x994934
}

function party({body}:Elevation,a:P,b:P,house:Frontage){
  wall(body.get('render'),0xb7a381,along(a,b),0,dist(a,b),-.057,house.roof)
}

// A pair of tendrils rise from the oval in the segmental pediment.
function medallion({body,trim}:Elevation){
  const f=along(east[5],east[0]),x=dist(east[5],east[0])*.5,y=10.907
  const head=archFace(f,x,y,1.065,.391)
  const c=blue.trim
  arch(body.stone,c,head,0,.065,.016,.334,28)
  bead(trim.stone,c,head,.066,.331,.033,29)
  bead(trim.stone,0xd7caab,head,-.041,.263,.026,29)
  body.stone.box(c,f,x,y-.019,.11,2.127,.087,.239)
  for(const s of sides){
    raised(trim.stone,c,f,x+s*.783,y-.165,.117,.138,.255,.164,.022)
    for(let i=0;i<8;i++){
      const u=i*.079+.161
      const sprig=(t:number)=>f.pos(x+s*t,y+.102+Math.sin(7.107*t)*.049,.101)
      rod(trim.stone,c,sprig(u),sprig(u+.08),.018,6)
      const z=sprig(u)
      sphere(trim.stone,c,f,x+s*u,z[1]+(i%2?.052:-.032),.113,.037,6,.053)
    }
  }
  sphere(trim.stone,c,f,x,y+.178,.135,.156,14,.2)
  sphere(trim.stone,0xb69165,f,x,y+.178,.146,.119,14,.157)
}

export function herrested(parent:Group){
  const work={body:new Work(),trim:new Work(),linen:new Batch()}
  const {body,trim,linen}=work
  const lane=townhouse(work,west[0],west[1],buff,{style:'plain',bays:4,gate:0,flat:true})
  const bevel=townhouse(work,west[1],west[2],buff,{style:'plain',bays:1,corner:true})
  const front=townhouse(work,west[2],west[4],buff,{style:'plain',bays:7,gate:4,flat:true,lamp:2.069})
  for(let i=4;i<west.length;i++)party(work,west[i],west[(i+1)%west.length],buff)
  const ridge=[lane.point(5.689,-6.249),lane.point(8.412,-6.249),lane.point(8.412,-10.761)]
  const stack=hip(body,west,ridge,[0,1,1,2,2,2,2,0],buff.roof,4.264,buff.tile)
  stack(0,.248,1.387,.883);stack(1,.731,1.474,.965)
  for(const [face,positions] of [[front,[1.33,3.813,6.314,8.856,11.38]],[lane,[2.84,5.972,9.197]],[bevel,[1.59]]] as const){
    for(const x of positions)dormer(body,face,x,buff.roof,-.491,1421+Math.round(x),true,buff.tile)
  }

  const long=townhouse(work,east[0],east[1],blue,{style:'hansen',bays:7,gate:6,flat:true,lamp:2.475})
  const short=townhouse(work,east[4],east[5],blue,{style:'hotel',bays:3})
  townhouse(work,east[5],east[0],blue,{style:'hotel',bays:1,corner:true})
  medallion(work)
  for(let i=1;i<4;i++)party(work,east[i],east[i+1],blue)
  const flues=hip(body,east,[long.point(2.741,-4.415),long.point(8.861,-4.415)],
    [0,1,1,1,0,0],blue.roof,4.031,blue.tile)
  flues(0,.091);flues(0,.935)
  for(const x of [3.178,6.693,10.123])dormer(body,long,x,blue.roof,-.452,1431+Math.round(x),true,blue.tile)
  dormer(body,short,3.153,blue.roof,-.46,1439,true,blue.tile)
  linen.mesh(body.group,canvas)
  body.finish(parent,'Herresteds Huse',east[0])
  trim.finish(parent,'Hjørnet mod Teglgaardsstræde',east[0],65)
}
