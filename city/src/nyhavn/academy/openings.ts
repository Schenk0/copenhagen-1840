import {sides} from '../../mason'
import {course,rod} from '../../moulding'
import {pierced,recess,type Hole} from '../../palace/masonry'
import type {YardWork} from '../../wing'
import {frame,ivory,brass,linen,panel} from '../lodging/joinery'
import {ceiling,corridor,depth,face,floor,hall,pos,room,stair} from './room'

// Matching reveals pierce both skins of the palace wall. The west
// balcony casement stands open and light crosses the full-depth hall.
const {left,right,front,back}=room
export const blue=0x9ca5a4,paper=0xe7d7bb,cream=0xe1d3b9
export const lights=[-6.712,-3.875,0,3.875,6.712]
const stairs=[10.141,13.754]
export const panes=[-13.754,-10.141,...lights,...stairs]
const full=(x:number):Hole=>x===0?{x,y:5.711,w:1.951,h:3.765}:{x,y:6.173,w:1.591,h:3.156}

function windows(work:YardWork,start:number,end:number,low:number,high:number,
                 holes:Hole[],tone:number,west=false){
  const wall=work.body.get('whitewash')
  const main=west?face(end,front,start,front):face(start,back,end,back)
  const cuts=holes.map(o=>({...o,x:west?end-o.x:o.x-start}))
  pierced(wall,main,end-start,tone,high,cuts,low)
  for(const o of cuts){
    const y=o.y+o.h
    recess(wall,main,o,paper,west?front-.232:depth-back-.232)
    const w=o.w,h=o.h,q=o.x
    work.body.wood.box(cream,main,q,o.y-.037,-.141,w+.138,.084,.423)
    work.body.wood.box(linen,main,q,y+.031,.021,w+.167,.078,.073)
    for(const s of sides)work.trim.wood.box(cream,main,q+s*(w/2+.033),o.y+h*.5,.014,.078,h,.068)
  }
}

function balcony(work:YardWork){
  const {body,trim}=work
  const p=pos,y=5.711,w=1.951,h=3.765
  const r=w/2,beam=8.678,f=hall
  recess(body.stone,f,full(0),0xcabb9d,.241)
  body.stone.box(0xc0ad87,f,0,(y+floor)/2,-.144,w,y-floor,.595)
  body.stone.box(paper,f,0,y+h+.063,.047,w+.339,.137,.224)
  frame(work,f,0,y,w,h,cream)
  for(const t of [beam,y+h-.047])body.wood.box(ivory,f,0,t,-.159,w,.114,.145)
  body.get('crownGlass').quad(0xc8ccb9,p(-r,beam,.171),p(-r,y+h,.171),p(r,y+h,.171),p(r,beam,.171),4,2)
  for(let i=1;i<=3;i++)trim.wood.box(cream,f,(i-2)*w*.25,(beam+y+h)*.5,-.182,i===2?.077:.036,.791,.067)
  for(const s of sides){
    const x=(r-.089)*s
    body.wood.box(ivory,f,(r-.049)*s,y+h*.5,-.164,.106,h,.128)
    const leaf=face(x,.184,x+s*.065,1.08)
    const width=.871,mid=width*.5
    for(const u of [.035,width-.035])body.wood.box(cream,leaf,u,(beam+y)*.5,0,.071,beam-y,.063)
    panel(work,leaf,mid,6.036,.01,width-.164,.437,linen)
    body.wood.box(linen,leaf,mid,6.04,-.013,width-.105,.601,.039)
    const b=6.316
    trim.wood.box(ivory,leaf,mid,(beam+b)*.5,0,.032,beam-b,.053)
    for(let i=0;i<6;i++)trim.wood.box(cream,leaf,mid,b+i*(beam-b)/5,0,width,i===0||i===5?.079:.031,.058)
    const pane=leaf.pos
    body.get('crownGlass').quad(0xbdbfa7,pane(0,b,0),pane(0,beam,0),pane(width,beam,0),pane(width,b,0),2,5)
    rod(trim.iron,brass,pane(width-.068,6.782,.061),pane(width-.068,6.963,.061),.018)
  }
}

export function openings(work:YardWork){
  const main=lights.map(full)
  const attic=lights.map(x=>({x,w:1.591,y:11.314,h:1.612}))
  windows(work,left,right,floor,ceiling,[...main,...attic],blue,true)
  windows(work,left,right,floor,ceiling,[...main,...attic],blue)
  windows(work,right,stair.right,floor,10.517,stairs.map(full),0xc7b99b)
  windows(work,1.985,stair.right,corridor.top,floor-.227,[3.875,6.712,...stairs].map(x=>
    ({x,w:1.591,y:2.101,h:2.314})),paper)
  balcony(work)
  for(const f of [face(right,front,left,front),face(left,back,right,back)]){
    for(const [a,b] of [[0,-left-.957],[-left+.957,right-left]]){
      course(work.body.wood,cream,f,a,b,floor,[[0,0],[0,.076],[.097,.066],[.136,.045],[.201,.044],[.231,0]])
    }
  }
}
