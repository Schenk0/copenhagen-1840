import type {Frame} from '../geometry'
import type {YardWork} from '../wing'
import {archFace,bead,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {casement,pierced,lunette,type Hole} from '../palace/masonry'
import {cream,limestone,ochre,plinth,string} from './arcade'
import {outer,inner,span,step,count,pier,length} from './rankPlan'
import {eave} from './mansard'

const grey=0x9f907c
const {cos,PI}=Math

function valance(w:YardWork,f:Frame,o:Hole){
  const half=o.w*.5+.348,y=o.y+o.h+.328
  const p=archFace(f,o.x,y,half,.502)
  for(let i=0;i<16;i++){
    const a=PI*i/16,b=PI*(i+1)/16
    w.body.stone.quad(ochre,p(a,0,.076),p(b,0,.076),
      f.pos(o.x+half*cos(b),y,.076),f.pos(o.x+half*cos(a),y,.076))
  }
  bead(w.body.stone,limestone,p,.004,-.03,.185,16)
  bead(w.trim.stone,cream,p,.052,.149,.106,20)
  course(w.trim.stone,limestone,f,o.x-half-.183,o.x+half+.183,y,[
    [-.117,.002],[-.103,.122],[-.021,.239],[.042,.277],[.093,.261],[.093,.037]
  ])
}

export function eaves(w:YardWork,f:Frame,width:number,h:number){
  course(w.body.stone,limestone,f,-.271,width+.271,h,[
    [-.61,-.028],[-.585,.067],[-.529,.103],[-.407,.113],[-.263,.236],[-.22,.296],[-.158,.391],[.02,.398],[.047,-.282]
  ])
  course(w.trim.stone,ochre,f,-.084,width+.084,h,[
    [-.704,-.012],[-.704,.051],[-.643,.119],[-.594,.137],[-.556,-.012]
  ])
  rod(w.body.iron,0x776a53,f.pos(-.289,h-.066,.392),f.pos(width+.289,h-.066,.392),.071,8)
}

export function rainPipe(w:YardWork,f:Frame,x:number,high:number,n=.26){
  const at=f.pos
  const lead=0x645b4e
  rod(w.body.iron,lead,at(x,.34,n),at(x,high-.629,n),.066,8)
  rod(w.trim.iron,lead,at(x,.34,n),at(x,.112,n+.201),.078,9)
  w.body.iron.box(lead,f,x,high-.646,n,.279,.412,.311)
  rod(w.body.iron,lead,at(x,high-.687,n),at(x,high-.14,.393),.092,7)
  const steps=Math.ceil(high/2.661)
  for(let i=0;i<steps;i++){
    const h=.71+(high-1.11)*i/steps
    w.trim.iron.box(0x48433a,f,x,h,n*.53,.214,.06,n*1.135)
    rod(w.trim.iron,0x96826a,at(x,h-.043,n),at(x,h+.056,n),.086,9)
  }
}

export function bayFrame(w:YardWork,f:Frame,x:number,width:number,low:number,high:number,c=cream){
  const {body,trim}=w
  const h=high-low,a=width*.5
  for(const s of sides){
    body.stone.box(c,f,x+a*s,low+h*.5,.014,.286,h,.127)
    trim.stone.box(grey,f,x+(a-.149)*s,low+h*.5,.013,.022,h,.051)
  }
  body.stone.box(c,f,x,high-.211,.031,width,.424,.093)
  trim.stone.box(grey,f,x,high-.447,.01,width-.275,.038,.045)
}

export function upper(w:YardWork,f:Frame,seed:number,hall:boolean){
  const holes=Array.from({length:count},(_,i)=>({x:pier*.5+(i+.5)*step,y:7.407,w:2.021,h:3.231}))
  pierced(w.body.stone,f,length,cream,eave,holes,string-.176)
  for(const [i,o] of holes.entries()){
    casement(w,f,o,seed+i,'plain',0xf3edda,hall&&i>0&&i<12)
    valance(w,f,o)
    bayFrame(w,f,o.x,step-.942,6.426,eave)
    w.trim.stone.box(ochre,f,o.x,7.115,.096,2.77,.16,.241)
    w.body.stone.box(cream,f,o.x,6.756,.022,step-.947,.523,.104)
  }
  for(const j of [0,3,7,10,13]){
    const x=pier*.5+j*step+(j===0?-.44:j===13?.44:.068)
    w.body.stone.box(ochre,f,x,9.562,.026,.356,eave-string,.193)
    if(j&&j<count)rainPipe(w,f,x+.099,eave)
  }
  eaves(w,f,length,eave)
  course(w.body.stone,ochre,f,0,length,7.052,[[-.033,.042],[-.027,.149],[.071,.149],[.102,-.019]])
}

function gate(w:YardWork,f:Frame,x:number,height:number){
  const half=1.647
  w.body.wood.box(0x34302a,f,x,height*.5,.072,2*half,height,.157)
  for(const s of sides){
    w.body.stone.box(limestone,f,x+s*(half+.129),height*.5,.101,.264,height+.067,.254)
    const p=(u:number,h:number)=>f.pos(x+s*u,h,.205)
    for(let i=0;i<31;i++){
      const h=i*.182-1.677
      const a=Math.max(0,half+h-height+.174),b=Math.min(half,half+h)
      if(b<=a)continue
      w.trim.wood.quad(i%3===0?0x5d635a:0x606a5e,p(a,h+half-a),p(b,h+half-b),
        p(b,h+half-b+.163),p(a,h+half-a+.163))
    }
    for(const y of [.329,height*.5,height-.297]){
      raised(w.trim.iron,0x39362f,f,x+s*(half-.346),y,.216,.728,.119,.047,.015)
      w.trim.iron.box(0x332e2a,f,x+s*half,y,.243,.094,.267,.068)
    }
  }
  w.trim.wood.box(0x434839,f,x,height*.5,.23,.106,height,.084)
  lunette(w,f,{x,y:height,w:2*half,h:1.324},x+1740,cream)
}

export function backing(w:YardWork,f:Frame,seed:number){
  const wallBase=w.body.stone
  const windows=Array.from({length:count},(_,i)=>({x:pier*.5+(i+.5)*step,y:1.661,w:1.926,h:2.847}))
  for(const [i,o] of windows.entries()){
    const l=o.x-step*.5,r=l+step
    if(i===0||i===count-1)continue
    if(i===6){
      wall(wallBase,ochre,f,l,o.x-1.647,0,3.636)
      wall(wallBase,ochre,f,o.x+1.647,r,0,3.636)
      wall(wallBase,cream,f,l,o.x-1.647,3.636,6.277)
      wall(wallBase,cream,f,o.x+1.647,r,3.636,6.277)
      wall(wallBase,cream,f,o.x-1.647,o.x+1.647,4.96,6.277)
      for(const s of sides){
        w.body.stone.box(limestone,f,o.x+s*1.77,1.836,.094,.27,3.68,.243)
        w.body.stone.box(ochre,f,o.x+s*1.75,1.833,-.363,.212,3.672,.728)
      }
      w.body.stone.box(limestone,f,o.x,3.623,-.256,3.381,.152,.937)
      lunette(w,f,{x:o.x,y:3.636,w:3.294,h:1.324},seed,cream,true)
      continue
    }
    const a=o.x-o.w*.5,b=o.x+o.w*.5
    wall(wallBase,ochre,f,l,r,0,o.y)
    wall(wallBase,cream,f,l,a,o.y,6.24)
    wall(wallBase,cream,f,b,r,o.y,6.24)
    wall(wallBase,cream,f,a,b,o.y+o.h,6.24)
    casement(w,f,o,seed+i,'plain',0xe8e0cd,true)
    w.body.stone.box(plinth,f,o.x,.329,.037,step,.686,.114)
  }
}

export function backstreet(w:YardWork,f:Frame,seed:number,hall:boolean){
  const lows:Hole[]=[],upper:Hole[]=[]
  for(let i=0;i<count;i++){
    const x=pier*.5+(i+.5)*step
    if(i!==6)lows.push({x,y:1.682,w:1.885,h:2.971})
    upper.push({x,y:7.65,w:1.987,h:3.094})
  }
  pierced(w.body.stone,f,length,cream,eave,[...upper,...lows,{x:length*.5,y:3.918,w:3.294,h:1.324}])
  for(const [i,o] of [...lows,...upper].entries()){
    casement(w,f,o,seed+i,'plain',0xe8e0cd,(hall||o.y<5)&&Math.abs(o.x-length*.5)<step*5.5)
    if(o.y>5)valance(w,f,o)
    else bayFrame(w,f,o.x,step-1.086,.81,5.492)
  }
  gate(w,f,length*.5,3.918)
  for(const o of upper)bayFrame(w,f,o.x,step-1.086,6.862,eave)
  course(w.body.stone,limestone,f,0,length,string,[
    [-.731,.016],[-.616,.091],[-.558,.119],[-.406,.113],[-.357,-.016]
  ])
  for(const s of sides){
    const l=length*.5+2.231*s,r=length*.5+span*.5*s
    w.body.stone.box(ochre,f,(l+r)*.5,.57,.047,Math.abs(r-l),1.242,.176)
    for(const j of [1.5,4.5])rainPipe(w,f,length*.5+j*s*step,eave)
  }
  eaves(w,f,length,eave)
}

export function returnWall(w:YardWork,f:Frame,t:number){
  const width=outer-inner
  wall(w.body.stone,cream,f,0,width,6.141,eave)
  bayFrame(w,f,width*.5,width-2.117,7.392,eave-.651)
  const u=t>0?12:0
  wall(w.body.stone,cream,f,u,u+width-12,-.087,6.141)
  eaves(w,f,width,eave)
}
