import {along,dist,type P} from '../geometry'
import {shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import type {Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {door,downpipe,elevation,level,plinth,string} from './facade'
import {axis,end,inner,length,origin,point,split,tail} from './plan'
import {chalk,dormer,lead,roof,stack} from './roof'
import {porcelain,turner} from './shops'

const depth=11.88,one=14.826,two=15.611
const pearl=0xb8b8a5,butter=0xd0b57e
const high:P[]=[[4.847,2.139],[8.49,2.058],[11.881,1.936]]
const higher:P[]=[[5.786,2.052],[9.246,2.095],[12.723,1.863]]

function firebreak({body}:YardWork){
  const f=along(point(split,0),point(split,depth))
  const top=21.056,x=depth*.5
  const p=(u:number,y:number,n:number)=>f.pos(u,y,n)
  for(const s of sides){
    body.get('render').tri(0xb6a084,p(-.123,one-.369,s*.186),p(x,top,s*.186),p(depth+.123,one-.369,s*.186))
    const offset=s*(depth*.5+.319)
    body.stone.quad(chalk,p(x,top,.186),p(x+offset,two+.16,.186),p(x+offset,two+.16,-.186),p(x,top,-.186))
    rod(body.stone,0xd4caae,p(x,top,0),p(x+offset,two+.137,0),.223,5)
    rod(body.iron,lead,p(x,top+.161,0),p(x+offset,two+.337,0),.085,6)
  }
  body.stone.box(0xcbb994,f,x,21.536,0,1.299,2.217,.529)
  for(const s of sides)body.stone.box(0xb39d82,f,x+s*.331,22.654,0,.495,.438,.487)
  body.stone.box(0x756451,f,x,22.926,0,1.405,.167,.645)
  rod(body.iron,lead,p(x,22.831,0),p(x,23.789,0),.064)
}

export function paired(work:YardWork){
  const {body}=work
  const f=shifted(axis,split,0),w=length-split
  const p={width:w,top:one,colour:pearl,rows:high,bays:9,id:475,frame:0xe9e0ca}
  const q={width:split,top:two,colour:butter,rows:higher,bays:11,id:714,frame:0xe5dcc3}
  elevation(work,f,{...p,open:true,formal:true,cuts:turner(work,f,pearl)})
  elevation(work,axis,{...q,open:true,cuts:porcelain(work,axis,split,butter)})
  string(work,f,w,4.059)
  for(const y of [8.395,11.795])string(work,f,w,y,0xd8ceb9)
  string(work,axis,split,5.14)
  for(const x of [.219,split-.213])downpipe(work,axis,x,two,.199)
  downpipe(work,f,w-.277,one,.218)
  const west=along(end,tail),a=dist(end,tail)
  const east=along(point(0,depth),origin)
  // The facing streets are two different widths. The roof exists as a
  // continuous L, with a valley from the back corner to the high knee.
  const l=point(0,depth),v=point(35.581,depth),knee=point(length-5.264,depth*.5)
  const back=along(v,l)
  const cuts:Hole[]=[]
  for(let i=0;i<16;i++){
    const x=(i+.5)*a/16
    if(i===2||i===11)door(work,west,cuts,x,.27,1.466,2.738,0x444838,.323)
    else level(work,west,cuts,x,.983,1.179,2.243,132+i,0xa9a586)
  }
  elevation(work,west,{...p,width:a,bays:16,id:147,cuts,formal:true,open:true})
  string(work,west,a,4.059)
  for(const y of [8.395,11.795])string(work,west,a,y)
  downpipe(work,west,a-.252,one)
  wall(body.stone,0x8c7967,west,0,a,-.148,.201,.015)
  for(const x of [6.189,10.36,14.517,18.722,22.86,27.037,31.254])dormer(work,west,x,one,420+x*1000)
  elevation(work,east,{...q,width:depth,bays:5,id:89,rows:[[1.63,2.439],...higher]})
  string(work,east,depth,5.14)
  plinth(work,east,.999*depth,.985)
  // Quieter courtyard elevations.
  elevation(work,back,{...p,width:35.581-split,bays:4,id:55,rows:[[.882,2.218],...high],plain:true})
  elevation(work,shifted(back,35.581-split,0),{...q,id:212,rows:[[1.316,2.354],...higher],plain:true})
  elevation(work,along(tail,inner),{...p,width:dist(tail,inner),bays:4,id:333,rows:[[.86,2.221],...high],plain:true})
  elevation(work,along(inner,v),{...p,width:dist(inner,v),bays:11,id:778,rows:[[.786,2.252],...high],plain:true})
  const e=west.point(-.337,.41),g=west.point(a+.341,.396)
  const j=along(inner,v).point(-.262,.327),k=along(inner,v).point(dist(inner,v)-.342,.351)
  const h=point(split,depth*.5),highHip=west.point(a-4.994,-5.061)
  roof(body,[point(-.381,-.305),point(split,-.31),point(split,depth+.331),point(-.382,depth+.323)],
    point(5.041,depth*.5),h,two,5.199,0x524c48)
  roof(body,[point(split,-.414),e,k,point(split,depth+.404)],h,knee,one,5.731,0x454648)
  roof(body,[e,g,j,k],knee,highHip,one,5.731,0x454648)
  firebreak(work)
  for(const x of [2.841,7.011,11.393,15.483])dormer(work,f,x,one,301+x*1000)
  for(const x of [4.835,9.092,13.418,17.991,22.503])dormer(work,axis,x,two,507+x*1000)
  stack(body,f,13.689,-depth*.5,one+5.73,.946)
  stack(body,f,5.166,-depth*.5,one+5.73,1.179,.726)
  for(const x of [13.718,21.141,29.638])stack(body,west,x,-5.104,one+5.73,1.047)
  stack(body,axis,6.033,-depth*.5,two+5.193,1.105,1.516)
  stack(body,axis,15.968,-depth*.5,two+5.193,1.478,1.348)
}
