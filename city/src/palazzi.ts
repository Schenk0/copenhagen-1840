import {blind} from './shop'
import {type Batch,type Frame,type P,along,dist} from './geometry'
import {type YardWork} from './wing'
import {type Work,arch,archFace,bead,cornice,sash,shifted,sides,wall} from './mason'
import {course,rod,raised} from './moulding'
import {hang} from './archway'
import {dress} from './models'
import {pilaster,ionicColumn,balustrade,pediment} from './order'

type Floors=[sill:number,head:number][]
export type Frontage={
  pigment:number
  base:number
  trim:number
  sash:number
  levels:Floors
  roof:number
  tile:number
  id:number
}
type Style='hallander'|'hotel'|'hansen'|'gustmeyer'|'plain'
type Shading=[bay:number,level:number,fall:number]
type Side={
  style:Style
  bays:number
  gate?:number
  openGate?:boolean
  openUpper?:number[]
  flat?:boolean
  corner?:boolean
  blind?:number[]
  awnings?:Shading[]
  lamp?:number
}

export type Elevation=YardWork&{linen:Batch}
const iron=0x433e37
const zinc=0x655e51

function carriage({body,trim}:Elevation,f:Frame,x:number,width:number,level:number,c:number,flat=false,open=false){
  const p=f.pos
  const frame=0x554437
  const height=flat?level:level-.852
  const l=x-width/2,r=x+width/2
  const reveal=-.436
  body.stone.box(0x807568,f,x,.021,-.078,width,.106,.882)
  for(const u of [l,r]){
    const side=u<x?-1:1
    body.stone.quad(c,p(u,0,0),p(u,height,0),p(u,height,reveal),p(u,0,reveal))
    body.stone.box(c,f,u+.128*side,height*.5,.036,.258,height,.214)
    const count=Math.floor(height/.4)
    for(let i=0;i<count;i++){
      raised(trim.stone,c,f,u+.124*side,(i+.5)*height/count,.102,.279,height/count-.009,.061,.013)
    }
    trim.stone.post(0x857663,f.point(u,.262),-.04,.131,.208,.18,12)
    trim.stone.post(0x827668,f.point(u,.262),.117,.537,.179,.104,12)
    trim.stone.post(0x9e8d76,f.point(u,.262),.534,.601,.107,.081,12)
    trim.iron.post(iron,f.point(u,.262),.411,.481,.147,.122,12)
  }
  const cap=flat?.011:level-height
  const at=archFace(f,x,height,width*.5,cap)
  if(!flat){
    arch(body.stone,c,at,0,.257,-.041,.187,13)
    bead(trim.stone,0x897964,at,.01,.126,.041)
    bead(trim.stone,0xb5a082,at,.211,.125,.043)
  }
  for(let j=0;j<24;j++){
    const a=j*Math.PI/24,b=(j+1)*Math.PI/24
    const A=at(a,0,0),B=at(b,0,0)
    body.stone.quad(0x95836b,A,at(a,0,reveal),at(b,0,reveal),B)
    body.stone.quad(c,A,B,[B[0],level+.021,B[2]],[A[0],level+.021,A[2]])
    body.wood.tri(0x302923,p(x,height-.034,reveal),at(a,0,reveal),at(b,0,reveal))
  }
  const recess=shifted(f,0,reveal+.011)
  if(flat){
    body.wood.box(frame,recess,x,height-.499,0,width,1.067,.085)
    trim.stone.box(c,f,x,level+.072,.063,width+.603,.162,.277)
  }else{
    for(let j=0;j<=6;j++){
      const a=j*Math.PI/6
      rod(trim.wood,frame,p(x,height,reveal+.047),at(a,-.048,reveal+.043),.047)
    }
    bead(body.wood,frame,at,-.069,reveal,.082)
  }
  const head=flat?height-.971:height-.057
  body.wood.box(frame,recess,x,head+.029,.025,width,.141,.174)
  if(open)return
  body.wood.box(0x2b221e,f,x,head*.5,reveal-.11,width+.119,head+.038,.136)
  hang(trim,f,x,width,head,.396,-.021,frame)
  if(flat){
    for(let i=0;i<3;i++)raised(trim.wood,0x66523e,recess,x+width*(i-1)*.321,head+.503,.056,width*.293,.637,.088,.041)
  }
}

