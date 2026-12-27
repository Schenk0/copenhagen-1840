import {nordPaths,nordFaces} from '../nordervold/site'
import * as T from 'three'
import {Batch,type Frame,type P,type V} from '../geometry'
import {soilMaterial} from '../rosenborg/meadow'
import {axis} from '../rosenborg/site'
import {type Grove,local} from '../rosenborg/walks'
import {faces} from './bank'
import {mills,paths,rows} from './avenue'

export const bankMaps:T.Texture[]=[]

type Landscape={
  columns:number;lines:number;offsetU:number;offsetN:number;scale:number
  paths:typeof paths;yards:{at:P;post?:boolean}[]
  rows:Grove[];toLocal:(p:P)=>P;axis:Frame;faces:typeof faces;name:string
}

function tracks({columns,lines,offsetU,offsetN,scale,paths,yards,rows,toLocal}:Landscape){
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
  const pixels=g.getImageData(0,0,columns,lines).data
  function grass(u:number,n:number){
    const i=4*(Math.floor((u+offsetU)*scale)+columns*Math.floor((n+offsetN)*scale))
    return pixels[i]<72&&pixels[i+2]<182
  }
  // Grass placement already reads the path mask. Reuse those pixels so
  // a glimpse of a distant rampart doesn't copy a 4K canvas on demand.
  const texture=new T.DataTexture(new Uint8Array(pixels.buffer),columns,lines)
  texture.magFilter=T.LinearFilter
  texture.minFilter=T.LinearMipMapLinearFilter
  texture.generateMipmaps=true
  texture.needsUpdate=true
  texture.anisotropy=4
  return {texture,grass}
}

export function embankment(parent:T.Group){
  return landscape(parent,{columns:832,lines:4096,offsetU:294,offsetN:1198,scale:1.927,
    paths:[...paths,...nordPaths],yards:mills,rows,toLocal:local,axis,faces:[...faces,...nordFaces],name:'Østervold'})
}

export function landscape(parent:T.Group,plot:Landscape){
  const {columns,lines,offsetU,offsetN,scale,axis,faces}=plot
  const paths=tracks(plot)
  bankMaps.push(paths.texture)
  const soil=soilMaterial(paths.texture,offsetU,offsetN,columns/scale,lines/scale)
  // Each bank runs for kilometres. Give a bend its own bounds so that
  // a narrow sight line between two houses cannot submit the entire wall.
  const sections=new Map<number,Batch>()
  const point=([x,h,n]:V)=>axis.pos(x,h,n)
  const uv=([x,,n]:V):P=>[x,n]
  for(const {a,b,c} of faces){
    const key=Math.floor(a[0]/144)*128+Math.floor(a[2]/144)
    let turf=sections.get(key)
    if(!turf){turf=new Batch();sections.set(key,turf)}
    turf.tri(0xffffff,point(a),point(b),point(c),uv(a),uv(b),uv(c))
  }
  for(const turf of sections.values()){
    const bank=turf.mesh(parent,soil)!
    bank.name=plot.name
    bank.userData.fixedWorld=true
  }
  return paths.grass
}
