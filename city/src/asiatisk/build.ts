import {cargo} from './quay'
import type {Group} from 'three'
import {Work} from '../mason'
import {buildWing,type YardWork,type Exterior} from '../wing'
import {at,sideStore,houseWest,sideWall,gatekeeper,pavilion,watch,eigtved} from './site'
import {archway,paired,brick,oak,sand} from './facades'
import {limestone} from './eigtved'

function ranges(w:YardWork){
  const high:Exterior={family:'red',colour:0xa25237,rows:[[.881,2.184],[3.954,5.092],[6.79,7.954],[9.731,10.965]],
    cap:sand,sash:0xb5ab92,bays:14,wood:oak,room:9}
  const tile=0xa45132
  buildWing(w,sideStore,{front:{...high,door:[13]},back:{...high,door:[1,3,7,10,12]},end:{...high,bays:4},
    roof:{high:11.924,rise:4.372,tile,hip:.28}},1856)
  const plain:Exterior={family:'render',colour:0xe1c592,rows:[[.964,2.881]],bays:4,door:[2],sash:0x746749,wood:oak}
  buildWing(w,gatekeeper,{front:plain,back:plain,roof:{high:3.631,rise:2.714,tile,stacks:[.32]}},152)
  const row:Exterior={family:'red',colour:brick,rows:[[1.449,3.389],[4.916,6.879],[8.156,9.75]],
    bays:9,sash:0xc2b499,door:[3,7],cap:sand,wood:oak,cellar:true}
  buildWing(w,houseWest,{front:row,back:{...row,door:[1,6]},end:{...row,bays:4,door:[]},
    roof:{high:10.477,rise:4.332,tile:0x4e4540,hip:.037,stacks:[.328,.745],dormers:[4.43,11.46,18.761]}},1826)
  const shed:Exterior={...plain,family:'straw',colour:0xc79f6c,bays:8,door:[1,4,6],wood:0x54503b}
  buildWing(w,sideWall,{front:{...shed,closed:true},back:shed,end:{...plain,bays:3},
    roof:{high:3.559,rise:3.468,hip:.06,tile}},419)
  const rear:Exterior={...shed,bays:6,rows:[[.941,2.904],[4.552,6.576]],door:[2]}
  buildWing(w,pavilion,{front:rear,back:rear,end:{...rear,bays:4,door:[]},
    roof:{high:7.612,rise:4.609,tile,stacks:[.35,.8]}},378)
  buildWing(w,watch,{front:{...plain,bays:2,door:[1]},back:{...plain,bays:2},end:{...plain,bays:1},
    roof:{high:2.99,rise:1.923,tile,stacks:[.55]}},911)
}

export function buildAsiatic(parent:Group){
  function build(name:string,at:[number,number],fn:(w:YardWork)=>void){
    const w={body:new Work(),trim:new Work()}
    fn(w)
    w.body.finish(parent,name,at,1168)
    w.trim.finish(parent,name+' · jern',at,137)
  }
  build('Asiatisk Compagni',at(0,6),w=>{paired(w);archway(w)})
  build('Pakhuse ved Strandgade',at(-21,32),ranges)
  build('Eigtveds Pakhus',eigtved.face.point(eigtved.w/2,-7),limestone)
  build('Asiatisk Compagnis Bomhus',at(10,83),cargo)
}
