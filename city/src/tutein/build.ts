import type {Group} from 'three'
import {along,dist,type Frame,type P,type V} from '../geometry'
import {hip} from '../hip'
import {onDuty} from '../holmen/yard/exterior'
import {arch,archFace,plankDoor,sides,wall,Work} from '../mason'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {glass,mezzanine} from '../windows'
import {buildWing,front as yardFace,type YardWork} from '../wing'
import {prop} from '../world'
import {elevations,pier} from './front'
import {chalk,eave} from './order'
import {bend,front,plan,port,side,wing} from './plan'

// Shallow curved hoods just above the eaves, one on either side of the turn.
function dormer(body:Work,f:Frame,x:number,id:number){
  const y=eave+.193,top=y+1.092,p=f.pos
  const cap=body.get('sheet'),tint=0x6a6255,shade=0x373733
  body.wood.box(tint,f,x,y+.55,-.363,1.264,1.15,.269)
  glass(body.panes,chalk,id,p(x-.551,y,-.211),p(x-.551,top,-.211),
    p(x+.551,top,-.211),p(x+.551,y,-.211),mezzanine)
  for(const s of sides){
    const u=x+s*.602
    body.wood.box(chalk,f,u,y+.55,-.217,.107,1.18,.082)
    cap.quad(tint,p(u,y,-.242),p(u,top,-.242),p(u,top,-2.962),p(u,y,-2.962))
  }
  body.wood.box(chalk,f,x,top-.396,-.169,.057,1.515,.083)
  const crown=(i:number,d:number,r=0)=>{
    const a=i*Math.PI/14
    return p(x+(.732+r)*Math.cos(a),top+(.417+r)*Math.sin(a),-.087-d)
  }
  for(let i=0;i<14;i++){
    cap.quad(tint,crown(i,0),crown(i,3.126),crown(i+1,3.126),crown(i+1,0))
    body.wood.tri(shade,p(x,top,-.197),crown(i,.105),crown(i+1,.105))
    body.wood.quad(chalk,crown(i,0),crown(i,-.03,-.084),crown(i+1,-.03,-.084),crown(i+1,0))
  }
}

function merchantHouse(work:YardWork){
  const {body}=work,{a,b,c,h,i,o}=plan
  elevations(work)
  wall(body.get('render'),0xb8a78d,along(i,a),0,dist(i,a),-.111,eave)
  yardFace(work,along(h,i),dist(h,i),eave,{
    family:'render',colour:0xd9bf8d,bays:11,door:[5],wood:0x5a4a3e,
    rows:[[.925,2.597],[3.821,5.896],[7.914,10.481],[12.109,13.191]]
  },136)
  const line=[a,b,c,...bend,h,i]
  const ridge=[front.point(1.16,-5.511),front.point(20.71,-5.511)]
  const stack=hip(body,line,ridge,line.map(x=>x===i||x===a?0:1),eave,4.582,0xb36a48)
  stack(0,.162,1.36,.993)
  stack(0,.981,1.291,.907)
  for(const [j,u] of [5.068,13.976,20.867].entries())dormer(body,front,u,172+j)
  dormer(body,side,pier*.5,178)
  dormer(body,side,6.248,179)
  // Seal the triangular change in direction between the two recorded wings.
  const flat=([x,z]:P):V=>[x,6.515,z]
  body.roof.quad(0x9c5035,flat(h),flat(plan.r),flat(plan.l),flat(o))
}

function countingYard(work:YardWork){
  const {body,trim}=work
  buildWing(work,wing,{
    front:{family:'render',colour:0xcdaf7c,bays:2,rows:[[4.011,5.742]],centres:[2.093,5.851]},
    back:{family:'render',colour:0xc9a973,wood:0x45513f,bays:4,rows:[[.942,2.619],[4.011,5.742]],door:[3]},
    entry:{spring:2.667,rise:.404,colour:0x5b4636},
    roof:{high:6.53,rise:3.202,tile:0x9c5035,hip:.241}
  },296)
  const shut=5.851,w=2.631
  plankDoor(body,port,shut,w,.023,2.694,0x574437)
  const cap=archFace(port,shut,2.687,w*.5,.402)
  for(let j=0;j<20;j++){
    const top=(k:number)=>cap(Math.PI*k/20,0,.026)
    body.wood.tri(0x664a33,port.pos(shut,2.672,.037),top(j),top(j+1))
  }
  arch(trim.stone,0xe3caa5,cap,0,.158,.057,.091,13)
  const counter=along(front.point(13.612,-13.183),front.point(13.612,-12.183))
  const put=dress(counter),place=stand(counter)
  put('table',0,.007,-.284,0,[1.484,1.193,1.146])
  prop(rectangle(counter,0,-.284,1.665,.794))
  put('ledger',-.198,.965,-.347,0,1.112)
  put('inkstand',.263,.965,-.426,Math.PI)
  put('volumes',.544,.965,-.093,-.012)
  put('calf',-.613,.966,-.137,.329)
  onDuty(counter.point(-.198,-.862),counter.point(-.198,.011),3,'write')
  onDuty(counter.point(.179,.785),counter.point(-.151,-.33),8,'talk')
  for(let i=0;i<5;i++){
    const n=1.285+i*.892
    place('cask',1.347,n,i*.62,.926)
    if(i===2||i===4)put('sack',1.312,.813,n,i-.76,.826)
  }
  place('chest',-.173,4.269,-.443)
  place('case',.119,2.817,.129)
  put('case',.079,.35,2.852,-.035,.868)
  place('sack',-.076,2.189,.814)
  place('bundle',.271,2.214,.38)
  place('sack',.196,3.326,-.27)
  place('basket',.921,.211,-.364)
}

export function buildTutein(parent:Group){
  const work={body:new Work(),trim:new Work()}
  merchantHouse(work)
  countingYard(work)
  work.body.finish(parent,'Tuteins Gaard',plan.f,339)
  work.trim.finish(parent,'Badstuestræde 135',plan.f,61)
}
