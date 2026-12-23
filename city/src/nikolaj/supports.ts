import {along,dist,type P} from '../geometry'
import {shifted} from '../mason'
import {course,rod} from '../moulding'
import {type Tower,carved,fired,panel,sides,sill,surround} from './masonry'
import {axis,balcony,clockDepth,clockWidth,face,piers,rail,through,turret} from './site'
import {railing} from './ironwork'

function buttress(w:Tower,{g,length,width,arch,street}:typeof piers[number]){
  const a=w.body.get('red'),b=w.dress.stone,h=width*.5
  const d=length*.684
  const cap=12.19
  const edge:P[]=[[-.135,length],[cap,d]]
  for(const [y,extent,rise,stop] of [[cap,d,1.756,1.149],[14.925,1.149,1.182,.049]]){
    const curved:P[]=Array.from({length:11},(_,i)=>{
      const t=i*Math.PI/20
      return [y+rise*Math.sin(t),stop+.02+(extent-stop)*Math.cos(t)]
    })
    edge.push(...curved)
    course(b,sill,g,-h-.108,h+.108,y,[[-.227,extent-.141],[-.161,extent+.036],[-.019,extent+.168],[.061,extent+.168],[.111,extent-.041]])
    const roof=curved.map(([v,n]):P=>[v+.036,n+.057])
    course(w.body.get('sheet'),0x8c8272,g,-h-.058,h+.058,0,roof)
    for(let i=0;i<5;i++){
      const u=(i/4-.5)*width
      for(let j=1;j<roof.length;j++){
        const [v,n]=roof[j-1],[k,z]=roof[j]
        rod(w.dress.iron,0x897d6a,g.pos(u,v,n),g.pos(u,k,z),.016,4)
      }
    }
    for(const s of sides){
      const p=along(g.point(s*(h+.052),0),g.point(s*(h+.052),-s))
      panel(b,carved,p,[...roof.map(([y,n]):P=>[-s*n,y]),...curved.map(([y,n]):P=>[-s*(n-.134),y-.113]).reverse()])
    }
  }
  edge.push([16.162,-.322])
  course(a,fired,g,-h,h,0,edge)
  const outline:P[]=[...edge,[arch?2.468:-.135,-.322]]
  if(arch){
    // Leave the narrow walk through to the west door. Its soffit
    // sweeps up in a single quadrant to the old granite plinth.
    const curve:P[]=Array.from({length:15},(_,i)=>{
      const t=i*Math.PI/28
      return [1.525+.943*Math.cos(t),through*Math.sin(t)]
    })
    curve.push([-.135,through])
    outline.push(...curve)
    course(a,0x895647,g,-h,h,0,curve)
    for(const s of sides){
      const p=along(g.point(s*(h+.004),0),g.point(s*(h+.004),-s))
      for(let i=0;i<14;i++){
        const [y0,z0]=curve[i],[y1,z1]=curve[i+1]
        a.quad(0x87523e,p.pos(-s*z0,y0,0),p.pos(-s*z1,y1,0),p.pos(-s*z1*1.168,y1+(y1-1.525)*.235,.041),p.pos(-s*z0*1.168,y0+(y0-1.525)*.235,.041))
      }
    }
  }
  for(const s of sides){
    const side=along(g.point(s*h,0),g.point(s*h,-s))
    panel(a,fired,side,outline.map(([y,n])=>[-s*n,y]))
    if(!street)continue
    for(let i=0;i<3;i++){
      b.box(i===2?sill:0x706154,g,s*(h-.211),.145+i*.285,length-.342-i*.034,.489,.276,.736)
    }
    const p=g.point(s*(h+.031),length+.106)
    const q=g.point(s*(h-.096),length+.016)
    rod(w.body.stone,0x584f46,[p[0],.02,p[1]],[q[0],.683,q[1]],.216,9)
    b.post(0x706357,q,.627,.757,.194,.099,9)
  }
}

function turretWalls(w:Tower){
  const a=w.body.get('red')
  const top=balcony+3.224
  for(let i=1;i<turret.length;i++){
    const p=turret[i-1],q=turret[i],d=dist(p,q)
    const g=along(q,p)
    a.quad(fired,g.pos(0,-.09,0),g.pos(0,top,0),g.pos(d,top,0),g.pos(d,-.09,0))
    for(const y of [16.773,balcony,top]){
      course(w.body.stone,sill,g,-.056,d+.056,y,[[-.14,0],[-.105,.073],[-.026,.111],[.054,.102],[.073,0]])
    }
    if(i===2||i===3){
      for(const y of [4.264,7.838,11.412,14.986,18.56,22.134,25.708,28.071]){
        if((i===2)===(y%7.148>3.574))continue
        const h={x:d*.5,r:.113,spring:y+.35,y:y-.39}
        const b=shifted(g,0,.013)
        w.body.wood.box(0x382f28,b,h.x,y,0,.234,.842,.015)
        surround(w.dress.get('red'),0x804d3f,b,h,0,[[0,0],[.011,.088],[.167,.088],[.208,-.03]])
        w.dress.stone.box(carved,b,h.x,h.y,.016,.434,.062,.164)
      }
    }
  }
  w.body.get('sheet').surface(0x746e64,turret,()=>top+.096)
  // The stair turret interrupts the old walk at the southeast corner.
  const n=-clockDepth-.303
  a.box(fired,axis,4.846,(top+balcony)*.5,n,3.396,top-balcony,.634)
  a.box(fired,axis,6.27,(top+balcony)*.5,-4.902,.549,top-balcony,.792)
  railing(w.body.iron,face(6.519,-5.654,7,-5.654),0,clockWidth+rail-6.519,balcony,0,1.038,1)
  const west=along(turret[1],turret[0])
  w.body.wood.box(0x604633,west,.692,1.127,.067,1.118,2.184,.113)
  for(let i=0;i<7;i++)w.dress.wood.box(0x553f2e,west,.244+i*.149,1.127,.133,.137,2.175,.031)
  for(const y of [.394,1.746]){
    w.dress.iron.box(0x423a30,west,.477,y,.179,.769,.084,.026)
  }
}

export function supports(w:Tower){
  piers.forEach(p=>buttress(w,p))
  turretWalls(w)
}