function balcony(body:Work,trim:Work,f:Frame,w:number,y:number,colour:number){
  const n=.966
  body.stone.box(colour,f,w/2,y-.139,n/2,w-.264,.241,n+.058)
  body.stone.box(0xb7a58d,f,w/2,y-.069,n-.051,w-.173,.105,.177)
  for(const u of [.433,w-.433]){
    body.stone.box(colour,f,u,y-.329,.281,.244,.206,.568)
    rod(trim.stone,colour,f.pos(u,y-.646,.06),f.pos(u,y-.288,.68),.113)
  }
  for(const h of [.046,.189,.818,.917])body.iron.box(iron,f,w/2,y+h,n-.046,w-.381,.021,.047)
  const count=21
  for(let j=0;j<count;j++){
    const u=.194+(w-.388)*j/(count-1)
    rod(trim.iron,iron,f.pos(u,y,n-.046),f.pos(u,y+.92,n-.046),j%4===0?.023:.012,6)
    if(j%2===1){
      for(const s of sides){
        const p=f.pos(u,y+.494,n-.046)
        for(const h of [.203,.789])rod(trim.iron,iron,p,f.pos(u+s*.161,y+h,n-.046),.011,5)
      }
    }
  }
  for(const u of [.187,w-.187]){
    for(const v of [.047,.189,.818,.914])body.iron.box(iron,f,u,y+v,.457,.049,.026,.909)
    for(let k=1;k<7;k++)trim.iron.box(iron,f,u,y+.453,k*.132,.026,.919,.024)
  }
}

function grooves({trim}:Elevation,f:Frame,c:number,x:number,width:number,y:number,h:number){
  const r=width*.5
  const q=(s:number,v:number,t=0)=>f.pos(x+s*r*(1+.248*t),v,.021)
  for(const a of [-1,-.507,.0,.507,1]){
    rod(trim.stone,c,q(a,y+h+.021),q(a,y+h+.513,1),.012,4)
  }
}

function basement({body,trim}:Elevation,f:Frame,x:number,y:number,width:number,c:number){
  const low=Math.max(.156,y-.857),h=y-low
  const w=Math.min(1.403,width)
  body.wood.box(0x2c2926,f,x,y-h/2,.016,w,h,.061)
  for(const s of sides){
    trim.stone.box(c,f,x+s*(w+.068)*.5,y-h*.5,.056,.076,h+.114,.118)
    trim.stone.box(c,f,x,y+(s===1?0:-h),.057,w+.166,.082,.139)
  }
  const count=Math.ceil(w/.099)
  for(let i=1;i<count;i++){
    const u=x+w*(i/count-.5)
    trim.iron.box(iron,f,u,y-h*.5,.082,.023,h,.039)
  }
  trim.iron.box(iron,f,x,y-.417*h,.093,w,.029,.035)
}

function colonnade(work:Elevation,f:Frame,span:number,y:number,h:number,c:number){
  const {body,trim}=work
  const width=span*3
  const base=y+1.027
  const high=h-.657
  const inset=1.238
  body.stone.box(c,f,span*3.5,y-.027,-.516,width,.156,1.622)
  body.stone.box(c,f,span*3.5,high+.11,-.543,width,.228,1.613)
  for(const i of [2,5]){
    const x=span*i
    wall(body.stone,c,along(f.point(x,0),f.point(x,-inset)),0,inset,y,high+.19)
    pilaster(body,trim,f,x,y,high,c)
  }
  for(const i of [3,4]){
    const x=i*span
    body.stone.box(c,f,x,y+.489,-.205,1.132,1.026,1.193)
    body.stone.box(0xc8b89b,f,x,base-.043,-.196,1.201,.114,1.249)
    ionicColumn(body,trim,f,x,-.172,base,high-base,c)
  }
  for(let i=2;i<=4;i++)balustrade(body,trim,f,span*(i+.5),span-.771,-.181,y+.086,c)
}

function spout(b:Work,f:Frame,x:number,h:number){
  const p=(y:number,n=.138)=>f.pos(x,y,n)
  rod(b.iron,zinc,p(.169,.315),p(.359),.066,8)
  rod(b.iron,zinc,p(.299),p(h-.642),.051,8)
  rod(b.iron,zinc,p(h-.647),p(h-.282,.411),.053,8)
  rod(b.iron,zinc,p(h-.282,.411),p(h,.411),.071)
  for(let v=.396;v<h-.728;v+=3.33){
    rod(b.iron,iron,p(v),p(v+.093),.058,7)
    b.iron.box(iron,f,x,v+.049,.066,.148,.037,.119)
  }
}

