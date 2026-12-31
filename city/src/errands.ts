import * as T from 'three'
import {type P} from './geometry'
import {throughAuction,throughHall,exchangeAxis,roomCoords} from './boursePlan'
import {strand} from './landing'
import {bankLane} from './bankPlan'
import {woodQuay} from './havenPlan'
import type {Activity} from './people'

type Walker = { outfit:number; pace:number; activity:Activity; offset:number }
type Circuit = {path:T.CatmullRomCurve3; span:number; area:T.Box3; walkers:Walker[]}
export const circuits:Circuit[]=[]

/** Offset individual pedestrians around a closed path, in metres. Only
 * the portion by the player needs an animated rig. */
export function errands(points:P[],actors:(number|'fishwife')[],pace=1.11,porters:number[]=[]){
  const vertices=points.map(([x,z])=>new T.Vector3(x,0,z))
  const path=new T.CatmullRomCurve3(vertices,true)
  path.arcLengthDivisions=points.length*32
  const span=path.getLength()
  const area=new T.Box3().setFromPoints(vertices).expandByScalar(9)
  const walkers=actors.map((outfit,i):Walker=>({
    outfit:outfit==='fishwife'?(i%2?8:9):outfit,pace:pace*(.902+.23*(i*2.319%1)),
    activity:outfit==='fishwife'?'fishwife':porters.includes(i)?'haul':'walk',
    offset:(i+.23+.31*Math.sin(i*1.713))*span/actors.length
  }))
  circuits.push({path,span,area,walkers})
}

