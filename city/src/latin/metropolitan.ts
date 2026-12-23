import {along,dist,type Frame} from '../geometry'
import {archFace,bead,sash,sides} from '../mason'
import {course,rod} from '../moulding'
import {pitched} from '../pitched'
import {glass,fanlight} from '../windows'
import {buildWing,type Exterior} from '../wing'
import {type Chapel,cream,cutArch,deep,gable,grey,iron,pier,sandstone} from './craft'
import {schoolFrame as f,schoolYard,schoolDepth as depth,schoolLength as len} from './campusPlan'
import {baseStone,green,slate} from './academy'
import {lettering} from './inscriptions'
import {leaf} from './openings'

const high=10.947,corner=5.556,face=0xd4b092,belt=4.799,step=(len-2*corner)/11
const low=5.841,spring=8.508,half=.691
function cornice(w:Chapel,f:Frame,span:number){
  course(w.body.stone,cream,f,-.271,span+.271,high,[
    [-.508,-.432],[-.486,.107],[-.369,.119],[-.298,.313],
    [-.193,.382],[-.096,.415],[-.043,.568],[.062,.581],[.093,-.479],
  ])
  const n=Math.floor(span/.306)
  for(let i=0;i<n;i++)w.trim.stone.box(0xc8ae8a,f,(i+.5)*span/n,high-.378,.138,.141,.174,.209)
}

function colonnade(w:Chapel){
  const {body,trim,fine}=w
  const p=body.get('whitewash')
  const h=high
  const at=f.pos
  pier(p,face,f,corner,len-corner,belt,low,-.571,.865)
  for(let i=0;i<11;i++){
    const u=corner+step*(i+.5),a=u-half,b=u+half
    const radius=half
    const n=-.755
    cutArch(p,face,f,u,low,radius,spring,h,-.127,n,15)
    pier(p,face,f,u-step*.5,a,low,h,-.458,.667)
    pier(p,face,f,b,u+step*.5,low,h,-.458,.667)
    glass(body.panes,green,451+i,at(a,low,n),at(a,spring,n),at(b,spring,n),at(b,low,n),fanlight)
    const ring=archFace(f,u,spring,radius,radius)
    const dark=body.wood
    for(let j=0;j<20;j++){
      const left=Math.PI*j/20,right=Math.PI*(j+1)/20
      dark.tri(0x282c2b,at(u,spring,n),ring(left,0,n),ring(right,0,n))
      dark.quad(0x293d35,ring(left,0,n+.012),ring(left,-.076,n+.023),ring(right,-.076,n+.023),ring(right,0,n+.012))
    }
    bead(body.stone,0xc3a087,ring,.08,-.075,.109)
    body.stone.box(sandstone,f,u,low-.081,-.421,1.633,.155,.893)
    for(const s of sides){
      trim.wood.box(green,f,u+s*(half-.041),(low+spring)/2,n+.044,.08,spring-low,.107)
      fine.wood.box(green,f,u+s*.336,(low+spring)/2,n+.031,.026,spring-low,.049)
    }
    trim.wood.box(green,f,u,(low+spring+half)/2,n+.046,.091,spring+half-low,.122)
    for(let j=0;j<=6;j++){
      const b=j%3===0?trim:fine
      b.wood.box(green,f,u,low+(spring-low)*j/6,n+.046,2*half,j%3===0?.087:.032,.082)
    }
    for(const a of [-.786,.786]){
      rod(trim.wood,green,at(u,spring,n+.068),ring(Math.PI/2+a,-.051,n+.051),.036,5)
    }
    if(i>0)body.stone.box(cream,f,u-step/2,spring,-.023,step-half*2+.307,.166,.543)
  }
  body.stone.box(0xb68f72,f,len*.5,2.411,-.763,len-2*corner,4.866,.591)
  for(let j=0;j<10;j++){
    const y=.991+.372*j
    let x=corner
    for(let k=0;k<6;k++){
      const u=corner+(.5+k*2)*step
      if(y>1.396&&y<3.563){
        body.stone.box(0xc39e83,f,(x+u-.617)/2,y,-.269,u-.617-x,.351,.331)
        x=u+.617
      }
    }
    body.stone.box(0xc39e83,f,(x+len-corner)/2,y,-.269,len-corner-x,.351,.331)
  }
  for(let k=0;k<6;k++){
    const u=corner+(.5+k*2)*step
    sash(body,trim,f,{x:u,y:1.591,h:1.806,width:1.259,id:315+k,frame:green,room:9})
    body.stone.box(grey,f,u,.389,.036,1.633,.629,.192)
    body.wood.box(0x3e392f,f,u,.38,.147,1.379,.408,.051)
    for(let i=-4;i<=4;i++)trim.iron.box(iron,f,u+.143*i,.386,.185,.021,.433,.056)
  }
  body.stone.box(grey,f,len/2,.397,-.12,len-2*corner,.846,.307)
  course(body.stone,cream,f,corner,len-corner,belt,[
    [-.246,-.731],[-.234,-.048],[-.137,.083],[.028,.116],[.088,-.393],
  ])
}

