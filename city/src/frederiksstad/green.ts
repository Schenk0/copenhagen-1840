import {CanvasTexture} from 'three'
import {turf} from '../christians/planting'
import {position} from '../gates/site'
import {Batch,random,type P} from '../geometry'
import {shrubs} from '../latin/planting'
import {rod} from '../moulding'
import {grassHeads} from '../rosenborg/grass'
import {Row,plant,foliage} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import type {YardWork} from '../wing'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {arcades,centre,deck,outer} from './ruinPlan'
import {ash,axis,grove,hospitalN,hospitalX,lindens,pt,route,signs} from './site'

function garden(w:YardWork,bounds:P[],paths:P[][],trees:P[]){
  const points=bounds.map(p=>position(axis,p))
  const min=Math.min(...points.map(([x])=>x))-1
  const bottom=Math.min(...points.map(([,n])=>n))-1
  const scale=Math.min(1,102/(Math.max(...points.map(([x])=>x))-min),
    70/(Math.max(...points.map(([,n])=>n))-bottom))
  const c=document.createElement('canvas'),s=9
  c.width=s*104
  c.height=s*72
  const g=c.getContext('2d')!
  g.scale(s*scale,s*scale)
  g.translate(-min,-bottom)
  g.lineJoin=g.lineCap='round'
  g.globalCompositeOperation='lighter'
  for(const path of paths){
    g.beginPath()
    for(const [x,n] of path)g.lineTo(x,n)
    g.strokeStyle='#200502'
    for(let i=0;i<8;i++){
      g.lineWidth=(3.189-.224*i)/Math.sqrt(scale)
      g.stroke()
    }
  }
  for(const p of trees){
    const [x,n]=position(axis,p)
    const field=g.createRadialGradient(x,n,0,x,n,3.719)
    field.addColorStop(0,'#00cbfd')
    field.addColorStop(.24,'#009b79')
    field.addColorStop(1,'#000000')
    g.fillStyle=field
    g.fillRect(x-4,n-4,8,8)
  }
  const m=new CanvasTexture(c)
  m.flipY=false
  const land=new Batch()
  land.surface(0xffffff,bounds,()=>.029,p=>{
    const [x,n]=position(axis,p)
    return [(x-min)*scale-30,(n-bottom)*scale-22]
  })
  land.mesh(w.body.group,turf(m),false)
}

function grass(w:YardWork,trees:P[],id:number){
  const blades=grassHeads()
  const stems=new Row(w.trim.group,'Strå',blades.geo,blades.material,20*trees.length,false)
  const flowers=new Row(w.trim.group,'Mælkebøtter',plant('dandelion'),foliage(bloom,.409),4*trees.length,false)
  const rnd=random(id)
  for(const p of trees){
    const [x,n]=local(p)
    for(let k=0;k<20;k++){
      const a=rnd()*Math.PI*2,r=.35+rnd()*2.13,h=.67+.564*rnd()
      const u=x+r*Math.cos(a),v=n+r*Math.sin(a)
      stems.add(u,v,a,h,h*.353,0xc0c97a,.692,.031)
      if(k<4)flowers.add(u,v,a+.816,h,h,0xf5ebcc,1.063,.033)
    }
  }
  stems.upload()
  flowers.upload()
}

