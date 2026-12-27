import {panes} from '../broend/joinery'
import {along,dist,type Frame} from '../geometry'
import {legend,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf,oak} from '../nyhavn/lodging/joinery'
import {pitched} from '../pitched'
import {turnings} from '../trinity/carving'
import {front,type YardWork} from '../wing'
import {a,axis,b,back,c,d,end,entry,exit,floor,point,rear,run,start,width} from './plan'

const indigo=0x304a53,stone=0xae9881,high=13.368
const {x,w,top}=entry

// Krak lists a master pewterer at No. 42. A small display on the third
// bay of the facing timber range keeps the passage beside the cart free.
export function pewter({trim:{wood,iron}}:YardWork){
  const f=shifted(along([62.825,-290.99],[57.148,-287.573]),5.521,0)
  const pewter=0xc9c5b9,lip=0xf6ebd6
  wood.box(oak,f,0,1.219,.153,1.264,.048,.329)
  for(const s of sides){
    wood.box(oak,f,.596*s,1.116,.051,.056,.235,.12)
    rod(iron,0x523e2f,f.pos(.596*s,1.018,.06),f.pos(.596*s,1.201,.287),.019,5)
  }
  // The slightly tipped platters are held behind a narrow retaining rail.
  wood.box(oak,f,0,1.257,.168,1.195,.029,.028)
  for(const [x,r] of [[-.36,.201],[.076,.164]]){
    const ring=(i:number,u:number,n:number)=>{
      const y=u*r*Math.sin(i*Math.PI/12)
      return f.pos(x+u*r*Math.cos(i*Math.PI/12),1.243+r+y,n-.23*y)
    }
    const section=[[.995,.113],[1,.126],[.951,.129],[.756,.122],[.645,.089]]
    for(let i=0;i<24;i++){
      for(let j=1;j<section.length;j++){
        const [u,n]=section[j-1],[v,m]=section[j]
        iron.quad(j===2?lip:j===4?0xa9a89c:pewter,ring(i,u,n),ring(i,v,m),ring(i+1,v,m),ring(i+1,u,n))
      }
      iron.tri(pewter,ring(i,.645,.089),ring(i,0,.089),ring(i+1,.645,.089))
    }
  }
  const x=.393
  turnings(iron,pewter,f,x,.148,[[1.243,.092],[1.259,.094],[1.27,.079],[1.293,.096],
    [1.451,.071],[1.47,.077],[1.563,.069],[1.592,.081],[1.606,.08],[1.628,.032],
    [1.64,.017],[1.657,.023],[1.67,0]],16)
  const handle=(a:number)=>f.pos(x+.061+.096*Math.sin(a),1.473-.099*Math.cos(a),.148)
  for(let i=0;i<8;i++)rod(iron,lip,handle(i*Math.PI/8),handle((i+1)*Math.PI/8),.013,6)
  rod(iron,pewter,handle(Math.PI*.901),f.pos(x+.126,1.644,.148),.015)
}

function stair(work:YardWork,f:Frame,x:number,front:boolean){
  const {body,trim}=work,h=floor/3,t=run/3
  for(let i=0;i<3;i++){
    const n=-start-i*t
    body.stone.box(i===2?0xb7aa96:stone,f,x,h*(i+.5)-.011,(n-end)*.5,w+.08,h+.022,n+end)
    course(trim.stone,0xbca996,f,x-w*.5-.04,x+w*.5+.04,h*(i+1),
      [[-.064,n-.019],[-.046,n+.021],[-.017,n+.02],[.002,n],[.001,n-t]])
  }
  frame(work,f,x,floor,w,top-floor,indigo)
  for(const s of sides){
    body.wood.box(indigo,f,x+s*(w*.5-.029),(top+floor)*.5,-.106,.075,top-floor,.212)
    raised(trim.stone,stone,f,x+s*(w*.5+.059),.282,.014,.242,.578,.127,.019)
    const hinge=along(f.point(x+s*(w*.5-.052),-.152),f.point(x+s*(w*.5-.052),-1))
    leaf(work,hinge,w*.5-.034,floor+.022,2.073,front?indigo:oak)
  }
  panes(work,f,{x,y:2.704,h:top-2.741,w:w-.078},-.107,chalk,4,1)
  body.wood.box(indigo,f,x,2.637,-.097,w,.135,.18)
  if(front){
    legend(trim,f,x,3.737,.121,1.235,.458,['Nº  42'])
    for(const s of sides)trim.iron.box(brass,f,x+s*.54,3.737,.026,.097,.424,.188)
  }
}

