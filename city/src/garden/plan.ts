import type {District} from '../district'
import {look} from '../gates/site'
import {rectangle} from '../holmen/yard/plan'
import {pt,outline} from '../rosenborg/site'
import {svane,rim,booths,gate,canal,crossing,loge as f,portals,fence} from './site'

export const garden:District={
  sites:[
    {name:'Drengen og Svanen',x:svane.x,z:svane.z,omit:[],footprints:[
      Array.from({length:44},(_,i)=>svane.point((rim+.148)*Math.cos(i*Math.PI/22),(rim+.148)*Math.sin(i*Math.PI/22)))]},
    {name:'Butikspavillonerne',x:gate.x,z:gate.z,omit:[],footprints:[
      ...booths.map(u=>rectangle(gate,u-2.28,u+2.28,.25,5.19)),
      ...fence.map(([a,b])=>rectangle(gate,a,b,.491,.973)),
      ...portals.flatMap(u=>[-1,1].map(s=>rectangle(gate,u+s*2.519,u+s*2.783,.207,3.396)))
    ]},
    {name:'Frugthaven',x:pt(193,219)[0],z:pt(193,219)[1],omit:[],footprints:
      crossing.flatMap(u=>[-1,1].map(s=>outline([u+s*1.28,canal(u)-5.49],[u+s*1.413,canal(u)-5.49],
        [u+s*1.413,canal(u)+5.49],[u+s*1.28,canal(u)+5.49])))},

    {name:'Herkuleslogen',x:f.x,z:f.z,omit:[],footprints:[
      rectangle(f,-7.12,7.12,-2.083,-10.751),
      rectangle(f,-.847,.847,-1.643,-.06),
      ...[-1,1].flatMap(s=>[rectangle(f,3.617*s,7.283*s,0,-2.417),
        rectangle(f,s*2.541-.569,s*2.541+.569,.16,-1.013)])
    ]}
  ],
  visits:[
    look('Drengen og Svanen',svane.point(6.142,6.124),svane.point(-.476,.352),1.457,
      'The bronze group of a boy riding a swan was only three years old. Hermann Ernst Freund modelled it and J. B. Dalhoff cast it. The bronze in the garden today is a later casting.'),
    look('Runddelen',pt(179.958,47.172),pt(169.583,49.683),1.187,
      'Complaints about the children in the garden tell us something of their pleasures. Girls played ball here, boys played with coins on the pavement, and nurses met by the fountain.'),
    look('Kronprinsessegade',gate.point(145.43,-7.581),gate.point(100.514,.653),2.697,
      'After the fire of 1795 land on this side of the garden was sold for building. The new street opened in 1804. Fourteen tiny shops were let by auction the following spring.'),
    look('Gitterporten',gate.point(124.887,-8.483),gate.point(123.438,.622),2.996,
      'Peter Meyn drew the great gate in the iron fence. Walk through and follow the path across the garden towards the castle.'),
    look('Butikspavillonerne',gate.point(237.116,-5.987),gate.point(242.417,.431),2.316,
      'A pastry cook and a hosier were among the first tenants. A satirist who came this way in 1806 joked that all but two of the shops were shut.'),
    look('Conditorens Borde',gate.point(245.915,15.389),gate.point(235,8.265),1.36,
      'H. C. Firmenich once offered ice, punch and lemonade at the pavilion. He also held one of the little shops on the garden boundary. The tables here suggest that trade.'),
    look('Fiskedammen',pt(86.146,167.314),pt(174.51,179.416),1.775,
      'The long fish pond divided the winding public walks from the royal kitchen garden. Stand by the water to see a quite different side of the pavilion.'),
    look('Køkkenhaven ved Rosenborg',pt(79.729,187.65),pt(110.643,204.846),1.208,
      'Walk between the low cultivation frames to the fruit trees. The court took what it needed from these gardens and the surplus went to market.'),
    look('Frugthaven',pt(254.43,212.683),pt(163,207.566),1.811,
      'This was a working garden. A visitor on the public side would usually have had to settle for a view between the railings. The two wooden crossings let you explore the rows.'),

    look('For Enden af Kavalergangen',pt(116.673,99.465),f.point(0,-.641),3.238,
      'The two old lime avenues survived the fashion for winding paths. Look down the tunnel of branches towards the white figures at its end.'),
    look('Herkuleslogen',f.point(-5.238,16.66),f.point(.023,-.01),3.98,
      'Look between the fluted columns for Hercules and the lion. Walk around the end of Harsdorff’s architectural screen to see where it meets the older timber house.'),
    look('Herkulesgruppen',f.point(1.71,4.716),f.point(0,-.612),2.437,
      'The marble group came to the garden from Italy. The two niches at the sides hold smaller figures. Above each of them an even smaller scene is carved in low relief.')
  ],
  passages:[
    ...portals.map(u=>[gate.point(u,-5.349),gate.point(u,9.241)]),
    [gate.point(5.36,-4.76),gate.point(160,-4.76),gate.point(250,-4.76),gate.point(388,-4.76)],
    outline([77.5,182],[77.5,186.54],[100,187.277],[140,189.013],[244.901,195.279],[257.24,196.584]),

    outline([114.741,12],[117.26,124],[117.31,141],[128,142],[132,156],[168,162],[212,162],[208,64]),
    [f.point(-1.425,10),f.point(-1.425,-1.316),f.point(-1.425,1.34),f.point(1.392,1.322),f.point(1.392,-1.32)],
    ...crossing.map(u=>outline([u,canal(u)-8],[u,canal(u)+8]))
  ]
}
