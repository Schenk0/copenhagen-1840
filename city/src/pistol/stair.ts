import {along,dist,type Batch,type Frame,type P} from '../geometry'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {axis,deck,depth,plate,pt,rise,run,stair,width} from './plan'

const oak=0x775139,tar=0x463429,rub=0xad8256,red=0x814231
const boards=[0x805733,0x956b44,0x7d5539,0x906543,0xa4764b,0x875b39]
const {l,r,end,balcony,edge,side}=deck
const {head,foot,front,back,count}=stair
const p=axis.pos

// Square-section raking timbers. Vertical cuts meet the newels flush.
function raking(b:Batch,c:number,x:number,h:number,n:number,u:number,y:number,d:number,w:number){
  const a=p(x,h,n-w/2),e=p(x,h,n+w/2),q=p(u,y,n+w/2),g=p(u,y,n-w/2)
  const k=p(x,h+d,n-w/2),m=p(x,h+d,n+w/2),t=p(u,y+d,n+w/2),v=p(u,y+d,n-w/2)
  b.quad(c,a,k,v,g)
  b.quad(c,q,t,m,e)
  b.quad(c,k,m,t,v)
  b.quad(c,a,e,q,g)
  b.quad(c,a,k,m,e)
  b.quad(c,g,v,t,q)
}

function treads({body,trim}:YardWork,y:number){
  const w=front-back,m=(front+back)*.5
  const wood=body.wood,trimWood=trim.wood
  const step=run/count,up=rise/count
  for(let i=0;i<count;i++){
    const u=foot-(i+.5)*step,h=y+(i+.5)*up
    wood.box(boards[i%boards.length],axis,u,h-.034,m,step+.022,.068,w-.094)
    // An open riser shows daylight between the flights. The front
    // nosing is polished where clogs wear through the dark linseed oil.
    trimWood.box(i%3?0xb38b61:0xa97b52,axis,u+step*.5+.011,h-.014,m,.019,.027,w-.196)
  }
  for(const s of sides){
    const n=m+s*(w/2-.055)
    raking(wood,oak,head,y+rise-.232,n,foot,y-.232,.328,.109)
    raking(trimWood,rub,head,y+rise+.092,n,foot,y+.092,.027,.118)
    raking(wood,tar,head,y+rise+.912,n,foot,y+.912,.089,.092)
    rod(trimWood,rub,p(head,y+rise+1.008,n),p(foot,y+1.008,n),.021,6)
    for(let i=1;i<count;i++){
      const u=foot-step*i,v=y+up*i
      trimWood.box(i%4?red:oak,axis,u,v+.514,n,i%4?.043:.067,.829,.049)
    }
    for(const i of [0,count]){
      const x=foot-step*i,b=y+up*i
      wood.box(tar,axis,x,b+.419,n,.135,1.392,.139)
      trimWood.box(rub,axis,x,b+1.087,n,.183,.053,.182)
      trimWood.post(oak,pt(x,n),b+1.112,b+1.171,.082,.041,4)
    }
  }
}

function boardsAt(b:Batch,f:Frame,length:number,width:number,y:number){
  const k=Math.ceil(length/.207)
  for(let i=0;i<k;i++){
    b.box(boards[(i*5+k)%boards.length],f,(i+.5)*length/k,y-.039,width/2,length/k-.004,.078,width)
  }
}

function rail({body,trim}:YardWork,a:P,b:P,y:number){
  const f=along(a,b),w=dist(a,b)
  body.wood.box(red,f,w*.5,y+.909,0,w,.093,.092)
  body.wood.box(tar,f,w*.5,y+.139,0,w,.118,.074)
  body.wood.box(oak,f,w*.5,y-.124,0,w,.203,.151)
  trim.wood.box(rub,f,w*.5,y+.969,0,w,.036,.122)
  const k=Math.ceil(w/.149)
  for(let i=1;i<k;i++){
    const u=i*w/k
    trim.wood.box(i%3?red:0x754330,f,u,y+.531,0,.066,.682,.042)
  }
}

function galleries(work:YardWork,y:number){
  const {body,trim}=work
  const wood=body.wood
  // The slot between handrails is the only skylight in the little stair.
  boardsAt(wood,along(pt(l,edge),pt(r,edge)),r-l,-depth-edge,y)
  boardsAt(wood,along(pt(l,back),pt(head,back)),head-l,edge-back,y)
  boardsAt(wood,along(pt(foot,back),pt(r,back)),r-foot,edge-back,y)
  boardsAt(wood,along(pt(side,0),pt(side,-depth)),depth,r-side,y)
  boardsAt(wood,along(pt(balcony,0),pt(r,0)),r-balcony,end,y)
  rail(work,pt(head,edge+.041),pt(foot,edge+.041),y)
  rail(work,pt(balcony+.052,end-.068),pt(r-.073,end-.068),y)
  rail(work,pt(balcony+.052,.035),pt(balcony+.052,end-.068),y)
  rail(work,pt(r-.073,end-.068),pt(r-.073,0),y)
  if(y===2*rise)rail(work,pt(foot+.016,back),pt(foot+.016,front),y)
  for(const x of [l+.073,head,foot,r-.073]){
    wood.box(oak,axis,x,y-.229,(back-depth)/2,.144,.207,-depth-back)
  }
  for(const x of [balcony+.058,4.27,r-.073]){
    wood.box(oak,axis,x,y-.153,end*.5,.151,.208,end+.223)
    trim.wood.box(tar,axis,x,y-.152,end+.082,.103,.119,.084)
    rod(trim.iron,0x423930,p(x,y-.141,end+.098),p(x,y-.141,end+.15),.023)
    // Short knees keep a clear head over the entrance.
    rod(wood,oak,p(x,y-.654,.026),p(x,y-.199,.882),.091,4)
  }
  for(const x of [head,foot]){
    wood.box(red,axis,x,y+.504,(front+edge)/2,.117,.975,edge-front+.058)
  }
}