export function harbourTraffic(){
  // Through the open lanes between the carts and the two public pumps.
  errands([
    [58,-143],[65,-135],[70.24,-124],[74.6,-112],[80.137,-102.81],
    [83.701,-94.62],[86,-81],[85.21,-74],[85.114,-66.83],[88,-59.7],
    [91.85,-51.5],[95.441,-44.3],[99.73,-38.7],[105.14,-33],[105.3,-28.321],
    [99.3,-26.857],[92,-28.369],[82,-31.63],[70,-36.372],[65.7,-44.358],
    [64.12,-54.384],[62.161,-62.793],[58.33,-77.27],[54.49,-91.671],
    [51.83,-105.331],[49.162,-123],[49.219,-136.21],[52.115,-142.47]
  ],[2,17,5,4,11,8,7,3,5,10,9,4,5,2,7,6,3,18,11,2,3,8,5],1.118)
  errands([
    [69,-40.3],[72.041,-45.781],[75.314,-49.219],[80.919,-56.847],[83.615,-62.461],
    [81.117,-73.72],[75.376,-84.866],[71.613,-91.162],[67.19,-105.77],
    [64.003,-116.11],[62.551,-124],[58.993,-131.286],[54.077,-130.512],
    [56.523,-127.571],[60.572,-121.279],[60.73,-116.774],[61.164,-104.82],[66.391,-96.6],[62.348,-93.872],
    [62.037,-87.77],[64.006,-78.116],[67.959,-69.204],[73.439,-59.004],
    [72.417,-52.731],[66.98,-48.033],[66.118,-42.92]
  ],[7,3,6,5,9,10,2,17,8,11,5,3,2,7,18,4,11,3,8],1.216)
  const fishMarket=[
    [14.118,6.432],[19.271,5.646],[22.379,4.817],[27.473,5.562],
    [31.768,5.834],[35.534,6.771],[38.687,5.917],[42.914,5.228],
    [50.783,5.964],[58.337,4.942],[63.452,5.773],[69.871,6.025],
    [75.132,4.849],[80.735,4.14],[82.461,6.628],[77.914,8.063],
    [72.221,9.032],[67.303,9.453],[61.792,9.671],[52.115,9.123],
    [41.234,8.441],[34.307,10.891],[21.411,12.213],[14.557,11.311],
    [4.774,10.083],[3.149,6.837],[4.347,4.74],[7.821,5.143]
  ].map(([x,n])=>strand.point(x,n))
  errands(fishMarket,[8,5,17,4,11,7,3,18,2,11,5,8,7,3,10,9,2,6,8,4,9,2],1.031)
  const wharf=[
    [117.63,10.168],[114.11,12.884],[91.63,13.191],[77.52,13.718],[63.42,13.276],
    [54.36,12.87],[43.86,12.992],[36.11,12.493],[20.56,13.249],[6.281,12.977],
    [-4.78,12.937],[-16.02,10.992],[-25.51,10.881],[-36.474,11.027],[-51.731,10.468],
    [-68.42,10.339],[-86.165,10.076],[-98.63,9.697],[-106.385,7.396],
    [-110.15,3.669],[-109.071,.47],[-105.776,.039],[-94.545,2.127],[-87.91,2.97],
    [-80.45,3.79],[-67.935,4.963],[-56.22,5.04],[-47.11,5.919],[-35.617,5.443],
    [-25.28,5.037],[-17.01,4.216],[-5.034,4.64],[12.35,4.836],[24.191,5.69],
    [36.653,5.287],[50.12,4.961],[61.831,5.216],[72.286,5.192],[78.361,5.346],
    [86.32,5.432],[99.243,5.26],[107.834,5.818],[113.366,5.915],[117.238,7.163]
  ].map(([x,n])=>woodQuay.point(x,n))
  // A reader in Politivennen (27 December 1834) encountered women with
  // two or three baskets on the one pavement outside the exchange.
  errands(wharf,[3,2,11,5,4,'fishwife',2,3,7,9,5,4,3,10,2,4,'fishwife',2,3,4,8,1,'fishwife',
    4,5,3,2,11,4,'fishwife',3,5],1.149,[7,18,28])
  // Crossing Børsen was a shortcut between the square and Christianshavn.
  // The return follows the public lane beneath the old bank gallery.
  const {point}=exchangeAxis
  const toEast=[point(-104,-5),point(-92,.017),point(-86,.04),point(-77,0),point(-70,0)]
  const eastTurn=[point(69.515,-1.839),point(70.476,-7.12),point(69.527,-12.211)]
  const circle=[...toEast,...throughHall,...eastTurn,...bankLane.slice().reverse(),
    point(-91.48,-14.634),point(-103.838,-11.472)]
  const offset=([x,z]:P,side:number)=>{
    const [u,n]=roomCoords([x,z])
    const door=Math.abs(Math.abs(u)-62.6)<3.05
    const shift=side*(door?.278:Math.abs(u)<36.2?.079:.403)
    return point(u,n+shift)
  }
  errands(circle.map(p=>offset(p,-1)),[2,5,4,10,2,1,7,5,6,2,3,5,4,8,2,1,5,3],1.086)
  const toWest=[...toEast,...throughAuction,...eastTurn,...bankLane.slice().reverse(),
    point(-91.48,-14.634),point(-103.838,-11.472)].reverse()
  errands(toWest.map(p=>offset(p,1)),[5,3,6,2,11,5,1,8,3,2,10,4,5,3,8],1.143)

}

type Visit=(i:number,p:P,heading:number,costume:number,action:Activity,speed:number)=>void
const here=new T.Vector3(),ahead=new T.Vector3()
export function passersBy(time:number,[x,z]:P,id:number,visit:Visit,reach:number){
  for(const {path,span,area,walkers} of circuits){
    if(area.distanceToPoint(here.set(x,0,z))>reach){
      id+=walkers.length
      continue
    }
    for(const {outfit,pace,activity,offset} of walkers){
      const t=((offset+time*pace)%span)/span
      path.getPointAt(t,here)
      if((x-here.x)**2+(z-here.z)**2<reach*reach){
        path.getPointAt((t+.337/span)%1,ahead)
        const yaw=Math.atan2(ahead.x-here.x,ahead.z-here.z)
        visit(id,[here.x,here.z],yaw,outfit,activity,pace)
      }
      id++
    }
  }
}
