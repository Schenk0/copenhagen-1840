import {random,type Batch} from '../../geometry'
import {sides} from '../../mason'
import {course,rod} from '../../moulding'
import {dress} from '../../models'
import {beam} from '../../timbers'
import {sphere,turnings} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {frame,ivory,leaf,linen} from '../lodging/joinery'
import {cream,paper} from './openings'
import {arch,corridor as c,depth,face,floor,hall,half,pos,room,run,stair as s} from './room'

const step=0xaa9b85,edge=0xd1bb95
const tone=0xcab998,pale=0xe6d7bf,rail=0x5f3c24,gilt=0xbb8b47
const {left,right,front,foot,turn,lower,upper,count}=s

export function block(b:Batch,c:number,x0:number,x1:number,d0:number,d1:number,y:number,h:number){
  b.box(c,hall,(x0+x1)/2,(y+h)/2,-(d0+d1)/2,x1-x0,h-y,d1-d0)
}

function pave(work:YardWork,x0:number,x1:number,d0:number,d1:number,y:number){
  const stone=work.body.get('honed')
  const rows=Math.max(2,Math.round((d1-d0)/.603)),width=Math.round((x1-x0)/.627)
  const l=(x1-x0)/width,r=(d1-d0)/rows
  const rnd=random(Math.round(766*y))
  block(work.body.stone,0x948677,x0,x1,d0,d1,y-.159,y-.017)
  for(let i=0;i<rows;i++){
    for(let j=0;j<width;j++){
      const colour=(i+j)%2?0xb7aa96:[0x918779,0x8a8275,0xa09286][Math.floor(rnd()*3)]
      stone.box(colour,hall,x0+l*(j+.5),y-.036,-d0-r*(i+.5),l-.008,.072,r-.008)
    }
  }
}

function wicket(work:YardWork){
  const {body,trim}=work
  const stone=body.stone
  const wall=body.get('whitewash')
  const mid=(c.near+c.far)*.5
  const f=face(arch,mid,arch,mid-1)
  for(const [a,b] of [[0,c.near],[c.far,depth]]){
    block(stone,0xb6a686,arch,arch+.291,a,b,-.012,3.073)
    block(stone,0x837668,arch-.067,arch,a,b,-.018,.459)
  }
  block(stone,0xc3b194,arch,arch+.314,c.near,c.far,2.833,3.056)
  block(wall,paper,arch+.314,c.start,c.head,c.near,0,floor-.2)
  block(wall,paper,arch+.314,c.start,c.far,room.back,0,floor-.2)
  block(wall,paper,arch+.314,c.start,c.near,c.far,2.836,floor-.2)
  for(const v of [.196,.5]){
    const d=v*depth
    block(stone,0xbba888,arch-.09,arch,d-.146,d+.146,0,3.012)
    for(const y of [.377,2.818])block(stone,0x9d8b72,arch-.123,arch,d-.177,d+.177,y,y+.126)
  }
  for(const d of [c.near-.132,c.far+.132]){
    block(stone,cream,arch-.098,arch+.077,d-.128,d+.128,0,2.813)
    block(stone,0x97816c,arch-.166,arch+.079,d-.163,d+.163,0,.423)
    block(stone,edge,arch-.143,arch+.079,d-.16,d+.16,2.681,2.831)
  }
  course(stone,pale,f,-1.318,1.318,2.826,[[0,0],[0,.144],[.086,.164],[.118,.212],[.192,.214],[.208,0]])
  // The door leaves lie folded back against the wall of the passage.
  for(const d of [c.near,c.far]){
    const end=d===c.near?d-1:d+1
    leaf(work,face(arch-.241,d,arch-.298,end),.989,.009,2.748,0x634936)
    const r=d===c.near?d+.022:d-.022
    beam(trim.wood,rail,pos(c.start-.061,.857,r),pos(c.end,.891+c.top,r),.081,.089)
    for(const x of [c.start,c.end]){
      const y=x===c.start?0:c.top
      rod(trim.iron,gilt,pos(x,y,r),pos(x,y+.889,r),.028,7)
      sphere(trim.iron,gilt,hall,x,y+.908,-r,.067,8)
    }
  }
  for(let i=0;i<c.count;i++){
    const a=c.start+(c.end-c.start)*i/c.count,b=a+(c.end-c.start)/c.count
    const y=c.top*(i+1)/c.count
    block(stone,step,a,b,c.head,room.back,-.016,y-.045)
    block(stone,edge,a-.034,b,c.head,room.back,y-.066,y)
  }
  block(wall,paper,c.start,left,9.257,c.head,0,floor-.172)
  block(wall,paper,c.start,c.end,c.far,room.back,0,c.top+.01)
  pave(work,c.end,right,c.head,room.back,c.top)
  const inner=face(left,c.head+.014,c.end,c.head+.014)
  const span=left-c.end
  frame(work,inner,span*.5,c.top,1.43,2.77,pale)
  leaf(work,face(left-span*.5+.71,c.head+.063,left-span*.5-.71,c.head+.063),1.42,c.top+.012,2.754,0x885738)
  const end=face(right-.047,room.back,right-.047,c.head)
  frame(work,end,1.39,c.top,1.419,2.657,cream)
  leaf(work,face(right-.084,11.548,right-.084,10.133),1.415,c.top+.012,2.638,0x9c744e)
  for(const x of [5.264,9.988,14.126]){
    rod(trim.iron,0x554435,pos(x,5.51,10.956),pos(x,4.316,10.956),.011)
    dress(hall)('lantern',x,3.718,-10.956,.318,1.181)
  }
}