function well({body,trim}:YardWork){
  const wood=body.wood
  // The whole stair is timber. Infill the long side against the existing
  // house with overlapping weatherboards, lightened by rain on the laps.
  const length=r-l
  const w=along(pt(l,back),pt(r,back))
  wall(wood,tar,w,0,length,-.03,plate,-.073)
  for(let i=0;i<52;i++){
    const h=plate/52
    trim.wood.quad(i%5?0x936542:0x825a40,p(l,i*h,back+.013),p(l,(i+1)*h,back-.032),
      p(r,(i+1)*h,back-.032),p(r,i*h,back+.013))
  }
  for(const x of [l,head,foot,r]){
    wood.box(oak,axis,x,plate/2,back-.022,.106,plate,.119)
  }
  for(const x of [l,r]){
    const f=along(pt(x,-depth),pt(x,back))
    wall(wood,0x856042,f,0,-depth-back,-.025,plate)
    for(const n of [back+.104,front,edge,-depth-.067]){
      wood.box(tar,axis,x,plate*.5,n,.112,plate,.134)
    }
    for(const h of [.147,rise-.121,2*rise-.121,plate-.124]){
      wood.box(oak,axis,x,h,(back-depth)*.5,.117,.162,-depth-back)
    }
  }
  // Last bay of the outer gallery, squeezed against 288. The lower
  // strip is boarded shut so the side cannot become a second doorway.
  wood.box(tar,axis,(width+r)/2,rise*.5,-depth*.5,r-width,rise,depth)
  for(let i=0;i<4;i++)trim.wood.box(boards[i],axis,width+(i+.5)*(r-width)/4,rise*.5,.023,(r-width)/4-.006,rise,.048)
  for(const h of [.18,1.915,rise-.155])wood.box(oak,axis,(width+r)/2,h,.076,r-width,.137,.087)
  for(const n of [0,-1.476,-3.11,-depth]){
    wood.box(oak,axis,r-.03,(plate+rise)/2,n,.089,plate-rise,.106)
    trim.wood.box(oak,axis,side+.019,(plate+rise)/2,n,.063,plate-rise,.124)
  }
  for(const y of [rise,2*rise]){
    wood.box(tar,axis,r-.044,y-.096,-depth*.5,.122,.179,depth)
    wood.box(red,axis,r-.062,y+.939,-depth*.5,.093,.074,depth)
    for(let i=1;i<25;i++){
      trim.wood.box(red,axis,r-.057,y+.447,-depth*i/25,.047,.914,.046)
    }
  }
  // Narrow roofs protect the outer landing and the treads. The well
  // facing the two rear doors stays open to the sky.
  const roof=body.roof
  const a=plate-.433,b=plate+.167
  roof.quad(0x935039,p(l,a,front+.208),p(l,b,back-.071),p(r,b,back-.071),p(r,a,front+.208),length*.45,.829)
  roof.quad(0x985032,p(balcony-.137,a,end+.149),p(balcony-.137,plate-.284,.008),
    p(r+.036,plate-.284,.008),p(r+.036,a,end+.149),1.277,.726)
  roof.quad(0x955335,p(r+.008,a,-depth),p(side-.003,plate-.067,-depth),
    p(side-.003,plate-.067,0),p(r+.008,a,0),.48,2.411)
  for(const n of [front+.137,back+.027]){
    wood.box(oak,axis,(l+r)/2,n>front?a-.048:b-.097,n,length,.139,.174)
  }
  wood.box(oak,axis,(balcony+r)*.5,a-.04,end+.098,r-balcony+.231,.119,.159)
  for(const x of [balcony+.054,r-.069]){
    wood.box(tar,axis,x,(a+rise)*.5,end-.074,.116,a-rise,.125)
    for(const y of [rise,2*rise])trim.wood.box(oak,axis,x,y+.161,end-.074,.141,.32,.151)
  }
  dress(axis)('lantern',r-.294,2.063,1.02,0,.641)
  rod(trim.iron,0x39322a,p(r-.294,2.384,1.02),p(r-.294,rise-.166,1.02),.013,5)
}

export function staircase(work:YardWork){
  well(work)
  for(let i=0;i<2;i++){
    treads(work,i*rise)
    galleries(work,(i+1)*rise)
  }
}
