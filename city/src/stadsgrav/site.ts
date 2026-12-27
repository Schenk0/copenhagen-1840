import {along,frame,random,type P} from '../geometry'
import land from '../../data/waters.json'
import {countryTrees,elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'

export const ground=(p:P)=>grade+elevation(...p)
export const keeper=frame([-1028,-313],0,1)
export const landing=along([-1167,-345],[-870,-849])
export const net=frame(landing.point(204,-7.2),landing.dx,landing.dz)
export const inlet=along([-843,-887],[-568,-1184])
export const sound=along([-267,-1574],[-127,-1804])
export const lakes=(land.water as P[][]).filter(ring=>ring.some(([x,z])=>
  x===inlet.x&&z===inlet.z || x===landing.x&&z===landing.z || x===-1370&&z===368))
export const timber=frame(inlet.point(330,-9.5),inlet.dx,inlet.dz)
export const gable=frame([-256,-1478],0,1)
export const laundry=frame([-53,-1421],1,0)
export const memorial=frame([207,-1657],0,1)
export const guard=along([-1066,-132],[-1062,-127])
export const ditch=along([-908,-396],[-907,-381])
export const redoubt=along([-769,-582],[-764,-559])
export const toll=along([-796,-833],[-819,-806])
export const arch=frame([-427,-992],0,1)

export const avenues:P[][]=[
  [[105.8,-1657],[135,-1657],[188,-1657]],
  [[194,-1699],[178,-1699],[178,-1609],[194,-1609]],
  [[145,-1699],[145,-1609]],[[161,-1699],[161,-1609]],
  [[188,-1684],[188,-1671],[188,-1642],[188,-1625]],
  ...[-1699,-1684,-1671,-1642,-1625,-1609].map((z):P[]=>[[132,z],[216,z]]),
  [[132,-1699],[132,-1609]],[[216,-1699],[216,-1671]],
  [[216,-1642],[216,-1609]],[[216,-1671],[216,-1642]],[[216,-1657],[209,-1657]],
  [[162,-1609],[161,-1590],[141,-1579],[113,-1569]]
]
export const gates:P[][]=[
  [[126,-1705],[126,-1660]],[[126,-1654],[126,-1603],[159,-1603]],
  [[165,-1603],[222,-1603],[222,-1705],[126,-1705]]
]

// Spurs follow the backs of the angular banks. The winding lines are
// imagined foot traffic on the grass, distinct from Sterm's roads.
export const tracks:P[][]=[
  [[-1113,-96],[-1080,-119],guard.point(0,4.1),[-1044,-151],[-999,-192],[-945,-243],[-912,-272],[-907,-316],ditch.point(-12,-5),ditch.point(3,-5),[-918,-455],[-895,-475],[-784,-503],[-760,-521],redoubt.point(1,-5),redoubt.point(-15,-6),[-763,-637],[-743,-707],[-690,-793]],
  [[-1085,-202],[-1079,-184],[-1083,-169],[-1096,-158]],
  [[-995,-312],keeper.point(-4,14),keeper.point(-1,7),keeper.point(10,6),[-1022,-278],[-1005,-247]],
  [[-994,-324],keeper.point(-10,8.6),keeper.point(-4.822,9.41),keeper.point(-1,7)],
  [[-980,-414],[-951,-397],ditch.point(3,-5)],
  [[-965,-515],[-1014,-510],net.point(0,-14),net.point(-4,-5),net.point(-10,-4),net.point(-14,-6),[-1082,-435]],
  [[-903,-715],[-869,-658],[-816,-608],redoubt.point(1,-5)],
  [[-782,-858],toll.point(-14.8,-4),toll.point(1,-4),toll.point(14,-4),[-823,-819],[-830,-810]],
  [[-777,-858],[-762,-873],[-728,-887],[-665,-853]],
  [[-575,-1052],[-594,-1061],timber.point(-9,-7),timber.point(0,-5),timber.point(9,-5),[-578,-1129]],
  [[-585,-1044],[-546,-1018],[-453,-1013],arch.point(-6,-3),arch.point(13,-3),[-439,-973],[-522,-936],[-615,-899]],
  [[-579,-1154],[-506,-1103],[-431,-1088],[-418,-1033],arch.point(-6,-3)],
  [[-303,-1377],[-274,-1429],gable.point(21,8.67),gable.point(11,8.37),gable.point(0,8),gable.point(-14,8.08),gable.point(-20,8.41),[-242,-1529],[-245,-1554]],
  [[-179,-1434],[-166,-1476],[-204,-1509],gable.point(0,8)],
  [[-179,-1434],[-145,-1418],[-82,-1428],laundry.point(-9,6),laundry.point(8,6),[-30,-1466],[-35,-1532],[-72,-1596]],
  [[-426,-1298],[-414,-1240],[-422,-1166],[-431,-1088]],
  [inlet.point(153,-11.5),inlet.point(158,-7),inlet.point(164,-3.51),inlet.point(168,-3.07),inlet.point(182,-11.4)],
  [sound.point(119,-23),sound.point(130,-11.65),sound.point(134,-4.41),sound.point(140,-2.61),sound.point(152,-3.72),
    sound.point(159,-7.42),sound.point(174,-24.62)]
]

export const stadsgravTrees:Grove[]=[]
const r=random(1839)
function tree(at:P,scale:number,height=1){
  stadsgravTrees.push({at,scale,height:scale*height})
}
for(const [x,z] of [[-1085,-124],[-1062,-146],[-1049,-160],[-970,-232],[-950,-273],[-999,-282],
  [-1009,-327],[-1007,-342],[-1014,-352],[-909,-354],[-919,-381],[-921,-409],[-917,-457],
  [-1063,-497],[-1047,-539],[-1025,-554],[-1005,-558],[-780,-569],[-782,-575],[-781,-594],
  [-771,-616],[-835,-642],[-846,-642],[-800,-756],[-778,-827],[-787,-816],[-780,-811],[-751,-828],
  [-724,-897],[-599,-1104],[-594,-1113],[-588,-1087],[-591,-1052],[-546,-1028],[-453,-1004],
  [-430,-1011],[-438,-975],[-438,-967],[-413,-965],[-412,-1060],[-423,-1191],[-420,-1199],
  [-277,-1431],[-272,-1444],[-265,-1441],[-275,-1473],[-273,-1489],[-242,-1491],[-232,-1468],
  [-137,-1428],[-94,-1419],[-65,-1405],[-41,-1408],[-34,-1414],[-67,-1441],[-62,-1448],[-23,-1491],
  [-40,-1498],[-18,-1533],[120,-1663],[121,-1651],[140,-1588],[151,-1581]])
  tree([x,z],.825+r()*.65,.82+r()*.284)
for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)tree(keeper.point(5.2*i+1,-9-j*4.48),.636+r()*.261,.772)
for(const s of [-1,1]){
  for(let i=0;i<5;i++)tree(arch.point((i-2)*5.82,-3+s*3.43),.91+r()*.43,1.21)
  for(let x=136;x<185;x+=8.7)tree([x,-1657+s*4.02],.946+r()*.222,1.13)
  for(let i=0;i<10;i++)tree([s<0?129:219,-1695+i*9.144],.69+r()*.227,1.36)
  for(let i=0;i<7;i++)tree([136+11.462*i,-1654+s*48.113],.784+r()*.196,1.183)
  for(let i=0;i<4;i++)tree(memorial.point(s*(10+r()*2),5-i*4),1.027+r()*.138,1.008)
}

