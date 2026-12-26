import type {District} from '../district'
import {clamp,type P} from '../geometry'
import {look} from '../gates/site'
import {countryLevel} from './site'
import {estate,jetty,jettyLength,jettyWidth,lakeCoordinates,landingHeight,point,properties,strips} from './lots'

const block=properties.map(({name,frame:{x,z},farms})=>({
  name,x,z,omit:[],footprints:farms.map(f=>f.p)
}))
const closeToJetty=([x,z]:P)=>Math.abs(x-jetty[0])<10&&Math.abs(z-jetty[1])<10
export function pierHeight(p:P){
  if(!closeToJetty(p))return
  const [u,n]=lakeCoordinates(p)
  if(n<=.816&&n>=-jettyLength&&Math.abs(u-217)<jettyWidth+.09)return landingHeight
}
const road=(...p:P[])=>p.map(a=>point(...a))
const grass=[-631,641] as P
const byre=estate(16)
const rows=estate(21)
export const glacis:District={
  sites:[
    ...block,
    {name:'Blegdamme',x:point(214,198)[0],z:point(214,198)[1],omit:[],
      footprints:strips.flatMap(b=>b.buildings.map(f=>f.p))}
  ],
  visits:[
    look('Dosseringen',point(231.374,1.644),point(216,-6.269),2.348,
      'Follow the low bank of Sortedamssøen. Two women watch a rowing boat from a wooden landing. The scene is an interpretation of a view Christen Købke painted in 1838.'),
    look('Blegdammen',point(213.44,102.74),point(220.91,179.58),.156,
      'Between Blegdamsvej and the water, long narrow plots gave the bleachers space to lay out linen in the sun. Follow the strips down to the lake.'),
    look('Blegdamsvei',point(252.03,227.118),point(186,221.716),3.59,
      'A line of small homes, drying yards and sheds on one side of the road. On the other the common opens out towards the north. The exact buildings and planting are estimates.'),
    look('Ved Søerne',[-882,-867],[-1005,-868],5.614,
      'The road across the narrow neck between the lakes leads out towards Nørrebro. Look left and right for water.'),
    look('Kalvebod Strand',grass,[-630,626],.632,
      'Walk on towards the strand with the town behind you. The height of the ground, the shepherd and the grazing flock are imagined.'),
    look('Udenfor Amagerport',byre.point(-6,-9),byre.point(5,15),2.678,
      'The ground immediately outside the gate was divided into smaller plots. Beyond them the common stretched away towards the coast.'),
    look('Amagerhaverne',rows.point(-19.357,-4.32),rows.point(-14.65,1.863),.676,
      'The kitchen gardens on Amager supplied the markets in town. Look for the straw skeps beyond the vegetable rows. These beds, workers and hives are staged.'),
    look('Amager Fælled',[1764,753],[1767,740],.758,
      'A herd grazing on the common. The low fields and tracks are drawn from the 1841 plate for the city’s land on Amager.'),
    look('Østerbroes Allé',[422,-1771],[459,-1641],4.512,
      'Follow the trees back towards the city. Where the carriageway disappears through the earthen defences, the gatekeeper controls traffic through Østerport.'),
  ],
  passages:[
    road([217,1.03],[217,13],[219,18],[297,18]),
    road([194.55,109.24],[194.55,150.42],[194.55,204.09],[194.55,227]),
    road([-300,226],[305,227],[648,228]),
    [[-742,-842],[-768,-858],[-896,-867],[-1015,-870]],
    [[420,-1779],[455,-1660]],
    [byre.point(0,-11),byre.point(0,0),byre.point(20,0)]
  ],
  level:p=>pierHeight(p)??countryLevel(p),
  limit(p,y,pad){
    if(!closeToJetty(p))return
    const [u,n]=lakeCoordinates(p)
    if(n>.47||n< -jettyLength-.38||Math.abs(u-217)>jettyWidth+.14)return
    const k=jettyWidth-pad
    return point(217+clamp(u-217,-k,k),Math.max(n,pad-jettyLength))
  }
}
