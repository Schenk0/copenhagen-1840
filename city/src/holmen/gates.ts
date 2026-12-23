import {frame, type Frame} from '../geometry'
import {arch, archFace, bead, shifted, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {outline, sphere, turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {overheadGate} from '../world'
import {type Gate, panels, type Screen, screens} from './plan'
import {ash, bronze, cream, gilding, iron, lime, oak, pearl, quoins, reveal, sandstone, shadow} from './stonework'

const {PI, cos, sqrt}=Math
const parapet=3.539
const grille=0x32362f

function urn({body,trim}:YardWork,f:Frame,x:number){
  const y=parapet+.157
  turnings(body.stone,sandstone,f,x,0,[
    [y,.239],[y+.088,.25],[y+.13,.118],[y+.225,.094],[y+.281,.164],[y+.341,.172],
    [y+.503,.252],[y+.61,.234],[y+.627,.293],[y+.696,.268],[y+.766,.102],[y+.864,.048]
  ],10)
  sphere(trim.stone,cream,f,x,y+.906,0,.069)
}

function leaf({body,trim}:YardWork,g:Frame,gate:Gate,sign:number,top:number){
  const solid=gate.kind==='crest'
  const w=gate.w*.48
  const p=g.point(sign*gate.w*.491,-.237)
  const f=frame(p,-g.dz,g.dx)
  const main=solid?body.wood:body.iron,c=solid?0x49453b:grille
  for(const x of [.041,w])main.box(c,f,x,top*.51,0,.073,top-.084,.074)
  for(const t of [.094,top*.532,top-.056])main.box(c,f,w*.51,t,0,w,.063,.071)
  const count=Math.ceil(w/.142)
  if(solid){
    main.box(0x30291f,f,w*.5,top*.5,0,w-.048,top-.164,.068)
    for(let i=0;i<17;i++){
      const lo=.103+i*(top-.232)/17,hi=lo+(top-.278)/17
      const slope=(x:number)=>.54*(x-.5)
      const board=(x:number,y:number,n:number)=>f.pos(.047+x*(w-.094),Math.min(top-.095,Math.max(.133,y+slope(x))),n)
      for(const s of sides)trim.wood.quad(i%3===0?0x665445:0x594d3b,board(0,lo,.039*s),board(0,hi,.039*s),board(1,hi,.039*s),board(1,lo,.039*s))
    }
    for(const t of [.443,top-.367])trim.iron.box(grille,f,.263,t,0,.512,.073,.105)
  }else{
    for(let j=1;j<count;j++){
      const u=j*w/count
      body.iron.box(grille,f,u,top*.51,0,.029,top-.142,.032)
      for(const y of [.512,top-.443]){
        trim.iron.post(lead,f.point(u,0),y-.064,y+.022,.026,.072,4)
        trim.iron.post(grille,f.point(u,0),y+.022,y+.119,.072,.022,4)
      }
    }
    for(const y of [.352,.566,top-.51,top-.285])trim.iron.box(grille,f,w*.51,y,0,w,.034,.052)
  }
  for(const h of [.322,top-.314]){
    trim.iron.post(bronze,p,h,h+.198,.061)
    trim.iron.box(grille,f,-.049,h+.094,0,.218,.088,.081)
  }
}

const lead=0x43463e

function cartouche({body,trim}:YardWork,f:Frame,y:number,major:boolean){
  const h=major?.421:.326
  const metal=major?gilding:sandstone
  const z=major?.533:.487
  sphere(body.stone,sandstone,f,0,y,.126,.468,12,h+.082)
  raised(body.stone,major?0x565956:lime,f,0,y,z-.106,.569,h*1.478,.137,.063)
  for(const s of sides){
    rod(body.stone,cream,f.pos(s*.358,y+h*.763,z),f.pos(s*.282,y-h*.592,z),.063)
    rod(body.stone,cream,f.pos(s*.282,y-h*.592,z),f.pos(0,y-h,z),.057)
    for(const t of [-1,1]){
      const x=s*(.516+t*.018)
      outline(trim.stone,cream,f,x,y+h*t*.618,z-.167,.103,.101,.034,10)
    }
    rod(trim.stone,sandstone,f.pos(s*.533,y+h*.63,z-.139),f.pos(s*.476,y-h*.541,z-.139),.057)
    rod(trim.iron,metal,f.pos(0,y+h+.083,z),f.pos(s*.244,y+h-.035,z),.026)
    sphere(trim.iron,metal,f,s*.261,y+h-.031,z,.056)
  }
  for(const d of [-1,0,1]){
    rod(trim.iron,metal,f.pos(.128*d,y+h*.751,z),f.pos(.234*d,y+h+.098,z),.021)
    sphere(trim.iron,metal,f,.229*d,y+h+.094,z,.039)
  }
  rod(trim.iron,metal,f.pos(-.271,y+.04,z+.05),f.pos(.277,y+.04,z+.05),.033)
  rod(trim.iron,metal,f.pos(0,y+h*.59,z+.05),f.pos(0,y-h*.73,z+.05),.036)
}

function pediment(work:YardWork,f:Frame,w:number,y:number,coach:boolean){
  const {body,trim}=work
  const peak=coach?.967:.739
  const l=w*.5+.644
  const p=f.pos
  body.stone.box(lime,f,0,y-.229,-.142,l*2,.504,.923)
  course(body.stone,sandstone,f,-l-.074,l+.074,y,[[-.215,.284],[-.144,.347],[-.124,.379],[-.068,.428],[.033,.431],[.033,-.459]])
  if(coach){
    body.stone.tri(pearl,p(-l,y,.023),p(0,y+peak,.023),p(l,y,.023))
    body.stone.tri(pearl,p(-l,y,-.643),p(0,y+peak,-.643),p(l,y,-.643))
  }
  for(const s of sides){
    const from=coach?0:.47
    const at=(d:number,h:number,n:number)=>p(d*s,y+peak*(1-d/l)+h,n)
    for(const [a,b,n] of [[-.037,.044,.291],[.044,.173,.417]]){
      body.stone.quad(lime,at(from,a,n),at(l,a,n),at(l,b,n),at(from,b,n))
      body.stone.quad(cream,at(from,b,n),at(l,b,n),at(l,b,-.654),at(from,b,-.654))
    }
    rod(trim.stone,cream,at(from,.153,.411),at(l,.153,.411),.053)
    rod(trim.stone,sandstone,at(from,-.032,.3),at(l,-.032,.3),.038)
    if(!coach)rod(body.stone,lime,at(from,.078,-.54),at(from,.078,.405),.141,8)
    if(coach)for(let i=0;i<9;i++){
      const t=i/8
      const pos=p(s*(.636+.934*t),y+.138+.22*(2*t-1)**2,.09)
      sphere(trim.stone,sandstone,f,s*(.636+.934*t),pos[1],.142,.092,6,.073)
    }
  }
  cartouche(work,f,y+.203,coach)
}

function gate(work:YardWork,base:Frame,gate:Gate){
  const {body,trim}=work
  const f=shifted(base,gate.x,.315)
  const w=gate.w,coach=gate.kind==='coach',small=gate.kind==='pedestrian'
  const spring=coach?2.667:small?2.245:2.377,rise=coach?1.273:small?.803:.817
  const top=spring+rise
  overheadGate([f.point(-w/2,.27),f.point(w/2,.27),f.point(w/2,-.89),f.point(-w/2,-.89)],spring-.057)
  reveal(work,f,{x:0,y:.032,w,h:top-.032,rise},.63)
  const at=archFace(f,0,spring,w*.5,rise)
  const cap=small?parapet:top+.571
  wall(body.get('render'),pearl,f,-w*.5,w*.5,top,cap)
  wall(body.get('render'),pearl,f,-w*.5,w*.5,top,cap,-.63)
  for(let j=0;j<20;j++){
    const a=PI*j/20,d=PI*(j+1)/20
    const u=f.pos(w*.5*cos(a),top,-.63),v=f.pos(w*.5*cos(d),top,-.63)
    body.stone.quad(pearl,at(a,0,-.63),at(d,0,-.63),v,u)
  }
  if(small)body.stone.box(lime,f,0,parapet+.022,-.315,w+.131,.162,.819)
  else pediment(work,f,w,cap+.192,coach)
  arch(body.stone,small?0xb7af9e:sandstone,at,0,small?.217:.293,-.008,small?.088:.193,coach?15:11)
  bead(trim.stone,cream,at,.016,small?.087:.181,.045)
  for(const s of sides){
    const u=s*(w*.5+(small?.106:.346))
    const y=small?spring:cap+.043
    const width=small?.219:.608
    body.stone.box(lime,f,u,y*.5,.014,width,y,.307)
    raised(body.stone,sandstone,f,u,.198,-.104,width+.113,.437,.384,.047)
    if(!small){
      body.stone.box(lime,f,u,cap-.534,-.327,width+.172,1.176,.732)
      raised(body.stone,sandstone,f,u,y-.719,.046,width+.131,.194,.267,.038)
      raised(trim.stone,cream,f,u,y-.591,.131,width+.149,.077,.219,.021)
      for(let d=-2;d<=2;d++)trim.stone.box(sandstone,f,u+d*.101,y-.354,.172,.037,.348,.039)
    }
    raised(trim.stone,cream,f,s*(w*.5+.107),spring-.027,.028,.312,.142,.206,.025)
    leaf(work,shifted(base,gate.x,0),gate,s,spring-.075)
  }
  body.iron.box(grille,f,0,spring,-.231,w,.082,.093)
  const count=coach?9:5
  for(let j=-count;j<=count;j++){
    const u=j/(count+.36)
    const x=u*w*.5
    body.iron.box(iron,f,x,spring+rise*sqrt(1-u*u)*.5,-.232,.026,rise*sqrt(1-u*u),.031)
    if(j<count){
      const o=(j+.5)/(count+.36)
      const h=rise*sqrt(1-o*o)
      outline(trim.iron,lead,f,o*w*.5,spring+h*.487,-.235,w/(count+.36)*.263,h*.346,.016,10)
    }
  }
  outline(trim.iron,bronze,f,0,spring+.326,-.19,.168,.201,.026)
  for(const s of sides){
    const u=s*(w*.5+.023)
    trim.iron.box(grille,f,u,spring*.5,-.226,.083,spring,.08)
  }
}

function panel(work:YardWork,f:Frame,l:number,r:number,plain:boolean){
  const {body,trim}=work
  const size=r-l,x=(r+l)*.5
  const top=plain?2.521:parapet
  const face=body.get('render')
  wall(face,pearl,f,l,r,-.052,top,.315)
  wall(face,pearl,f,l,r,-.052,top,-.315)
  body.stone.box(ash,f,x,.186,0,size+.026,.453,.746)
  body.stone.box(lime,f,x,top+.018,0,size+.134,.186,.824)
  body.stone.box(sandstone,f,x,top+.114,0,size+.121,.059,.863)
  for(const u of [l,r])body.stone.box(shadow,f,u,top*.5,0,.023,top,.628)
  if(size<2.6)return
  const count=Math.max(1,Math.round((size-1.026)/(plain?4.118:2.61)))
  const border=plain?.155:.798
  const span=(size-2*border)/count
  for(let i=0;i<=count;i++){
    const p=l+border+i*span
    body.stone.box(lime,f,p,top*.5,0,plain?.284:.356,top,.758)
    body.stone.box(sandstone,f,p,.213,0,.461,.511,.853)
    body.stone.box(lime,f,p,top-.048,0,.524,.227,.871)
    if(i===count||plain)continue
    const x=p+span*.5,y=1.896
    const at=archFace(f,x,y,.437,.322)
    for(let j=0;j<16;j++){
      const a=j*PI/8,b=(j+1)*PI/8
      body.stone.tri(0xa49b87,f.pos(x,y,.328),at(a,0,.328),at(b,0,.328))
      body.stone.quad(shadow,at(a,0,.329),at(b,0,.329),at(b,0,.431),at(a,0,.431))
      body.stone.quad(lime,at(a,0,.431),at(b,0,.431),at(b,.122,.318),at(a,.122,.318))
    }
    outline(trim.stone,cream,f,x,y,.429,.452,.336,.037)
    for(const s of sides)raised(trim.stone,sandstone,f,x+s*.654,y,.318,.191,.132,.066,.029)
  }
}

function waterside({body,trim}:YardWork,{f,width}:Screen){
  body.stone.box(ash,f,width*.5,-.711,.514,width+.17,1.671,1.168)
  quoins(body.stone,f,-.071,width+.071,-1.607,1.744,4,1.107)
  const count=Math.round(width/2.624)
  for(let i=0;i<=count;i++){
    const x=i*width/count
    body.stone.box(sandstone,f,x,.384,0,.336,.901,.336)
    body.stone.box(lime,f,x,.893,0,.399,.121,.394)
    sphere(trim.stone,cream,f,x,1.033,0,.132,8,.117)
  }
  for(const y of [.356,.794])body.wood.box(oak,f,width*.5,y,0,width,.114,.091)
  const n=Math.floor(width/.261)
  for(let i=0;i<n;i++)trim.wood.box(0x60503c,f,width*(i+.5)/n,.491,.074,.052,.717,.057)
}

export function gates(work:YardWork){
  for(const screen of screens){
    const {f,width,edge}=screen
    if(edge==='quay'){
      waterside(work,screen)
      continue
    }
    for(const [l,r] of panels(screen))panel(work,f,l,r,!!edge)
    for(const g of screen.gates)gate(work,f,g)
    if(screen.gates.length>2)for(const u of [4.326,10.031,15.419,width-15.35,width-10.08,width-4.237])urn(work,f,u)
    if(screen===screens[0]){
      work.body.stone.box(ash,f,width*.5,-.661,.583,width+.128,1.813,1.171)
      quoins(work.body.stone,f,0,width,-1.527,1.813,4,1.147)
    }
  }
}