// Break the long straight avenues in silhouette with little groups
// reaching out over the water. Leave gaps opposite the two boat views.
const willows:Grove[]=[]
for(const [f,u,k] of [
  [inlet,159,1.63],[inlet,172,.91],[inlet,194,1.35],[inlet,242,1.24],
  [sound,129,1.52],[sound,158,1.29],[sound,180,1.62],[sound,84,1.33],
  [landing,178,1.31],[landing,232,1.42],[landing,282,1.17],[landing,417,1.63],
  [along([-761,-1239],[-1007,-881]),111,1.53],[along([-761,-1239],[-1007,-881]),198,1.87],
  [along([-147,-2145],[-346,-1797]),259,1.58],[along([-346,-1797],[-535,-1544]),45,1.7],
  [along([-346,-1797],[-535,-1544]),89,1.24],[along([-1370,368],[-1270,-147]),196,1.52],
  [along([-1370,368],[-1270,-147]),222,1.83],[along([-1370,368],[-1270,-147]),384,1.16],
  [along([-565.21,-703.31],[-716.8,-695.95]),118,1.32]
] as const){
  const at=f.point(u,-1.45-r()*1.14)
  willows.push({at,scale:k,height:k*(.744+.227*r())})
  if(k>1.3)tree(f.point(u-3.98,-1.335),k*.619,.691)
}
stadsgravTrees.push(...willows)

const clearings=[guard,keeper,net,ditch,redoubt,toll,timber,arch,gable,laundry].map(f=>f.point(0,0))
export function stadsgravTracks(g:CanvasRenderingContext2D,plants:Bed[]){
  const keep=([x,z]:P)=>{
    if(z> -74||x< -1136||x>231||z< -1718)return true
    if(x>119&&z< -1599&&z> -1711)return false
    return !clearings.some(([u,v])=>(x-u)**2+(z-v)**2<18**2)
  }
  for(let i=countryTrees.length-1;i>=0;i--)if(!keep(countryTrees[i].at))countryTrees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--)if(!keep(pt(plants[i].u,plants[i].n)))plants.splice(i,1)
  const scrub=random(41840)
  for(const {at,scale} of willows)for(let i=0;i<4;i++){
    const a=2*scrub()*Math.PI,size=.641+scrub()*.727
    const p:P=[at[0]+1.293*Math.cos(a),at[1]+1.269*Math.sin(a)]
    const [u,n]=local(p)
    plants.push({u,n,y:ground(p),w:size,h:size*scale*.682,angle:a,gain:.832,tone:0xc2cd88})
  }
  function path(points:P[],width:number,tone:string){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  // Keep the large meadow grass cards back from the drop. The short
  // sedges on the lip and the reeds lower down follow the actual slope.
  g.save()
  g.globalCompositeOperation='lighten'
  for(const ring of lakes)path([...ring,ring[0]],2.72,'#480005')
  g.restore()
  const lines=[...tracks,...avenues]
  for(const [w,t] of [[2.55,'#2a0039'],[1.46,'#70003d'],[.83,'#b80027']] as const){
    for(const l of lines)path(l,w*(l===avenues[0]?2.79:avenues.includes(l)?1.544:1.324),t)
  }
  for(const f of [keeper,net,timber,gable,guard,redoubt,toll,laundry,ditch]){
    const center=f===keeper||f===gable?5.4:f===toll?-3:f===timber?-2:0
    for(const [w,t] of [[9.13,'#460057'],[6.713,'#730052'],[4.417,'#940034']] as const)
      path([f.point(-6,center),f.point(6,center+.65)],w,t)
  }
  // Soften the transition from a beaten clearing back to the trail.
  for(const l of [tracks[2],tracks[7],tracks[9],tracks[12]])path(l,1.81,'#c4002a')
  for(const l of gates)path(l,.961,'#220070')
  path(avenues[4],1.27,'#b50021')
}
