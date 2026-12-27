import type {Group} from 'three'
import {casement} from '../casement'
import {position} from '../gates/site'
import {along,dist,type Frame} from '../geometry'
import {hip} from '../hip'
import {cornice,sash,shifted,sides,wall,Work} from '../mason'
import {course,rod} from '../moulding'
import {chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer} from '../pitched'
import type {YardWork} from '../wing'
import {axis,ceiling,centre,entry,floor,half,outline,point,room,span,tread} from './plan'
import {cupboards} from './stock'

const paint=0xb96248,base=0xa9553f,umber=0x613626,green=0x334d45,stone=0xe6d6b8
const [a,b,c,d]=outline
const width=dist(a,b),lane=along(c,d),length=dist(c,d),h=12.759
const entryHead=2.664
const door={x:span*.5,y:floor,w:2*half,h:3.089-floor}
const display=[3,4,5,6].map(i=>({x:(i+.5)*width/7,y:.965,w:1.291,h:2.156}))
const side={x:length*.514,y:.965,w:1.712,h:2.156}

function entrance(work:YardWork){
  const {body,trim}=work
  const p=entry.pos,x=span*.5
  const {step,lip}=tread
  for(let i=0;i<2;i++){
    const top=floor*(2-i)*.5
    body.stone.box(i?0x9d8c7c:0xb29d85,entry,x,top*.5-.033,lip+(i+.5)*step-.102,
      1.754+i*.164,top+.066,step+.202)
    trim.stone.box(0xb7a58d,entry,x,top-.021,lip+(i+1)*step,1.774+i*.164,.044,.036)
  }
  body.stone.box(0xa89885,entry,x,floor*.5,-.211,door.w+.051,floor,.461)
  recess(body.get('whitewash'),entry,door,chalk,room.front)
  frame(work,entry,x,floor,door.w,door.h,ivory)
  const left=x-half,right=x+half
  for(const s of sides){
    const u=x+s*(half-.023)
    body.wood.box(green,entry,u,(floor+3.089)*.5,-.194,.058,3.089-floor,.276)
    // Each half of the door folds back inside the corner.
    const hinge=entry.point(u,-.257)
    const open=along(hinge,entry.point(u+s*.184,-1.05))
    leaf(work,open,half-.032,floor+.015,entryHead-floor-.038,green,s===1)
  }
  body.wood.box(green,entry,x,entryHead,-.109,door.w,.091,.171)
  // The diamond of the toplight is made with slender painted glazing bars.
  body.get('crownGlass').quad(0xcfd7cb,p(left,entryHead,-.117),p(left,3.089,-.117),
    p(right,3.089,-.117),p(right,entryHead,-.117))
  for(const s of sides)for(const y of [entryHead+.041,3.074]){
    rod(trim.wood,ivory,p(x+s*half,2.876,-.102),p(x,y,-.102),.014,6)
  }
  trim.wood.box(green,entry,x,3.065,-.104,door.w,.046,.078)
}

function face(work:YardWork,f:Frame,w:number,n:number,id:number,lights:Hole[]){
  const {body,trim}=work
  const part=(i:number)=>(i+.5)*w/n
  const fill=(y:number,high:number,wid:number,i:number)=>({x:part(i),w:wid,y,h:high-y})
  const upper:Hole[]=[]
  for(const [y,high] of [[4.391,6.661],[7.512,9.573],[10.461,12.113]]){
    for(let i=0;i<n;i++)upper.push(fill(y,high,n===1?1.663:1.203,i))
  }
  for(const [i,o] of upper.entries()){
    sash(body,trim,f,{x:o.x,y:o.y,width:o.w,h:o.h,id:id+i,frame:ivory})
  }
  pierced(body.get('render'),f,w,paint,h,upper,3.666)
  pierced(body.get('render'),f,w,base,3.666,lights,.214)
  wall(body.stone,0x897566,f,0,w,-.098,.214)
  course(body.stone,stone,f,-.031,w+.031,3.656,[
    [-.123,-.012],[-.086,.072],[-.019,.096],[.014,.146],[.089,.147],[.092,-.041]
  ])
  cornice(body,f,w,h-.04,stone)
}

