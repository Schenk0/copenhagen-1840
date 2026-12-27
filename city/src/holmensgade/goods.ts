import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import type {YardWork} from '../wing'
import {brass,iron,oak,walnut} from './loom'
import {axis,floor,point,room} from './plan'
import {blue,sea} from './shell'

const flax=0xefe1bf,indigo=0x3c5468,madder=0x984334
const shades=[flax,indigo,0xb68349,0x829181,madder,0x65554d,0xc0ad8e]
const {sin,cos,PI}=Math

// Flat forms, wide at the calf and narrow at the ankle. A band at the
// top, a reinforced heel and a turned foot read even from across the street.
export function stocking(cloth:Textiles,f:Frame,x:number,y:number,n:number,k:number,c:number,border:number){
  const at=(u:number,v:number,foot=false)=>{
    const a=2*PI*u
    const width=foot?.062*Math.sqrt(1-v**6):.061+.023*sin(PI*v*1.35)+.021*(1-v)
    const h=foot?-.729+.056*sin(PI*v)+width*cos(a):-.731*v
    const t=foot?.309*v-.051:width*cos(a)-.013*v
    return f.pos(x+k*t,y+k*h,n+k*width*.237*sin(a))
  }
  cloth.patch(c,12,10,[.289,.769],(u,v)=>at(u,v),2)
  cloth.patch(c,12,9,[.141,.279],(u,v)=>at(u,v,true))
  for(const [v,w] of [[.008,.046],[.071,.019]]){
    cloth.patch(border,14,2,[.339,.033],(a,b)=>{
      const h=v+w*b,r=.065+.023*sin(PI*h*1.35)+.021*(1-h)
      return f.pos(x+k*(r*cos(a*PI*2)-.013*h),y-.731*k*h,n+k*r*.272*sin(a*PI*2))
    })
  }
}

// A loose hank hung over a peg. Vary the length, the cant of the loops,
// and the coloured tie around the lower turn.
function hank(cloth:Textiles,f:Frame,x:number,y:number,n:number,h:number,c:number){
  const tilt=.031*sin(x*67.1)
  cloth.patch(c,7,26,[.324,h*2+.418],(u,v)=>{
    const a=2*PI*u,t=2*PI*v,q=.048+.011*sin(3*t+a)
    const stretch=.5-.5*cos(t)
    return f.pos(x+tilt*stretch+(.093+q*cos(a))*sin(t),y-h*stretch+q*cos(a)*cos(t),n+.014*cos(4*t)+q*sin(a))
  },2)
  cloth.patch(0xc5ac84,10,1,[.472,.053],(u,v)=>{
    const a=u*2*PI
    return f.pos(x+tilt*.73+.143*cos(a),y-h*.738-v*.038,n+.067*sin(a))
  })
}

function fold(cloth:Textiles,f:Frame,x:number,y:number,n:number,w:number,d:number,c:number){
  // Carry the weave round the folded edge. The two sides close back on
  // the lower layer without stretching the stripe into a radial pattern.
  const at=(u:number,v:number,t=1)=>{
    const r=.034-.008*(2*u-1)**4
    const length=d-.061,fold=Math.min(1,Math.max(0,(v-.375)*4))
    const height=r*cos(fold*PI)
    const along=n+length*(.5-Math.max(0,Math.abs(2*v-1)-.25)/.75)
    const twist=.014*cos(7*y+4*x)
    return f.pos(x+(u-.5)*w+twist*v,y+height*t+.004*sin(11*u+16*x+5*v),
      along+r*sin(fold*PI)+twist*u+.007*cos(12*u+4*y))
  }
  cloth.patch(c,7,8,[w,2*d+.086],(u,v)=>at(u,v),c===flax||c===indigo?2:0)
  for(const s of [0,1])cloth.patch(c,1,8,[.029,2*d],(u,v)=>at(s,v,u))
}

function display({body,trim}:YardWork,cloth:Textiles){
  const x=4.832,w=4.046
  body.wood.box(walnut,axis,x,floor+.361,-.579,w,.722,.427)
  body.wood.box(0x9d6943,axis,x,floor+.732,-.585,w+.054,.041,.473)
  const inside=along(point(x,.792),point(x-1,.792))
  for(let i=0;i<6;i++){
    const u=x+(i-2.5)*.665
    raised(trim.wood,0x855539,inside,x-u,floor+.391,0,.61,.535,.029,.012)
    raised(trim.wood,walnut,inside,x-u,floor+.391,.026,.495,.426,.022,.011)
    trim.iron.box(brass,inside,x-u+.196,floor+.581,.051,.035,.064,.021)
    const high=i%3+1
    for(let j=0;j<high;j++)fold(cloth,axis,u,floor+.788+j*.07,-.576,.392,.304,shades[(i+2*j)%7])
  }
  const rail=2.261
  for(const s of sides){
    rod(trim.iron,brass,axis.pos(6.094+s*.824,rail,-.281),axis.pos(6.094+s*.824,rail,-.565),.021,8)
  }
  rod(trim.iron,brass,axis.pos(5.193,rail,-.534),axis.pos(6.994,rail,-.534),.014,9)
  for(let i=0;i<4;i++){
    const x=5.393+.403*i,k=i%2?.903:1.027
    const y=rail-.105
    rod(trim.iron,iron,axis.pos(x,rail,-.534),axis.pos(x,y-.04,-.534),.009,6)
    trim.wood.box(oak,axis,x,y,-.534,.176,.045,.023)
    stocking(cloth,axis,x,y,-.534,k,[flax,madder,flax,indigo][i],i%2?flax:indigo)
  }
}

