import type {District,Site} from '../district'
import type {P} from '../geometry'
import {look} from '../gates/site'
import {anchors,anvil,awning,bars,barrels,battens,bay,boatStock,boats,box,canvas,cooperStock,
  dockside,dockTimber,flax,half,hoist,hurdles,irons,lineLength,pt,rail,ropeStock,route,scenery,sets,shed,
  signs,span,stocks,width} from './layout'
import {blocked,bridge,drop,flight,level,limit,rails} from './staging'

function site(name:string,[x,z]:P,footprints:P[][]):Site{
  return {name,x,z,footprints,omit:[]}
}
const piles=(stock:typeof stocks)=>stock.map(o=>o.bounds)
const hulls=boats.map(({f,x,n,l,b})=>box(f,x,n,l+.537,b+.428))

export const gammelholm:District={
  sites:[
    site('Tømmerstablerne',pt(5.5,55),[
      ...rails,...piles(stocks),box(hoist,0,0,4.745,3.713)
    ]),
    site('Theatrets Malersal',pt(-14,110),[
      ...sets.map(([x,n,w])=>box(scenery,x,n+.621,w,2.218)),...piles(battens),
      box(rail,10.5,.319,21.319,1.134)
    ]),
    site('Rebslagerne',pt(54,50),[
      box(flax,lineLength/2,0,lineLength,2.236),...piles(ropeStock)
    ]),
    site('Bødkernes Gaard',pt(16,-17),[
      ...piles(cooperStock),...signs.flatMap(s=>Array.from({length:6},(_,i)=>box(awning,i*width/5,span*s,.341,.341))),
      ...barrels.map(x=>box(awning,x,0,3.657,2.984))
    ]),
    site('Jernhaven',pt(-21,-27),[
      ...hurdles.map(({f,w})=>box(f,w/2,0,w,.324)),...anchors.map(x=>box(irons,x,.242,3.237,2.7)),
      box(anvil,0,0,1.034,.837),box(bars,5.718,0,11.573,2.119)
    ]),
    site('Træskuret',pt(157,27),[
      ...piles(boatStock),...hulls.slice(0,3),
      ...signs.flatMap(s=>Array.from({length:7},(_,i)=>box(shed,i*bay,s*half,.411,.39)))
    ]),
    site('Kalkgaarden',pt(44,-49),[
      hulls[3],box(canvas,3,.319,6.331,1.133),box(canvas,15,.319,6.331,1.133),
      dockTimber.bounds
    ])
  ],
  visits:[
    look('Tømmerbroen',bridge.point(56,1.041),hoist.point(-7,-.634),3.959,
      'Climb over the stacks for a view towards the anchor forge. A lane beneath the span lets the yard hands pass under the timber.',drop),
    look('Tømmerpladsen',pt(-12,55),hoist.point(0,-2),4.193,
      'Look for the two ways through the stacks. From the yard floor the hoist appears between the timber piers.'),
    look('Theatrets Kulisser',pt(-1.672,97.826),scenery.point(5.178,-.138),3.128,
      'In 1839 the theatre took part of the old storehouse for a painting room. Here imagined stage flats wait to be carried across the canal.'),
    look('Rebslagerne',flax.point(9.68,4.562),flax.point(.543,0),1.847,
      'Beside the long ropewalk, strands of hemp meet in a rope-maker’s top. The hooks at the head of the line twist the yarn.'),
    look('Bødkernes Gaard',pt(3.1,-28.746),awning.point(10.633,-.873),2.056,
      'Casks for the fleet. Look for the curved staves held together by temporary hoops beneath the awning.'),
    look('Jernhaven',pt(-28.13,-24.3),pt(-16.29,-29.3),1.978,
      'Iron stock, anchor flukes and bundled bars between the cooperage and the main storehouse. A later plan marks an iron yard here.'),
    look('Chalupværftet',shed.point(-3.646,1.651),shed.point(19,0),2.544,
      'Follow the frames of the long open boat under the timber shed. The line of the keel runs from stem to stern.'),
    look('Gamle Doks Bolværk',dockside.point(2.559,6.782),dockside.point(25.446,-10.984),1.941,
      'Boats hauled up for repair beside Gamle Dok. The once great dock was already a haven for small craft.'),
    look('Udsigten fra Gammelholm',[552.24,152.91],[614,265],14.66,
      'Start at the spiral of Vor Frelsers on the left. Follow the masts across to the double gable at Brogade, then the wooden span of Knippelsbro. H. G. F. Holm drew this stretch of harbour around 1840.')
  ],
  passages:[
    [bridge.point(-3,0),bridge.point(71,0)],
    route([-17,55],[9,55],[10.23,59],[26,59],[26,82],[25,98]),
    route([-16.19,7.571],[-7.182,12.301],[4,14],[16,18.3],[27,19]),
    route([1,-16],[8,-16],[17,-16],[30,-16],[37,-11]),
    route([-5,-27],[-12.442,-30.66],[-16,-30.9],[-20,-29],[-29,-25],[-34,-22]),
    [flax.point(-1,3.73),flax.point(76,3.73)],
    [shed.point(-2,2.611),shed.point(34,2.611)]
  ],
  level,flight,limit,blocked
}
