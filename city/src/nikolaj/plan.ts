import type {District, Visit} from '../district'
import {dist,type P} from '../geometry'
import {axis,centre,end,flank,gate,half,inset,inner,oldTrees,path,piers,porch,pt,rect,roof,through,turret,watch,wing} from './site'
import {booths} from './booths'
import {crossroads} from './corners'
import {yardLevel} from './groundPlan'
import {depots} from './stockyard'
import {baseStair,blocked,flight,level,limit} from './stair'

export const nikolajTrees=oldTrees

function visit(name:string,pos:P,at:P,y:number,detail:string,height?:number):Visit{
  return {name,pos,angle:Math.atan2(at[0]-pos[0],pos[1]-at[1]),
    pitch:Math.atan2(1.62+(height??0)-y,dist(pos,at)),detail,height}
}

const masonry=[
  ...[-1,1].flatMap(s=>[
    rect(axis,-end,-inset,gate*s,half*s),
    rect(axis,-inset,5.406,inner*s,half*s),
    rect(axis,5.406,end,gate*s,half*s),
    rect(axis,end,wing,4.222*s,flank*s),
    rect(axis,10.448,12.326,3.717*s,4.267*s),
    rect(axis,8.118,10.141,4.031*s,4.243*s),
    rect(axis,wing,porch,3.655*s,half*s),
    rect(axis,12.288,wing,3.655*s,4.23*s),
    rect(axis,5.786,7.004,(flank-.85)*s,(flank+1.153)*s),
    rect(axis,11.86,13.096,(flank-.84)*s,(flank+.999)*s),
    rect(axis,7.712,11.472,(flank-.03)*s,(flank+.541)*s),
  ]),
  turret,rect(axis,...baseStair),
  ...piers.map(({g,width,length,arch})=>rect(g,-width*.5,width*.5,arch?through:0,length)),
]
const walk=path([-17,-2.36],[-11.46,-.21],[-6.47,0],[6.65,0],[16.2,0],[26.49,1.52])

export const nikolaj: District={
  sites:[
    {name:'St. Nicolai Vagttaarn',x:centre[0],z:centre[1],omit:['Øster:97'],footprints:masonry},
    {name:'Slagterboderne',x:pt(37,3)[0],z:pt(37,3)[1],omit:[],footprints:[
      ...oldTrees.map(([x,z]):P[]=>[[x-.289,z],[x,z-.289],[x+.289,z],[x,z+.289]]),
      ...booths.map(o=>o.footprint),
      ...booths.flatMap(o=>o.braces),
      ...depots,
    ]},
    crossroads,
  ],
  visits:[
    visit('St. Nicolai Vagttaarn',pt(71.17,-14.127),pt(3.737,-.11),21.195,
      'After the fire of 1795 the congregation lost its church. Four watchmen took turns looking for smoke from the open arches high above the clock. Walk through the pointed arch to reach the tower.'),
    visit('Viingaardstræde',pt(121.689,-41.823),pt(1.8,-15.872),20.13,
      'H. G. F. Holm painted this view towards the fire watch. Look for the coloured rosette outside glazier Köhler’s house and the great bunch of grapes above the wine cellar opposite.'),
    visit('Slagterboderne',pt(53.161,-37.32),pt(45.21,-33),1.753,
      'The old churchyard held 82 booths and pitches in 1840. Butchers hung meat in the open under the lifted shutters. Try the footpath between the two rows. The arrangement of individual stands is an estimate.'),
    visit('Hvælvingen',pt(-10.744,-15.88),pt(-6.48,1.82),4.63,
      'Look for the low passage through the nearest buttress. It gave pedestrians a way past the tower when this street was even narrower. Its twin on the other side still had a solid foot in 1840.'),
    visit('Taarnvagten',pt(2.669,-4.59),pt(32.74,-86),17.886,
      'The city listed four beds, two benches and a table for the watchmen. By day they signalled a fire with flags. The way up is open for this walk. Its stairs and fittings are reconstructed.',watch),
    visit('Over St. Nicolai',pt(-5.178,-3.976),pt(-82.61,-24.082),41.434,
      'Here the tower ended in battlements. The copper spire had fallen in 1795. Rainwater from this roof fed two cisterns in the fire watch.',roof),
  ],
  passages:[
    walk,
    path([57.79,-44.3],[59.23,-31.271],[59.66,-18.54],[60.13,3.8],[60.05,21.92],[59.26,41.08]),
    path([-4.936,-39.2],[32.6,-37.4],[59.91,-36.717],[94.46,-34.677],[113.24,-37.81]),
    path([13.97,.381],[25.91,-2.436],[47.13,-6.84],[68.5,-13.534]),
    path([-10.744,-15.88],[-7.43,-8.4],[-7.28,-2.367],[-7.714,-.1]),
    path([-11.873,-3.18],[-13.179,4.4],[-12.617,13.57]),
    path([18.5,-4.48],[18.08,.917],[20.41,6.1]),
    path([121.689,-41.823],[117.283,-40.631],[111.266,-39.62],[106.482,-37.679],[98.688,-36.513],[92.962,-35.278]),
    path([106.84,-52.14],[106.818,-46.643],[106.809,-37.77],[107.468,-30.615],[108.535,-22.165],[107.48,-14.022]),
  ],
  level:(p,h)=>level(p,h)??yardLevel(p),limit,blocked,flight,
}
