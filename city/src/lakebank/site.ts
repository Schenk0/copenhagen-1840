import {box,line,turn} from '../faelled/site'
import {along,frame,type Frame,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'

export const level=(p:P)=>grade+elevation(...p)
export const road=along([-1276,-1102],[-1015,-870])
export const shop=turn(road,80,-35)
export const foundry=along([-1263,-838],[-1271,-799])
export const avenue=along([-1192,-1015],[-1254,-627])
export const garden=turn(avenue,311,-32)
export const springs=frame([-1278,-467],-1,0)
export const pebling=along([-1283,-423],[-1021,-861])
export const reeds=along([-1283,-311],[-1286,-331])
export const bank=along([-1370,368],[-1270,-147])
export const terrace=turn(bank,449,-17)
export const prospect=turn(bank,297,-13)
export const riding=along([-1147,87],[-1134,96])
export const mill:P=[-1562,63]
export const bridleways=[0,1].map(i=>Array.from({length:48},(_,k)=>{
  const a=k*Math.PI/24
  return riding.point((39-5*i)*Math.cos(a),(17-4*i)*Math.sin(a)-3)
}))

function house(f:Frame,x:number,n:number,w:number,d:number,a=0){
  const g=turn(f,x,n,a)
  return {f:g,w,d,p:box(g,0,0,w,d)}
}
export const inn=house(shop,0,0,18.483,8.17)
export const brewery=house(shop,-20.4,4.35,16.217,6.412,-Math.PI/2)
export const wings=[
  house(foundry,-18.441,-.306,23.114,7.143,-Math.PI/2),
  house(foundry,18.549,-2.337,19.656,6.421,Math.PI/2),
  house(foundry,0,-13.216,28.455,5.984),
  house(foundry,16.877,17.92,12.827,5.242,Math.PI)
]
export const cottage=house(garden,0,0,14.861,6.414)
export const allotment=house(avenue,269,23,11.43,6.287,Math.PI+.047)
export const nursery=house(avenue,344,16,14.22,5.862,Math.PI)
export const outskirts=[
  house(road,39,-59,18.333,7.2,.26),
  house(road,15,-42,14.826,7.33),
  house(foundry,-12,-67,17.71,7.12,.025),
  house(foundry,25,-81,11.723,6.893,1.464),
  house(garden,10,-79,19.638,7.437,-.104),
  house(garden,-23,-72,14.275,6.19,-1.03)
]
export const foundryStacks=[[-7.46,-5.063,14.948],[6.316,-6.624,12.238]]
export const lakebankFires=foundryStacks.map(([x,n,h],i)=>({
  start:foundry.pos(x,level(foundry.point(x,n))+h,n),
  size:i?.33:.421,power:i?.57:.754,phase:.327+i*.11,length:13,height:8.5,heading:-.371
}))

// Follow the oblique lakes. The long lane east of the casting yard
// divides the estate plots before narrowing into a track by the water.
export const lanes:P[][]=[
  [road.point(111,0),avenue.point(0,0),avenue.point(128,0),avenue.point(190,0),
    avenue.point(293,0),avenue.point(359,0),[-1261,-595],[-1252,-542],[-1270,-487],springs.point(-5,-4)],
  [road.point(67,0),shop.point(-10,16),shop.point(5,11),shop.point(24,7),avenue.point(0,0)],
  [shop.point(24,7),[-1220,-972],[-1228,-909],foundry.point(-6,28),foundry.point(2,21)],
  [avenue.point(173,0),foundry.point(-1,32),foundry.point(1,21),foundry.point(-1.73,11),foundry.point(-1.89,2),foundry.point(.27,-3)],
  line(foundry,[-10,9],[0,11],[13.17,8],[13.551,-5]),
  [avenue.point(310,0),garden.point(-1,17),garden.point(.361,5),garden.point(7,5)],
  [avenue.point(360,0),[-1211,-644],[-1172,-646]],
  [[-1220,-554],[-1234,-514],springs.point(-5,-4),springs.point(-6,12),springs.point(-3,17),[-1284,-448],[-1296,-417],[-1294,-391],[-1281,-347],reeds.point(13,-6)],
  [reeds.point(13,-6),reeds.point(2,-7),[-1264,-275],[-1255,-243],[-1232,-187],terrace.point(16,-4),
    terrace.point(0,-6),terrace.point(-18,-5),bank.point(380,-24),bank.point(324,-22),prospect.point(0,-7),[-1293,132],[-1267,171]],
  [[-1182,-337],[-1192,-298],[-1163,-208],[-1145,-113]],
  [terrace.point(0,-6),[-1214,-94],[-1183,-89],[-1145,-113]],
  [prospect.point(2,-8),[-1258,72],[-1214,70],riding.point(-16,7),riding.point(0,11),riding.point(22,8),[-1076,78],[-998,74]],
  [[-1110,-49],[-1122,-8],[-1152,28],riding.point(-16,7)],
  [[-1182,-337],[-1221,-335],reeds.point(13,-6)]
]
