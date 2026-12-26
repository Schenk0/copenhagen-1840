import {along,frame,type Frame,type P} from '../geometry'
import {at} from '../orlog/site'
import type {Grove} from '../rosenborg/walks'

const {cos,sin,PI}=Math
const place=(x:number,z:number,a:number)=>frame([x,z],cos(a),sin(a))
const coast=along([1955,463],[2140,393])
export const net=at(coast,128.168,0)
export const landing=13.744,half=2.208
export const fladerneJetty:[number,number,number,number,number]=[
  ...net.point(0,0),...net.point(0,landing),2*half
]
export const school=place(2014.396,578.136,-.087)
export const fladerneRide=Array.from({length:24},(_,i)=>{
  const t=PI*i/12
  return school.point(29.742*cos(t),16.923*sin(t))
})
export const marsh=at(coast,34.87,-15.796)
export const geese=at(coast,77.944,0)
export const tarps=at(coast,129.852,-31.44,.516)
export const riders=at(school,-7.123,-25.614,.121)
export const saddle=place(2087.126,604.491,-.379)
export const sheep=place(2084.439,885.837,-.294)
export const wash=at(sheep,-16.155,3.257,-.394)
export const spades=place(2017.63,746.081,.341)
export const wheel=place(1686.281,733.755,-.319)
export const sun=place(1694.281,990.196,-.125)
export const grass=place(1799.521,854.317,-.224)
export const survey=at(marsh,0,-6.76,.12)

export const fladerneYards:[Frame,number,number][]=[
  [net,19,10],[marsh,19,16],[geese,18,8],[tarps,17,13],[school,34,22],
  [riders,19,8],[saddle,13,12],[sheep,17,12],[wash,7,9],[spades,16,13],
  [wheel,17,14],[sun,19,13],[grass,14,12]
]

export const path=(f:Frame,...a:P[])=>a.map(p=>f.point(...p))
export const fladerneTracks:P[][]=[
  [[1906,501],[1931,486],[1966,475],...path(marsh,[-10,-4],[-8,1],[-4,3],[6,5],[14,2]),geese.point(-9,-7)],
  [geese.point(-9,-7),geese.point(3,-5),net.point(-21,-6),net.point(-11,-9),net.point(0,-6),net.point(0,0)],
  [net.point(0,-6),...path(tarps,[-7,12],[-4,3],[8,3],[10,-4]),[2101,487],[2082,528]],
  [marsh.point(-5,-1),[1985,485],[1999,504],[2014,516]],
  [[2050,521],[2044,543],school.point(9,21),...path(school,[2,16],[3,9],[3,-14],[4,-23]),[2022,609],[2008,616]],
  [...path(school,[4,-23],[26,-26],[37,-29]),...path(saddle,[-9,2],[-2,5],[10,4],[12,-7]),[2090,626],[2068,641],[2064,671]],
  [[1991,704],[1993,729],...path(spades,[-8,4],[2,4],[10,2]),[2048,757],[2057,781]],
  [[2097,825],[2097,854],...path(sheep,[8,5],[5,4],[0,5],[-11,4]),wash.point(1,5),[2050,873],[2028,879],[1999,896]],
  [sheep.point(0,5),...path(sheep,[0,0],[0,-8],[6,-13]),[2093,918],[2086,942],[2070,961]],
  [[1649,688],[1654,707],...path(wheel,[-10,4],[0,4],[12,6]),[1728,706],[1765,681]],
  [wheel.point(-10,4),[1668,751],[1660,787],[1667,832]],
  [[1663,958],[1670,978],...path(sun,[-10,5],[0,5],[9,4]),[1734,970],[1762,943]],
  [[1747,811],[1780,821],[1794,837],...path(grass,[-8,5],[0,3],[11,4]),[1832,871]],
  [...fladerneRide,fladerneRide[0]],
]
export const fladerneTrees:Grove[]=[]
for(const [f,x,n,scale] of [
  [net,-15,-2,1.336],[net,-17,-3,1.205],[marsh,-13,4,1.383],[marsh,-15,6,.86],
  [tarps,11,8,1.1],[tarps,10,12,1.251],[riders,-11,-4,1.32],[riders,-9,-5,1.152],
  [saddle,6,-6,1.286],[saddle,-8,-3,1.241],[saddle,-11,-5,.843],
  [wheel,10,-3,1.368],[wheel,13,-4,1.12],[wheel,-10,-6,1.643],
  [sheep,10,-4,1.233],[sheep,12,-6,1.356],[wash,3,-4,1.03],
  [sun,-11,-3,1.16],[sun,-9,-6,1.464],[sun,10,-4,1.259],[sun,12,-7,1.217],
  [grass,5,-4,1.42],[grass,9,-6,1.18],[spades,-9,-7,1.17]
] as const)fladerneTrees.push({at:f.point(x,n),height:scale*1.07,scale})
export const camp=at(sun,2.733,.92)
export const fladerneFires=[
  {start:camp.pos(0,.248,0),size:.177,power:.54,phase:.789,length:6.437,height:3.376,heading:-.3}
]
