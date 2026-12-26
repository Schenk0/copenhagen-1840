import {fladerneYards,fladerneTracks,fladerneTrees} from '../fladerne/site'
import {frame,random,type Frame,type P} from '../geometry'
import {box} from '../gammelholm/layout'
import {at} from '../orlog/site'
import type {Grove} from '../rosenborg/walks'

const {PI,sin,cos}=Math
const place=(x:number,z:number,a:number)=>frame([x,z],cos(a),sin(a))
export const plots=place(1183.726,854.326,.42)
export const beach=place(1098.211,947.036,-1.413)
export const eels=place(1023.751,1004.837,-.157)
export const mill=place(1327.76,862.516,-1.876)
export const works=place(1310.812,936.339,-1.854)
export const reed=place(1315.802,746.21,-.183)
export const nursery=place(1468.518,773.341,-.715)
export const hay=place(1591.583,967.848,-.067)
export const well=place(1885.37,631.535,.61)
export const flats=place(2082.422,697.681,.46)
export const dairy=place(2075.331,981.758,.106)
export const shore=place(1698.076,571.874,-.454)
export const loft=place(2017.261,960.614,.211)
export const fold=place(1737.281,927.222,-.21)
export const pond=place(1968.824,793.443,-.196)
export const cluster=place(1247.366,844.217,-.152)
export const garden=place(1197.716,945.163,-.33)

// The three open barns share a heavy timber skeleton. Keep a wide
// entrance on both sides, with the passage aligned between uprights.
export function barn(f:Frame,bays:number,pitch:number,depth:number,high:number){
  const half=bays*pitch/2,b=depth/2
  const walls=[-1,1].flatMap(s=>[
    box(f,s*half,0,.243,depth+.178),
    ...[-1,1].map(t=>box(f,t*(half+pitch/2)/2,s*b,half-pitch/2+.189,.251))])
  return {f,bays,pitch,half,b,high,walls}
}
export type Barn=ReturnType<typeof barn>
export const drying=barn(works,7,2.911,8.448,3.546)
export const shelter=barn(at(beach,0,-1.54),3,3.704,6.114,2.514)
export const milk=barn(at(dairy,1.63,-3.512),5,2.758,6.633,2.819)
export const cottage=at(works,12.681,-15.483,-PI/2)
export const boilers=at(works,-1.159,-27.582)
export const millBase=[box(mill,0,0,5.747,5.864),box(mill,-.243,-5.052,2.126,4.413),
  box(mill,-.748,-8.948,.584,3.942)]
export const factory=[...drying.walls,box(cottage,0,0,21.146,7.143),box(boilers,0,0,16.323,6.137)]

export const rows=[
  at(plots,-7.348,-.147),at(plots,7.194,-.147),
  at(nursery,-8.112,-.127),at(nursery,7.493,-.127),
  at(garden,-7.96,-.121),at(garden,7.191,-.121),at(cluster,0,0)
]

export const yards:[Frame,number,number][]=[
  [plots,17,9],[mill,15,16],[beach,17,11],[eels,23,4],
  [at(works,2,-13),21,24],[reed,14,11],[nursery,21,12],[hay,18,16],[shore,18,6],
  [well,16,15],[flats,17,17],[dairy,19,15],[loft,17,13],[fold,13,12],[pond,11,11],
  [cluster,9,10],[garden,19,11]
]

// Connect the field tracks without changing the existing lanes or the moat.
export const udenforTracks:P[][]=[
  [[1161,822],[1153,836],[1181,838],plots.point(0,11),plots.point(0,-9),[1176,875],[1171,892]],
  [[1138,900],[1123,920],[1111,940],beach.point(0,-6),beach.point(0,8),[1083,960]],
  [[1129,966],[1111,979],[1103,991],[1083,997],[1051,1001],[1022,1006],[992,1007]],
  [[1111,940],[1143,956],[1181,961],[1199,957],garden.point(0,-7),garden.point(0,8),[1200,921]],
  [[1200,921],[1212,930],[1221,926],[1254,905],[1280,899]],
  [[1221,823],[1238,833],[1256,836],[1264,846],[1262,859],[1277,871]],
  [[1282,811],[1291,829],[1305,840],[1309,856],[1311,871],[1329,882],[1348,872],[1371,837]],
  [[1309,856],[1317,863],[1323,871],[1335,875],[1348,872]],
  [[1280,899],[1303,894],[1329,882]],
  [[1291,936],works.point(0,8),works.point(0,-15),works.point(-14,-16),[1342,958],[1367,982],[1415,995]],
  [[1278,812],[1293,788],[1301,763],reed.point(-3,-8),reed.point(3,8)],
  [[1390,778],[1401,781],[1432,778],nursery.point(-6,11),nursery.point(0,9),nursery.point(0,-11),[1504,802],[1523,817]],
  [[1474,767],[1495,759],[1518,748],[1526,724],[1520,694]],
  [[1472,934],[1510,949],[1546,963],[1579,970],hay.point(0,1),[1618,966],[1663,958]],
  [[1561,667],[1601,659],[1667,614],[1685,587],shore.point(-5,-1),shore.point(7,1),[1728,572]],
  [[1666,903],[1692,897],[1711,916],[1732,920],fold.point(0,0),[1739,933],[1762,943],[1806,965],[1847,960]],
  [[1812,680],[1859,656],well.point(-7,-6),well.point(-7,3),well.point(-3,6),[1880,602],[1899,561],[1897,502]],
  [[1898,657],[1936,701],[1954,739],[1957,785],pond.point(-8,-4),[1977,813],[1991,818]],
  [[1977,641],[2010,615],[2047,640],[2069,684],flats.point(-2.919,6.775),flats.point(-2.923,-1),flats.point(0,-2),[2103,711]],
  [[1991,818],[2016,792],[2057,781],[2083,742],flats.point(0,-14),flats.point(0,-2)],
  [[2020,982],[2011,971],loft.point(-6,-2),[2018,948],[2038,950],[2046,971],
    dairy.point(-14,9),dairy.point(-10.44,9),dairy.point(-8,3),milk.f.point(0,7),milk.f.point(0,-6),[2094,1005]],
  [[1855,993],[1909,969],[1957,947],[1986,952],loft.point(-6,-2)]
]
export const udenforTrees:Grove[]=[]
const r=random(10061840)
function tree(f:Frame,x:number,n:number,size:number){
  const scale=size*(.87+.22*r())
  udenforTrees.push({at:f.point(x,n),scale,height:scale*(.86+.194*r())})
}
for(const [f,x,n,size] of [
  [beach,-11,2,1.13],[beach,10,-8,1.26],[beach,13,-7,1.17],
  [plots,-14,-8,1.45],[plots,15,-8,1.322],[mill,-12,-12,1.24],[mill,-9,-11,1.382],
  [works,-12,6,1.386],[works,-16,5,1.21],[works,-11,-6,1.246],
  [works,14,3,1.26],[works,11,5,1.29],[well,-11,4,1.18],[well,10,8,1.35],
  [flats,13,6,1.552],[flats,16,8,1.43],[dairy,-14,-8,1.437],[dairy,10,-6,1.657],
  [dairy,14,-4,1.231],[dairy,-9,10,1.1],[loft,13,7,1.236],[pond,-7,6,1.26]
] as const)tree(f,x,n,size)
for(const f of [nursery,garden])for(const s of [-1,1])for(let i=-1;i<=1;i++)
  tree(f,s*(16.612+.792*r()),i*5.306+r(),.819)

yards.push(...fladerneYards)
udenforTracks.push(...fladerneTracks)
udenforTrees.push(...fladerneTrees)
