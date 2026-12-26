import {pt} from '../christians/site'
import {along,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {at} from '../orlog/site'
import type {Grove} from '../rosenborg/walks'

// Sterm’s 1841 plate with the quay at the top. x runs up the harbour,
// v inland. Tie the factory blocks to the existing German church.
export const q=(x:number,v:number)=>pt(v,x)
export const path=(...points:P[])=>points.map(a=>q(...a))
export const line=(x:number,v:number,u:number,t:number)=>along(q(x,v),q(u,t))
const shed=(x:number,v:number,u:number,t:number,depth:number)=>house(q(x,v),q(u,t),depth)
export const lane=along([208,735],[587,783])
export const l=lane.point
export const route=(...a:P[])=>a.map(p=>l(...p))

// Forty doors in the old ropewalk, then thirteen along the canal.
// The large opening between nos. 26 and 27 leads to the works.
const front=(x:number,y:number,first:number,end:number)=>({
  ...house(l(y,0),l(x,0),8.733),count:end-first+1,first
})
export const rows=[
  front(5.326,156.577,37,53),front(161.127,249.517,27,36),front(261.179,378.171,14,26),
  {...shed(-150.381,55.713,-150.381,150.24,8.235),count:13,first:1}
]
export const toll=house([206.273,732.18],[195.521,730.873],7.925)
export const bleach=shed(-329.106,-159.353,-261.169,-159.353,7.752)
export const sand=shed(-212,-159.148,-212,-138.716,6.338)
export const goods=[
  shed(-205,3.346,-176.741,3.346,8.816),
  shed(-216.47,12.113,-208.24,12.113,12.144),
  shed(-192.494,17.713,-192.494,39.938,7.683),
  shed(-207.561,44.82,-177.163,44.82,8.836)
]
export const workshop=shed(-229.498,-17.214,-197.662,-17.214,7.124)
export const still=shed(-222.472,-2.18,-207.935,-2.18,7.17)
export const gatehouse=shed(-170.12,-147.111,-160.794,-147.111,6.093)

export const yardStore=shed(-41.311,-138.44,-41.311,-55.837,10.717)
export const oil=shed(-19.244,-124.14,-19.244,-55.794,13.647)
export const oilEnd=shed(-18.889,-146.537,14.438,-140.026,11.947)
export const soap=shed(100.211,-120.116,100.211,-54.319,12.444)
export const loft=shed(153.217,-35.731,101.681,-35.731,8.731)
export const forge=shed(-97.136,-72.461,-97.136,-57.254,10.742)
export const huts=[
  shed(-110.371,-138.251,-98.011,-138.251,7.042),
  shed(-106.03,-120.527,-96.21,-120.527,8.147),
  shed(-62.771,-84.821,-62.771,-67.232,9.638)
]
export const warehouse=shed(89.697,-20.82,48.397,-20.82,13.734)
export const refinery=shed(163.894,-104.572,163.894,-64.531,12.962)
export const lodge=shed(155.913,-25.937,143.812,-25.937,8.071)
export const northWall=shed(174.72,-108.68,174.72,-64.116,10.333)
export const artillery=shed(-43.66,-27.822,-43.66,126.172,9.657)
export const depot=[shed(-108.174,77.979,-77.167,77.979,8.817),
  shed(-97.11,87.064,-97.11,127.216,11.063),shed(-77.167,87.064,-77.167,127.216,10.814)]
export const hutsArmy=[shed(-102.817,-17.281,-102.817,-6.12,8.053),
  shed(-101.994,20.387,-101.994,29.801,7.276),shed(-99.688,64.712,-99.688,72.451,7.872),
  shed(-80.523,-33.646,-65.134,-33.646,8.05)]

// 75 alen on dry land (family history, p. 17) before the rails go
// under water. The landing wraps round a capstan above the windlass.
export const tower=line(-93,-111,-76,-111)
export const hall=tower.point
export const high=4.473,run=7.658,count=24
export const rise=high/count
export const room=[
  rectangle(tower,0,17,-.193,.007),rectangle(tower,0,17,-9,-8.8),
  rectangle(tower,0,.24,-8.811,-.136),rectangle(tower,16.78,17,-8.9,-6.36),
  rectangle(tower,16.78,17,-2.61,-.13),
  rectangle(tower,17,17+run,-2.734,-2.56),rectangle(tower,17,17+run,-6.328,-6.127),
  rectangle(tower,5.64,11.39,-7.617,-2.153)
]
export const cradle=line(-84.5,-111.15,-84.5,-161)
export const vessel=line(121.468,-63.488,121.468,-125)
export const skids=[rectangle(cradle,0,46.97,-6.434,6.434),rectangle(vessel,0,51.631,-6.087,6.087)]
export const waterGate=at(lane,255.312,8.671)

export const streets:P[][]=[
  [[183.91,735.52],l(-22,-.711),l(-10,-.941),...route([0,-3.052],[80,-4.43],[159,-4.72],[256,-5.199],[357,-6.43],[384,-7.19])],
  route([158.868,-4.717],[158.868,16.569],[133,21.82],[104,17.31],[52,19.035],[12,17.92],[10,11.67],[-1.27,8.67]),
  [...route([255,-5],[255,14]),...path([-213,37],[-196,42.7],[-171,38.167],[-148.51,13.827],[-138,8],[-127,2],[-121,0])],
  path([-121,0],[-94,-2],[-97,-35],[-102,-53.73],[-112,-54],[-115.68,-94],[-115.68,-126.371],[-114.36,-160.772],[-94,-155.44],[-94,-91.764],[-86,-82.453]),
  path([-102.063,-53.37],[-79.113,-47.33],[-45.561,-45.123],[-37.773,-37.483],[-36.435,58.337]),
  path([-127,2],[-117,3],[-87,1],[-74.884,5],[-66.44,53.35],[-64,100],[-64,132]),
  path([-38,-65],[-37.222,-138],[-18,-151],[23,-141],[31,-138]),
  path([50,.111],[78,-.31],[94.51,-11.734],[95.753,-38.367],[107.613,-65],
    [109.73,-99.171],[107,-120.374],[86,-124.131],[82.391,-81.344]),
  path([-101,-54],[-76,-48],[-58.517,-61.34],[-59.916,-90.577],[-60,-106.569],[-77.515,-106.569],[-80.516,-109])
]
export const kalvebodTracks=[...streets.slice(0,8),streets[8].slice(0,4),
  path([-136,0],[-141,-70],[-166,-101],[-232,-92],[-264,-42],[-241,-5],[-173,-7])]
const planted:P[]=[
  ...route([16,23],[27,27],[47,32],[61,25],[74,28],[92,57],[127,63],[149,61],[156,57],
    [183,34],[202,32],[222,29],[247,18],[267,26],[313,28],[331,25],[363,13]),
  ...path([-282,-115],[-276,-117],[-284,-120],[-304,-137],[-299,-135],
    [-256,-107],[-236,-36],[-218,-31],[-177,-121],[-168,-109],[-165,-93],[-162,-91],
    [-165,-28],[-190,-3],[-168,22],[-169,76],[-174,79],[-191,62],
    [-103,37],[-108,43],[-93,69],[-68,75],[-81,54],[-60,82],[-60,87],
    [-115.49,-70],[-80,-72],[-78,-68],[-56,-91],[-48,-49],[-14,-39],
    [113,-26],[140,-72],[144,-82],[133,-53],[137,-57])
]
export const kalvebodTrees:Grove[]=planted.map((at,i)=>{
  const scale=.643+.203*Math.sin(i*1.478)
  return {at,scale,height:scale*(1.138+.187*Math.cos(i))}
})
export const kalvebodFires=[oil,forge,soap,goods[2],toll,...rows].map((h,i)=>({
  start:i<2?h.f.pos(i?3.5:45,i?14.12:24.11,-h.depth*.5):
    h.f.pos("count" in h?h.w/Number(h.count):h.w*.5,i>=5?7.04:[0,0,13.88,7.84,8.23][i],-h.depth*.5),
  size:i<2?.369:.162,power:i<2?.821:.27,phase:.16*i,length:14,height:5.7,heading:-.32+i*.035
}))


// A shared hall between two one-room flats in no. 42. A through
// route links the street to the garden even with the alley in use.
const houseRow=rows[0]
export const cottageSpan=houseRow.w/houseRow.count
export const doorway=(42-houseRow.first+.5)*cottageSpan
export const cottage=at(houseRow.f,doorway,0)
const side=cottageSpan/2
export const residential=[
  rectangle(houseRow.f,0,doorway-side,0,-houseRow.depth),
  rectangle(houseRow.f,doorway+side,houseRow.w,0,-houseRow.depth),
  ...[-1,1].flatMap(d=>[
    rectangle(cottage,d*.671,d*side,0,-.191),rectangle(cottage,d*.671,d*side,-8.733,-8.542),
    rectangle(cottage,d*.725,d*.838,-.141,-2.16),rectangle(cottage,d*.725,d*.838,-3.514,-8.554)
  ])
]
streets.push([-10.519,-6,-3.112,-.556,3.664].map(n=>cottage.point(0,n)))
