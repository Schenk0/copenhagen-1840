import {bankLevel,east} from '../christiansvold/site'
import {pt} from '../frelsers/site'
import {along,dist,type Frame,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {at,parade} from '../orlog/site'
import type {Grove} from '../rosenborg/walks'

export const crest=(s:number,n=0)=>pt(...east.stroll(s,n))
export const ground=(p:P)=>bankLevel(p)??0
export const bridge=along([1793.1,-1122.85],[1812,-1127.42])
export const causeway:P[]=[[1814,-1128],[1817,-1151],[1814,-1183],[1853,-1198],
  [1917,-1179],[1925,-1156],[1928.32,-1152.6],[1935,-1153.25],[2011,-1160.6],[2058,-1165.32]]

// In Schlegel's plan the Lynette is just wide enough to guard the
// road on the narrow spit. The gate faces back towards Quinti.
export const gate=along([2058,-1165.32],[2058,-1172])
export const watch=house([2082.67,-1168.94],[2068.55,-1168.94],6.473)
export const stable=house([2099.12,-1158.78],[2099.12,-1173.19],6.298)
const corner:P=[2078.13,-1179.689],tip:P=[2108.513,-1175.104]
const turn:P=[2108.513,-1150.12]
export const lines:[P,P][]=[
  [gate.point(-7,0),gate.point(-1.773,0)],[gate.point(1.773,0),gate.point(10.336,0)],
  [gate.point(10.336,0),corner],[corner,tip],[tip,turn],[turn,[2095,-1156.03]],
  [[2088,-1158.66],gate.point(-7,0)]
]
export const faces=lines.map(([p,q])=>({f:along(p,q),w:dist(p,q)}))
export const walls=faces.map(({f,w})=>rectangle(f,0,w,-.447,.447))

export const ridge=along([1906.34,-1159.42],[1900.3,-1111.2])
export const cannon=[0,7.88,15.77,23.643,31.521,39.492,47.41]
  .map(t=>at(ridge,t,0,-Math.PI/2))
export const spit=along([1480.87,222.43],[1589.58,219.17])
export const stock=along([1467.83,-234.14],[1786.34,-104.78])
export const point=along([1747,-1414],[1800,-1221])
export const road:P[]=[[1719,-1062],[1734,-1096],[1767,-1112],[1782,-1115.56],
  [1790.58,-1118.24],bridge.point(.12,0),causeway[0],crest(2270),[1857,-1134],[1893,-1138]]
export const rounds:P[]=[[1725,-1164],[1721,-1183],[1760,-1196],[1761,-1211],
  [1773,-1231],[1755,-1244],[1739,-1288],[1741,-1320],[1722,-1372]]
export const back:P[]=[[1767,-1112],[1791,-1109],[1809,-1053],[1832,-970],[1841,-932],
  [1811,-925],[1808,-858],[1847,-844],[1860,-829],[1796,-820],[1717,-814]]
export const tipRoad:P[]=[parade(-99,167),parade(-112,194),parade(-192,205),
  parade(-268,264),spit.point(11,10),spit.point(83,12),parade(-238,387)]
export const timberRoad:P[]=[parade(-1,238),parade(78,241),parade(76,353),
  parade(54,408),parade(-28,411),parade(-165,388),parade(-238,387)]
export const quintusTracks:P[][]=[
  rounds,back,road.slice(0,5),causeway.slice(-3).concat([[2081,-1164],[2092,-1163],[2093,-1156]]),
  tipRoad,timberRoad,[[1577,-626],[1655,-599],[1709,-556],[1731,-496],[1698,-413],[1673,-345]]
]

// Irregular willow clusters on the inside of the shore and at the
// ends of the open storage yards. Leave the gun fronts exposed.
const stands:P[]=[
  [2096,-1159],[2085,-1175],[2061,-1170],[2032,-1161],[2001,-1164],[1953,-1157],
  [1925,-1176],[1926,-1171],[1834,-1185],[1842,-1193],[1846,-1189],[1821,-1164],
  [1810,-1176],[1818,-1178],[1815,-1147],[1823,-1167],[1827,-1171],[1881,-1083],
  [1867,-1119],[1863,-1121],[1871,-1109],[1876,-1108],[1873,-1103],
  [1837,-1139],[1840,-1145],[1844,-1141],[1860,-1082],[1861,-1070],
  [1697,-1382],[1713,-1371],[1735,-1344],[1737,-1341],[1740,-1336],[1758,-1290],
  [1745,-1255],[1728,-1251],[1751,-1262],[1780,-1214],
  [1819,-952],[1808,-945],[1812,-935],[1832,-887],[1798,-858],[1837,-858],
  [1714,-822],[1773,-826],[1762,-829],[1859,-837],[1818,-812],
  [1661,-616],[1656,-611],[1653,-609],[1645,-604],[1637,-605],[1655,-550],
  [1602,-506],[1599,-512],[1623,-482],[1661,-433],[1666,-439],[1663,-442],
  [1522,-394],[1523,-385],[1525,-382],[1574,-361],[1583,-375],[1653,-331],
  ...[[-239,264],[-263,250],[-203,202],[-199,196],[-194,192],[-275,321],[-273,313],
    [-117,142],[-111,144],[-156,172],[-213,227],[-207,224],[-278,261],[-257,360],
    [-226,369],[-229,351],[-232,355],[-138,373],[-131,370],[-96,369],[-83,361],
    [-39,347],[-22,350],[-12,337],[3,328],[61,310],[74,274],[69,260],
    [39,384],[41,393],[-10,420],[-34,422],[-41,420],[37,256],[23,232]]
    .map(([u,d])=>parade(u,d))
]
export const quintusTrees:Grove[]=stands.map((at,i)=>{
  const scale=.579+.237*Math.cos(i*13.93)
  return {at,scale,height:scale*(1.297+.149*Math.cos(i))}
})


// Turf sits 12 mm above the paving. Offset the dirt by the same
// amount to keep low points in the worn track above the grass plane.
export function meadow(f:Frame):Frame{
  return {...f,pos:(x,y,n)=>f.pos(x,y+.012,n)}
}
