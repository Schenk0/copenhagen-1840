import {campusSites,campusTrees,cp,universityLevel,universityPaths} from './campusPlan'
import type {District,Visit} from '../district'
import {dist,clamp,type P} from '../geometry'
import {petriCamera,petriLevel,petriPaths,petriSite} from './petriPlan'
import {yardLimes} from './petriYardPlan'
import {pt} from './petriSite'
import {
  altarBay,ambulatory,benches,centre,choir,choirRadius,colonnade,columnFoot,
  columnsAt,half,inner,local,nave,northPass,pewInside,pewOutside,pillar,platform,plinth,
  point,porch,portWidth,projection,rear,sideDoor,stair,tau,
} from './site'

function box(a:number,b:number,n:number,d:number):P[]{
  return [point(a,n),point(b,n),point(b,d),point(a,d)]
}
function round(x:number,n:number,r:number):P[]{
  return Array.from({length:16},(_,j)=>point(x+r*Math.cos(j*tau/16),n+r*Math.sin(j*tau/16)))
}
const row=(x:number,r:number,direction=1)=>Array.from({length:33},(_,i)=>point(x+direction*r*Math.cos((i-16)*tau/64),r*Math.sin((i-16)*tau/64)))
const sides=[-1,1]
const doorway=1.617
const sideEntry=(s:number)=>s>0?northPass:centre
const floorPlan=[
  ...colonnade.map(n=>round(columnsAt,n,columnFoot)),
  ...sides.flatMap(s=>[
    box(0,3.519,s*portWidth,s*(half+projection)),
    box(10.523,stair,s*portWidth,s*(half+projection)),
    box(3.519,10.523,s*3.747,s*(half+projection)),
    box(stair,centre-sideDoor,s*(half-1.08),s*half),
    box(centre+sideDoor,rear,s*(half-1.08),s*half),
    box(stair,15.158,sideDoor*s,15.246*s),
    box(15.158,19.614,s*6.341,s*13.143),
    box(19.564,nave,s*1.333,s*2.983),
    box(19.564,nave,s*5.692,s*13.143),
    box(nave,sideEntry(s)-doorway,s*inner,s*12.971),
    box(sideEntry(s)+doorway,altarBay,s*inner,s*12.971),
    box(altarBay,rear,s*7.094,s*(half-1.059)),
    ...[1,2,3,4,5,6].map(k=>box(pillar(k)-.609,pillar(k)+.609,s*6.39,s*inner)),
    ...benches.map(({x,y})=>box(x,y,s*pewInside,s*pewOutside)),
    box(centre-2.193,centre-sideDoor,s*half,s*(half+.583)),
    box(centre+sideDoor,centre+2.193,s*half,s*(half+.583)),
  ]),
  box(centre-1.179,centre+1.179,6.431,inner),
  box(rear-.029,rear+.035,-ambulatory,ambulatory),
  row(rear,ambulatory),
  [...row(choir,choirRadius,-1),point(rear,choirRadius),point(rear,-choirRadius)],
]
const path=(...pts:P[])=>pts.map(([x,n])=>point(x,n))
const approaches=[
  path([-11,0],[-4,0],[4,0],[14,0],[19,0],[32,0],[49,0],[52.957,0]),
  path([centre,-23],[centre,-13],[centre,0]),
  path([centre,29],[centre,14.116],[northPass,14.116],[northPass,5.812],[centre,5.812],[centre,0]),
  path([1,28],[81,28],[90,19],[91,-16],[74,-24],[19,-23]),
]

