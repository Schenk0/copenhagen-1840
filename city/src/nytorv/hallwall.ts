import {type Frame} from '../geometry'
import {type Chapel,brass,doric,iron} from '../latin/craft'
import {leaf} from '../latin/openings'
import {sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {mould,outline,pointed,sphere} from '../trinity/carving'
import {windows} from './lights'
import {ash,clay,crown,edge,green,ink,lead,sky,wash} from './order'
import {axis,cornice,doorway,hall,side,top} from './site'

export const plaster=0xeee9dd,saffron=0xb36347,oxblood=0x9b472f
export const centre=(hall.near+hall.far)*.5
export const width=(hall.near-hall.far)*.5

export function panels(w:Chapel,f:Frame,u:number,low:number,h:number,n:number){
  const half=.664,lintel=low+h
  const {body,trim,fine}=w
  const c=0x776b59
  body.wood.box(ink,f,u,low+h*.5,n,2*half+.113,h,.029)
  for(const s of sides){
    const x=u+half*.5*s
    leaf(w,f,x,n+.053,low+.02,half-.015,h-.041,c,5)
    body.stone.box(0xd0bfa4,f,u+s*(half+.118),low+h*.5,n+.087,.243,h,.236)
    trim.stone.box(wash,f,u+s*(half+.051),low+h*.5,n+.188,.069,h,.064)
    trim.stone.box(edge,f,u+s*(half+.211),low+h*.5,n+.177,.051,h,.086)
  }
  trim.iron.box(iron,f,u+.12,low+1.106,n+.161,.139,.249,.073)
  sphere(fine.iron,brass,f,u+.109,low+1.117,n+.217,.044)
  rod(trim.iron,brass,f.pos(u+.12,low+1.117,n+.224),f.pos(u+.247,low+1.117,n+.224),.018)
  body.stone.box(0xd2c3ad,f,u,lintel+.188,n+.118,1.803,.377,.244)
  course(trim.stone,edge,f,u-.987,u+.987,lintel,[
    [0,n+.109],[.038,n+.227],[.097,n+.235],[.121,n+.191],[.328,n+.204],[.356,n+.258],
    [.401,n+.28],[.457,n+.353],[.518,n+.368],[.528,n-.077],
  ])
}

function doors(w:Chapel){
  const f=side(0,hall.front,-1,0)
  const {body,trim}=w
  const b=body.get('whitewash')
  const h=hall.arch
  const r=.925,y=5.159
  wall(b,oxblood,f,-hall.half,hall.half,y+r+.017,h)
  let a=-hall.half
  for(const u of [-3.579,0,3.579]){
    wall(b,oxblood,f,a,u-r,top,y+r+.017)
    const shape=pointed(f,u,y,r,r)
    for(let j=0;j<18;j++){
      const v=shape(j/9-1,0,0),z=shape((j+1)/9-1,0,0)
      b.quad(oxblood,v,[v[0],y+r+.017,v[2]],[z[0],y+r+.017,z[2]],z)
      b.quad(plaster,v,z,shape((j+1)/9-1,0,-.331),shape(j/9-1,0,-.331))
    }
    mould(trim.stone,edge,shape,[[-.047,-.431],[-.047,.017],[.038,.017],[.067,.064],[.12,.064],[.137,-.047]])
    for(const s of sides){
      const x=u+s*r
      body.stone.box(plaster,f,x+s*.061,(y+top)*.5,-.157,.142,y-top,.451)
      trim.stone.box(edge,f,x+s*.104,(y+top)*.5,.025,.104,y-top,.095)
      if(u!==0){
        leaf(w,f,u+s*.447,-.194,top+.018,.873,y-top-.088,0x535348,3)
        for(let i=0;i<3;i++){
          const t=top+.581+.957*i
          const p=(j:number)=>f.pos(u+s*.447+.324*Math.sin(Math.PI*j/2),t+.362*Math.cos(Math.PI*j/2),-.031)
          for(let j=0;j<4;j++)rod(trim.wood,ink,p(j),p(j+1),.027,6)
        }
        continue
      }
      const g=side(s*.87,doorway-.206,0,s)
      leaf(w,g,-.435*s,0,top+.022,.887,y-top-.128,green,4)
      trim.iron.box(lead,g,-.713*s,top+1.087,.136,.178,.242,.051)
      sphere(trim.iron,brass,g,-.708*s,top+1.126,.223,.044)
      outline(trim.iron,brass,g,-.708*s,top+1.061,.234,.068,.098,.014,10)
    }
    trim.wood.box(ink,f,u,y-.037,-.144,2*r,.112,.347)
    a=u+r
  }
  wall(b,oxblood,f,a,hall.half,top,y+r+.017)
  const rear=side(0,hall.end,1,0)
  wall(b,oxblood,rear,-hall.half,hall.half,top,hall.arch)
  panels(w,rear,0,top,2.526,.031)
}

function light(w:Chapel,f:Frame,u:number,r:number,low:number,head:number){
  const {body,trim,fine}=w
  const p=f.pos
  const depth=hall.wall-hall.half
  const c=0xede3d2
  for(const b of [body.get('crownGlass'),w.windows]){
    b.quad(b===w.windows?0xffffff:0xc2d7d9,p(u-r,low,-.387),p(u-r,head,-.387),
      p(u+r,head,-.387),p(u+r,low,-.387),4,7)
  }
  for(const s of sides){
    const a=u+s*r
    body.stone.box(plaster,f,a,(low+head)*.5,-depth*.5,.073,head-low+.031,depth)
    trim.wood.box(c,f,a-s*.047,(low+head)*.5,-.382,.102,head-low,.143)
    trim.stone.box(edge,f,a+s*.071,(low+head)*.5,.018,.13,head-low+.186,.064)
    if(s>0)for(const y of [low,head]){
      body.stone.box(edge,f,u,y,-depth*.5,2*r+.133,.104,depth)
      trim.wood.box(c,f,u,y+(y===head?-.047:.047),-.397,2*r,.101,.148)
    }
    for(const i of [1,2,4,5]){
      const y=low+i*(head-low)/6
      fine.iron.box(iron,f,a-s*.134,y,-.273,.043,.115,.049)
    }
  }
  body.stone.box(ash,f,u,low-.081,-.213,r*2+.273,.131,.778)
  body.stone.box(edge,f,u,low-.021,-.08,r*2+.217,.057,.414)
  for(let i=-1;i<=1;i++)trim.wood.box(c,f,u+i*r*.5,(low+head)*.5,-.374,i===0?.077:.027,head-low,.071)
  for(let j=1;j<6;j++){
    const y=low+(head-low)*j/6
    trim.wood.box(c,f,u,y,-.367,2*r-.041,j===4?.081:.027,.074)
  }
}

function windowWall(w:Chapel,s:number){
  const {body,trim}=w
  const f=side(s*hall.half,centre,0,s)
  const a=s>0?hall.end-centre:centre-hall.front,d=s>0?hall.front-centre:centre-hall.end
  const low=top+.978,head=hall.arch-.547,r=.874
  const xs=hall.bay.map(n=>n-centre).sort((a,b)=>a-b)
  const b=body.get('whitewash')
  wall(b,oxblood,f,a,d,top,low)
  wall(b,oxblood,f,a,d,head,hall.arch+.016)
  let l=a
  for(const x of xs){
    wall(b,oxblood,f,l,x-r,low,head)
    light(w,f,x,r,low,head)
    l=x+r
  }
  wall(b,oxblood,f,l,d,low,head)
  for(let i=1;i<13;i++){
    const y=top+(hall.arch-top)*i/13
    let x=a
    for(const u of xs){
      if(y>low&&y<head)trim.stone.box(0x75351e,f,(x+u-r)*.5,y,.004,u-r-x,.014,.009)
      x=u+r
    }
    const start=y>low&&y<head?x:a
    trim.stone.box(0x793824,f,(start+d)*.5,y,.004,d-start,.013,.008)
  }
  // The official plan has ground-floor doorways to offices at both ends.
  for(const u of [(hall.front+hall.near)*.5,(hall.end+hall.far)*.5])panels(w,f,(u-centre)*s,top,2.525,.014)
  const height=hall.arch-top
  for(const u of [-width,-width/3,width/3,width]){
    body.stone.box(plaster,f,u,top+.5*height,.07,.641,height,.181)
    trim.stone.box(edge,f,u,top+.086,.102,.727,.172,.234)
    trim.stone.box(edge,f,u,hall.arch-.113,.122,.831,.226,.261)
    course(trim.stone,wash,f,u-.437,u+.437,hall.arch,[
      [-.351,.121],[-.341,.224],[-.27,.237],[-.198,.271],[-.091,.334],[0,.356],[0,-.09],
    ])
  }
  for(const u of [a+.051,d-.051])body.stone.box(plaster,f,u,top+height*.5,.112,.159,height,.259)
  body.stone.box(0x514b44,f,(a+d)*.5,top+.086,.033,d-a,.172,.116)
}

function courts(w:Chapel,s:number){
  const {body}=w
  const d=hall.wall,m=18.617
  const l=m-d
  const width=hall.near-hall.far
  const wallFace=side(d*s,centre,0,-s)
  const lower=top+.978,upper=hall.arch-.547
  const b=body.get('render')
  wall(b,clay,wallFace,-width*.5,width*.5,0,lower)
  let last=-width*.5
  for(const q of [...hall.bay].reverse()){
    const u=q-centre
    wall(b,clay,wallFace,last,u-.874,lower,upper)
    last=u+.874
  }
  wall(b,clay,wallFace,last,width*.5,lower,upper)
  wall(b,clay,wallFace,-width*.5,width*.5,upper,cornice)
  const faces=[
    {f:side(m*s,centre,0,s),d:width},
    {f:side((m+d)*.5*s,hall.near,-1,0),d:l},
    {f:side((m+d)*.5*s,hall.far,1,0),d:l},
  ]
  for(const [i,{f,d}] of faces.entries()){
    const k=d/3
    const l=-d*.5,r=d*.5
    const xs=[-k,0,k]
    const c=s>0?0xc6bda8:sky
    wall(b,c,f,l,r,0,.811)
    windows(w,f,l,r,xs,.811,1.736,1.104,851+3*i,'attic',c)
    wall(b,c,f,l,r,2.547,3.483)
    windows(w,f,l,r,xs,3.483,2.741,1.521,876+3*i,'court',c)
    wall(b,c,f,l,r,6.224,8.751)
    windows(w,f,l,r,xs,8.751,2.873,1.447,898+3*i,'court',c)
    wall(b,c,f,l,r,11.624,cornice)
    crown(w,f,l,r,cornice,false)
    body.stone.box(ash,f,0,2.838,.046,d,.152,.192)
    body.stone.box(ash,f,0,7.127,.059,d,.141,.196)
  }
  body.get('graniteSetts').box(0xa19783,axis,(m+d)*.5*s,.024,centre,l,.084,width)
}

export function hallWalls(w:Chapel){
  doors(w)
  for(const s of sides){
    windowWall(w,s)
    courts(w,s)
    for(const n of [hall.near,hall.far])doric(w,axis,s*hall.post,n,top,hall.arch,hall.r,plaster)
  }
}
