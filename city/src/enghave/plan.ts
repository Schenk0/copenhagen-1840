import type {District} from '../district'
import {look,position} from '../gates/site'
import type {P} from '../geometry'
import {avenue,deck,depth,growers,half,lodge,nursery,plots,pt,ropeSheds,ropewalks,shore,wing} from './site'

const walls:P[][]=[]
for(const side of [-1,1]){
  const n=side*depth
  for(const u of [-1,1])walls.push([pt(1.34*u,n-.185),pt(half*u,n-.185),pt(half*u,n+.185),pt(1.34*u,n+.185)])
  const x=side*half
  walls.push([pt(x-.211,-depth),pt(x+.211,-depth),pt(x+.211,depth),pt(x-.211,depth)])
}
export function hallHeight(p:P){
  const [u,n]=position(lodge,p)
  if(Math.abs(u)>half+.15||Math.abs(n)>depth+1.06)return
  return Math.abs(n)>depth+.311?deck*.54:deck
}

const timber=plots[5].f.point,frames=plots[9].f.point
const track=ropewalks[1].point
export const enghave:District={
  sites:[
    {name:'Enighedsværn',x:lodge.x,z:lodge.z,omit:[],footprints:[...walls,...wing.map(b=>b.p)]},
    {name:'Vesterbros Reberbaner',x:avenue.x,z:avenue.z,omit:[],footprints:ropeSheds.map(b=>b.p)},
    {name:'Bag Vesterbro',x:nursery[0].f.x,z:nursery[0].f.z,omit:[],footprints:nursery.map(b=>b.p)}
  ],
  level:p=>p[0]<-1040&&p[1]>638&&p[1]<743?hallHeight(p):undefined,
  visits:[
    look('Enighedsværn',pt(-3.591,28.27),pt(.891,3.613),3.515,
      'The shooting society had meeting rooms near the timber yards. In 1840 it went bankrupt and the property came up for auction. Walk through the open doors into the hall.'),
    look('Salen i Enighedsværn',pt(-12.72,-2.628),pt(3.88,.5),1.53,
      'Outside the city gates the societies could meet, eat and hold festivities. The high windows, painted timber, coffee and papers suggest a room in use. The furnishings are imagined.',deck),
    look('Lystgangen',pt(3.142,43.72),pt(0,7.88),3.379,
      'The double row of trees opens on to the pasture between the road and Kalvebod Strand. This arrangement of the pleasure garden is conjectural.'),
    look('Ved Vænget',shore(131.82,6.53),shore(146.77,-2.62),1.72,
      'People walked across the fields for a summer view of the water. From here the bank runs west past gardens and the long rope walks.'),
    look('Tømmerpladserne',timber(-9.419,4.118),timber(-.172,-12.938),3.411,
      'Timber merchants leased ground along this part of the shore. A period account names thirteen lots. Walk between the boards to look back towards the spires.'),
    look('Plankestablerne',frames(1.845,-19.33),frames(-2.39,-3.18),1.631,
      'Fresh planks lie in layers. Thin cross pieces keep the faces apart and let the wind through. The stock and the timber huts here are staged.'),
    look('Den lange Reberbane',track(7.84,4.94),track(12.05,.37),1.586,
      'Long narrow strips ran from the houses of Vesterbro down towards the beach. The rope maker needs a clear line for the yarn. Follow it through the field.'),
    look('Bag Vesterbro',growers.point(12.933,1.135),growers.point(2.139,6.571),1.611,
      'Behind the roadside inns lay working yards, gardens and meadows. Look through the nursery towards the men at work on the rope walks.')
  ],
  passages:[
    [pt(0,18),pt(0,6),pt(0,0),pt(0,-13)],
    [pt(-13,0),pt(0,0),pt(13,0)]
  ]
}
