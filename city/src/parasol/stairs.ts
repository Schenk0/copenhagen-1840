import {along,dist,type P} from '../geometry'
import {shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import {chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import {pierced} from '../palace/masonry'
import type {YardWork} from '../wing'
import {innerWall,sideLights} from './lights'
import {axis,ceil,climb,drop,end,floor,front,length,point,pos,room,run,salon,stair,start,steps} from './plan'

const {left,right,head,foot,back,count,side}=stair
const h=steps.height,ochre=0xc5915d,oak=0x9b6236,rub=0x75442a,cream=0xe7d8b8,green=0x4c5c53
const roomEnd=front(start,room.wall)
const lobby=[point(left,room.front),point(left,foot),point(right,foot),point(right,2.848),
  point(5.232,2.848),front(end-1.291,room.wall),roomEnd]

export function boards({body}:YardWork,l:number,r:number,a:number,b:number,y:number,dye:number){
  body.get('floorboards').quad(dye,pos(l,y,a),pos(l,y,b),pos(r,y,b),pos(r,y,a),(r-l)*.412,(b-a)*.427)
}

function door(work:YardWork,a:P,b:P,w:number,y:number,col:number){
  const f=along(a,b),x=dist(a,b)*.5
  const p=shifted(f,x-w*.5,.047)
  leaf(work,p,w,y+.014,2.136,col)
  frame(work,f,x,y,w,2.153,chalk)
}

function wallAt({body,trim}:YardWork,a:P,b:P,base:number,top:number){
  const f=along(a,b),w=dist(a,b)
  wall(body.get('whitewash'),cream,f,0,w,base,top)
  wall(body.get('whitewash'),ochre,f,0,w,base,base+.845,.006)
  trim.wood.box(oak,f,w*.5,base+.836,.017,w,.043,.039)
  body.wood.box(rub,f,w*.5,base+.058,.014,w,.133,.05)
}

function lobbyWalls(work:YardWork){
  const {body}=work
  const plaster=body.get('whitewash')
  const ceiling=floor-.186
  body.stone.surface(0xbda381,lobby,()=>h)
  const upper=[...lobby]
  upper[1]=point(left,salon)
  upper[2]=point(right,salon)
  plaster.surface(cream,upper,()=>ceiling)
  wallAt(work,lobby[0],upper[1],h,ceiling)
  wallAt(work,upper[2],lobby[3],h,ceiling)
  wallAt(work,lobby[3],lobby[4],h,ceiling)
  wallAt(work,lobby[4],lobby[5],h,ceiling)
  wallAt(work,roomEnd,lobby[0],h,ceiling)
  // The door opposite the street leads into the ground-floor dwelling.
  door(work,lobby[3],lobby[4],.937,h,green)
  const first=point(right,5.14),last=point(right,3.713)
  door(work,first,last,.964,h,green)
}

function gallery(work:YardWork){
  const {body}=work
  const plaster=body.get('whitewash')
  const l=room.left
  const inside=shifted(innerWall,length-back,0)
  pierced(plaster,inside,back-salon,cream,ceil+.013,
    sideLights.slice(2).map(o=>({...o,x:o.x+back-length})),h-.182)
  wallAt(work,point(side,back),point(side,salon),floor,ceil)
  wallAt(work,point(l,back),point(side,back),h,ceil)
  wallAt(work,point(left,salon),point(l,salon),h,ceil)
  // Timber panelling encloses the void below the upper passage.
  body.wood.box(green,axis,right+.059,(floor+h)*.5,-(salon+head)*.5,.117,floor-h,head-salon)
  plaster.box(cream,axis,(l+side)*.5,ceil+.079,-(salon+back)*.5,side-l,.158,back-salon)
  body.stone.box(0x937861,axis,(l+side)*.5,h-.072,-(salon+back)*.5,side-l,.144,back-salon)
  function deck(x:number,end:number,d:number){
    body.wood.box(oak,axis,(x+end)*.5,floor-.091,-(d+back)*.5,end-x,.175,back-d)
    boards(work,x,end,d,back,floor,0xd7ac77)
  }
  deck(right,side,salon)
  deck(left,right,head)
  door(work,point(2.447,back),point(3.92,back),1.042,floor,green)
  door(work,point(.651,back),point(1.957,back),.914,h,green)
  door(work,point(side,9.383),point(side,7.801),.912,floor,green)
}

function newel(work:YardWork,x:number,d:number,y:number){
  const {body,trim}=work
  body.wood.box(green,axis,x,y+.438,-d,.117,1.213,.117)
  for(const z of [.118,.846,.958])trim.wood.box(chalk,axis,x,y+z,-d,.144,.044,.144)
  trim.wood.post(rub,point(x,d),y+.998,y+1.079,.082,.049,8)
}

function rail(work:YardWork,x:number,d:number,e:number,y:number,h:number,n:number){
  const {body,trim}=work
  const p=(u:number,z:number)=>pos(x,y+(h-y)*u+z,d+(e-d)*u)
  rod(body.wood,rub,p(0,.944),p(1,.944),.044,8)
  for(const t of [.126,.861])rod(trim.wood,green,p(0,t),p(1,t),.021,5)
  for(let i=1;i<n;i++){
    const u=i/n
    rod(trim.wood,chalk,p(u,.018),p(u,.919),.022,5)
    trim.wood.box(green,axis,x,y+(h-y)*u+.169,-(d+(e-d)*u),.052,.278,.052)
  }
}

function treads(work:YardWork){
  const {body,trim}=work,x=(left+right)*.5,w=right-left
  const step=run/count,up=drop/count
  for(let i=0;i<count;i++){
    const d=foot+i*step,y=climb(d+step)
    body.wood.box(i%4?oak:0xa76d3f,axis,x,y-.029,-d-step*.5+.012,w,.052,step+.026)
    body.wood.box(ochre,axis,x,y-up*.5-.031,-d-.014,w,up,.033)
    trim.wood.box(0xc89359,axis,x,y-.016,-d+.023,w,.031,.023)
  }
  // The stair is visible from both the front passage and the landing.
  body.wood.quad(oak,pos(left,h-.096,foot),pos(left,floor-.096,head),
    pos(right,floor-.096,head),pos(right,h-.096,foot),7,1)
  for(const s of sides){
    const u=x+s*(w*.5-.034)
    const section=[[-.044,-.114],[-.044,.194],[.044,.194],[.044,-.114]]
    for(let i=0;i<4;i++){
      const [a,b]=section[i],[c,d]=section[(i+1)%4]
      body.wood.quad(green,pos(u+a,h+b,foot),pos(u+a,floor+b,head),
        pos(u+c,floor+d,head),pos(u+c,h+d,foot))
    }
    rod(trim.wood,rub,pos(u,h+.203,foot),pos(u,floor+.203,head),.018,6)
  }
  const split=foot+run*.5
  const u=left+.04
  newel(work,u,foot,h)
  newel(work,u,split,climb(split))
  newel(work,u,head,floor)
  rail(work,u,foot,split,h,climb(split),18)
  rail(work,u,split,head,climb(split),floor,18)
  rail(work,u,head,back,floor,floor,14)
  newel(work,right+.029,head,floor)
  rail(work,right+.029,salon,head,floor,floor,28)
  rod(body.wood,rub,pos(right-.046,h+1.054,foot),pos(right-.046,floor+1.054,head),.034,7)
}

export function stairway(work:YardWork){
  lobbyWalls(work)
  gallery(work)
  treads(work)
}