export function townhouse(work:Elevation,a:P,b:P,house:Frontage,side:Side){
  const {body,trim,linen}=work
  const {levels,trim:c,roof,pigment,id}=house
  const {style,bays,gate,corner,flat}=side
  const w=dist(a,b),f=along(a,b),step=w/bays
  const hall=style==='hallander',merchant=style==='gustmeyer'
  const first=levels[0][1]+.521,last=levels.at(-1)![1]
  const d=house.base
  const stone=body.stone
  const wallColour=body.get('render')
  const tinted=hall?0x926548:merchant?0x987761:0x9e8975
  const u=(i:number)=>step*(i+.5)
  function panel(face:Frame,l:number,r:number,y:number,h:number){
    if(h<=y||r<=l)return
    if(y<.285)wall(stone,0x8e7c68,face,l,r,y,Math.min(.285,h))
    if(h>.285)wall(wallColour,y<first-.03?d:pigment,face,l,r,Math.max(.285,y),h)
    if(y>=first-.028||(!hall&&!merchant&&style!=='plain'))return
    const rows=Math.floor(first/.336)
    for(let j=1;j<rows;j++){
      const height=.28+j*(first-.28)/rows
      if(height<y||height>h)continue
      trim.stone.box(tinted,face,(l+r)*.5,height,.009,r-l,.011,.029)
      trim.stone.box(c,face,(l+r)*.5,height-.016,.011,r-l,.013,.028)
    }
  }
  for(let i=0;i<bays;i++){
    const x=u(i),l=step*i,r=step*(i+1)
    let low=-.081
    const loggia=merchant&&i>1&&i<5
    for(const [j,[lo,hi]]of levels.entries()){
      const facade=loggia&&j>0?shifted(f,0,-1.238):f
      const width=Math.min(step*.582,corner?1.652:hall&&j===0?1.733:merchant?1.509:1.393)
      if(j===0&&i===gate){
        const opening=Math.min(step-.398,2.526)
        const height=hi+.057
        panel(facade,l,x-opening/2,low,height)
        panel(facade,x+opening/2,r,low,height)
        carriage(work,facade,x,opening,height,c,flat,side.openGate)
        low=height
        continue
      }
      if(side.blind?.includes(i)){
        panel(facade,l,r,low,hi)
        low=hi
        continue
      }
      const y=corner&&hall&&j===1?lo-.418:lo
      const top=merchant&&j===3?hi-.023:hi
      if(j===1){
        panel(f,l,r,low,first)
        low=first
      }
      panel(facade,l,r,low,y)
      panel(facade,l,x-width/2,y,top)
      panel(facade,x+width/2,r,y,top)
      const identifier=id*537+j+13*i
      const framed=style==='hansen'||style==='hotel'&&j===1||merchant&&!loggia&&j!==0
      if(j!==2||!side.openUpper?.includes(i))sash(body,trim,facade,{x,width,y,h:top-y,id:identifier,frame:house.sash,small:j===0,
        room:hall&&j===0?(i%2===0?5:7):-1,trim:framed?c:undefined})
      if(j===0){
        basement(work,f,x,Math.max(.942,lo-.46),width-.137,c)
        if(hall||merchant)grooves(work,f,tinted,x,width,y,top-y)
      }
      if(style==='hansen'&&j===1&&(i===1||i===2)){
        pediment(trim,facade,x,top+.248,.158,width*.697,.29,c)
        for(const s of sides)raised(trim.stone,c,f,x+s*.596,top+.061,.145,.171,.293,.154,.023)
      }
      if(merchant&&j===1&&!loggia){
        trim.stone.box(c,facade,x,top+.204,.094,width+.64,.128,.362)
        for(const s of sides)trim.stone.box(c,facade,x+s*.789,top+.098,.134,.161,.234,.21)
      }
      if(j===1&&hall)course(trim.stone,c,f,x-width/2-.155,x+width/2+.155,y-.223,[
        [-.133,.047],[-.089,.154],[-.001,.164],[.031,.076]
      ])
      for(const [bay,level,drop] of side.awnings??[]){
        if(i===bay&&j===level)blind(linen,body.iron,facade,x,width+.418,top+.185,drop,identifier)
      }
      low=top
    }
    panel(loggia?shifted(f,0,-1.238):f,l,r,low,roof)
  }
  if(merchant)colonnade(work,f,step,first,roof,c)
  if(hall&&!corner){
    for(let j=0;j<=bays;j++){
      const x=.483+j*(w-.966)/bays
      pilaster(body,trim,f,x,first+.103,roof-.807,0xd3b08e)
    }
  }
  if(hall&&corner)balcony(body,trim,f,w,levels[1][0]-.395,c)
  course(stone,c,f,-.036,w+.034,first,[
    [-.148,-.02],[-.143,.044],[-.09,.104],[-.056,.131],[.032,.149],[.089,.227],[.122,.236],[.146,-.02]
  ])
  if(style==='hotel'||hall){
    body.stone.box(c,f,w*.5,last+.242,.063,w,.073,.131)
    course(trim.stone,c,f,0,w,roof-.713,[[-.079,.024],[-.058,.136],[.023,.166],[.047,.062]])
  }
  cornice(body,f,w,roof-.051,c,true)
  if(!corner){
    const fx=gate!==undefined?u(gate):w*.466
    trim.drain(f,w,fx,id)
    if(w>12)spout(trim,f,w-.121,roof)
    spout(trim,f,.119,roof)
    if(side.lamp!==undefined)dress(f)('oil',side.lamp,3.966,.063,0,1.156)
  }
  return f
}
