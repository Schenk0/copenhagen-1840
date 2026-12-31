import {gateSite,toCastle} from './westPlan'
import {wallEdge,landingEdge,lionLine,centreLine} from './water'
import {care,laurel,lawns,railing,streetFences,watchHouse,wings} from './lots'
import type {District,Visit} from '../district'
import type {P} from '../geometry'
import {centre,depth,faces,half,length,outline,projection,pt,rect,spire,stair,tower,twins,width} from './site'

const steps=Array.from({length:8},(_,i):P=>{
  const a=(i+.5)*Math.PI/4
  return pt(2.552*Math.sin(a),stair+2.552*Math.cos(a))
})
const bridge=faces.flatMap(s=>[
  rect(lionLine,centreLine+s*2.984,1.354,2.333),
  rect(wallEdge-.141,centreLine+s*1.724,.981,.936),
  rect(wallEdge-.162,centreLine+s*7.978,.526,13.07),
  rect((wallEdge+landingEdge)*.5+.56,centreLine+s*1.226,landingEdge-wallEdge+2.585,.125)
])
const body=[rect(0,0,length,width),rect(0,-8.41,spire,6.65),rect(0,6.587,3.546,3.16),steps,
  rect(-3.701,-6.762,2.707,3.407),rect(3.585,-6.352,4.16,2.541),
  ...faces.flatMap(s=>[
    rect(s*twins,depth+projection/2,tower,projection),
    ...faces.map(q=>rect(s*(half+.592),q*2.761,1.237,2.258)),
  ])]
export function visit(name:string,from:P,to:P,h:number,detail:string):Visit{
  const pos=pt(...from),[x,z]=pt(...to),dx=x-pos[0],dz=z-pos[1]
  return {name,pos,angle:Math.atan2(dx,-dz),pitch:Math.atan2(1.62-h,Math.hypot(dx,dz)),detail}
}

export const rosenborg:District={
  sites:[gateSite,{name:'Rosenborg Slot',x:centre[0],z:centre[1],omit:['Sankt Annæ Vester:491'],footprints:[...body,...bridge,...lawns.flatMap(p=>railing(p,.058))]},
    {name:'Fodgardens Caserne',x:laurel.axis.x,z:laurel.axis.z,omit:['Sankt Annæ Vester:493','Sankt Annæ Vester:492'],
      footprints:[laurel.p,care.p,watchHouse.p,...wings.map(g=>g.p),...streetFences.flatMap(p=>railing(p))]}],
  visits:[
    visit('Rosenborg Slot',[84.874,55.217],[-1.42,.51],16.53,
      'The towers rise above a red wash with the joints picked out in dark paint. Henrich Christian From painted this end of Rosenborg from the garden in 1838, the year the royal collection opened to visitors.'),
    visit('Grønne Bro',[86.621,4.76],[.031,1.92],15.485,
      'Two copper lions guard the little wooden bridge. Look closely at their mouths. One bares its teeth. Beyond them is the only stretch of the old moat we can place here with confidence.'),
    visit('Trappetaarnet',[4.44,25.24],[.32,8.85],6.827,
      'A double stair once climbed the garden front. Since 1758 visitors could enter at the foot of the little eight-sided tower. In 1840 you had to arrange the visit in advance with Stouenberg, who lived on the grounds. The doors are closed this morning.'),
    visit('Slotsporten',[-98.621,9.444],[-50,7],9.581,
      'Christian V’s crown and the year 1672 mark the way into Rosenborg from Øster Voldgade. Step through the arch and look left for the two flights of steps up to the commandant’s house.'),
    visit('Portbygningen',[-76,8.29],[-33.5,6.311],8.297,
      'Look for yellow brick on your left, red on the right. Once a bridge rose against this tower. The pulleys remain, though the drawbridge came down for good in 1783. Pass beneath the two white vaults to reach the castle.'),
    visit('Kavalergangen',[113,-66],[115,90],3.682,
      'Follow the avenue to the crossing, then turn left along the broad gravel walk for the view down to the lions. These lindens and their neighbours in Damegangen were first planted in 1664. The winding side paths came much later.'),
    visit('Fodgardens Caserne',[-39.5,-141.163],[-76,-146],5.719,
      'The Foot Guards moved into a former orangery in 1786. The long low wings will gain an extra storey after 1845. Turn your back to the windows to see the ground where the men drill.'),
    visit('Livgarden til Fods',[-35.829,-155.413],[-24.32,-142.694],1.548,
      'Watch the instructor turn towards the two ranks. Beyond them a drummer leads the step across the field. Zeuthen painted two small drill parties here in 1843. The exercise itself is imagined.')
  ],
  passages:[toCastle,outline([73,centreLine],[26,centreLine]),outline([-25.12,-15],[-25.483,-1.272],[-25.984,8.704],[-22.942,15],[.3,15],[26,15],[26,-15],[-25.12,-15]),
    outline([112,-140],[114,6.102],[116.74,127]),outline([-41,-185],[-41,-70])]
}
