import type {Group} from 'three'
import {along,dist,type P} from '../geometry'
import {Work,sides,shifted} from '../mason'
import {front,buildWing,type Exterior,type YardWork} from '../wing'
import {type Range} from '../christianshavn/site'
import {pitched} from '../pitched'
import {plank} from '../defence/undermill'
import {deck} from '../defence/topography'
import {railwork} from '../defence/rail'
import {pt} from '../frelsers/site'
import {onDuty} from '../holmen/yard/exterior'
import {west,east,surface} from './site'
import {asylum,rabe,stores,oilHouse,caserne} from './works'

const clay=0x9e5035,wood=0x564738,shutter=0x465141
function paint(parent:Group,name:string,r:Range,fn:(w:YardWork)=>void,y=0){
  const w={body:new Work(),trim:new Work()}
  fn(w)
  const at=r.face.point(r.w/2,-.5*r.depth)
  w.body.finish(parent,name,at,795)
  w.trim.finish(parent,name+' · jern',at,146)
  if(y)for(const item of [w.body,w.trim]){
    item.group.position.y=y
    item.group.updateMatrix()
  }
}

function quarter(parent:Group){
  paint(parent,'Christianshavns Asyl',asylum,w=>{
    const a:Exterior={family:'render',colour:0xbdae8b,sash:0xeeebd9,wood:shutter,bays:11,
      rows:[[.941,2.947],[4.319,6.422]]}
    buildWing(w,asylum,{front:{...a,door:[2,8],shutter:[0,1,3,7,9,10]},
      back:{...a,door:[2,8]},end:{...a,bays:4},roof:{high:7.33,rise:4.768,tile:clay,
      hip:.241,stacks:[.176,.582,.859],dormers:[9.338,14.818,20.265]}},185)
    const f=asylum.face
    w.body.stone.box(0xd8c5a5,f,asylum.w/2,3.728,.086,asylum.w,.139,.171)
    for(const side of sides){
      const u=asylum.w*(side<0?.228:.773)
      w.body.stone.box(0xab9481,f,u,.091,.368,1.982,.192,.729)
    }
  })
  paint(parent,'Rabeshave',rabe[0],w=>{
    for(const [i,house] of rabe.entries()){
      const a:Exterior={family:i===0?'straw':'render',wood:i===1?0x70392a:shutter,
        colour:[0xd1bc95,0xd7b773,0xd8c593][i],sash:0xe9dcba,bays:[12,7,4][i],
        rows:i===0?[[.934,2.536],[4.213,5.394]]:[[.884,2.617]]}
      buildWing(w,house,{front:{...a,door:i===0?[1,5,9]:[2],shutter:i===2?[]:i===0?[0,2,7,10]:[0,1,4,5]},
        back:a,end:{...a,bays:3},roof:{high:i===0?6.628:3.393,rise:i===0?4.844:3.648,
          tile:i===1?0x683e2a:clay,stacks:i===2?[]:[.25,.84],hip:.453,dormers:i===0?[6.362,16.573,29.476]:[]}},684+83*i)
    }
    const a=rabe[0].face
    for(const j of [1,5,9]){
      const u=rabe[0].w*(j+.5)/12
      plank(w,shifted(a,u,.111),.104,1.866,2.638,wood)
    }
  })
}

function arsenal(w:YardWork){
  for(const [i,r] of stores.entries()){
    const top=i===2?3.5:7.32
    const a:Exterior={family:'straw',colour:0xc2b08b,wood,sash:shutter,bays:Math.round(r.w/3.612),
      rows:i===2?[[1.039,2.178]]:[[1.338,2.291],[4.968,5.971]]}
    for(let j=0;j<4;j++){
      const left=r.p[j],right=r.p[(j+1)%4]
      const f=along(left,right),l=dist(left,right),bays=j%2?3:a.bays
      front(w,f,l,top,{...a,bays,door:j===0||j===2?[1,bays-2]:[],blind:i===0&&j===0?[0,1]:[]},273+i*38+j)
      const wall=w.body.stone
      wall.box(0x75695c,f,l*.5,.373,.027,l,.728,.136)
      for(let k=1;k<bays;k++){
        w.trim.iron.box(0x484035,f,k*l/bays,top-.847,.066,.081,.732,.066)
        w.trim.iron.box(0x534031,f,k*l/bays,top-.826,.066,.327,.103,.071)
      }
    }
    pitched(w.body,r.p,top,i===2?3.171:4.927,i===2?0x845341:clay,.421)
  }
}

function service(w:YardWork,r:Range,tall:boolean){
  const a:Exterior={family:tall?'straw':'render',colour:tall?0xcbb187:0xd9c699,wood:shutter,
    sash:tall?0xd4c4a4:0x9c937b,bays:tall?9:7,rows:tall?[[1.44,2.913],[4.376,6.031]]:[[1.171,2.848]]}
  buildWing(w,r,{front:{...a,door:tall?[1,7]:[3]},back:a,end:{...a,bays:3},
    roof:{high:tall?7.239:3.744,rise:4.47,tile:tall?0x864432:0x8c5239,hip:.391,
      dormers:tall?[8.73,22.56]:[12.169],stacks:tall?[.27,.68]:[.814]}},915)
}

export function quartermasters(parent:Group){
  quarter(parent)
  paint(parent,'Kalvebod Bastion',stores[0],arsenal,deck)
  paint(parent,'Ulriks Bastion',caserne,w=>service(w,caserne,true),deck)
  paint(parent,'Sofie Hedevigs Bastion',oilHouse,w=>service(w,oilHouse,false),deck)
  const figures:[P,P,number][]=[
    [[-576.261,170.249],[-575.627,171.14],11],[[-575.627,171.14],[-576.261,170.249],3],
    [[-459.633,10.116],[-460.111,11.027],10],[[-460.111,11.027],[-459.633,10.116],8]
  ]
  for(const [a,b,id] of figures)onDuty(pt(...a),pt(...b),id,id===3||id===10?'talk':'watch')
  for(const [i,b] of [east,west].entries()){
    const spans=i?[1.24,21,28,118,135,220,239,361,378,454,475,526,633,665,681,745]:
      [1.32,34,46,99,128,159,192,248,259,381,402,524]
    for(let j=0;j<spans.length;j+=2){
      railwork(parent,spans[j],spans[j+1],517+j+i,(t,n)=>b.stroll(t,-(n??0)),pt,surface)
    }
  }
}