export function buildersYard(w:YardWork){
  garden(w,route([-52.242,191.265],[45.445,191.265],[45.445,224.691],[75.908,224.691],
    [75.908,275.896],[45.787,275.896],[45.787,298.469],[-26.311,298.469],[-26.311,269.914],[-53.59,269.914]),[
      [[0,190],[0,216]],[[-55,centre],[48,centre],[65,243]],
      [[-51,223],[-34,218],[0,206],[18,209],[33,217],[38,231],[40,265],[16,282],[3.677,302]],
      [[-55,263],[-35,264],[-23,272],[-17,283],[0,289],[0,279]],
      [[-50,236],[-29,231],[-21,217],[-9,216],[0,215]]
    ],ash)
  const herbs=shrubs(w.trim,axis,137)
  for(const p of ash)herbs.plant(...position(axis,p),1.223,3.61)
  for(const s of signs){
    herbs.row(46*s,197,36*s,204,1.426,2.067)
    herbs.row(23*s,277,19*s,293,1.477,2.227)
    herbs.row(25*s,centre+7,36*s,centre+7,.569,1.292)
  }
  herbs.finish()
  const tufts=[...ash]
  const rnd=random(1840)
  // Trees and elder take hold among the exposed joints high on the church.
  // The shared shrub cards are defined relative to the foot of a plant.
  for(const [i,t] of [1,3,7,9,12,16].entries()){
    const segment=outer[t]
    const f=segment.face
    const base=segment.height+.073
    const tree=shrubs(w.body,f,1840+i)
    const h=1.392+rnd()*1.324
    for(let j=0;j<12;j++){
      const u=-1.52+(rnd()-.5)*1.62,n=-.686+(rnd()-.5)*1.756
      const top=h*(.512+.529*rnd())
      rod(w.body.wood,0x51412e,f.pos(-1.59,base-.228,-.753),f.pos(u,base+top*.72,n),.027,5)
      tree.plant(u,n,top,1.236)
    }
    const before=w.body.group.children.length
    tree.finish()
    const mesh=w.body.group.children[before]
    if(mesh)mesh.position.y=base
    tufts.push(f.point(0,1.033),f.point(-1.936,1.263))
  }
  for(const a of arcades.filter(a=>a.i%3===2)){
    const patch=shrubs(w.trim,a.p,a.i+356)
    patch.plant(-2.847,-.426,.586,1.74)
    patch.plant(-3.739,-.601,.873,1.408)
    const before=w.trim.group.children.length
    patch.finish()
    const mesh=w.trim.group.children[before]
    if(mesh)mesh.position.y=deck
  }
  grass(w,tufts,19)
}

export function common(w:YardWork){
  const x=hospitalX,n=hospitalN
  const local=(u:number,v:number)=>pt(x+u,n+v)
  garden(w,[local(-27.517,-42.186),local(27.517,-42.186),local(27.517,42.186),local(-27.517,42.186)],[
    [[x,n-44],[x,n+44]],[[x-28,n],[x+28,n]],
    [[x-14,n-33],[x+14,n-33],[x+14,n+33],[x-14,n+33],[x-14,n-33]],
    ...signs.map((s):P[]=>[[x-27,n+s*21],[x-14,n+s*21],[x,n+s*15],[x+14,n+s*21],[x+27,n+s*21]])
  ],grove)
  grass(w,grove,71)
  const shrubsAt=shrubs(w.trim,axis,191)
  for(const s of signs){
    for(const t of signs){
      const u=s*8+x
      const v=n+t*8.46
      shrubsAt.row(u-4.371,v,u+4.371,v,.543,1.317)
      shrubsAt.row(u-4.371,v+t*1.666,u+4.371,v+t*1.666,.672,1.245)
      shrubsAt.row(x+s*3,n+t*26,x+s*11,n+t*26,.457,1.336)
    }
  }
  shrubsAt.finish()
}

export function privateGarden(w:YardWork,s:number){
  const trees=lindens.filter(p=>position(axis,p)[0]*s>0)
  const b=shrubs(w.trim,axis,172+s)
  for(const p of trees)b.plant(...position(axis,p),.931,2.214)
  if(s>0){
    garden(w,route([35,106],[90,106],[90,153.3],[35,153.3]),[
      [[33,129],[93,129]],[[39,109],[78,109],[78,150],[39,150],[39,109]],
      [[53,110],[53,149]],[[66,110],[66,149]]
    ],trees)
    for(const x of [44,58,71])for(const n of [113,136]){
      b.row(x,n,x+4,n,.564,1.467)
      b.row(x,n+10,x+4,n+10,.561,1.475)
    }
  }else{
    garden(w,route([-62.978,114.239],[-35.71,114.239],[-35.71,154.7],[-62.978,154.7]),[
      [[-34,129],[-56,129],[-56,148],[-41,148],[-41,116]]
    ],trees)
    b.row(-61,139,-43,139,.748,1.447)
  }
  b.finish()
  grass(w,trees,116)
}