function street(work:YardWork){
  const {body,trim}=work
  const flat=[1,2].map(i=>({x:(i+.5)*width/7,w:1.166,y:.965,h:2.156}))
  const home={x:.5*width/7,w:1.116,y:.117,h:2.994}
  face(work,axis,width,7,11190,[...display,...flat,home])
  face(work,entry,span,1,11242,[door])
  face(work,lane,length,1,11271,[side])
  for(const [i,o] of flat.entries()){
    sash(body,trim,axis,{x:o.x,y:o.y,width:o.w,h:o.h,id:1549+i,frame:ivory})
  }
  frame(work,axis,home.x,home.y,home.w,home.h,stone)
  leaf(work,shifted(axis,home.x-home.w*.5,-.138),home.w,home.y,2.442,umber)
  recess(body.get('whitewash'),axis,home,ivory,.192)
  body.wood.box(0x282624,axis,home.x,2.835,-.131,home.w,.553,.074)
  for(const s of sides)rod(trim.wood,stone,axis.pos(home.x+s*.563,2.601,-.07),axis.pos(home.x-s*.563,3.051,-.07),.016,6)
  body.stone.box(0x978878,axis,home.x,.052,.095,1.248,.137,.466)
  for(const [i,o] of display.entries()){
    casement(work,axis,o,room.front,i===2)
    frame(work,axis,o.x,o.y,o.w,o.h,green)
  }
  casement(work,lane,side,room.front,true)
  frame(work,lane,side.x,side.y,side.w,side.h,green)
  entrance(work)
  for(let i=3;i<outline.length;i++){
    const start=outline[i],end=outline[(i+1)%outline.length]
    wall(body.get('render'),0xb7a389,along(start,end),0,dist(start,end),-.072,h)
  }
  const flues=hip(body,outline,[point(1.825,2.746),point(13.089,2.766)],
    [0,1,1,1,0,0,0],h,3.28,0x584b41)
  flues(0,.15,1.207,1.152);flues(0,.914,1.39,.971)
  for(const x of [3.081,7.19,11.233])dormer(body,axis,x,h,-.356,2151+Math.round(x),true,0x544940)
  dormer(body,entry,span*.5,h,-.38,2166,true,0x544940)
  trim.drain(axis,width,1.031,1304)
  trim.drain(lane,length,length*.73,1311)
}

function shop(work:YardWork){
  const {body,trim}=work
  const {left,back,front}=room
  const lime=body.get('whitewash'),l=point(left,front),r=point(left,back)
  const edge=shifted(lane,0,-front),cut=shifted(entry,0,-front)
  const frontInside=shifted(axis,0,-front)
  pierced(lime,frontInside,width,0xe0cda6,ceiling,display,floor)
  pierced(lime,edge,length,0xe0cda6,ceiling,[side],floor)
  pierced(lime,cut,span,0xe0cda6,ceiling,[door],floor)
  const plan=[l,point(width-.144,front),edge.point(.14,0),point(15.551,back),r]
  body.get('floorboards').surface(0xb28b60,plan,()=>floor,p=>{
    const [x,n]=position(axis,p)
    return [x*.457,n*.489]
  })
  lime.surface(0xe4d8c3,plan,()=>ceiling)
  for(const [i,j] of [[3,4],[4,0]]){
    const a=plan[i],b=plan[j],r=along(b,a),w=dist(a,b)
    wall(lime,0xb6b9a2,r,0,w,floor,ceiling)
    trim.wood.box(0x536255,r,w*.5,floor+.175,.024,w,.35,.051)
  }
  // Returns to the back wall where the cadastral lines are out of square.
  body.wood.box(0x928568,axis,15.591,(ceiling+floor)*.5,-4.962,.363,ceiling-floor,.294)
  for(const x of [6.221,8.32,10.392,12.424,14.052]){
    const end=x<14?front:.449
    body.wood.box(0xeaddc1,axis,x,ceiling-.08,-(end+back)*.5,.143,.163,back-end)
    trim.wood.box(0xf5ebd8,axis,x,ceiling-.15,-(end+back)*.5,.167,.051,back-end)
  }
  cupboards(work)
}

export function house(parent:Group){
  const work={body:new Work(),trim:new Work()}
  street(work)
  shop(work)
  work.body.finish(parent,'St. Pedersstræde No. 119',centre)
  work.trim.finish(parent,'Urteboden',centre,51)
}
