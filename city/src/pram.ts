import { along,dist, type Frame } from './geometry'
import { Work, arch, archFace, bead, cornice, plankDoor, sash, sides, wall } from './mason'
import { buildWing, type Exterior, type YardWork } from './wing'
import { compound,quayGate,stores } from './quayPlan'
import { boundary,obstacle } from './precinct'
import { dress } from './models'
import { dormer,pitched } from './pitched'
import { course, raised,rod } from './moulding'
import { hang } from './archway'
import { resident } from './crowd'

const render=0xd7ac79
const bright=0xe6d9bb
const sashPaint=0xefe8d8
const steps=0x928372
const frame=0x63513d
const pipe=0x615344
const roof=0x674338

function roundedAnnex({body,trim}:YardWork){
  const [a,b,c]=compound.annex
  const w=dist(a,b),depth=dist(b,c)
  const f=along(a,b)
  const p=f.pos
  const mid=(t:number,d:number,r=0)=>{
    const u=w-(w+.219+r)*Math.cos(t)
    return p(u,3.319+(2.829+r)*Math.sin(t),-d)
  }
  const b0=body.get('render')
  // An almost quadrant-shaped lean-to, with the circular upper light in
  // Neubourg. Juul’s earlier version has a rectangular light here.
  const length=depth+.346
  for(let i=0;i<32;i++){
    const t=i*Math.PI/64,r=(i+1)*Math.PI/64
    for(const d of [0,depth]){
      b0.tri(render,p(w,3.306,-d),mid(t,d),mid(r,d))
      trim.wood.quad(frame,mid(t,d-.027),mid(r,d-.027),mid(r,d-.027,.082),mid(t,d-.027,.082))
    }
    const a=mid(t,-.261,.09),b=mid(r,-.261,.09),c=mid(r,length-.261,.09),e=mid(t,length-.261,.09)
    body.roof.tri(roof,a,b,c,[0,i*.074],[0,i*.074+.074],[length*.489,i*.074+.074])
    body.roof.tri(roof,a,c,e,[0,i*.074],[length*.489,i*.074+.074],[length*.489,i*.074])
    rod(body.wood,frame,a,b,.059)
  }
  wall(b0,render,f,0,w,.289,3.333)
  wall(b0,render,f,0,w,.289,3.333,-depth)
  const end=along(b,c)
  wall(b0,render,end,0,depth,.287,3.364)
  body.stone.box(steps,f,w*.5,.135,-depth*.5,w+.077,.39,depth+.07)
  body.wood.box(frame,end,depth*.5,3.284,.097,depth+.633,.141,.223)
  for(const u of [1.71,3.801]){
    body.wood.box(0x33291f,end,u,1.957,.056,.55,.872,.147)
    for(let i=0;i<3;i++)trim.iron.box(0x443823,end,u+(i-1)*.142,1.957,.137,.026,.909,.033)
  }
  const x=1.154
  const circle=archFace(f,x,3.842,.422,.422)
  for(const y of [0,Math.PI]){
    const arc=(t:number,d:number,v:number)=>circle(t+y,d,v)
    for(let i=0;i<18;i++)body.wood.tri(0x382d24,p(x,3.842,.049),arc(i*Math.PI/18,0,.049),arc((i+1)*Math.PI/18,0,.049))
    bead(body.wood,sashPaint,arc,-.044,.027,.093)
    bead(trim.wood,bright,arc,.047,.021,.051)
  }
  body.wood.box(sashPaint,f,x,3.842,.092,.872,.04,.063)
  body.wood.box(sashPaint,f,x,3.842,.092,.04,.872,.063)
  plankDoor(body,f,x,1.02,.207,2.088,0x645340)
  body.stone.box(steps,f,x,.104,.255,1.39,.222,.581)
  const set=dress(f)
  set('broom',x-.77,.0,.22,.11,.921,-.073,-.147)
  set('pail',x+.693,.0,.457,1.646)
}