function schoolDoor(w:Chapel,x:number){
  const {body,trim}=w
  const p=body.get('whitewash')
  const d=corner*.5
  p.box(face,f,x,high/2,-.708,corner,high,.828)
  pier(p,face,f,x-d,x+d,-.042,6.734,-.281,.62)
  pier(p,face,f,x-d,x+d,8.558,high,-.281,.62)
  for(const s of sides){
    const u=x+s*(d+.917)/2
    p.box(face,f,u,7.648,-.281,d-.917,1.908,.62)
    trim.stone.box(cream,f,x+s*.941,7.634,.075,.173,2.027,.239)
    leaf(w,f,x+.417*s,.154,.318,.826,3.713,green,4)
    body.stone.box(sandstone,f,x+1.013*s,2.183,.214,.298,4.036,.554)
    trim.stone.box(cream,f,x+1.016*s,4.093,.261,.429,.227,.622)
    trim.iron.box(iron,f,x+s*.116,1.592,.326,.146,.299,.053)
  }
  sash(body,trim,f,{x,y:6.714,width:1.873,h:1.854,id:361+Math.floor(x),frame:green,room:9})
  body.stone.box(baseStone,f,x,.131,.374,2.486,.284,1.414)
  body.stone.box(cream,f,x,8.602,.106,2.054,.151,.244)
  body.stone.box(sandstone,f,x,4.272,.254,2.661,.334,.563)
  gable(body,f,x,4.466,.636,1.683,.637,sandstone,.894)
}

function schoolCourt(w:Chapel){
  const {body,trim}=w
  const d=depth
  const b=along(f.point(len,-d),f.point(0,-d))
  const p=body.get('whitewash')
  p.box(0xc2916d,b,len/2,high/2,-.761,len,high,.991)
  for(let i=0;i<13;i++){
    const x=(i+.5)*len/13
    for(let j=0;j<2;j++)sash(body,trim,b,{x,y:1.707+4.581*j,width:1.43,h:j===0?1.974:2.739,id:548+i+21*j,frame:green})
    for(const s of sides)p.box(face,b,x+s*1.142,high/2,-.172,len/13*.5-.714,high,.342)
    p.box(face,b,x,.832,-.172,1.596,1.715,.342)
    p.box(face,b,x,4.986,-.172,1.596,2.709,.342)
    p.box(face,b,x,9.948,-.172,1.596,2.029,.342)
  }
  cornice(w,b,len)
  for(const [x,s] of [[0,1],[len,-1]]){
    const g=along(f.point(x,s>0?-d:0),f.point(x,s>0?0:-d))
    p.box(face,g,d/2,high/2,-.725,d,high,.797)
    for(const a of [1.681,5.324,8.991]){
      p.box(face,g,a,high/2,-.204,2.015,high,.407)
    }
    for(const a of [3.495,7.146]){
      body.stone.box(0xbe997e,g,a,2.356,-.155,1.687,4.788,.317)
      p.box(face,g,a,5.438,-.155,1.686,1.415,.321)
      p.box(face,g,a,9.937,-.155,1.691,2.094,.313)
      sash(body,trim,g,{x:a,y:6.129,width:1.552,h:2.781,id:442,frame:green,room:9})
    }
    cornice(w,g,d)
  }
  const ridge=pitched(body,schoolYard[0],high,4.132,slate,.484)
  for(const t of [.062,.447,.552,.939])ridge(t,0xbca080,.927)
  const academy:Exterior={family:'render',colour:0xcdab83,sash:0x374b40,bays:5,rows:[[1.128,3.116],[4.863,7.413]]}
  buildWing(w,{p:schoolYard[1]},{front:academy,back:academy,roof:{high:8.542,rise:3.553,tile:slate,hip:.476}},338)
  for(const i of [2,5]){
    const face:Exterior={family:'render',colour:0xc9a986,bays:i===2?3:6,rows:[[2,3.541]],sash:green}
    buildWing(w,{p:schoolYard[i]},{front:face,back:{...face,door:[2]},roof:{high:5.226,rise:2.876,tile:slate}},391+i)
  }
  for(const i of [3,4,6,7,8]){
    const q=schoolYard[i],a=along(q[0],q[1]),s=dist(q[0],q[1])
    const h=i<5?2.894:2.312
    p.box(0xceae8d,a,s/2,h/2,.085,s,h,.388)
    body.stone.box(0xad8a76,a,s/2,h,.086,s+.041,.203,.569)
    if(i<5)body.stone.box(baseStone,a,s/2,.332,.077,s,.688,.442)
  }
}

export function metropolitan(w:Chapel){
  colonnade(w)
  for(const x of [corner/2,len-corner/2])schoolDoor(w,x)
  cornice(w,f,len)
  w.body.stone.box(0xa78870,f,len/2,high+.521,.251,19.574,1.011,.493)
  lettering(w.trim.iron,0x684730,f,len/2,high+.311,.516,'DISCIPLINA SOLLERTI FINGITUR INGENIUM',.418,18.864)
  w.body.stone.box(deep,f,len/2,high+1.033,.031,19.797,.166,1.229)
  schoolCourt(w)
}
