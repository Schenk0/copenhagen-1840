import {along,type Frame} from '../geometry'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {pierced,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {axis,depth,gates,point,pos,rise,spring,street,streetWidth} from './plan'
import {ivory,windows} from './room'

const {PI,sin,cos}=Math
const plaster=0xd0a47b,trimColour=0xeee0bf,sashColour=0x65594a
const upper=4.416,eaves=11.464,red=0x9f5139
export const front=shifted(axis,street.l,0)
const backL=-2.033,backR=12.761
const rear=along(point(backR,depth),point(backL,depth))
const bays=[.287,3.279,6.214,9.181,12.142]

// Fine summer blinds are gathered at the head. Some are tied to the
// jambs, others are dropped a handspan further out from the glass.
function linen(work:YardWork,cloth:Textiles,o:Hole,index:number){
  const {x,w,h}=o,y=o.y+h+.137
  const spread=index<2?.467:.211+.079*(index%3)
  const span=w+.183,drape=.116+.037*(index%3)
  const p=axis.pos
  const iron=work.trim.iron
  rod(iron,0x645744,p(x-span*.5-.041,y,.127),p(x+span*.5+.041,y,.127),.018)
  const canvas=index===4?0xe5ca9f:0xf2e5c7
  cloth.patch(canvas,31,9,[span,.361],(u,v)=>{
    const wave=cos(13*PI*u+.638*v)
    return p(x+span*(u-.5),y-.113*v-.021*sin(u*PI)*v-drape*sin(u*PI)*v,
      .127+spread*v+.043*wave*v+.027*sin(u*PI))
  },0,.44)
  for(const s of sides){
    const u=x+s*span*.5
    rod(iron,0x5a4b3b,p(u,y-.403,.086),p(u,y-.106,.127+spread),.012,5)
    cloth.patch(canvas,9,13,[.179,h*.77],(a,v)=>{
      const width=.247-.167*v
      const t=width*(a-.5)+.011*cos(v*PI*3)
      return p(u-s*t,y-.048-v*h*.706-.04*cos(a*PI)-.06*sin(v*PI),
        .104+spread*(1-v)**3+.027*sin(4*PI*a+v))
    },0,.097)
  }
}

function open(work:YardWork,o:Hole,id:number,s:number){
  const {body,trim}=work
  const {x,w,y,h}=o
  const p=axis.pos,l=x-w*.5,r=x+w*.5,n=-.139
  const bar=y+h*.653
  body.stone.box(0xc5ac86,axis,x,y-.057,.006,w+.231,.116,.277)
  glass(body.panes,sashColour,id,p(l,y,n),p(l,y+h,n),p(r,y+h,n),p(r,y,n),id%8,true,s)
  for(const u of [l,r]){
    body.stone.quad(0xd0bf9f,p(u,y,0),p(u,y+h,0),p(u,y+h,n),p(u,y,n))
  }
  body.stone.quad(0xceb894,p(l,y+h,0),p(l,y+h,n),p(r,y+h,n),p(r,y+h,0))
  for(const u of [l+.041,x,r-.041])body.wood.box(sashColour,axis,u,y+h*.5,n+.031,.083,h,.109)
  for(const v of [y+.031,bar,y+h-.031])body.wood.box(sashColour,axis,x,v,n+.031,w,.067,.117)
  const start=x+s*(w*.5-.075)
  const f=along(axis.point(start,n+.086),axis.point(start+s*.566,.72))
  const span=w*.5-.116,bottom=y+.079,top=bar-.042
  body.get('crownGlass').quad(0xc9d1c8,f.pos(0,bottom,0),f.pos(0,top,0),f.pos(span,top,0),f.pos(span,bottom,0),1,3)
  for(const u of [0,span])trim.wood.box(0x816853,f,u,(bottom+top)*.5,0,.043,top-bottom,.051)
  for(let i=0;i<4;i++)trim.wood.box(0x816853,f,span*.5,bottom+(top-bottom)*i/3,0,span,.033,.049)
}

// The three dormers on the early photograph have shallow curved roofs.
function dormer({body,trim}:YardWork,x:number,i:number){
  const y=eaves+.397,w=1.682,cap=y+1.655
  const lead=0x736d5f
  const p=axis.pos
  const at=(u:number,n:number)=>p(x+w*(u-.5),cap+.257*sin(u*PI),n)
  body.wood.box(sashColour,axis,x,y+.829,-.254,w,1.659,.219)
  glass(body.panes,ivory,i,p(x-.555,y+.058,-.122),p(x-.555,cap-.089,-.122),
    p(x+.555,cap-.089,-.122),p(x+.555,y+.058,-.122),-1,true)
  for(const j of [-1,0,1])trim.wood.box(ivory,axis,x+j*.562,y+.811,-.103,.059,1.592,.061)
  for(const v of [y+.054,y+1.048,cap-.074])trim.wood.box(ivory,axis,x,v,-.081,1.137,.057,.046)
  for(let j=0;j<12;j++){
    const u=j/12,v=(j+1)/12
    body.iron.quad(lead,at(u,.077),at(u,-2.841),at(v,-2.841),at(v,.077))
    body.wood.tri(sashColour,p(x,cap-.021,-.131),at(u,-.131),at(v,-.131))
    rod(trim.iron,lead,at(u,.062),at(v,.062),.052)
  }
  for(const s of sides){
    const u=x+s*w*.5
    body.iron.quad(lead,p(u,y,-.149),p(u,cap,-.149),p(u,cap,-2.482),p(u,y,-2.482))
  }
  body.iron.box(lead,axis,x,y,-.226,w+.072,.115,.831)
}

function back(work:YardWork){
  const {body,trim}=work
  const holes:Hole[]=gates.map(g=>({x:backR-g.end,w:g.span,y:0,h:spring+rise}))
  for(let i=0;i<6;i++)holes.push({x:1.291+i*2.445,y:8.442,w:1.127,h:1.904})
  pierced(body.get('render'),rear,backR-backL,0xc3ac88,eaves,holes)
  for(const [i,o] of holes.slice(2).entries()){
    sash(body,trim,rear,{...o,width:o.w,id:7361+i,frame:ivory})
  }
  for(const [a,b] of [[point(backL,depth),point(street.l,0)],[point(street.r,0),point(backR,depth)]]){
    const f=along(a,b)
    wall(body.get('render'),0xb39973,f,0,Math.hypot(a[0]-b[0],a[1]-b[1]),-.098,eaves,-.012)
  }
}

export function upstairs(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  const holes:Hole[]=bays.flatMap(x=>[{x,w:1.393,y:4.84,h:2.254},{x,w:1.298,y:8.262,h:2.034}])
  pierced(body.get('render'),front,streetWidth,plaster,eaves,holes.map(o=>({...o,x:o.x-street.l})),upper)
  for(const [i,o] of holes.entries()){
    if(i===8||i===0)open(work,o,7140+i,i?1:-1)
    else sash(body,trim,axis,{...o,width:o.w,id:7161+i,frame:sashColour,room:i%9})
    if([2,4,5,7].includes(i))linen(work,cloth,o,i+1)
  }
  for(const [i,o] of windows.entries())linen(work,cloth,o,i)
  for(const y of [upper,7.752]){
    course(body.stone,y===upper?trimColour:0xc89971,front,0,streetWidth,y,[
      [-.08,-.016],[-.08,.063],[-.033,.063],[-.016,.12],[.037,.123],[.063,-.021]
    ])
  }
  cornice(body,front,streetWidth,eaves,trimColour,true)
  back(work)
  const stack=pitched(body,[point(street.l,0),point(street.r,0),point(backR,depth),point(backL,depth)],
    eaves,5.111,red,.012)
  stack(.107,0xa2856e,.823)
  stack(.829,0xb88762,.771)
  for(let i=0;i<3;i++)dormer(work,bays[2*i],7211+i)
  for(const u of [street.l+.087,street.r-.099]){
    rod(body.iron,0x867969,pos(u,eaves-.214,-.158),pos(u,.29,-.158),.054,9)
    rod(trim.iron,0x746755,pos(u,.307,-.158),pos(u,.107,-.331),.062,9)
    for(const y of [.42,3.825,5.197,7.84,10.229])trim.iron.box(0x493f32,axis,u,y,.121,.155,.066,.173)
  }
}
