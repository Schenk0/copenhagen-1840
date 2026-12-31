import {along,frame,type Frame,type P} from '../geometry'
import {house,rectangle,type House} from '../holmen/yard/plan'
import type {Slip} from '../holmen/yard/slips'

// Sterm, Kaart over Ny Holm (1841). Separate registrations to either
// side of Nyholms Bro allow for differences in the traced shoreline.
// Pixel origins in the original image are (1366,800) and (3227,902).
export const bank=along([1371.25,-296.14],[1567.74,-770.98])
export const s=(x:number,y:number)=>bank.point((x-607)*.42155,(573-y)*.417)
const lower=along([1586,-807],[1636,-936])
export const n=(x:number,y:number)=>lower.point((x-54)*.405,(471-y)*.398)
const south=(x:number,y:number,end:number,z:number,depth:number)=>house(s(x,y),s(end,z),depth)
const north=(x:number,y:number,end:number,z:number,depth:number)=>house(n(x,y),n(end,z),depth)

export function at(f:Frame,x:number,v:number,rotate=0){
  const a=Math.atan2(f.dz,f.dx)+rotate
  return frame(f.point(x,v),Math.cos(a),Math.sin(a))
}
export function local(f:Frame,[x,z]:P):P{
  return [(x-f.x)*f.dx+(z-f.z)*f.dz,(x-f.x)*f.dz-(z-f.z)*f.dx]
}

// Christiansholm. The top of Sterm's sheet is the western harbour face,
// opposite Gammelholm. The Vagt faces into the yard from the north.
// Bauer gives dimensions in Danish feet. The second launch bay opens
// onto the simulated crossing, a little in from the southeast corner.
export const fod=.31385
export const island=along([1200.01,-334.07],[1329.82,-284.68])
export const quay=(x:number,v:number)=>island.point(x,-v)
export const small=at(island,1.617,-64.485,-Math.PI/2)
export const smallHalf=36.5*fod/2
const schoolHalf=107.5*fod/2
export const barracks=house(quay(29.5255+schoolHalf,19.351),quay(29.5255-schoolHalf,19.351),100*fod/3)
const frontage=along(quay(130.032,176.27),quay(55.53,168.39))
export const boats=house(frontage.point(0,0),frontage.point(237*fod,0),136*fod/3)
export const mat=house(quay(74.505-36.5*fod/2,103.12),quay(74.505+36.5*fod/2,103.12),21.5*fod)

// A central passage in the long wing links the bridge with the court.
export const arch=s(345,604)
export const arsenal=[south(170,612,333,612,10.691),south(357,612,524,612,10.691)]
export const park=at(bank,(345-607)*.42155,(573-612)*.417)
export const parade=(x:number,d:number)=>park.point(x,-d)
// In the shot court x points north, d east, away from the harbour.
export const sideGate=arsenal[0].depth+12*fod
export const courtRoad=(side:number)=>[parade(side*75,sideGate),parade(side*75,42),
  parade(side*73,61),parade(side*56,67),parade(0,68)]

// Covered mast channels and the two long rigging stores along the basin.
export const masts=[south(668,599,829,599,27.283),south(1651,604,1766,604,29.748)]
export const lofts=[south(852,601,1179,601,14.424),south(1242,601,1588,601,14.424)]
export const offices=[south(619,602,649,602,9.169),south(1782,604,1811,604,12.284)]
export const workshop=south(677,920,677,996,12.486)
export const smithy=south(1099,738,1133,738,8.957)
export const material=south(1646,906,1672,906,9.697)
export const northStore=south(1681,730,1744,730,10.123)
export const school=south(1351,471,1431,471,11.233)
export const split=south(647,1349,795,1363,9.132)
export const splitRear=south(649,1401,791,1415,9.232)
export const pump=s(1600,956)
export const launches=[
  south(839,1335,935,1344,46.469),
  south(971,1340,1078,1323,42.664),
  south(1104,1335,1208,1317,37.361),
  south(1225,1315,1330,1295,37.143),
  south(1359,1297,1496,1270,38.522),
  south(1503,1257,1592,1197,39.562),
  south(1696,1174,1744,1145,20.428),
  south(1762,1123,1762,984,20.188),
]

