import type {Plan} from '../courts'
import {along,clamp,dist,frame,random,type Frame,type P} from '../geometry'
import {position} from '../gates/site'
import {grid} from '../glacis/site'
import {homestead} from '../glacis/lots'
import type {Grove} from '../rosenborg/walks'

// The long side of the meeting house faces the grass down to the shore.
// Local positive n points out towards Kalvebod Strand.
export const lodge=along([-1086,691],[-1172,730])
export const pt=lodge.point
export const garden=frame(pt(28,1),lodge.dx,lodge.dz)
export const half=14.85,depth=5.274,deck=.193
export const tables=[-10.12,-6.02,6.02,10.12]
export const hallCorners:Plan=[pt(-half,depth),pt(half,depth),pt(half,-depth),pt(-half,-depth)]
export const wing=[
  homestead(lodge,11.248,-14.447,18.271,7.144,-Math.PI/2,'inn',4),
  homestead(lodge,-18.462,-13.741,11.428,6.442,-Math.PI/2,'store',1),
  homestead(lodge,39.414,-7.883,14.18,7.359,Math.PI/2,'barn',0)
]
export const coast=along([-1210,837],[-977,765])
export const shore=coast.point
export const avenue=along([-1196,443],[-1254,796])
export const timberPath:P[]=[[-1046,709],[-966,695],[-881,677],[-822,711],[-762,737],[-695,758]]
export const walks:P[][]=[
  [[-1196,355],[-1196,420],[-1212,539],[-1234,644],[-1249,744],[-1253,784]],
  [[-1085,449],[-1135,480],[-1210,518],[-1269,529],[-1310,522]],
  [[-1097,586],[-1137,604],[-1157,635],[-1163,702],[-1191,729],[-1249,744],[-1300,752]],
  [[-1038,627],pt(0,-29),pt(0,-9),pt(0,10),pt(0,32),pt(10,55),[-1090,778],shore(126,10),shore(133,5.63)],
  [[-1157,635],pt(26,-27),pt(22,-12),pt(20,9),pt(20,27),pt(13,54)],
  [pt(38,13),pt(8,13),pt(-28,13),[-1046,709]],
  timberPath,
  [[-985,687],[-966,695],[-951,729],[-938,736]],
  [[-929,577],[-905,644],[-881,677],[-874,705]],
  [[-822,711],[-837,735]],
  [[-762,737],[-772,757]],
  [[-694,705],[-677,688],[-633,653],[-566,637],[-531,620]],
  [[-1238,651],[-1228,712],[-1163,702],pt(38,13)],
  [[-1310,445],[-1277,441],[-1196,420]],
  [[-1298,769],[-1239,786],[-1152,771],[-1090,778],[-1011,745],[-951,729]],
  [[-1239,786],shore(29,10.48),shore(88,8.48),shore(135,9.81),shore(189,7.151),shore(219,8.37),[-951,729]]
]
export const plots=timberPath.slice(1).flatMap((b,i)=>{
  const a=timberPath[i],n=[3,3,3,2,2][i],w=dist(a,b)/n
  const road=along(a,b)
  return Array.from({length:n},(_,j)=>({
    f:frame(road.point(w*(j+.5),0),road.dx,road.dz),
    width:w,depth:[26,21,28,21,24][i]
  }))
})
export const ropewalks=[-64,-40,21].map(x=>frame(avenue.point(19,x),avenue.dx,avenue.dz))
export const ropeSheds=ropewalks.map((f,i)=>homestead(f,2.6,-.658,8.122,8.184,Math.PI*.5,'store',i))
export const growers=along([-1150,405],[-1163,504])
export const nursery=[
  homestead(growers,-5,18,14.521,6.66,.431,'cottage',5),
  homestead(growers,15,20,13.283,5.651,.034,'barn',4)
]
export const shadeTrees:Grove[]=[]
const r=random(100643)
function plant(at:P,tall:number){
  const scale=tall*(.89+.232*r())
  shadeTrees.push({at,height:scale*(.786+.225*r()),scale})
}
for(const x of [-25.46,-5.1,5.1,25.46])for(let i=0;i<6;i++){
  plant(pt(x+(r()-.5)*.51,20.79+i*5.82),1.32+.34*r())
}
for(const x of [-32.2,32.2])for(const z of [-18.41,-12.036,-4.372,5.5,23.64,29.3,36.03]){
  plant(pt(x,z),1.43+.65*r())
}
for(let j=0;j<20;j++){
  const p=growers.point(3.21+6.156*(j%10),-20.357-Math.floor(j/10)*7.657)
  plant(p,.821+.146*r())
}

for(const [x,n] of [[15,14],[18,10],[22,18],[108,3.8],[111,3.1],[115,15],[142,15],[149,14],[160,3],[164,5],[169,2.4],[197,14],[202,12]])plant(shore(x,n),1.25+.491*r())

// Grade yards before baking the same triangulated relief used for walking.
// Move the bank down gradually beyond each roof and working surface.
type Clearing={f:Frame;half:number;side:number}
const clearings:Clearing[]=[]
function level(f:Frame,x:number,n:number,w:number,d:number){
  const box=frame(f.point(x,n),f.dx,f.dz)
  clearings.push({f:box,half:w/2,side:d/2})
}
level(lodge,0,9,100,81)
level(coast,114,10,221,22)
level(growers,21,1,77,68)
for(const f of ropewalks)level(f,120,0,264,16)
for(const {f,width,depth} of plots)level(f,0,-depth/2,width+2,depth+6)
const {origin:[x0,z0],step,width,data}=grid
for(const {f,half:w,side:d} of clearings){
  const r=Math.ceil((w+d+27)/step)
  const x=Math.floor((f.x-x0)/step),z=Math.floor((f.z-z0)/step)
  for(let i=x-r;i<=x+r;i++)for(let j=z-r;j<=z+r;j++){
    const [u,n]=position(f,[i*step+x0,j*step+z0])
    const fade=clamp((Math.max(Math.abs(u)-w,Math.abs(n)-d)-4.21)/22,0,1)
    if(fade<1)data[i+j*width]=Math.round(data[i+j*width]*fade*fade*(3-2*fade))
  }
}

const bands=walks.flatMap(path=>path.slice(1).map((b,j)=>({f:along(path[j],b),w:dist(path[j],b)})))
export function reserved(p:P){
  if(p[0]>-503||p[1]<358)return false
  for(const {f,half,side} of clearings){
    const [x,n]=position(f,p)
    if(Math.abs(x)<half+2&&Math.abs(n)<side+2)return true
  }
  for(const {f,w} of bands){
    const [x,n]=position(f,p)
    if(x>=-2&&x<w+2&&Math.abs(n)<2.141)return true
  }
  return false
}
