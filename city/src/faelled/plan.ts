import type {District} from '../district'
import type {Mill} from '../defence/avenue'
import {windward} from '../defence/wind'
import {local} from '../rosenborg/walks'
import {look} from '../gates/site'
import {elevation,grade} from '../glacis/site'
import type {Frame,P} from '../geometry'
import {at,avenue,bark,barkShed,box,broad,camp,drill,fork,keepers,lane,line,
  lodge,milk,millHouse,north,pool,racing,rise,south,town,woodlot} from './site'

export const mill:Mill={name:'Barkmøllen',at:local(bark.point(0,0)),period:17.856,start:1.106,post:true}
export const wind=windward(mill.at)
export const level=grade+.391
// The cut of the water through the existing meadow, found on each ray.
// Keep the shallows outside the collision line.
export const shore=Array.from({length:48},(_,i)=>{
  const a=i*Math.PI/24
  let lo=0,hi=31
  const p=(r:number)=>pool.point(r*Math.cos(a),r*Math.sin(a))
  for(let j=0;j<12;j++){
    const m=(lo+hi)*.5
    if(grade+elevation(...p(m))<level)lo=m
    else hi=m
  }
  return p(lo)
})

export const tents=[-17,-10,-3,4,11].map(x=>box(camp,x,9.76,4.736,5.348))
const site=(name:string,{x,z}:Frame,...footprints:P[][])=>({name,x,z,footprints,omit:[]})
function view(name:string,pos:P,to:P,h:number,detail:string){
  return look(name,pos,to,h+elevation(...to)-elevation(...pos),detail)
}
export const faelled:District={
  sites:[
    site('Ved Fælledveien',avenue,...town.map(h=>h.p)),
    site('Malkepladsen',milk,...[-1,1].flatMap(s=>[-1,1].map(t=>box(milk,3.8*s,3.2*t,.173,.173)))),
    site('Barkmøllen',wind,box(wind,0,0,3.63,3.42),box(wind,0,0,.941,6.311),box(wind,0,0,6.316,.99),
      box(wind,-.519,-6.852,1.377,7.89),box(wind,0,-2.729,4.42,.605),box(barkShed,0,-2.33,13.07,.26)),
    site('Ved Barkmølleveien',millHouse.f,millHouse.p),
    site('Nørre Allé',fork,...keepers.map(h=>h.p)),
    site('Vandhullet',pool,shore),
    site('Nørrefælled',camp,...tents),
    site('Blegdamsfælled',lodge,...[-1,1].flatMap(s=>[-1,1].map(t=>box(lodge,4.123*s,2.77*t,.19,.19))))
  ],
  visits:[
    view('Ved Fælledveien',at(-12.2,-2.62),at(8.655,9.151),2.71,
      'Three roads meet above the bleaching fields. Take the straight avenue out to the common, or pass the village houses and follow the lane to the mill.'),
    view('Malkepladsen',milk.point(-10.56,6.43),milk.point(2.84,-1.46),1.515,
      'Dairy cattle once gathered by the mouth of Fælledvej for milking. Look beyond the pails and tubs for the herd. The church on what became Sankt Hans Torv was still two decades away.'),
    view('Barkmølleveien',millHouse.f.point(10.075,14.254),millHouse.f.point(.962,4.274),2.433,
      'The short lane led to a mill for the leather trade. Town and country met in these gardens. The farmhouse and its flowering yard are an interpretation.'),
    view('Barkmøllen',wind.point(23.165,27.153),wind.point(.17,1.373),9.015,
      'In the yard, oak bark is dried and tied in bundles. Ground fine in the windmill, it gave tanners a powder they could steep with hides. The mill disappeared in 1856.'),
    view('Barkladen',woodlot.point(-5.238,8.136),woodlot.point(1.883,.740),1.822,
      'Look for the pale sapwood where bark has been peeled from the trunks. This cutting place and the carts bringing bark to the mill are imagined.'),
    view('Nørre Allé',fork.point(-14.351,-4.485),fork.point(8.13,7.42),3.93,
      'The avenue was laid out in 1744. Look between the trees. The open ground on one side was Nørre Fælled, on the other Blegdamsfælled.'),
    view('Faarefolden',at(538.189,145.858),at(538,158),.572,
      'Across the common a shepherd can shift the boundaries of this little fold simply by moving its hurdles. Step through the opening to find the ewes and lambs.'),
    view('Nørrefælled',camp.point(13.71,-16.251),camp.point(-1.973,8.664),4.353,
      'The army shared Copenhagen’s grazing grounds. Pass the tents to find a detachment at exercise. The bivouac is an imagined stop on a morning out from barracks.'),
    view('Exercits paa Fælleden',drill.point(-6.326,8.831),drill.point(1.026,-1.788),1.147,
      'Watch the line of muskets move together. Along the avenue the cattle are already out on the grass. No record places these particular men here on this morning.'),
    view('Vandhullet',pool.point(18.931,-14.595),pool.point(8.746,-5.911),.881,
      'Several small pools break up the grass in the 1841 plan. Here the water fills a shallow hollow beside the track. Look among the reeds for the geese.'),
    view('Blegdamsfælled',racing.point(-13.938,36.98),racing.point(2.512,34.339),2.229,
      'Eleven days until the races. Horses ran here on 21 and 22 June 1840. This practice ride imagines a smaller circuit on the grass while the carpenters prepare the rails.'),
    view('Over Blegdammen',rise.point(-6.631,9.481),rise.point(-.514,-7.631),4.49,
      'A little company on the rise above the bleaching grounds. Follow the kite string up into the wind. This outing and the shape of the hill are imagined.')
  ],
  passages:[
    [...north.slice(0,5),at(766,0)],[...broad.slice(0,3),at(-54,174)],south,lane,
    line(milk,[-10,1.218],[-3,1.218],[3,1.218],[8,1.218]),
    line(wind,[10,20],[8,7],[7,1],[7,-5],[6,-13]),
    line(camp,[19,3],[6,3],[-13,3],[-21,3]),
    line(lodge,[-11,1.312],[-3,1.312],[3,1.312],[10,1.312])
  ]
}
