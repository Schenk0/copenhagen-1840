import {CanvasTexture} from 'three'
import {Batch,along,dist,type P,random} from '../geometry'
import {turf} from '../christians/planting'
import {position} from '../gates/site'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {prop} from '../world'
import type {YardWork} from '../wing'
import {axis,rectangle,type Palace} from './site'

function walks(h:Palace){
  const sheet=document.createElement('canvas'),s=8
  sheet.width=104*s
  sheet.height=72*s
  const g=sheet.getContext('2d')!
  g.scale(s,s)
  g.translate(-34,-42)
  g.lineJoin=g.lineCap='round'
  g.globalCompositeOperation='lighter'
  for(const path of [
    [[87.71,41],[87.71,h.back-12],[42,h.back-12]],
    [[41,80],[61.8,66.93],[67.42,60.87],[88,60.87]],
    [[61.8,66.93],[61.8,h.back-12]],
    [[61,61],[91,91]],
    [[71.38,h.back-12],[71.38,54],[80,44]]
  ]){
    g.beginPath()
    for(const [x,n] of path)g.lineTo(x,n)
    g.strokeStyle='#200402'
    for(let i=0;i<8;i++){
      g.lineWidth=3.116-.186*i
      g.stroke()
    }
  }
  for(const [x,n] of h.trees){
    const c=g.createRadialGradient(x,n,0,x,n,3.951)
    c.addColorStop(0,'#00cbfd')
    c.addColorStop(.21,'#00a768')
    c.addColorStop(1,'#000000')
    g.fillStyle=c
    g.fillRect(x-4,n-4,8,8)
  }
  const m=new CanvasTexture(sheet)
  m.flipY=false
  return m
}

export function gardens(w:YardWork,h:Palace){
  for(const [a,b] of h.walls){
    const f=along(a,b),l=dist(a,b)
    w.body.get('whitewash').box(0xcbb58e,f,l/2,1.399,0,l,2.857,.321)
    w.body.stone.box(0x9d8e74,f,l/2,.191,0,l,.396,.402)
    w.body.stone.box(0xdac6a0,f,l/2,2.785,0,l,.218,.476)
    for(const side of sides)w.body.roof.quad(0x8c4a31,f.pos(0,2.847,.315*side),f.pos(0,3.043,0),
      f.pos(l,3.043,0),f.pos(l,2.847,.315*side),.159,l*.521)
  }
  const land=new Batch()
  land.surface(0xffffff,h.garden.map(p=>h.at(...p)),()=>.026,p=>{
    const [x,n]=position(axis,p)
    return [h.s*x-64,h.t*n-64]
  })
  const m=land.mesh(w.body.group,turf(walks(h)),false)
  if(m)m.name=h.site.name+' · have'
  const {plant,row,finish}=shrubs(w.trim,axis,h.number)
  const border=(a:P,b:P,height:number,spread:number)=>{
    row(a[0]*h.s,a[1]*h.t,b[0]*h.s,b[1]*h.t,height,spread)
  }
  border([45,h.back-2],[100,h.back-2],1.593,2.907)
  border([100,44],[100,h.back-2],1.937,2.814)
  for(const [x,n] of h.trees)plant(x*h.s,n*h.t,1.083,3.673)
  const rng=random(h.number)
  const bed=(...p:P[])=>{
    for(const [i,a] of p.entries())border(a,p[(i+1)%p.length],.565,.914)
    const x=p.reduce((q,a)=>q+a[0],0)/p.length,n=p.reduce((q,a)=>q+a[1],0)/p.length
    for(let i=0;i<7;i++)plant((x+rng()*2.2-1.1)*h.s,(n+rng()*2.2-1.1)*h.t,.651+.449*rng(),1.336)
  }
  bed([74,58.74],[85.21,58.74],[85.21,46.24],[74,55.629])
  bed([74,63.21],[85.27,63.21],[85.27,77.5],[74,70.998])
  bed([64,68.94],[69.39,73.75],[69.39,h.back-14],[64,h.back-14])
  if(h.t>0)bed([48,79.8],[58.97,71.94],[58.97,88.111],[48,88.111])
  finish()
  for(const x of [51,77]){
    const u=h.s*x,n=h.t*(h.back-14.156)
    for(const s of sides){
      w.body.wood.box(0x695a43,axis,u,.497,n+s*.141,2.401,.092,.271)
      w.body.stone.box(0x9c8b74,axis,u+s*.885,.258,n,.191,.436,.482)
    }
    prop(rectangle(axis,u,n,2.391,.55))
  }
}
