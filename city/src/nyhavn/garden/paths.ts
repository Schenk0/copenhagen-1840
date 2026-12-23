import * as T from 'three'
import {Batch,inside,type P} from '../../geometry'
import {soilMaterial} from '../../rosenborg/meadow'
import {botanicalTrees,ground,local} from './plan'

// Parallel beds of annuals, biennials and perennials. The medicinal
// plants south of them had just been regrouped by family in 1839.
export const beds=[
  [116.711,153.622,96.917,110.844],[156.917,190.877,96.917,110.844],
  [116.711,153.622,114.022,129.219],[156.917,190.877,114.022,129.219],
  [132.325,153.416,137.738,142.941],[138.598,153.416,145.023,150.464]
]

const paths:[number,string][]=[
  [2.841,'M 101 44 L101 57 Q101 59.3 98.6 59.3 L25.32 59.3 Q24 59.3 24 61 L24 97 Q24 106 29 111 L46 127 Q49 130 56 130 L83 130 Q86 130 89 125 L97 111 L99 76'],
  [2.344,'M 32 51 L32 59 M 69 55 L69 59 M 100 56 Q94 80 99 89 L106.74 91 L109.48 100 L114.341 112.149 L196.7 112.4'],
  [2.632,'M 59 59 C52 68 55 74 61 82 L66 91.66 L66 129 M 71 59 C78 68 76 74 70 82 L66 91.66'],
  [3.116,'M24 91.68 L98.1 91.68 M66 97.4 L72.5 97.4 L72.5 101.2 L66 101.2'],
  [1.777,'M 46.5 90 L45 87 L45 80 L61 80 M 70 80 L94 80 Q98 80 104 73 M72 97 L66 103'],
  [2.227,'M 25 101 Q37 129 62 130 M 49 130 C50 143 76 157 81 131 M61 130 L61 139 Q66 143 71 139 L71 130'],
  [2.044,'M107 91 L115 95 L194 95 L196 99 L196 129 C196 139 209 140 210 130 C211 120 208 107 196 104 M114 112 L114 96 M114 112 L114 131 L196 131 M155.04 95 L155.04 156 M119 136 L178 136 M122 143.8 L155 143.8 M140 152 L169 152 Q192 152 195 132 M164 151 C146 139 169 135 184 144 Q191 151 204 148 Q222 143 213 109'],
  [1.763,'M48 53 L48 60 M54 52 L54 59 M72 56 L72 58 M87 52 L87 60 M75 66 L99 64'],
  [1.116,'M 105 130 L122 133 M116 125 L110 125 L112 116 M154 112 L154 128']
]

export function walks(parent:T.Group){
  const side=1536,span=229,scale=side/span
  const chart=document.createElement('canvas')
  chart.width=side
  chart.height=side
  const g=chart.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='black'
  g.fillRect(0,0,side,side)
  g.setTransform(scale,0,0,scale,0,0)
  g.strokeStyle='#ff0000'
  g.lineCap='round'
  g.lineJoin='round'
  for(const [w,path]of paths){
    g.lineWidth=w
    g.stroke(new Path2D(path))
  }
  g.beginPath()
  g.arc(69.35,100.673,3.874,0,2*Math.PI)
  g.lineWidth=3.993
  g.stroke()
  g.beginPath()
  g.arc(155.291,112.345,1.951,0,2*Math.PI)
  g.lineWidth=2.544
  g.stroke()
  g.fillStyle='#f60000'
  g.fillRect(28,45,81,13.417)
  g.fillRect(98.39,58.4,6.12,3.51)
  g.fillRect(46.293,87.132,18.469,4.331)
  for(const [x,r,d,b]of beds){
    g.fillStyle='#ee00a9'
    g.fillRect(x,d,r-x,b-d)
    g.fillStyle='#e10033'
    for(let i=x+1.746;i<r;i+=2.031)g.fillRect(i,d,.317,b-d)
  }
  // The adjoining yards have their own paving. Carry the gravel up
  // to the foot of the walls and into the covered academy passage.
  g.beginPath()
  for(const p of ground)g.lineTo(...local(p))
  g.lineWidth=3.463
  g.closePath()
  g.stroke()
  // Soften the edges of the rake marks where grass has grown back.
  g.setTransform(1,0,0,1,0,0)
  g.filter='blur(1.7px)'
  g.drawImage(chart,0,0)
  g.filter='none'
  g.setTransform(scale,0,0,scale,0,0)
  g.globalCompositeOperation='lighter'
  for(const {at,scale:s}of botanicalTrees){
    const [x,d]=local(at),r=s*3.65
    const mark=g.createRadialGradient(x,d,.095,x,d,r)
    mark.addColorStop(0,'#8900f8')
    mark.addColorStop(.28,'#11009b')
    mark.addColorStop(1,'#000000')
    g.fillStyle=mark
    g.fillRect(x-r,d-r,r*2,r*2)
  }
  const pixels=g.getImageData(0,0,side,side).data
  const paper=new T.CanvasTexture(chart)
  paper.flipY=false
  paper.anisotropy=4
  const soil=new Batch()
  soil.surface(0xfffaf0,ground,()=>.019,local)
  const turf=soil.mesh(parent,soilMaterial(paper,0,0,span,span),false)
  if(turf)turf.name='Botanisk Have · grusstier'
  const outline=ground.map(local)
  return (u:number,d:number)=>{
    const i=4*(Math.floor(u*scale)+side*Math.floor(d*scale))
    return pixels[i]<72&&pixels[i+2]<176&&inside([u,d],outline)
  }
}
