import {along,type P} from '../geometry'
import {foundations,type Wing} from '../courts'
import {axis,point,rect,strip} from './site'

export const lot=(x:number,d:number)=>point(x,-d)
type Use='factory'|'fire'|'mill'|'blue'|'brew'|'school'|'book'|'schoolWing'|'timber'|'shop'|'store'|'wash'
export type Range=Wing & {use:Use;bays:number;high:number;rise:number;back?:number;side?:number;entry?:number[];hip?:number}
function wing(use:Use,bays:number,high:number,rise:number,a:P,b:P,c:P,d:P,details:Partial<Omit<Range,'p'|'use'|'bays'|'high'|'rise'>>={}):Range{
  return {use,bays,high,rise,p:[lot(...a),lot(...b),lot(...c),lot(...d)],...details}
}

// Depths run from Købmagergade towards Springgade in the church's local
// frame. Front edges turn around the block. The yard faces have their own
// windows to keep the workshop interiors distinct from the street houses.
export const brewery=[
  wing('brew',8,10.87,4.528,[4.45,46.87],[.28,30.2],[11.28,29.24],[15.42,45.41],{gate:[2.176,2.184,2.871],back:7,side:4,hip:.011}),
  wing('wash',21,10.87,4.024,[11.28,29.24],[43.65,26.35],[44.61,35.14],[13.62,38.081],{back:20,side:2,hip:.164}),
  wing('blue',5,9.87,3.291,[52.69,35.592],[44.61,35.14],[43.94,30.23],[52.21,29.389],{back:5}),
  wing('blue',3,9.87,3.959,[53.235,41.039],[52.21,29.389],[59.84,28.6],[61.64,40.25],{side:3,entry:[1]}),
]

export const porcelain=[
  wing('factory',7,15.557,4.531,[10.58,69.15],[4.45,46.87],[15.42,45.41],[20.16,67.57],{gate:[15.328,14.981,3.158],back:8,hip:.197}),
  wing('wash',8,8.243,2.941,[32.163,48.342],[16.693,51.363],[15.42,45.41],[31.529,43.301],{entry:[2]}),
  wing('timber',7,7.127,3.074,[18.821,61.316],[33.787,59.883],[34.506,66.09],[20.16,67.57],{entry:[1]}),
  wing('store',10,9.64,3.345,[34.506,66.09],[31.529,43.301],[38.366,42.594],[41.399,65.152],{gate:[12.596,12.301,3.498],back:10,hip:.138}),
  wing('wash',8,7.28,2.87,[56.571,46.571],[39.184,48.68],[38.366,42.594],[55.891,40.828],{entry:[1,6]}),
  wing('fire',6,7.128,3.664,[40.174,56.077],[57.359,54.412],[58.482,62.928],[41.399,65.152],{entry:[2],hip:.073}),
  wing('store',10,8.414,3.944,[58.482,62.928],[55.891,40.828],[62.816,40.137],[65.362,62.406],{gate:[11.825,11.985,3.277],back:10,side:3,hip:.11}),
  wing('shop',8,7.696,3.31,[76.811,43.313],[63.31,44.453],[62.47,37.161],[76.724,36.03],{entry:[4],side:3}),
  wing('mill',8,7.514,4.063,[58.344,64.931],[76.18,65.228],[75.546,75.036],[57.848,75.261],{entry:[1,3],hip:.129,side:4}),
  wing('timber',14,7.193,2.865,[77.112,65.265],[76.724,36.03],[82.844,35.555],[83.127,65.535],{gate:[13.769,14.288,3.412],back:13,side:2,hip:.131}),
  wing('wash',6,5.221,2.826,[94.413,41.637],[82.923,42.535],[82.844,35.555],[94.019,34.67],{entry:[4]}),
  wing('store',5,9.488,2.761,[95.523,53.026],[94.019,34.67],[102.411,34.003],[102.31,52.82],{entry:[2],side:3}),
  wing('timber',7,5.76,3.464,[75.95,69.11],[92.728,69.462],[93.93,76.38],[75.95,75.534],{entry:[3],side:2}),
]

export const lodgings=[
  wing('shop',5,10.261,4.616,[14.91,81.07],[10.58,69.15],[20.16,67.57],[24.494,79.815],{gate:[10.25,10.33,2.715],back:5,hip:.067}),
  wing('wash',10,6.795,2.836,[22.629,74.54],[47.872,71.475],[48.516,76.507],[24.494,79.815],{entry:[2,8]}),
  wing('timber',4,7.679,3.221,[48.516,76.507],[47.068,64.361],[56.97,63],[57.85,75.26],{entry:[1]}),
  wing('store',5,11.73,4.431,[19.48,92.66],[14.91,81.07],[24.494,79.815],[29.112,90.462],{gate:[2.14,2.012,2.785],back:5,hip:.071}),
  wing('wash',12,7.336,3.021,[56.886,80.812],[26.636,84.752],[24.494,79.815],[56.323,75.449],{entry:[3,7,10]}),
  wing('timber',4,7.252,3.112,[57.391,86.937],[56.323,75.449],[64.633,75.066],[64.67,86.866],{entry:[1],side:3}),
  wing('store',5,4.021,2.761,[75.728,80.023],[64.657,79.576],[64.633,75.066],[75.95,75.586],{entry:[2]}),
]

