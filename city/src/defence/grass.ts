import {nordPaths,nordFaces} from '../nordervold/site'
import {norreEdge,norrePaths} from '../norrevej/verge'
import type * as T from 'three'
import {Batch,type Frame,type P,type V} from '../geometry'
import {readPathMask} from '../rosenborg/meadow'
import {bankSoil,markBank} from './banquette'
import {axis} from '../rosenborg/site'
import {type Grove,local} from '../rosenborg/walks'
import {faces} from './bank'
import {mills,paths,rows} from './avenue'
export {bankGrass} from './banquette'

type Landscape={
  columns:number;lines:number;offsetU:number;offsetN:number;scale:number
  paths:typeof paths;yards:{at:P;post?:boolean}[]
  rows:Grove[];toLocal:(p:P)=>P;axis:Frame;faces:typeof faces;name:string;paving?:P[]
}

function tracks({columns,lines,offsetU,offsetN,scale,paths,yards,rows,toLocal,paving}:Landscape){
  const sheet=document.createElement('canvas')
  sheet.width=columns
  sheet.height=lines
  const g=sheet.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='black'
  g.fillRect(0,0,columns,lines)
  g.setTransform(scale,0,0,scale,offsetU*scale,offsetN*scale)
  g.lineJoin=g.lineCap='round'
  for(const {points,width} of paths){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    for(const [w,c] of [[1.63,'#7c0000'],[1.2,'#b40000'],[.93,'#ed0000']] as const){
      g.strokeStyle=c
      g.lineWidth=w*width
      g.stroke()
    }
  }
  if(paving){
    // The margin of the bare earth wears through to the cobbles. Green
    // exposes stone and the blue channel darkens the rutted shoulder.
    g.beginPath()
    for(const p of paving)g.lineTo(...p)
    for(const [w,c] of [[5.09,'#da2350'],[3.73,'#dc6441'],[2.26,'#d4b340'],[1.13,'#c7ff31']] as const){
      g.lineWidth=w
      g.strokeStyle=c
      g.stroke()
    }
  }
  g.fillStyle='#be0000'
  for(const {at,post} of yards){
    g.beginPath()
    g.arc(...at,post?6.78:8.992,0,Math.PI*2)
    g.fill()
  }
  g.globalCompositeOperation='lighter'
  for(const tree of rows){
    const p=toLocal(tree.at)
    const mark=g.createRadialGradient(...p,.274,...p,tree.scale*2.886)
    mark.addColorStop(0,'#9200fd')
    mark.addColorStop(.24,'#1c00a0')
    mark.addColorStop(1,'#000000')
    g.fillStyle=mark
    g.fillRect(p[0]-7,p[1]-7,14,14)
  }
  const {texture,pixels}=readPathMask(g)
  function surface(u:number,n:number){
    const i=4*(Math.floor((u+offsetU)*scale)+columns*Math.floor((n+offsetN)*scale))
    if(pixels[i+1]>135)return
    return pixels[i]<72&&pixels[i+2]<182?'grass':'dirt'
  }
  return {texture,surface,grass:(u:number,n:number)=>surface(u,n)==='grass'}
}

export function embankment(parent:T.Group){
  return landscape(parent,{columns:832,lines:4096,offsetU:294,offsetN:1198,scale:1.927,
    paths:[...paths,...nordPaths,...norrePaths],paving:norreEdge,yards:mills,rows,toLocal:local,axis,faces:[...faces,...nordFaces],name:'Østervold'})
}

export function landscape(parent:T.Group,plot:Landscape){
  const {columns,lines,offsetU,offsetN,scale,axis,faces}=plot
  const paths=tracks(plot)
  const soil=bankSoil(paths.texture,offsetU,offsetN,columns/scale,lines/scale)
  // Each bank runs for kilometres. Give a bend its own bounds so that
  // a narrow sight line between two houses cannot submit the entire wall.
  const sections=new Map<number,Batch>()
  const verge=new Batch()
  const point=([x,h,n]:V)=>axis.pos(x,h,n)
  const uv=([x,,n]:V):P=>[x,n]
  for(const {a,b,c} of faces){
    const p=point(a),q=point(b),r=point(c)
    // At ground level the shader exposes scattered paving below the
    // verge. An opaque shadow from this strip would blacken those stones.
    if(plot.paving&&Math.max(a[1],b[1],c[1])<.127){
      verge.tri(0xffffff,p,q,r,uv(a),uv(b),uv(c))
      continue
    }
    const key=Math.floor(a[0]/144)*128+Math.floor(a[2]/144)
    let turf=sections.get(key)
    if(!turf){turf=new Batch();sections.set(key,turf)}
    markBank(p,q,r)
    turf.tri(0xffffff,p,q,r,uv(a),uv(b),uv(c))
  }
  const margin=verge.mesh(parent,soil,false)
  if(margin)margin.userData.fixedWorld=true
  for(const turf of sections.values()){
    const bank=turf.mesh(parent,soil)!
    bank.name=plot.name
    bank.userData.fixedWorld=true
  }
  return paths
}
