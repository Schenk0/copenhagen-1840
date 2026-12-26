import type {Opening} from '../courts'
import type {Mill} from '../defence/avenue'
import {windward} from '../defence/wind'
import {box,line,turn} from '../faelled/site'
import {along,type Frame,type P} from '../geometry'
import {local} from '../rosenborg/walks'

// The old Nørrebro road widens towards the inland end of the bridge.
// Positive u is outward, n is towards Peblinge Sø.
export const road=along([-628,-773],[-768,-858])
export const inn=turn(road,97,-19.42)
export const yard=turn(road,139,-23.73)
export const kirk=turn(road,62,-184)
export const shore=along([-545,-1191],[-416,-1364])
export const shade=turn(shore,61,-6.84)
export const pens=along([-346,-1231],[-371,-1241])
export const nurseryman=along([-884,-541],[-883,-557])
export const chain=along([-935,-292],[-924,-264])
export const gust=along([-1133,-259],[-1101,-288])
export const crest=along([-640,-611],[-619,-612])

function house(f:Frame,x:number,n:number,w:number,d:number,a=0){
  const g=turn(f,x,n,a)
  return {f:g,w,d,p:box(g,0,0,w,d)}
}
export const hotel={...house(inn,0,0,24.31,8.483),gate:[12.155,12.155,3.713] satisfies Opening}
export const lodge=house(inn,16.181,-2,7.212,12.37)
export const sawpit=house(yard,2.351,-10.751,16.64,4.724)
export const gardeners=house(nurseryman,.416,-9.34,14.74,5.871)
export const shed=house(nurseryman,16.242,-8.029,8.43,4.669,Math.PI*.5)
export const mills:Mill[]=[
  {name:'Stubmøllen ved Sortedamsagrene',at:local([-236,-1276]),period:18.55,start:.44,post:true},
  {name:'Stubmøllen ved Graven',at:local([-153,-1381]),period:15.42,start:1.04,post:true}
]
export const mill=mills.map(m=>windward(m.at))
export const passage=line(inn,[0,17],[0,8],[0,-9],[0,-18])
export const cornWay=line(mill[0],[-13,15],[-10,9],[-8,-4],[-5,-14],[4,-16],[11,-8])
export const lanes:P[][]=[
  passage,
  [inn.point(0,-18),[-694,-904],[-684,-928],[-658,-921]],
  [road.point(75,-8),inn.point(-6,11),inn.point(6,11),road.point(121,-8),yard.point(0,12),road.point(161,-8)],
  [yard.point(0,12),yard.point(1,6),yard.point(3,0),yard.point(2,-7)],
  [[-658,-921],[-624,-930],kirk.point(0,22),kirk.point(0,11),kirk.point(0,-8),kirk.point(0,-19),[-542,-1018]],
  [[-617,-981],kirk.point(15,0),kirk.point(0,1),kirk.point(-16,1),[-522,-936]],
  [shore.point(30,0),shade.point(-12,3),shade.point(1,3),shade.point(14,3),shore.point(95,0)],
  [shore.point(81,0),[-455,-1237],[-415,-1241],pens.point(0,11),pens.point(-17.21,11.93),[-264,-1229],...cornWay],
  [mill[0].point(11,-8),[-235,-1342],[-206,-1372],mill[1].point(-8,12),mill[1].point(4,11),[-164,-1419]],
  [[-224,-1188],mill[0].point(-19,15),mill[0].point(-10,9)],
  [[-953,-587],nurseryman.point(21,8),nurseryman.point(0,8),nurseryman.point(-21,9),[-900,-479]],
  [nurseryman.point(0,8),nurseryman.point(0,-3),nurseryman.point(-11,-5),nurseryman.point(-13,-16),nurseryman.point(0,-20),nurseryman.point(0,-25),[-854,-557],[-783,-582]],
  [[-979,-391],chain.point(-19,5),chain.point(-9,6),chain.point(9,6),[-921,-256],[-946,-244]],
  [[-1005,-247],chain.point(0,0),[-908,-308]],
  [[-1085,-200],gust.point(-14,6),gust.point(1,5),gust.point(14,5),[-1093,-291],[-1050,-347],[-980,-414]]
]
