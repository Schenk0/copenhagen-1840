import {along,Batch,random,type Frame} from '../geometry'
import {arch,archFace,bead,sides,shifted,wall} from '../mason'
import {course,rod} from '../moulding'
import {pierced,recess} from '../palace/masonry'
import type {YardWork} from '../wing'
import {court,edge,end,alley,frame,span} from './plan'

const {PI,cos}=Math
const plaster=0xbcb19a,ash=0x9f907b,clay=0xbb8764,sandstone=0xcaba9c
const top=9.182
const iron=0x49392c

/** At the roofline the brick bond steps down as each course was taken
 * off. Individual bricks and gaps interrupt the old parapet. */
function crown({body,trim}:YardWork,f:Frame,length:number,width:number,seed:number){
  const rnd=random(seed)
  const rows=Math.floor(length/.257)
  const size=length/rows
  const b=body.get('red')
  let h=2
  for(let i=0;i<rows;i++){
    const u=(i+.5)*size
    if(rnd()<.438)h=Math.min(6,Math.max(0,h+Math.floor(rnd()*5)-2))
    if(h)b.box(0xc29d80,f,u,top+.036*h,-width*.5,size+.002,.075*h,width)
    const n=-rnd()*.059
    const l=size*(.478+.52*rnd())
    trim.stone.box(i%3===0?0x975e49:clay,f,u,top+.072*h+.032,n-.084,l,.072,.157)
    if(i%4===0){
      const x=u+.041
      trim.stone.box(ash,f,x,top+.071*h+.089,-width*.5,.209,.053,.131)
    }
  }
}

function pockets({body,trim}:YardWork,f:Frame,l:number,r:number){
  const step=.995
  for(let x=l;x+.364<r;x+=step){
    body.wood.box(0x413426,f,x,5.917,.006,.264,.307,.021)
    if(x-l<7.1||(x-l)%6<2){
      const len=.277+.189*Math.cos(3.721*x)
      trim.wood.box(0x715137,f,x,5.884,len*.5,.216,.213,len)
    }
    trim.stone.box(ash,f,x,5.736,.029,.319,.071,.087)
  }
}

// The cross-section of the old carriage yard published by Troelsgård
// gives the nine round-headed bays below the upper lodging windows.
function yard(w:YardWork,skin:Batch,f:Frame,seed:number){
  const {body,trim}=w
  const width=span*9
  const thick=.828
  const spring=3.429
  const r=1.803
  const p=f.pos
  const back=shifted(f,0,-thick)
  const rand=random(seed)
  const lime=body.get('straw')
  for(let i=0;i<9;i++){
    const x=(i+.5)*span
    const c=archFace(f,x,spring,r,r)
    for(const s of sides){
      const a=x+s*r
      const u=x+s*(span*.5+r)*.5
      const end=span*.5-r
      body.stone.box(ash,f,u,.463,-.394,end,1.005,.972)
      lime.box(0xc5ac91,f,u,2.067,-thick*.5,end,2.619,thick)
      body.stone.box(sandstone,f,u,spring-.092,-.414,end,.193,1.003)
      body.stone.box(ash,f,u,spring+.023,-.414,end,.089,1.077)
      trim.stone.box(0x867864,f,a+s*.177,.358,.105,.257,.759,.175)
    }
    const ledge=5.769
    for(let j=0;j<20;j++){
      const a=j*PI/20,b=(j+1)*PI/20
      for(const depth of [0,-thick]){
        const left=j===0?x+span*.5:x+r*cos(a)
        const right=j===19?x-span*.5:x+r*cos(b)
        const l=j===0?p(left,spring,depth):c(a,0,depth)
        const z=j===19?p(right,spring,depth):c(b,0,depth)
        skin.quad(plaster,l,z,p(right,ledge,depth),p(left,ledge,depth))
      }
      lime.quad(0xcbba9f,c(a,0,0),c(b,0,0),c(b,0,-thick),c(a,0,-thick))
    }
    arch(body.stone,0xb7a58d,c,-.004,.324,-.047,.098,15)
    bead(trim.stone,sandstone,c,.281,.036,.076,22)
    const height=6.639
    const light={x:span*.5,y:height,w:1.946,h:1.994}
    for(const g of [f,back])pierced(skin,shifted(g,x-span*.5,0),span,plaster,top,[light],ledge)
    recess(lime,f,{...light,x},0xd2c3ad,thick)
    if(rand()>.552){
      for(const q of sides){
        body.wood.box(0x847357,f,x+q*.919,height+.992,-.251,.095,1.964,.135)
        trim.wood.box(0x6a543f,f,x,height+.997+q*.939,-.251,1.889,.103,.155)
      }
      if(rand()>.633)body.wood.box(0x827056,f,x,height+.996,-.236,.107,1.949,.167)
    }
    if(i!==6)body.stone.box(sandstone,f,x,5.813,.024,span,.097,.192)
  }
  crown(w,f,width,thick,seed+7)
  pockets(w,along(back.point(width,0),back.point(0,0)),.481,width)
}

