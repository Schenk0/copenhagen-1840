import {lanes as farimagsTracks} from './farimags/site'
import {lanes as lakeside} from './lakebank/site'
import {strandvejTracks} from './strandvej/site'
import {arsenalPaths,randenPaths} from './randen/site'
import {tracks as glacisTracks} from './stadsgrav/site'
import {udenforTracks} from './udenfor/site'
import {walks as meadowPaths} from './enghave/site'
import {faelledTracks} from './faelled/site'
import {paths,drives} from './glacis/site'
import {fishOutline} from './landing'
import {channel,width as canalWidth} from './trangraven/canal'
import {streetSolids, bridges, green, landmarks, water} from './world'
import type {P} from './geometry'

export const paper='#f3e7c9'
type Ink=CanvasRenderingContext2D
type Shape={path:Path2D; left:number; right:number; top:number; bottom:number}

function engrave(points:P[],closed=true):Shape {
  const path=new Path2D()
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
  for(const [x,z] of points){
    path.lineTo(x,z)
    left=Math.min(x,left);right=Math.max(x,right)
    top=Math.min(z,top);bottom=Math.max(z,bottom)
  }
  if(closed)path.closePath()
  return {path,left,right,top,bottom}
}

const gardens=green.map(p=>engrave(p))
const alleys=[...paths,...faelledTracks,...meadowPaths,...glacisTracks,...udenforTracks,...strandvejTracks,...lakeside,...farimagsTracks,...randenPaths,...arsenalPaths].map(p=>engrave(p,false))
const roads=drives.map(p=>engrave(p,false))
const canals=water.map(p=>engrave(p))
const quays=[engrave(fishOutline)]
const blocks=streetSolids.map(points=>engrave(points))
const masonry=landmarks.flatMap(l=>l.footprints.map(p=>engrave(p)))
const trees=new Path2D()
const city=document.createElement('canvas')
city.width=0
const base=city.getContext('2d')!
const waterInk='#96b6ad'

// Keep a single small-scale impression for the compass. On the full map
// draw only the visible parcels, so the ink stays sharp up to street scale.
function ink(g:Ink,[x,z]:P,w:number,h:number,detail:boolean) {
  function stroke(shapes:Shape[],colour:string,width:number) {
    g.strokeStyle=colour
    g.lineWidth=width
    for(const shape of shapes) if(inView(shape))g.stroke(shape.path)
  }
  function inView(p:Shape){
    return p.right>=x-w/2-3 && p.left<=x+w/2+3 && p.top<=z+h/2+3 && p.bottom>=z-h/2-3
  }
  function fill(shapes:Shape[],colour:string) {
    g.fillStyle=colour
    for(const shape of shapes)if(inView(shape))g.fill(shape.path)
  }
  g.save()
  g.lineJoin='round'
  g.lineCap='round'
  fill(gardens,'#c7c594')
  stroke(alleys,paper,2.95)
  stroke(roads,paper,9)
  fill(canals,waterInk)
  if(detail){
    for(const {path} of canals.filter(inView)){
      g.save()
      g.clip(path)
      g.strokeStyle='#496d653d'
      g.lineWidth=7.8
      g.stroke(path)
      g.lineWidth=4.5
      g.strokeStyle='#dfedd39e'
      g.stroke(path)
      g.restore()
    }
  }
  stroke(canals,'#556961',.78)
  fill(quays,paper)
  g.fillStyle='#849057'
  g.fill(trees)
  if(detail){
    g.strokeStyle='#5e7047'
    g.lineWidth=.47
    g.stroke(trees)
    g.save()
    g.translate(-1.39,-1.23)
    fill(blocks,'#83623d60')
    fill(masonry,'#71523666')
    g.restore()
  }
  fill(blocks,'#c0ab88')
  stroke(blocks,'#826a4e',.51)
  fill(masonry,'#896849')
  stroke(masonry,'#684d36',.63)
  for(const [x,z,u,v,width] of bridges){
    g.beginPath()
    g.moveTo(x,z)
    g.lineTo(u,v)
    g.lineWidth=width
    g.strokeStyle=paper
    g.stroke()
  }
  if(detail){
    g.setLineDash([2.6,2.1])
    g.beginPath()
    g.moveTo(channel.x,channel.z)
    g.lineTo(...channel.point(canalWidth,0))
    g.lineWidth=1.1
    g.strokeStyle='#405763'
    g.stroke()
  }
  g.restore()
}

export function printPlan(avenues:P[]){
  for(const [x,z] of avenues){
    trees.moveTo(x+2.25,z)
    trees.arc(x,z,2.25,0,Math.PI*2)
  }
  city.width=3440
  city.height=3030
  base.translate(1320,1990)
  ink(base,[400,-475],3440,3030,false)
}

export function drawPlan(g:Ink,c:P,scale:number,w:number,h:number,mini:boolean){
  if(!city.width)printPlan([])
  if(mini || scale<.6)g.drawImage(city,-1320,-1990)
  else ink(g,c,w/scale,h/scale,true)
}