function newel(work:YardWork,x:number,d:number,y:number){
  const {body,trim}=work
  body.wood.box(rail,hall,x,y+.489,-d,.168,1.074,.167)
  for(const [h,w] of [[.139,.189],[.766,.187],[.912,.201]]){
    trim.wood.box(0x71472b,hall,x,y+h,-d,w,.041,w)
  }
  trim.iron.box(gilt,hall,x,y+.982,-d,.186,.07,.187)
  sphere(trim.wood,rail,hall,x,y+1.092,-d,.099,9)
}

function spindle(work:YardWork,x:number,d:number,y:number){
  const {body,trim}=work
  body.wood.box(linen,hall,x,y+.127,-d,.084,.307,.084)
  body.wood.box(pale,hall,x,y+.834,-d,.078,.243,.078)
  turnings(trim.wood,pale,hall,x,-d,[[y+.26,.045],[y+.306,.046],[y+.337,.025],
    [y+.384,.057],[y+.432,.051],[y+.563,.029],[y+.678,.021],[y+.696,.04],[y+.732,.043]],8)
}

function flight(work:YardWork,x0:number,x1:number,low:boolean){
  const {body,trim}=work
  const stone=body.get('honed')
  const a=low?foot:turn,b=low?turn:foot
  const base=low?c.top:half,top=low?half:floor
  const stepX=(b-a)/count,stepY=(top-base)/count,sign=Math.sign(stepX)
  for(let j=0;j<count;j++){
    const d=a+j*stepX,y=base+(j+1)*stepY
    const q=d+stepX/2
    const x=(x0+x1)/2
    stone.box(step,hall,x,(y+c.top-.176)*.5,-q,x1-x0,y-c.top+.111,Math.abs(stepX))
    stone.box(0xc3b69e,hall,x,y-.038,-q+sign*.011,x1-x0,.076,Math.abs(stepX)+.032)
    rod(trim.stone,edge,pos(x0,y-.039,d-.028*sign),pos(x1,y-.039,d-.028*sign),.027,6)
  }
  const axes=low?[x0+.067,x1-.067]:[x0===left?x1-.103:x0+.103]
  for(const x of axes){
    newel(work,x,a,base)
    newel(work,x,b,top)
    for(let i=1;i<=count;i++)spindle(work,x,a+stepX*(i-.5),base+stepY*i)
    beam(body.wood,rail,pos(x,base+.966,a),pos(x,top+.966,b),.106,.094)
  }
}

export function staircase(work:YardWork){
  const {body}=work
  const plaster=body.get('whitewash')
  wicket(work)
  block(plaster,0xb7a984,left,right,front-.381,front,0,10.629)
  block(plaster,tone,right,right+.347,front,room.back,0,10.635)
  block(plaster,paper,left,right,front,room.back,10.489,10.642)
  block(plaster,cream,left,right,foot,room.back,floor-.273,floor-.091)
  block(plaster,cream,room.right,left,front,c.head,0,floor-.136)
  for(const d of [4.739,10.837]){
    const f=face(right-.071,d+.637,right-.071,d-.637)
    frame(work,f,.637,d<6?half:floor,1.274,2.465,linen)
    leaf(work,f,1.274,d<6?half:floor,2.465,d<6?0xa38565:0xc9a66c)
  }
  const corridor=face(left,c.head+.009,right,c.head+.009)
  course(plaster,cream,corridor,c.start-left,0,floor-.332,[
    [-.109,-.013],[-.109,.054],[-.041,.081],[.037,.11],[.158,.187],[.214,.191],[.217,-.024]
  ])
  block(plaster,cream,c.start,left,9.384,c.head+.066,floor-.389,floor-.15)
  pave(work,left,right,front,turn,half)
  pave(work,left,right,foot,room.back,floor)
  flight(work,lower,upper,true)
  flight(work,left,lower,false)
  flight(work,upper,right,false)
  for(let j=1;j<12;j++)spindle(work,lower+.098+(upper-lower-.196)*j/12,foot,floor)
  beam(body.wood,rail,pos(lower-.09,floor+.962,foot),pos(upper+.09,floor+.962,foot),.139,.102)
  for(const d of [front+.096,foot])for(const x of [left+.096,right-.096]){
    const high=d===foot?floor:half
    for(const sy of sides)body.stone.box(ivory,hall,x+sy*.079,high+.11,-d,.182,.264,.141)
  }
}