function passage(work:YardWork){
  const {body,trim}=work,plaster=body.get('whitewash')
  for(const s of sides){
    const u=x+s*w*.5
    const f=s<0?along(point(u,0),point(u,back)):along(point(u,back),point(u,0))
    wall(plaster,0xe5d6b7,f,0,back,floor,top)
    body.wood.box(0x697b72,f,back*.5,floor+.452,.009,back,.91,.039)
    for(const h of [floor+.06,floor+.923,top-.084])body.wood.box(indigo,f,back*.5,h,.033,back,.089,.057)
    const mid=s<0?7.407:8.294
    const face=shifted(f,0,.066)
    frame(work,face,mid,floor,1.053,2.122,indigo)
    leaf(work,shifted(face,mid-.526,0),1.053,floor+.021,2.074,indigo)
    if(s>0)legend(trim,face,mid,2.288,.057,.687,.206,['STUEN'])
  }
  body.wood.box(0xa68561,axis,x,floor-.067,-back*.5,w,.134,back-end*2)
  plaster.box(0xf1dfbc,axis,x,top+.081,-back*.5,w+.018,.162,back)
  for(let i=0;i<17;i++)trim.wood.box(0x695139,axis,x,floor+.001,-.234-.672*i,w,.006,.009)
  for(const q of [1.328,4.442,6.189,9.615])body.wood.box(oak,axis,x,top-.078,-q,w,.163,.161)
}

export function townhouse(work:YardWork){
  const {body,trim}=work
  const rows:[number,number][]=[[1.581,3.465],[4.769,6.793],[7.873,9.887],[10.938,12.754]]
  front(work,axis,width,high,{rows,bays:3,centres:[x,3.461,5.302],family:'render',colour:0xe1ceab,
    sash:chalk,cap:chalk,cellar:true},524,{x,w,top})
  front(work,rear,dist(c,d),high,{rows,bays:3,family:'render',colour:0xd9a85d,wood:oak,
    sash:chalk,shutter:[0]},5241,{x:exit,w,top})
  for(const [p,q] of [[b,c],[d,a]])wall(body.get('render'),0xbda991,along(p,q),0,dist(p,q),-.064,high,-.008)
  const stack=pitched(body,[a,b,c,d],high,4.083,0x964732,.071)
  stack(.137,0xab8063,.748)
  // The surviving front has a band of relief immediately below the first
  // row of sills. Alternate small leaf and urn motifs along the sill line.
  body.stone.box(0xb1a389,axis,width*.5,4.242,.025,width,.387,.093)
  for(let i=0;i<19;i++){
    const x=(i+.5)*width/19
    trim.stone.post(chalk,axis.point(x,.081),4.082,4.257,.036,.079,7)
    for(const s of sides)trim.stone.quad(chalk,axis.pos(x,4.212,.106),axis.pos(x+s*.146,4.291,.079),
      axis.pos(x+s*.125,4.403,.101),axis.pos(x+s*.013,4.327,.153))
  }
  for(const h of [4.035,4.464])body.stone.box(chalk,axis,width*.5,h,.11,width,.057,.24)
  stair(work,axis,x,true)
  stair(work,rear,exit,false)
  passage(work)
}
