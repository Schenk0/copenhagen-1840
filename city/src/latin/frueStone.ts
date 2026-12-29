import type {Batch,Frame,P} from '../geometry'
import {course,raised} from '../moulding'
import type {Chapel} from './craft'

// Powdered brick in lime mortar. Choose a light coat in the street
// material's wear range, in keeping with the repairs of 1839.
export const mortar=0xcca08f
export const lower=0xbc8976
export const nexo=0xae7963
export const bremen=0xd6c09f

// Each projecting fillet meets its neighbour on the same diagonal.
// For a single corner, +1 mitres the right end, -1 the left.
export function mitre(b:Batch,c:number,f:Frame,l:number,r:number,y:number,profile:P[],corner=0){
  const at=(s:number,[h,n]:P)=>f.pos((s<0?l:r)+(s*corner>=0?s*n:0),y+h,n)
  for(let i=1;i<profile.length;i++){
    const a=profile[i-1],z=profile[i]
    b.quad(c,at(-1,a),at(-1,z),at(1,z),at(1,a))
  }
}

// Shallow cuts in render. Two raking faces are enough to turn a dark
// line and a glint of light without covering the wall in applied blocks.
export function joint(w:Chapel,f:Frame,a:number,b:number,y:number,n:number){
  if(b<=a)return
  const at=f.pos
  w.trim.stone.quad(0xd0a790,at(a,y-.031,n+.018),at(a,y-.003,n+.006),
    at(b,y-.003,n+.006),at(b,y-.031,n+.018))
  w.trim.stone.quad(0x714e41,at(a,y-.003,n+.006),at(a,y+.028,n+.022),
    at(b,y+.028,n+.022),at(b,y-.003,n+.006))
}

export function seam(w:Chapel,f:Frame,x:number,lo:number,hi:number,n:number){
  const at=f.pos
  w.trim.stone.quad(0x865f4e,at(x-.012,lo,n+.021),at(x-.012,hi,n+.021),
    at(x+.012,hi,n+.007),at(x+.012,lo,n+.007))
}

// Large Nexø sandstone blocks at the front. The long walls instead have
// a bevelled granite foot with a single projecting sandstone course.
export function footing(w:Chapel,f:Frame,l:number,r:number,stair=false){
  const blocks=Math.max(1,Math.round((r-l)/(stair?2.311:1.381)))
  const span=(r-l)/blocks
  const tones=stair?[0xac826f,0xa87966,0xbb907a,0xb4826b]:[0x887d70,0x94867a,0x867869,0x958777]
  const top=stair?.735:.577
  w.body.stone.box(0x726053,f,(r+l)/2,.324,.033,r-l,.793,.186)
  for(let i=0;i<blocks;i++){
    const u=l+(i+.5)*span
    raised(w.trim.stone,tones[(i*3+Math.floor(i*.599))%4],f,u,top*.5-.017,.081,span-.012,top+.034,.092,.017)
  }
  course(w.body.stone,stair?nexo:0x9a8c7c,f,l,r,top,[
    [-.046,.117],[-.045,.174],[.046,.106],[.055,-.059],
  ])
  if(!stair)w.body.stone.box(0xbd997e,f,(r+l)/2,.731,.046,r-l,.207,.19)
  w.trim.stone.box(0xd2ad90,f,(r+l)/2,.843,.059,r-l,.09,.268)
}
