import type {Plan} from '../courts'
import {along,clamp,dist,frame,random,type Frame,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import type {Grove} from '../rosenborg/walks'

// The tree-lined road divides the two commons. Measure from the meeting
// of the cattle road and Blegdamsvej, with positive offsets to the west.
export const avenue=along([-1117,-1185],[-1020,-2110])
export const at=avenue.point
export function turn(f:Frame,x:number,n:number,a=0){
  const c=Math.cos(a),s=Math.sin(a)
  return frame(f.point(x,n),f.dx*c+f.dz*s,f.dz*c-f.dx*s)
}
export function line(f:Frame,...p:P[]){return p.map(a=>f.point(...a))}
export function box(f:Frame,x:number,n:number,w:number,d:number):Plan{
  return [f.point(x-w/2,n+d/2),f.point(x+w/2,n+d/2),f.point(x+w/2,n-d/2),f.point(x-w/2,n-d/2)]
}
const station=(u:number,n:number,yaw=0)=>turn(avenue,u,n,yaw)
export const gate=station(31,0)
export const milk=station(60,-32,-.113)
export const bark=station(260,59)
export const woodlot=station(338,186,.161)
export const fork=station(452,0)
export const hedge=station(545,119,.21)
export const camp=station(684,188,-1.643)
export const drill=station(712,119,.436)
export const pool=frame([-900,-1658],1,0)
export const racing=station(655,-309,-.272)
export const lodge=turn(racing,4,43,Math.PI)
export const rise=station(753,-460,.38)

export const faelledPastures=[
  [...at(90,-42),19],[...at(538,158),21],[...at(365,-102),24]
]

function house(u:number,n:number,a:number,w:number,d:number){
  const f=station(u,n,a)
  return {f,w,d,p:box(f,0,0,w,d)}
}
export const town=[
  house(8,15.77,3.126,17.22,7.42),house(-2,-18.68,-.06,13.89,6.17),
  house(-36.36,3.56,1.43,11.31,6.92),house(-37.63,52.46,.302,17.06,6.23),
  house(-11.82,70.76,-2.921,12.57,6.931),house(-58.28,108,.254,17.67,6.871),
  house(4.53,43.42,2.973,14.61,6.215)
]
export const millHouse=house(188,106,3.716,17.33,7.213)
export const keepers=[house(451,16,3.135,17.84,7.121),house(448,40,1.566,15.44,6.78)]
export const homes=[...town,millHouse,...keepers]
export const shelter=station(531,131,.21)
export const barkShed=station(246,76,3.01)
export const stalls=station(-22,81,.297)

const path=(...p:P[])=>line(avenue,...p)
export const south=path([-196,78],[-103,25],[-68,1],[-29,-7],[-13,-4],[0,0])
export const broad=path([0,0],[-13,39],[-34,108],[-62,209])
export const north=path([0,0],[114,0],[326,0],[451,0],[679,0],[822,0],[930,0])
export const lane=path([-34,108],[51,101],[156,94],[185,91],[227,79],[265,38],[330,0])
const trails=[
  path([-81,15],[-69,48],[-45,61],[-33,62],[-19,53],[-15,45],[8,37],[20,35],[21,18],[21,1]),
  path([0,0],[-11,-12],[-13,-23],[5,-34]),
  path([31,0],[47,-14],[56,-18],[61,-22],[61,-31.173],[65.1,-31.573],[64,-54],[56,-67]),
  path([24,1],[29,34],[77,65],[156,94]),
  path([151,95],[148,122],[166,144],[205,150],[295,189],[310,185],[335,200],[356,196],[401,154],[455,113],
    [478,98],[542,109],[580,114],[592,155],[651,166],[684,165],[685.86,171],[688.43,208],[712,213],[812,208]),
  path([185,91],[193,98],[205,103],[233,86],[249,60],[248,43],[270,30],[274,2]),
  path([239,69],[263,74],[291,96],[308,145],[326,191]),
  path([319,-2],[326,-31],[358,-63],[387,-87],[401,-134],[409,-222],[427,-289]),
  path([395,0],[417,22],[449,26],[471,30],[485,1]),
  path([463,1],[473,-47],[481,-89],[479,-141],[459,-152],[460,-185],[459,-237],[458,-302]),
  path([470,1],[487,66],[511,93],[543,119],[572,119],[623,106],[677,114],[713,124],[802,158]),
  path([579,-1],[586,-51],[601,-138],[613,-191],[644,-244],[652,-274]),
  path([675,0],[666,51],[669,124],[680,156],[685.86,171],[697,159],[735,146],[769,94],[816,83]),
  path([695,0],[717,-56],[732,-146],[760,-213],[763,-333],[746,-454],[701,-427],[682,-414]),
  path([682,-414],[636,-414],[574,-362],[542,-298],[501,-247],[508,-191],[527,-166],[578,-144],[620,-87]),
  path([775,-381],[812,-401],[889,-471],[929,-544],[920,-572])
]
export const faelledTracks=[north,broad,south,lane,...trails]

// Distances on a pair of straight gallops with two round turns. The
// practice loop and the trace on the grass use the same path.
export const length=39
export function course(m:number,r:number){
  const lap=4*length+2*Math.PI*r
  const t=(m%lap+lap)%lap
  const side=t<lap*.5?1:-1
  const k=t-(side>0?0:lap*.5)
  const a=Math.max(0,k-length*2)/r
  const x=k<length*2?k-length:length+r*Math.sin(a)
  return {x:x*side,n:r*Math.cos(a)*side,turn:a+(side<0?Math.PI:0)}
}
export const circuit=(r:number)=>Array.from({length:101},(_,i)=>{
  const {x,n}=course((4*length+2*Math.PI*r)*i/100,r)
  return racing.point(x,n)
})

// Leave the irregular fringe of the old spinneys outside the new yards.
const clearings:[Frame,number,number][]=[
  [avenue,35,29],[stalls,22,45],[milk,16,25],[millHouse.f,29,25],
  [bark,27,31],[woodlot,23,24],[keepers[0].f,35,33],[hedge,30,27],
  [camp,48,30],[drill,32,28],[pool,35,40],[racing,73,55],[rise,21,28],
  ...homes.map(({f,w,d}):[Frame,number,number]=>[f,.5*w+4,.5*d+4])
]
const bands=faelledTracks.flatMap((p,i)=>p.slice(1).map((b,j)=>{
  const a=p[j],f=along(a,b)
  return {f,l:dist(a,b),r:i===0?10:i<4?5.56:2.435}
}))
function near(f:Frame,[x,z]:P):P{
  x-=f.x;z-=f.z
  return [x*f.dx+z*f.dz,x*f.dz-z*f.dx]
}
function cleared(p:P){
  const [x,z]=p
  if(x> -401||z> -982)return false
  if(faelledPastures.some(([u,v,r])=>(x-u)**2+(z-v)**2<(r+2)**2))return true
  for(const [f,w,d] of clearings){
    const [u,n]=near(f,p)
    if(Math.abs(u)<w&&Math.abs(n)<d)return true
  }
  for(const {f,l,r} of bands){
    const [u,n]=near(f,p)
    if(Math.abs(n)<r&&Math.abs(u-clamp(u,0,l))<r)return true
  }
  return false
}

export const faelledTrees:Grove[]=[]
const r=random(183902)
for(const s of [-1,1])for(let u=46.68;u<889;u+=13.727){
  if([65,155,274,318,391,447,473,583,671,698].some(t=>Math.abs(u-t)<8))continue
  const scale=1.28+.507*r()
  faelledTrees.push({at:at(u+r()*.937,s*(7.6+r()*.537)),scale,height:scale*(1.15+.291*r())})
}
for(const [f,points] of [
  [avenue,[[15,-19],[24,18],[-13,17],[-27,38],[-30,50],[-35,96],[-48,134],[22,76],[18,62],
    [155,108],[174,128],[205,127],[216,100],[222,91],[239,41],[287,80],[272,87],
    [435,22],[467,40],[452,51],[493,81],[555,98],[507,137],[657,212],[664,223]]],
  [pool,[[-28,9],[-26,15],[-31,-7],[-17,-25],[-14,-29],[4,-25],[17,-26],[22,-18],[21,-21],[24,-24]]],
  [rise,[[-16,-12],[-12,-17],[-19,-17],[8,-13],[17,-8]]],
  [woodlot,[[5,-16],[11,-19],[16,-15],[13,13],[25,8],[-14,12],[-18,9]]],
  [lodge,[[-13,-11],[13,-11],[17,-17]]]
] as [Frame,P[]][]){
  for(const p of points){
    const scale=1.23+r()*1.047
    faelledTrees.push({at:f.point(...p),scale,height:scale*(.86+.386*r())})
  }
}
export function tendFaelled(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(cleared(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    if(cleared(pt(u,n)))plants.splice(i,1)
  }
  g.save()
  function paint(path:P[],width:number,c:string){
    g.beginPath()
    for(const p of path)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=c
    g.stroke()
  }
  g.globalCompositeOperation='lighten'
  for(const [f,w,d] of clearings){
    if(f===pool)continue
    const turf=f===racing||f===drill
    paint([f.point(d-w,0),f.point(w-d,0)],d*1.76,turf?'#3d0004':'#420009')
  }
  for(const {f,w,d} of homes)paint(line(f,[-w*.47,0],[w*.47,0]),d+4,'#830054')
  for(const [i,p] of faelledTracks.entries()){
    const width=i===0?7.46:i===1?5.23:i<4?3.81:1.123
    paint(p,width+3.263,i<4?'#440029':'#24000b')
    paint(p,width+1.168,i<4?'#720027':'#43000d')
    paint(p,width,i<4?'#c50021':'#870016')
  }
  for(const d of [-2.64,-1.21,1.21,2.64]){
    const p:P[]=[]
    for(let i=0;i<92;i++)p.push(at(i*10,d+.131*Math.sin(i*.48)))
    paint(p,.831,'#fe005d')
  }
  const scatter=random(72)
  for(const [f,w,d] of [[avenue,18,11],[bark,14,9],[milk,11,7],[camp,19,12],
      [fork,16,6],[hedge,14,7],[lodge,11,7],[woodlot,9,7]] as [Frame,number,number][]){
    paint(line(f,[-w*.78,0],[w*.72,0]),d*1.38,'#75002c')
    for(let j=0;j<39;j++){
      const u=(scatter()-.5)*w*1.91,n=(scatter()-.5)*d*1.533
      paint([f.point(u,n),f.point(u+scatter()*3,n+scatter())],.7+scatter()*1.92,j%4?'#8a001f':'#bd0041')
    }
  }
  paint(circuit(26),5.58,'#560012')
  for(const r of [24,27])paint(circuit(r),1.277,'#780026')
  paint([pool.point(0,-6),pool.point(-2,6)],26.2,'#580083')
  for(const {at,scale} of faelledTrees)paint([at,[at[0]+.43,at[1]]],scale*2.67,'#38008a')
  g.restore()
}