// Nyholm’s lower timber yard. Clear paths lead up both sides of the
// ranges to the working slips. The east row follows the moat.
export const lumber=[
  north(137,525,282,794,11.563),north(195,525,331,771,9.814),
  north(269,525,390,741,10.748),north(324,525,410,690,9.342),
  north(312,809,351,884,8.115),north(341,800,375,864,8.252),
  north(408,766,475,891,9.133),north(413,971,439,1009,8.027),
  north(468,932,494,973,7.77)
]
export const sheds=[
  north(581,658,648,784,8.663),north(620,639,684,758,8.625),
  north(659,614,720,729,8.699),north(698,596,753,704,8.588),
  north(736,580,788,677,8.574),north(778,559,829,655,8.538)
]
export const tack=north(480,600,598,820,12.19)
export const eastTack=north(609,855,893,656,12.486)
export const frameHouse=north(942,637,1077,533,15.27)
export const lockers=[north(399,590,450,566,12.328),north(432,620,458,670,8.458),
  north(487,818,511,865,8.481),north(525,799,553,848,9.358)]

export const slips=[
  along([1697.714,-1081.566],[1614.61,-1077.667]),
  along([1699.019,-1116.113],[1610.515,-1113.518]),
  along([1707.834,-1154.483],[1604,-1152.69])
]
export const keel=slips[2]
const rig=at(keel,9.142,0)
const edge=9.818,water=94.735,shore=48.871
export const stocks:Slip={
  f:rig,bow:4.84,water,shore,edge,length:39.963,half:5.944,rise:7.914,
  bed:x=>1.985-x*.0298,reach:.427,corvette:true,
  bounds:rectangle(rig,-1.272,shore,-edge,edge)
}
export const ribs=slips[0]
export const frigate=slips[1]

// Frontages run along the final straight length of the naval basin.
// Both towers face the water. Their local origins are the mast axes.
export const brad=along([1638,-1202],[1632,-1324])
export const crane=at(brad,38.353,-10.62)
export const pavilion=house(brad.point(5.831,-20.278),brad.point(56.227,-20.278),13.636)
export const hammer=house(brad.point(60.247,-8.351),brad.point(79.78,-8.351),8.395)
export const watch=house(brad.point(87.76,-12.117),brad.point(115.771,-12.117),11.241)
export const platform=at(brad,128.335,-41.142,.268)
export const roofs=[
  house([1696.514,-1236.614],[1751.056,-1245.677],15.591),
  house([1702.917,-1214.684],[1755.681,-1223.452],20.545),
  house([1694.216,-1312.768],[1724.552,-1317.953],13.591),
  house([1760.386,-1261.664],[1775.891,-1264.419],17.563),
]

export function openings(h:House,count:number,passage:number){
  const gap=h.w/count
  return Array.from({length:count},(_,i)=>i).filter(i=>i!==passage)
    .map(i=>rectangle(h.f,i*gap+.155,(i+1)*gap-.155,-.175,-h.depth+.175))
}

export const passages=launches.map(h=>Math.floor(h.w/7.42))
export const cradles=launches.flatMap((h,i)=>openings(h,passages[i],1))
export const mastSlots=masts.flatMap((h,i)=>openings(h,i?5:8,i?1:3))
export const stacks=[...lofts,...offices,workshop,smithy,material,northStore,school,split,splitRear]
export const nyholm=[...lumber,...sheds,tack,eastTack,...lockers,frameHouse]
export const high=[pavilion,hammer,watch,...roofs]

export function centre({f,w,depth}:House){return f.point(w*.5,-depth*.5)}


