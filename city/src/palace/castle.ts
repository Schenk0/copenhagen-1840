import {game} from '../slot79/dice'
import {square} from '../slot79/square'
import {garrets} from '../slot79/roof'
import {arrival} from '../slot79/arrival'
import {finishStone} from './dressed'
import {courtiers} from './life'
import {buildCourt} from './court'
import type {Group} from 'three'
import {along, type Frame, type P} from '../geometry'
import {Work, sides, wall} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {axis, point} from './plan'
import {mid, palace} from './castlePlan'
import {casements,eaves,ridge,lime} from './elevation'
import {ash, lead, pale, sandstone} from './masonry'
import {portico} from './portal'
import {vestibule} from './vestibule'

const {width,projection,portico:half,entrance,pavilion,wing,back,court,throat}=palace
const roof=0x5d5e59
const front=-.958,endFront=-.257

function stack({body,trim}:YardWork,f:Frame,x:number,n:number){
  const level=ridge-.133
  const w=2.801
  body.stone.box(0xc0ad8e,f,x,level-.312,n,w,2.739,1.203)
  for(const s of sides){
    body.stone.box(sandstone,f,x,level+.727,n+s*.572,w+.247,.265,.279)
    trim.stone.box(pale,f,x+s*1.391,level+.737,n,.241,.263,1.297)
  }
  body.stone.box(0x867261,f,x,level+.979,n,w+.348,.18,1.521)
  body.stone.box(lead,f,x,level+1.079,n,w+.215,.041,1.399)
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.526
    trim.stone.box(ash,f,u,level+1.156,n,.419,.146,.651)
    trim.stone.box(0x2a2923,f,u,level+1.236,n,.299,.051,.523)
  }
}

function hip(work:YardWork,f:Frame,w:number,d:number,stacks:number){
  const b=work.body.get('sheet'), step=Math.hypot(d*.5,ridge-eaves)
  const p=(x:number,n:number)=>f.pos(x,eaves+.071,n)
  const end=Math.min(d,w)/2
  const l=f.pos(end,ridge,-d/2),r=f.pos(w-end,ridge,-d/2)
  for(const n of [0,-d]){
    if(w>d)b.tri(roof,p(0,n),l,r,[0,0],[end,step],[w-end,step])
    b.tri(roof,p(0,n),r,p(w,n),[0,0],[w-end,step],[w,0])
    rod(work.body.iron,lead,l,p(0,n),.097,5)
    rod(work.body.iron,lead,r,p(w,n),.097,5)
  }
  b.tri(roof,p(0,0),l,p(0,-d),[0,0],[d/2,step],[d,0])
  b.tri(roof,p(w,0),r,p(w,-d),[0,0],[d/2,step],[d,0])
  if(w>d)rod(work.body.iron,lead,l,r,.16,8)
  for(let i=0;i<stacks;i++){
    const u=d/2+(w-d)*(i+.5)/stacks
    stack(work,f,u,-d*.5)
  }
}

function frontRange(work:YardWork){
  const run=mid-projection-half
  for(const s of sides){
    const u=s<0?0:width-projection
    casements(work,axis(u,endFront),projection,1,'end',s<0?231:527)
    const at=s<0?projection:mid+half
    casements(work,axis(at,front),run,7,'palace',s<0?33:143)
    const edge=s<0?projection:width-projection
    const f=along(point(edge,s<0?endFront:front),point(edge,s<0?front:endFront))
    wall(work.body.get('render'),lime,f,0,endFront-front,-.097,eaves)
    work.body.stone.box(0xc8beaa,f,.364,12.068,.183,1.515,.298,.397)
    work.body.stone.box(pale,f,.364,eaves-.568,.144,1.726,1.179,.341)
  }
  portico(work)
  const roof=axis(0,-.196)
  hip(work,roof,width,-entrance-.196,6)
  garrets(work,roof,width,-entrance-.196,eaves+.071,ridge)
}

function longWalls(work:YardWork){
  for(const s of sides){
    const u=s<0?0:width
    const f=along(point(u,s<0?pavilion:endFront),point(u,s<0?endFront:pavilion))
    const d=endFront-pavilion
    casements(work,f,d,28,'side',s<0?433:742)
    const roofFrame=along(point(u,s<0?back:endFront),point(u,s<0?endFront:back))
    hip(work,roofFrame,endFront-back,wing,5)
    const p=s<0?0:width-projection
    hip(work,axis(p,back+.107),projection,back+.107-pavilion,0)
    hip(work,axis(s<0?0:mid+throat,court),mid-throat,court-back,1)
  }
}

export function buildCastle(parent:Group){
  const outside={body:new Work(),trim:new Work()}
  frontRange(outside)
  longWalls(outside)
  courtiers(outside.body)
  vestibule(parent)
  buildCourt(parent)
  outside.body.finish(parent,'Second Christiansborg',point(mid,-52),804)
  outside.trim.finish(parent,'Palace stonework',point(mid,-51),165)
  finishStone(outside)
}

// The coach, riders and children use the shared street models. The
// buildings above can be assembled while those models are in transit.
export function palaceVisitors(parent:Group){
  const team=arrival(parent),boys=game(parent),visitors=square(parent)
  return (time:number,pos:P)=>{team(time,pos);boys(time,pos);visitors(time,pos)}
}
