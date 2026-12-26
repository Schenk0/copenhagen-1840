import {climbs,paths} from '../defence/avenue'
import {mix,stations,stroll} from '../defence/site'
import {dist,random,type P,type V} from '../geometry'
import {block} from '../rosenborg/lots'
import {pt} from '../rosenborg/site'
import {local,type Grove} from '../rosenborg/walks'

// The outer carriageway hugs the built edge. Up against the foot of the
// bank the earth is worn away by the paths up to the mills.
const street:P[]=[
  [-94.57,-395],[-94.17,-336],[-94.62,-292],[-96.38,-258],[-98.81,-219],
  [-99.832,-178],[-100.01,-128],[-100.965,-71],[-101.438,-21],[-102.284,13],
  [-99.673,51],[-94.444,99],[-89.398,142],[-85.236,184],[-82.418,213],
  [-77.719,251],[-69.617,300],[-61.632,352],[-55.455,395],[-49.337,432],[-42.651,476],
  [-35.13,511],[-21.677,550],[-8.756,587],[4.581,621],[19.686,656],
  [34.166,687],[49.199,723],[65.281,756],[79.001,783],[90.014,809],[102.762,838]
]
function edge(n:number){
  let j=1
  while(j<street.length-1&&street[j][1]<n)j++
  const a=street[j-1],b=street[j]
  return mix(a,b,(n-a[1])/(b[1]-a[1]))[0]
}
export const kerb=(n:number)=>edge(n)-9.346-.838*Math.sin(n*.052)-.937*Math.cos(n*.134)
export const roadAt=(n:number,u=0)=>pt(edge(n)+u,n)
export const nordRoad=[
  ...street.slice(1,-1).map(([u,n])=>pt(u-2.423,n)),
  ...[817,824,828,834,837,836,833,825,817].map((n,i)=>roadAt(n,[-3.211,-4.607,-5.012,-3.366,2.214,7.955,9.931,9.822,6.929][i])),
  ...street.slice(1,-1).reverse().map(([u,n])=>pt(u+2.416,n)),
  ...[-357,-366,-375,-382,-387,-389,-386,-381,-375,-365,-356].map((n,i)=>roadAt(n,[2.754,4.942,6.443,5.854,2.938,-1.596,-6.294,-7.267,-6.741,-4.273,-2.712][i]))
]

export const nordFaces:{a:V;b:V;c:V;inv:number}[]=[]
export const nordPaths:{points:P[];width:number}[]=[]
export const roadTrees:Grove[]=[]
const r=random(183931)
function triangle(a:V,b:V,c:V){
  const inv=1/((b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]))
  nordFaces.push({a,b,c,inv})
}

const side=(p:P):V=>[p[0]-.101,.0213,p[1]]
const front=(n:number):V=>[kerb(n),.0213,n]
const trail:P[]=[]
for(let j=1;j<=18;j++){
  const a=stations[j-1].street,b=stations[j].street
  const n=Math.ceil(dist(a,b)/5.791)
  for(let i=1;i<=n;i++){
    const c=mix(a,b,(i-1)/n),d=mix(a,b,i/n)
    if(c[1]< -395||d[1]>828)continue
    triangle(side(c),side(d),front(d[1]))
    triangle(front(c[1]),side(c),front(d[1]))
    trail.push([kerb(c[1])-1.141,c[1]])
  }
}
nordPaths.push({width:2.271,points:trail})
const descents=climbs.map((_,i)=>paths[i+1].points.at(-1)!)
for(const [u,n] of descents)nordPaths.push({width:3.119,points:[[u,n],[kerb(n)-4,n+.636],[edge(n),n+3.161]]})

// Small buildings labelled Voldhuus on the 1843 plan. The north side
// of Rosenborg and the adjoining bastions also show mill dwellings.
export const huts=[
  block(-110.74,-286.26,90.13,7.166,5.436),
  block(-101.62,253.554,81.92,7.613,6.544),
  block(-59.678,498.94,76.16,7.172,5.671),
  block(17.329,710.902,66.68,6.282,5.357)
]
export const millHomes=[
  block(-181.184,-17.269,-64,12.858,6.633),
  block(-155.866,270.165,97,16.132,7.568),
  block(-89.111,519.616,3.8,13.28,7.218)
]

for(const {axis} of huts){
  const [u,n]=local([axis.x,axis.z])
  nordPaths.push({width:4.7,points:[[u,n],[u+6.341,n-.951],[kerb(n),n-2.75]]})
}
export const walks=[
  [[-160.441,1.022],[-167,-9.821],[-171.76,-12.363],[-178.74,-7.16],[-189.9,-12.6],[-205.636,1.722],[-225.17,22]],
  [[-141,290.94],[-148.44,284.516],[-146.165,269],[-144.311,261.91],[-135,257]],
  [[-80.74,515.39],[-80.24,523.941],[-81.488,528.146],[-86.34,529.697],[-92.56,539.47],[-99.76,546.42]],
  [stroll(985),[-79.57,576.93],[-92.647,589.325],[-120.751,584.42],[-138.142,560.927],[-139.26,552]],
  [stroll(1222),[10.241,829.772],[-4.214,833.479],[-14.64,826.715],[-21.11,817.515]]
] satisfies P[][]
for(const p of walks)nordPaths.push({width:2.455,points:p})

// Spur tracks from the roadside footway, with soft shoulders where
// the guns and their teams have been brought up against the bank.
nordPaths.push(
  {width:2.665,points:[[-74.31,369.21],[-83.27,370.22],[-81.84,378.614],[-79.77,386.44],[-76.15,399.72],[-65.16,403.71]]},
  {width:3.72,points:[[-72.574,394.894],[-71.36,401.93],[-71.181,405.228]]},
  {width:2.974,points:[[-81.03,379.318],[-76.838,377.944],[-69.341,378.771]]},
  {width:2.476,points:[[-79.969,388.64],[-74.59,387.47],[-66.86,387.69]]},
  {width:2.383,points:[[-10.6,646.659],[-6.615,649.04],[1.787,645.22],[5.519,642.789]]},
  {width:3.384,points:[[-14.157,653.151],[-12.854,647.046],[-9.263,646.31]]},
  {width:2.172,points:[[-167.347,8.448],[-163.676,7.414],[-159.229,3.737],[-155.494,2.369]]},
  {width:2.418,points:[[-168.636,-235.764],[-165.678,-245.035],[-162.76,-247.43]]},
  {width:2.84,points:[[-150.531,301.471],[-145.88,309.62],[-140.66,306.292]]},
  {width:2.42,points:[[-109.742,541.497],[-103.475,541.62],[-98.413,537.234],[-92.872,540.64]]},
  {width:2.731,points:[[-9.171,804.019],[-3.755,806.567],[1.574,806.166]]},
  {width:2.137,points:[[8.461,842.719],[10.911,836.436],[9.059,832.171]]}
)

for(let n=-378;n<817;n+=10.86+r()*7.43){
  if(descents.some(t=>Math.abs(t[1]-n)<6.167)||huts.some(h=>Math.abs(local(h.p[0])[1]-n)<15.13))continue
  if(n> -12&&n<32||n>88&&n<124||n>189&&n<225||n>585&&n<623)continue
  const scale=1.316+r()*.56
  roadTrees.push({at:pt(kerb(n)-3.768-.674*r(),n),scale,height:scale*(.89+.312*r())})
}
