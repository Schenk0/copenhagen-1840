import type {Opening} from '../courts'
import {dist,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {block} from '../rosenborg/lots'
import {front,pt} from '../rosenborg/site'
import {local,type Grove} from '../rosenborg/walks'
import {roadTrees} from './street'
export {nordPaths,nordFaces,nordRoad} from './street'

// The garden follows the bend of Øster Voldgade. The first 42 m of
// frontage are the former plot 488. Leave the neighbouring plot intact.
const head:P=[-77.48,90.86],corner:P=[-64.35,190.14]
const street=front(...head,-82.467)
const range=(a:number,b:number,d:number)=>house(street.point(a,0),street.point(b,0),d)
export const gateAt=17.282
export const lodge={...range(0,22.94,10.384),gate:[gateAt,gateAt,3.669] as Opening}
export const wash=range(22.94,44.145,7.322)
export const bayHouse=range(44.145,dist(head,corner),9.151)
export const sideRoad=(u:number):P=>[u,190.14+(u+64.35)*.246]
export const shop=house(pt(...sideRoad(-55.915)),pt(...sideRoad(-29.917)),8.513)
export const gardenWalls:P[][]=[
  [sideRoad(-29.917),sideRoad(12.162)],[sideRoad(16.838),sideRoad(70)],
  [[-64.18,97.022],[-45.792,99.767]],[[-41.642,100.381],[38,112.264]]
]

// The high house had an opaque rear slope, with a bright, continuous
// bank of glazing towards the sun. Keep the central gallery walkable.
export const palace=block(-22.8,164.4,110.2,46.56,9.28)
export const glass=palace.axis
export const benches=[
  rectangle(glass,-23.28,23.28,1.688,4.64),
  rectangle(glass,-23.28,23.28,-4.64,-1.688)
]
export const pineapple=block(-31.71,122.914,87.682,22.17,6.21)
export const wine=block(-6.679,163.67,110.2,44.625,5.121)
export const nectarines=block(5.42,167.811,110.2,48.35,3.793)
export const peaches=block(15.23,170.732,110.2,49.184,3.679)
export const vine=block(25.274,173.023,110.2,50.219,3.219)
export const frames=[
  block(-7.811,124.5,110.2,17.277,3.886),
  block(3.291,127.519,110.2,17.244,3.722),
  block(14.135,130.899,110.2,19.434,3.613),
  block(24.67,132.937,110.2,19.372,3.571),
  block(33.47,133.723,110.2,18.375,3.342)
]
export const beds=[pineapple,wine,nectarines,peaches,vine,...frames]
export const yardDoor=(n:number)=>lodge.f.point(gateAt,n)
export const inlet:P=[-43.69,100.09]
export const trade:P[]=[yardDoor(11),yardDoor(0),yardDoor(-12.82),pt(-43.69,106.4),pt(-26,106.27),pt(38.53,116.61),pt(41.8,139.71),pt(52,151),pt(70,155)]
export const entry:P[]=[
  pt(-48.4,72),pt(-45.95,89.35),pt(-43.8,93.01),pt(...inlet),pt(-43.69,106.4),
  pt(-42.48,129.44),pt(-38.6,136.11),glass.point(26.77,0),glass.point(-26.81,0),
  pt(-8,194.521),pt(14.49,202.21),pt(14.49,210),pt(14.49,213.8)
]
export const headland:P[]=[
  pt(-43.69,106.4),pt(-53.11,127.76),pt(-50.829,145.152),pt(-50.51,154.6),pt(-44.77,173.01),
  pt(-31.529,181.714),pt(-24.44,185.591),pt(-19.373,189.169),glass.point(-26.81,0)
]
export const paths:P[][]=[
  trade,entry,headland,
  [pt(-26,106.27),pt(-25.012,126.133),pt(-22.09,137.381),pt(.43,139.3),pt(18.512,142.855),pt(40.813,147.459),pt(49.451,150.039)],
  [pt(-22.09,137.381),pt(-11.12,163.157),pt(-1.337,188.792),pt(1,197.581)],
  [pt(-8,194.521),pt(1,197.581),pt(14.49,202.21),pt(45.46,205.79),pt(70,206)],
  [pt(-6.69,109.341),pt(-2.358,129.067),pt(.43,139.3),pt(21.181,194.984),pt(23.116,203.018)],
  [pt(18.512,142.855),pt(38.23,195.843),pt(41.057,201.339),pt(51.52,187.15),pt(70,186)],
  [pt(40.813,147.459),pt(39.71,179.1),pt(41.057,201.339),pt(45.46,205.79)],
  [pt(-43.8,93.01),pt(67,109)]
]
export const nordTrees:Grove[]=[
  [-58.62,102.74,1.21],[-50.63,138.71,.969],[-42.66,151.81,1.131],
  [-34.641,166.113,1.225],[-53.28,159.42,1.172],[-39.14,188.137,.922],
  [-15.35,111.86,.94],[55.49,118.19,1.741],[61.23,139.61,1.856],
  [48.41,127.51,1.23],[63.434,160.714,1.473],[60.43,214.53,1.647]
].map(([u,n,scale])=>({at:pt(u,n),scale,height:scale*.89}))
nordTrees.push(...roadTrees)

export function royalGarden(g:CanvasRenderingContext2D){
  g.save()
  function fill(color:string,points:P[]){
    g.fillStyle=color
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    g.closePath()
    g.fill()
  }
  fill('#860024',[[-66,95],[-45,100],[-30,102],[38,112],[41,157],[39,203],[5,201],[-52,180]])
  fill('#b5002b',[[-61,114],[-51,116],[-39,143],[-21,149],[-21,180],[-42,175],[-55,155]])
  fill('#bc0032',palace.p.map(local))
  fill('#830041',[[-23,4.57],[-22,6.54],[-8,6.71],[9,6.85],[23,6.388],[23,4.57]]
    .map(([x,n])=>local(glass.point(x,n))))
  for(const {at,scale} of nordTrees){
    const q=local(at)
    if(q[0]< -64||q[1]<91)continue
    g.beginPath()
    g.arc(...q,scale*2.114,0,2*Math.PI)
    g.fillStyle='#280085'
    g.fill()
  }
  for(const [i,path] of paths.entries()){
    g.beginPath()
    for(const p of path)g.lineTo(...local(p))
    g.lineWidth=i<3?4.391:2.762
    g.strokeStyle=i===9?'#ff0000':'#e20004'
    g.stroke()
  }
  for(const {p} of [lodge,wash,bayHouse,shop,...beds])fill('#9f005b',p.map(local))
  g.restore()
}