function churchLevel(p:P){
  const [x,n]=local(p),a=Math.abs(n)
  if(x< -porch-.39||x>rear+ambulatory+2.79||a>half+1.916)return
  if(x<0){
    if(a>platform+.192)return
    return plinth*clamp(Math.min((x+porch+.134)/.841,(platform+.173-a)/.821),0,1)
  }
  if(Math.abs(x-centre)<2.201&&a>half)return plinth*clamp((half+1.764-a)/1.34,0,1)
  if(x<rear&&a<half+(x<stair?projection:0))return plinth
  if(a<2.356&&x>rear+ambulatory)return plinth*clamp((rear+ambulatory+2.771-x)/2.236,0,1)
}
function blocked(p:P,y:number){
  const [x,n]=local(p),a=Math.abs(n)
  if(a>half+1||x<-.045||x>rear)return
  if(y>4.992&&x<stair&&(x<3.398||x>10.523))return true
  if(y>3.575&&x>nave&&a>inner&&Math.abs(x-centre)<1.618)return true
  if(a>=pewInside-.298&&a<=pewOutside+.294&&y>plinth+1.168&&benches.some(({x:l,y:r})=>x>l-.291&&x<r+.293))return false
}

export function visit(name:string,pos:P,look:P,level:number,detail:string):Visit{
  return {name,pos,angle:Math.atan2(look[0]-pos[0],pos[1]-look[1]),
    pitch:Math.atan2(1.621+(level>1&&Math.abs(local(pos)[1])<inner&&local(pos)[0]>0?plinth:0)-level,dist(pos,look)),detail}
}
export const latinTrees:P[]=[...campusTrees,...yardLimes]
export const latin:District={
  sites:[
    {name:'Vor Frue Kirke',x:point(centre,0)[0],z:point(centre,0)[1],omit:['Klædeboe:248'],footprints:floorPlan},
    ...campusSites,
    petriSite,
  ],
  visits:[
    visit('Vor Frue Kirke',point(-14.841,-26.17),point(3.225,-3.186),9.874,
      'After the bombardment of 1807, C. F. Hansen rebuilt Copenhagen’s principal church around the surviving tower. The 1840 directory offered visits by arrangement. Step through the portico to enter.'),
    visit('Vor Frue · Kirkeskibet',point(23.61,.192),point(66.16,0),8.83,
      'Daylight enters behind the gallery columns and through three openings in the barrel vault. The marble Christ and the kneeling baptismal angel had only been here a year. Two apostles still stood in plaster.'),
    visit('Universitetet',cp(-48.672,-20.127),cp(9.408,-7.411),13.11,
      'Four years after its opening, Peder Malling’s seven gables face Hansen’s church. Walk through the western arch for the medieval university court. The library is still at Trinitatis.'),
    visit('Konsistoriegården',cp(-29.95,20.46),cp(-31.242,42.4),4.93,
      'The university meets here in the red brick remnant of the medieval bishop’s house. During the bombardment of 1807 the university archives were carried down into its vaulted cellar.'),
    visit('Metropolitanskolen',point(77.33,30.895),point(101.415,20.584),7.183,
      'This is Copenhagen’s Latin school. The long row of arches conceals a corridor running along the square, with classrooms on the other side.'),
    visit('Sankt Petri Kirke',pt(-40.446,-21.453),pt(-12.488,-1.364),41.935,
      'A gilt rooster tops Boye Junge’s copper spire. The church of the German congregation reopened in 1816 after the bombardment. Follow the path to the right for the south door.'),
    visit('Sankt Petri · Kirkeskibet',pt(-8.359,-.201),pt(13.043,.108),4.52,
      'From the western aisle, the medieval choir is framed by the crossing of the two transepts. The north arm was extended in the 1690s.'),
    visit('Sankt Petri · Gravkapellerne',pt(-44.739,9.212),pt(-44.713,21.742),4.567,
      'The tablets above the entrance commemorate the rebuilding of 1739. Cross the long aisle, pass between two family memorials and take the open doorway on the left into the walled burial garden.'),
    visit('Sankt Petri · Kapelgangen',pt(-25.794,24.108),pt(-53.49,24.267),4.052,
      'The eight brass chandeliers still hang above the long chapel aisle. Iron grilles enclose the private burial chambers. This end is the newer half of the building.'),
  ],
  passages:[...approaches,...universityPaths,...petriPaths],
  level:p=>churchLevel(p)??universityLevel(p)??petriLevel(p),
  blocked:(p,y)=>blocked(p,y)??petriCamera(p,y),
}
