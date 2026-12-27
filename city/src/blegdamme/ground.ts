import {line} from '../faelled/site'
import {random,type P} from '../geometry'
import {grade} from '../glacis/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {at,field} from './site'

export function blegdammeGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  const r=random(1830826)
  // Use only the gaps between existing lengths of linen. Keep the distant
  // rows open and leave the main bleaching ground in full sunlight.
  for(const [x,n,w,h] of [
    [-3.637,7.452,1.724,1.615],[-3.348,14.116,1.323,1.434],
    [-7.532,26.127,.762,1.123],[8.613,10.447,1.466,1.391],[7.324,16.357,.863,1.231]
  ])trees.push({at:at(x,n),height:h,scale:w})
  for(const [x,n,len,w,h] of [
    [-3.659,4.089,7,1.122,.841],[-3.558,11.148,6,1.104,.597],
    [7.869,9.362,5,1.263,.994],[9.037,7.825,5,1.406,.788],
    [7.236,15.389,6,.952,.716],[-3.712,17.119,8,1.17,.746]
  ])for(let i=0;i<len;i++){
    const [u,v]=local(at(x+.681*(r()-.5),n+i*.546))
    plants.push({u,n:v,w:w*(.813+.521*r()),h:h*(.716+.841*r()),angle:r()*6.28,
      tone:i%3===0?0xc0c787:0xa2ba6e,gain:.778+.321*r(),y:grade})
  }

  g.save()
  g.globalCompositeOperation='source-over'
  g.lineJoin=g.lineCap='round'
  function tread(way:P[],width:number,tone:string){
    g.beginPath()
    for(const p of way)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  // Release the grass in the unoccupied gaps. The same mask keeps
  // seed heads out of the rinsing pool and the linen laid in rows.
  tread(line(field,[2.957,-21.18],[2.957,1.623]),12.217,'#1c000e')
  for(const [x,a,b,w]of [
    [-14.443,-13,28,1.461],[5.943,6.717,45,4.813],
    [-7.794,-16.031,-13.688,4.492],[15.102,-8.714,-3.488,2.311]
  ])tread(line(field,[x,a],[x+.179,b]),w,'#190017')
  g.globalCompositeOperation='lighten'
  tread(line(field,[7.216,.054],[7.216,3.663]),4.554,'#700061')
  tread(line(field,[4.961,-.846],[5.104,4.779],[9.286,4.847],[9.337,-.928],[4.961,-.846]),1.492,'#600054')
  tread(line(field,[3.137,-3.873],[4.528,-.743],[4.388,.263],[3.933,3.862]),1.362,'#59002b')
  tread(line(field,[4.413,1.957],[4.791,-1.041],[5.361,-1.352]),1.246,'#94005c')
  for(const s of [-1,1])tread(line(field,[s*2.569,-.341],[s*2.549,.59]),1.462,'#690028')
  tread(line(field,[-4.167,1.933],[-3.167,1.637],[-2.711,.225]),1.461,'#67003a')
  tread(line(field,[-1.945,-.046],[1.672,.134]),1.094,'#45000e')
  for(let i=0;i<42;i++){
    const x=r()*4.731+4.605,n=r()*5.381-.574
    tread([at(x,n),at(x+.261*r(),n+.814*(r()-.5))],.368+.578*r(),'#820046')
  }
  g.restore()
}