// Windbreaks follow the paths in the broad open ground at the back
// of the arsenal. Leave the launch ways and timber ranges treeless.
export const orlogTrees=[
  ...[-1,1].flatMap(sign=>Array.from({length:13},(_,i)=>parade(sign*(36+2.17*Math.sin(i)),73.8+12.61*i))),
  ...Array.from({length:15},(_,i)=>parade(-60+i*10.517,248+2.216*Math.cos(i))),
  ...[s(784,1006),s(813,1013),s(818,984),s(1178,819),s(1200,808),s(1690,942),
    s(1696,965),s(875,1172),s(873,1201),brad.point(130,-53),brad.point(134,-60)]
].map((at,i)=>{
  const scale=.511+.137*Math.sin(2.697*i)
  return {at,scale,height:scale*(1.294+.219*Math.cos(i))}
})
export const orlogFires=[smithy,hammer,workshop,watch,barracks].map((h,i)=>({
  start:h.f.pos(h.w*.5,[8.95,9.37,10.177,9.31,11.337][i],-h.depth*.5),
  size:i<2?.287:.176,power:i<2?1.116:.612,phase:i*.16,length:14.11,height:5.27,heading:-.36+i*.035
}))

export const holmTracks:P[][]=[
  [quay(125.1,158),quay(121,151),quay(114.5,139),quay(113.8,113),quay(116,86),quay(131,86)],
  [quay(6,23),quay(9,41),quay(12,65),quay(26,79),quay(45,82),quay(74,86),quay(118,86),quay(130,86)],
  [quay(87,149),quay(92,126),quay(93,92),quay(96,66),quay(60,37),quay(40,28),quay(14,32)],
]
// Shared by the crossing and the walking crew along the mast stores.
export const bridgeMouth=s(1508,588)
export const arsenalTracks:P[][]=[
  [parade(-72,-7),parade(-19,-8),parade(33,-8),parade(79,-6),parade(81,8),[1392,-258]],
  [parade(0,-14),arch,parade(0,24),parade(0,54)],
  [parade(0,68),parade(1,151),parade(-2,238),parade(-18,313)],
  ...[-1,1].map(side=>[parade(0,sideGate),parade(side*50,sideGate),
    parade(side*67,sideGate),...courtRoad(side)]),
  [parade(0,110),parade(61,131),parade(88,174),parade(91,288),parade(1,231)],
  [s(628,654),s(655,585),s(975,586),s(1550,585),s(1782,584)],
  [s(622,683),s(1150,685),s(1601,689),s(1804,696),[1600,-757]],
  [s(778,684),s(1018,1016),s(1208,1274),s(1449,1221),s(1619,1129),s(1649,886)],
  [s(658,714),s(704,943),s(787,1162),s(846,1272),s(1208,1274)],
  [s(1195,586),s(1211,867),s(1214,1117),s(1208,1274)],
]
// Pass along the landside of Christian VIII’s sloping boarding ramp.
// The narrow part runs between its lower rail and the quay building.
export const behindBrow=[
  brad.point(72.4,-5.75),brad.point(75.85,-7.35),brad.point(76.75,-7.35),brad.point(78.25,-6.95)
]
export const nyholmRoads:P[][]=[
  [[1614,-802],[1608,-832],[1630,-890],[1658,-938],[1671,-991],[1680,-1054],
    [1719,-1062],[1725,-1102],[1725,-1164],[1691,-1183],[1650,-1185],brad.point(11,-9)],
  [[1719,-1062],[1734,-1096],[1767,-1112]],
  [[1725,-1164],[1686,-1186],[1675,-1291],brad.point(119,-26),brad.point(124,-17)],
]
export const bradTrack=[brad.point(62,-5),...behindBrow,brad.point(101,-4),brad.point(127,-9),brad.point(143,-51)]
export const orlogTracks:P[][]=[
  ...holmTracks,...arsenalTracks,...nyholmRoads,[[1658,-938],[1732,-961],[1789,-968]],bradTrack
]