function stoop({body,trim}:YardWork,f:Frame,x:number){
  const pos=(u:number,y:number,d:number)=>f.pos(x+u,y,d)
  const top=1.433
  const r=.596,cy=3.167
  const arc=archFace(f,x,cy,r,.461)
  // Recessed paired leaves under a shallow elliptical arch.
  for(let i=0;i<24;i++){
    const a=arc(i*Math.PI/24,0,.027),b=arc((i+1)*Math.PI/24,0,.027)
    body.wood.tri(0x37291d,pos(0,cy,.027),a,b)
    if(i%4===0)rod(trim.wood,frame,pos(0,cy,.058),arc(i*Math.PI/24,0,.058),.018)
  }
  arch(body.stone,bright,arc,0,.143,.017,.155,11,1)
  bead(trim.wood,0x584430,arc,-.061,.012,.06)
  bead(trim.stone,0xb79b77,arc,.058,.146,.041)
  body.wood.box(0x352617,f,x,(top+cy)/2,.049,r*2,cy-top,.089)
  for(const s of sides){
    const u=x+s*r*.5
    body.wood.box(0x503b29,f,u,(top+cy)/2,.073,r-.011,cy-top,.077)
    for(const [a,b] of [[.055,.542],[.624,1.678]]){
      const h=top+(a+b)*.5
      raised(body.wood,0x463222,f,u,h,.11,.453,b-a,.036,.023)
      raised(trim.wood,0x5c4331,f,u,h,.141,.372,b-a-.086,.034,.023)
    }
    body.stone.box(bright,f,x+s*(r+.069),(top+cy)/2,.069,.147,cy-top,.201)
    trim.stone.box(0xb59979,f,x+s*(r+.077),(top+cy)/2,.176,.041,cy-top,.043)
    body.stone.box(bright,f,x+s*(r+.075),cy-.063,.156,.284,.121,.189)
  }
  body.stone.box(steps,f,x,top*.5,.561,1.743,top,1.057)
  const count=8
  for(let i=1;i<=count;i++){
    const y=top*(count+1-i)/(count+1)
    const v=.958+i*.243
    const width=1.652+.041*i
    body.stone.box(i%2?steps:0xa69682,f,x,y/2,v,width,y,.286)
    trim.stone.box(0xaa9e8d,f,x,y-.033,v+.14,width+.022,.071,.047)
  }
  for(const s of sides){
    const a=s*.839
    for(const [n,y] of [[.464,top],[1.098,top],[1.995,.801],[2.918,.188]]){
      rod(trim.iron,pipe,pos(a,y-.089,n),pos(a,y+.734,n),.025)
      rod(trim.iron,pipe,pos(a,y+.706,n),pos(a,y+.796,n),.042)
    }
    rod(body.iron,pipe,pos(a,top+.73,.062),pos(a,top+.73,1.064),.031)
    rod(body.iron,pipe,pos(a,top+.73,1.064),pos(a,.849,3.035),.031)
  }
  dress(f)('latch',x-.071,top+.828,.153)
  dress(f)('knocker',x+.309,top+1.236,.161,0,.87)
  obstacle(f,x,1.571,1.861,3.143)
}

export function bargeOffice(w:YardWork){
  const {body,trim}=w
  const {office}=compound
  const p=along(office[0],office[1])
  const width=dist(office[0],office[1])
  const b=body.get('render')
  const h=7.894
  for(const face of [0,2,3]){
    const a=office[face],d=office[(face+1)%4]
    const f=along(a,d),l=dist(a,d)
    const count=face===3?2:5
    const spacing=l/count
    let low=-.048
    for(const [level,[bottom,top]] of [[.236,1.233],[2.031,3.73],[5.193,7.208]].entries()){
      const batch=level?b:body.stone
      const colour=level?render:0xaf9270
      wall(batch,colour,f,0,l,low,bottom)
      let x=0
      for(let i=0;i<count;i++){
        const u=(i+.5)*spacing
        if(!face&&i===3&&level<2||face===2&&i>1&&level<2)continue
        const dx=level?.618:.542
        wall(batch,colour,f,x,u-dx,bottom,top)
        sash(body,trim,f,{x:u,y:bottom,width:dx*2,h:top-bottom,frame:level?sashPaint:0xc9beac,room:level===1?2:-1,id:719+face*13+2*i+level})
        x=u+dx
      }
      wall(batch,colour,f,x,l,bottom,top)
      low=top
    }
    wall(b,render,f,0,l,low,h)
    course(body.stone,0xc7ab85,f,0,l,1.571,[[-.064,-.02],[-.064,.074],[.031,.118],[.069,-.01]])
    course(body.stone,bright,f,0,l,4.407,[[-.061,-.012],[-.061,.048],[.041,.103],[.058,-.017]])
    cornice(body,f,l,h-.054,bright)
  }
  const end=along(office[1],office[2])
  wall(b,render,end,0,5.35,-.054,h)
  cornice(body,end,5.35,h-.06,bright)
  stoop(w,p,width*.7)
  const stack=pitched(body,office,h,3.461,roof,.435)
  stack(.516,0x9d7152,.681)
  for(const u of [.31,.69])dormer(body,p,width*u,h,-.416,163+Math.floor(u*51),true,roof)
  dormer(body,along(office[3],office[0]),2.685,h,-.404,93,true,roof)
  for(const s of sides){
    const x=s>0?width-.143:.162
    rod(trim.iron,pipe,p.pos(x,.288,.121),p.pos(x,h-.202,.121),.047)
    rod(trim.iron,pipe,p.pos(x,h-.205,.121),p.pos(x,h-.112,.344),.065)
  }
  roundedAnnex(w)
}