function shelves(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  const side=along(point(room.right,4.611),point(room.right,1.732))
  const w=2.879
  body.wood.box(walnut,side,w*.5,floor+1.191,.125,w,2.382,.095)
  for(let i=0;i<=4;i++){
    body.wood.box(oak,side,.035+i*.702,floor+1.202,.356,.072,2.404,.521)
  }
  for(const h of [.112,.618,1.044,1.472,1.9,2.348]){
    body.wood.box(oak,side,w*.5,floor+h,.362,w,.047,.551)
    trim.wood.box(0x9c6a42,side,w*.5,floor+h-.032,.621,w+.03,.031,.042)
  }
  body.wood.box(walnut,side,w*.5,floor+2.401,.333,w+.037,.101,.641)
  for(let i=0;i<4;i++){
    const x=.386+.702*i
    for(let j=0;j<4;j++){
      const y=floor+.17+j*.5
      if(j===0){
        raised(trim.wood,blue,side,x,y+.191,.595,.605,.431,.039,.014)
        raised(trim.wood,sea,side,x,y+.191,.627,.496,.317,.027,.014)
        continue
      }
      const shelf=floor+[0,.618,1.044,1.472][j]
      if((j+2*i)%3===1){
        const dye=i===1?walnut:0x9c663c
        body.wood.box(dye,side,x,shelf+.158,.388,.545,.264,.378)
        trim.wood.box(oak,side,x,shelf+.293,.388,.565,.025,.392)
        trim.iron.box(brass,side,x,shelf+.173,.582,.084,.103,.015)
      }else{
        const layers=2+(i*3+j)%4
        for(let l=0;l<layers;l++)fold(cloth,side,x+.024*sin(l+i),shelf+.059+.071*l,.398,.491,.354,shades[(l+5*i+j)%7])
      }
    }
    for(let k=0;k<4;k++){
      const q=side.point(x+(k-1.5)*.136,.459),t=floor+1.923
      const h=.228+.073*sin(11*i+5*k)
      for(const v of [0,h])trim.wood.post(oak,q,t+v,t+v+.019,.063,.063,9)
      body.wood.post(shades[(i*4+k)%7],q,t+.019,t+h,.051,.056,11)
    }
  }
}

function table(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  const x=4.911,d=6.107,y=floor+.834,w=3.884
  body.wood.box(walnut,axis,x,y-.115,-d,w,.14,.695)
  for(let i=-1;i<=1;i++)body.wood.box(i===0?oak:0x92603e,axis,x,y-.031,-d+.26*i,w+.04,.063,.256)
  for(const u of [3.123,4.93,6.7])for(const s of sides){
    const p=point(u,d+s*.295)
    body.wood.post(walnut,p,floor,y-.042,.036,.059,10)
    trim.wood.post(oak,p,y-.275,y-.229,.069,.069,11)
    trim.wood.post(0x875531,p,floor+.082,floor+.121,.058,.063,11)
  }
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.748
    raised(trim.wood,0x955c37,axis,u,y-.121,-d+.332,.659,.112,.038,.009)
    rod(trim.iron,brass,axis.pos(u,y-.124,-d+.369),axis.pos(u,y-.124,-d+.419),.021,9)
  }
  for(const i of [0,1,2,3])fold(cloth,axis,3.396+.012*i,y+.035+.07*i,-d,.578,.412,shades[i])
  // The brass-tipped measure lies behind the flat knitted work.
  const z=.034-d
  trim.wood.box(0xc69354,axis,4.675,y+.015,z,.726,.021,.036)
  for(let i=-12;i<=12;i++)trim.iron.box(0x4c3928,axis,4.675+i*.027,y+.026,z,.003,.004,i%3?.012:.028)
  for(const s of sides)trim.iron.box(brass,axis,4.675+.367*s,y+.015,z,.023,.022,.041)
  for(let i=0;i<2;i++){
    const col=i?flax:indigo
    cloth.patch(col,8,18,[.452,.957],(u,v)=>{
      const z=v*.982
      return axis.pos(5.647+i*.496+(u-.5)*(.396+.074*cos(3*v)),y+.017-Math.max(0,z-.579)+.013*sin(12*u+4*v),-d-.174+Math.min(z,.571)+.036*Math.sin(Math.max(0,z-.52)*7))
    },2,.36)
  }
  const high=floor+2.204
  body.wood.box(oak,axis,x,high,-room.back+.128,w-.096,.124,.103)
  for(let i=0;i<8;i++){
    const u=x+(i-3.5)*.459
    rod(trim.wood,walnut,axis.pos(u,high,-room.back+.141),axis.pos(u,high+.047,-room.back+.385),.022,7)
    if(i===1||i===6)continue
    hank(cloth,axis,u,high+.01,-room.back+.331,.723+.097*sin(13*i),shades[(4+i)%7])
  }
}

function dryingRack({body,trim}:YardWork,cloth:Textiles){
  const west=along(point(room.left,3.074),point(room.left,5.271))
  for(const u of [.071,2.119]){
    body.wood.box(walnut,west,u,floor+.908,.224,.081,1.816,.113)
    body.wood.box(oak,west,u,floor+.046,.232,.124,.092,.441)
  }
  for(const h of [.887,1.751]){
    body.wood.box(oak,west,1.086,floor+h,.221,2.176,.067,.086)
    for(let i=0;i<6;i++){
      const u=.171+.364*i
      rod(trim.wood,walnut,west.pos(u,floor+h,.219),west.pos(u,floor+h+.009,.45),.013,6)
      hank(cloth,west,u,floor+h-.023,.387,.544+.141*cos(6.03*h+i*2.15),shades[(i+(h>1?2:0))%7])
    }
  }
}

export function goods(work:YardWork,cloth:Textiles){
  display(work,cloth)
  shelves(work,cloth)
  table(work,cloth)
  dryingRack(work,cloth)
}