export const school=[
  wing('book',15,11.533,5.497,[29.33,124.66],[19.48,92.66],[31.843,89.789],[40.72,122.331],{gate:[16.74,16.84,3.339],back:14,hip:.043}),
  wing('school',13,10.796,3.741,[60.974,94.368],[33.731,96.711],[31.843,89.789],[60.59,86.886],{entry:[6],back:10}),
  wing('schoolWing',10,10.449,3.764,[38.56,114.416],[61.745,111.024],[62.365,118.44],[40.72,122.331],{entry:[4]}),
  wing('wash',12,8.794,3.441,[62.365,118.44],[60.59,86.886],[67.424,87.038],[68.948,117.728],{gate:[16.191,16.093,3.327],back:12}),
  wing('school',8,8.508,3.327,[86.033,93.669],[67.747,93.947],[67.424,87.038],[86.113,88.305],{entry:[4],side:2}),
  wing('timber',7,7.292,3.523,[68.608,110.793],[84.56,110.376],[84.149,117.864],[68.948,117.728],{entry:[4]}),
  wing('schoolWing',10,10.378,4.02,[84.149,117.864],[85.836,95.593],[93.192,95.877],[92.218,117.95],{entry:[2,7],side:3}),
  wing('store',10,7.278,3.714,[110.744,85.953],[76.262,84.739],[76.036,75.676],[112.71,77.133],{entry:[6]}),
]

// Springgade kept its row of street houses. These ranges close their
// rear courts and meet the works along the irregular boundary of plot 16.
export const springgade=[
  wing('timber',8,6.643,3.122,[115.657,95.927],[98.631,95.672],[98.62,88.91],[116.774,89.79],{entry:[3]}),
  wing('store',5,6.194,2.756,[92.78,101.347],[99.43,100.928],[98.901,108.489],[93.055,108.412],{entry:[1]}),
  wing('wash',9,6.918,3.134,[98.843,113.233],[110.761,113.311],[109.445,117.824],[98.916,117.934],{entry:[4]}),
  wing('timber',3,6.572,2.566,[118.079,89.232],[112.369,89.09],[112.719,76.913],[119.396,77.628],{entry:[1],side:5}),
  wing('store',8,8.187,2.716,[94.371,76.318],[96.23,64.661],[102.417,64.901],[100.904,76.457],{entry:[3]}),
  wing('timber',8,7.678,3.382,[123.493,61.046],[102.613,60.172],[102.63,54.115],[124.737,56.121],{entry:[2,6]}),
  wing('wash',7,7.119,2.731,[102.957,66.782],[122.196,67.331],[121.164,72.437],[102.514,71.409],{entry:[2,5]}),
]

export const backWalls=[
  [[15.42,45.41],[53.235,41.039]],[[61.641,40.25],[61.165,37.284]],[[61.165,37.284],[62.47,37.161]],
  [[20.16,67.57],[56.97,63]],[[24.494,79.815],[48.516,76.507]],
  [[29.112,90.462],[60.59,86.886]],[[75.741,75.601],[75.781,88.093]],
  [[93.93,76.38],[91.75,57.09]],[[91.75,57.09],[95.7,56.73]],[[95.7,56.73],[95.57,53.37]],
  [[95.57,53.37],[102.31,52.82]],[[40.72,122.331],[62.365,118.44]],[[62.365,118.44],[92.218,117.95]],
].map(([a,b])=>[lot(a[0],a[1]),lot(b[0],b[1])] as [P,P])

export const spring=lot(27.484,56.78)
export const stairHouse=rect(axis,58.727,62.79,-96.426,-92.316)
export const fireWall=along(porcelain[5].p[0],porcelain[5].p[1])
export const raisedBeds:[number,number,number,number][]=[[83.256,84.786,56.948,60.679],[83.256,84.786,63.26,65.097],[87.897,91.063,67.324,69.112]]
export const equipment=[
  Array.from({length:12},(_,i)=>axis.point(27.484+1.123*Math.cos(i*Math.PI/6),-56.78+1.123*Math.sin(i*Math.PI/6))),
  rect(fireWall,1.083,5.592,.066,1.146),
  ...raisedBeds.map(([a,b,d,f])=>rect(axis,a,b,-d,-f)),
]
export const walls=backWalls.map(([a,b])=>strip(a,b,.245))
export const footprints=(ranges:Range[])=>ranges.flatMap(foundations)

function route(wing:Range):P[]{
  const [a,b,c,d]=wing.p
  if(!wing.gate)return []
  const [x,t]=wing.gate
  return [along(a,b).point(x,0),along(d,c).point(t,0)]
}
const entry=(wing:Range)=>along(wing.p[0],wing.p[1]).point(wing.gate![0],3.7)
export const alleys:P[][]=[
  [entry(brewery[0]),...route(brewery[0]),lot(17,42.116),lot(38,39.161),lot(51,38.78)],
  [entry(porcelain[0]),...route(porcelain[0]),lot(23.23,52.497),...route(porcelain[3]),lot(48,52.464),...route(porcelain[6]),lot(69.641,51.739),...route(porcelain[9]),lot(89.02,52.342),lot(87.43,66.399)],
  [entry(school[0]),...route(school[0]),lot(52,104.839),...route(school[3]),lot(77.956,102.31)],
  [entry(lodgings[0]),...route(lodgings[0]),lot(33,70.023),lot(44.91,68.555)],
  [entry(lodgings[3]),...route(lodgings[3]),lot(37.839,85.449),lot(54.718,84.344)],
]