function street(w:YardWork,skin:Batch,f:Frame,seed:number){
  const {body,trim}=w
  const thick=1.02,side=end
  const brick=body.get('straw')
  const holes=Array.from({length:11},(_,i)=>({x:(i+.5)*side/11,y:5.862,w:1.533,h:2.413}))
  for(const z of [0,-thick])pierced(skin,shifted(f,0,z),side,0xc0ad8e,top,holes)
  for(const [i,o] of holes.entries()){
    recess(brick,f,o,0xccb8a3,thick)
    const {x,y}=o
    if(i!==4&&i!==8)body.stone.box(sandstone,f,x,y-.078,.056,o.w+.319,.163,.264)
    if((i+seed)%3===0){
      const g=shifted(f,x,-.246)
      for(let j=0;j<4;j++)body.wood.box(0x856041,g,(j-1.5)*.381,7.043,.08,.374,2.359,.072)
      rod(trim.wood,0x563e31,g.pos(-.734,5.981,.163),g.pos(.74,7.976,.163),.105,4)
    }
    if((i+seed)%4===1){
      trim.iron.box(iron,f,x,4.637,.073,.047,.954,.046)
      trim.iron.box(iron,f,x,4.617,.058,.096,.088,.102)
    }
    // A row of small barred openings ventilates the surviving lower rooms.
    if(i>1){
      const b=body.stone
      b.box(0x51453b,f,x,.731,.013,.868,.526,.063)
      for(const s of sides)b.box(0xac9f87,f,x,.731+s*.297,.064,1.093,.118,.181)
      for(let j=-2;j<=2;j++)trim.iron.box(iron,f,x+.161*j,.73,.079,.043,.513,.056)
    }
  }
  for(const x of [0,side])brick.box(0xc6a278,f,x,top*.5,-thick*.5,.08,top,thick)
  body.stone.box(ash,f,side*.5,.202,-.113,side,.514,.423)
  course(body.stone,0xbdaa8a,f,0,side,5.035,[[-.171,-.052],[-.098,.097],[.037,.156],[.152,.162],[.177,-.038]])
  pockets(w,along(f.point(side,-thick),f.point(0,-thick)),.516,side-.128)
  crown(w,f,side,thick,seed)
}

export function remainingWalls(w:YardWork,skin:Batch){
  for(const s of sides){
    const l=s<0?0:end,from=s>0?court:end
    const outside=frame(s*edge,l,s*edge,l-s)
    const arcade=frame(s*alley,from,s*alley,from+s)
    street(w,skin,outside,1873+s)
    yard(w,skin,arcade,1847+s)
    // The joists have largely gone, leaving short runs of broken timber.
    for(let i=0;i<9;i++){
      const z=court+span*i
      const u=(edge+alley)*s*.5
      if(i<2||i===5){
        for(let j=0;j<4;j++){
          const f=frame(u,z+j*1.106,u+1,z+j*1.106)
          w.body.wood.box(0x64482e,f,0,5.946,0,edge-alley-.967,.292,.226)
        }
      }
      if(i!==5&&i!==8)continue
      const f=frame(u,z,u+1,z)
      w.body.get('red').box(0xba9879,f,0,1.981,0,edge-alley-1.803,4.121,.451)
    }
  }
}