export function inspectionYard(w:YardWork){
  const {body,trim}=w
  const oak=0x6a4832
  const tile=0x8c4a34
  const face:Exterior={family:'straw',colour:0xb8a37f,bays:12,rows:[[1.109,2.985]],sash:0xbdb9a4,door:[1,9],wood:0x465043,
    shutter:[0,2,7,10]}
  buildWing(w,stores,{front:face,back:{...face,door:[2,8],shutter:[1,10]},entry:{spring:2.888,rise:.696},
    roof:{tile,high:4.052,rise:2.489,hip:.081,stacks:[.279,.822]}},1661)
  for(const [i,p] of [compound.cross,compound.watch].entries()){
    buildWing(w,{p},{front:{...face,bays:i?2:1,closed:!i,shutter:[],door:[0]},
      end:{...face,colour:0xba966e,bays:i?2:3,shutter:[],door:[]},back:{...face,bays:i?2:1,shutter:[]},
      roof:{tile,high:3.379+i*.568,rise:i?2.36:1.817,hip:.49}},1734+i*31)
  }
  boundary(body,compound.wall,1.818)
  for(const p of [compound.gateE,compound.gateW])boundary(body,p,2.391)
  const f=quayGate
  for(const u of [0,3.49]){
    body.stone.box(0xb19d83,f,u,1.31,0,.486,2.62,.478)
    body.stone.box(bright,f,u,2.594,0,.568,.181,.567)
    body.stone.box(0xaf9678,f,u,2.748,0,.655,.13,.656)
  }
  // The gates and loose goods are staged. Vragerbro was an open
  // inspection area rather than the deep warehouse suggested by the lot.
  hang(trim,along(f.point(3.49,0),f.point(0,0)),1.747,3.07,2.282,-.064,1.637,oak)
  const front=along(stores.p[0],stores.p[1])
  const back=along(stores.p[3],stores.p[2])
  const g=along(stores.p[2],stores.p[3])
  const set=dress(g)
  dress(front)('oil',10.807,3.144,.053)
  dress(g)('oil',18.614,3.05,.053)
  for(const [i,u]of [1.314,2.19,3.141,10.02,10.836,20.07,20.981,25.81,26.795].entries()){
    const n=i%3?.621:1.35
    set('cask',u,.0,n,i*3.13,i%3===0?1.092:.917,0,0,i%3===0?0xc2b59b:0xf2eee2)
    if(i%3===0)set('sack',u,.946,n,i*2.174,.939)
    obstacle(g,u,n,.689,.711)
  }
  set('table',7.358,0,1.611,.025,1.27)
  obstacle(g,7.358,1.611,1.452,.847)
  set('balance',7.104,1.013,1.571,-.277,1.013)
  set('sack',7.698,1.013,1.619,.167,.681)
  set('case',6.184,0,1.389,.613,.851)
  set('ladder',22.91,0,.62,.019,1.598)
  set('tub',26.03,0,1.86,.283)
  set('pail',26.89,0,1.36,-.472)
  resident(g.point(7.716,.683),Math.atan2(g.dz,-g.dx)-.32,1,'tend')
  resident(g.point(6.994,2.589),Math.atan2(-g.dz,g.dx)-.086,3,'talk')
  resident(back.point(24.46,-5.985),Math.atan2(g.dx,g.dz),4,'watch')
}
