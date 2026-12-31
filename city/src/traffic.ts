import {tracks as hauserTracks} from './hauser/site'
import {palaceTracks} from './slot79/tracks'
import {norreTracks} from './norrevej/verge'
import {shipyardTracks} from './wildersvaerft/plan'
import {path as navyStreet,rows as navyHouses,school as navySchool,hospital as navyHospital} from './nyboder/site'
import {squareTracks} from './amalienborg/traffic'
import {carriageways} from './glacis/site'
import {kultorvTracks} from './kultorv/site'
import {printRoad, resolution, span} from './roadPrint'
import {yardMarks} from './backyards/traces'
import {kalleTracks} from './kalleboder/site'
import {strandgadeTracks} from './strandgade/site'
import {batteriTracks} from './batteri/site'
import {kalvebodTracks} from './kalvebod/site'
import {quintusTracks} from './quintus/site'
import {orlogTracks} from './orlog/site'
import {path as dockPath} from './dokken/site'
import {wildersTracks} from './wilders/site'
import { exchangeAxis } from './boursePlan'
import { lanes } from './lanes'
import * as T from 'three'
import {type P} from './geometry'
import {court,yard,brew,post,precincts} from './courts'
import {houses, route,cornerStreets} from './world'

// Indicative cart routes. Traffic spreads at market entrances and narrows
// along the street. These are wear patterns, independent of the guided walk.
const tracks:P[][]=[
  ...lanes.map(path=>[...path,path[0]]),
  [court(19,-4.7),court(13.71,-1.34),court(13.27,8.52),court(13.59,18),court(13.08,32),court(13.08,41.02),court(7.658,45.83),court(-7,40.873),court(-26.1,40.912),[-119,-314]],
  [yard(6,-2.61),yard(10.27,-.274),yard(10.781,9.58),yard(10.001,16.9),yard(9.262,25.543)],

  [[-214,-202],...route.slice(0,12),...route.slice(14,17),[66,-20],[78,9]],
  [[-219,-206],[-203,-239],[-177,-262],[-143,-300]],
  [[-227,-220],[-200,-221],[-183,-228],[-168,-253]],
  [[-99,-358],[-87,-347],[-68,-342],[-32,-320],[6,-266],[38,-196],[61,-148],[83,-77],[78,-56]],
  [[-59,-129],[7,-144],[42,-160],[74,-175],[115,-200]],
  [[47,-157],[58,-124],[70,-90],[78,-61],[60,-35],[26,-26],[-18,-9],[-52,3],[-92,27],[-120,44]],
  [[101,-62],[85,-52],[60,-39],[37,-30],[3,-21],[-50,2]],
  [[549,-387],[599,-367],[622,-359],[667,-343],[700,-333],[750,-317],[831,-291]],
  dockPath([22.334,-68.912],[23.41,-52],[21.553,-34.844],[23.053,-5.631],[21.472,12.201],[24.511,23.467],[33.243,24.361],[49.162,18.483]),
  dockPath([46.095,-27.86],[33.64,-36.531],[24.56,-46.11],[20.676,-46.512],[5.015,-41.412],[-13.441,-42.01],[-19.804,-32.432],[-17.42,-20.713],[-18.243,-10.65]),
  dockPath([21.078,-32.26],[33.359,-18.462],[42.05,-6.041],[44.462,3.519],[43.643,21.379]),
  ...wildersTracks,...orlogTracks,...quintusTracks,...kalvebodTracks,...batteriTracks,...strandgadeTracks,...kalleTracks,...kultorvTracks,
  // Light traffic between the rows, with turns onto the two arms
  // of Adelgade. The figures follow the registered plate in nyboder/site.
  navyStreet([133,581],[163,574],[326,511],[464,452],[625,388],[762,341],[859,337]),
  navyStreet([139,781],[310,777],[557,779],[775,777],[826,774],[861,754]),
  navyStreet([232,333],[233,500],[230,636],[227,767],[237,812]),
  navyStreet([312,287],[310,518],[308,680],[307,777]),
  navyStreet([388,279],[389,405],[385,494],[386,666],[386,765],[401,777]),
  navyStreet([470,256],[468,404],[465,453],[466,609],[464,778],[466,983]),
  navyStreet([546,226],[545,408],[541,426],[546,625],[545,774],[544,975]),
  navyStreet([625,178],[622,318],[625,388],[624,517],[621,754],[625,819],[623,957]),
  navyStreet([702,151],[703,361],[704,657],[701,791],[703,904]),
  navyStreet([781,169],[781,348],[778,559],[782,773],[781,861]),
  navyStreet([858,178],[859,337],[858,598],[861,754]),
  navyStreet([939,234],[936,426],[939,692]),
  navyStreet([1019,301],[1021,458],[1019,596]),
  ...squareTracks,...carriageways,
  navyStreet([1017,444],[1042,424],[1071,398],[1105,365],[1137,339]),
  ...palaceTracks,...norreTracks,...shipyardTracks,...hauserTracks
]
const groundContacts:{x:number,z:number,angle:number,a:number,b:number,strength:number}[]=[]
/** Elliptical area blocked from skylight by a crate, cask, or other street furniture. */
export function groundContact([x,z]:P,angle:number,width:number,depth:number,strength=.72) {
  groundContacts.push({x,z,angle,a:.11+width*.93,b:.11+depth*.93,strength})
}

const runnels:P[][]=[]
export function runoff(path:P[]){
  runnels.push(path)
}

function roadPlan(){
  const yards=yardMarks()
  const paths=tracks.map((points,i)=>{
    const road=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)))
    const wheels:number[][]=[[],[]]
    let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
    for(let d=0,l=road.getLength();d<l;d+=.75){
      const p=road.getPointAt(d/l)
      x0=Math.min(x0,p.x);x1=Math.max(x1,p.x)
      z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)
      const dir=road.getTangentAt(d/l)
      const bend=.16*Math.sin(d*.27+i*8.342)+.34*Math.sin(d*.07+i*1.94)
      for(const wheel of [0,1]){
        const shift=(wheel-.5)*1.32+bend
        wheels[wheel].push(p.x+dir.z*shift,p.z-dir.x*shift)
      }
    }
    // Include the axle offset, drift and the broadest stroke.
    const margin=span/2+2.1
    return {wheels,left:x0-margin,right:x1+margin,top:z0-margin,bottom:z1+margin}
  })
  const edges=houses.flatMap(([, p])=>[0,...(cornerStreets.get(p)??[])].map(i=>({a:p[i],b:p[(i+1)%p.length],gutter:1.39})))
  for(const s of [-1,1]){
    edges.push({a:exchangeAxis.point(-63*s,9.5*s),b:exchangeAxis.point(63*s,9.5*s),gutter:1.39})
  }
  for(const {footprints} of precincts){
    for(const p of footprints){
      p.forEach((a,i)=>edges.push({a,b:p[(i+1)%p.length],gutter:0}))
    }
  }
  for(const {p:[a,b]} of [post.house,post.wing,post.stalls])edges.push({a,b,gutter:1.39})
  edges.push({a:brew.point(0,0),b:brew.point(12.38,0),gutter:1.39})
  for(const {p} of navySchool){
    p.forEach((a,i)=>edges.push({a,b:p[(i+1)%p.length],gutter:i===0?1.39:0}))
  }
  for(const p of navyHospital.footprints){
    p.forEach((a,i)=>edges.push({a,b:p[(i+1)%p.length],gutter:0}))
  }
  // The gutter of a naval house runs 1.233 m outside the front wall.
  for(const {f,width} of navyHouses){
    edges.push({a:f.point(0,0),b:f.point(width,0),gutter:1.233})
  }
  return {yards,paths,edges,runnels,groundContacts}
}

export type RoadPlan=ReturnType<typeof roadPlan>
declare const __ROAD_WORKER__:string|undefined
type Patch={centre:P; pixels:ArrayBuffer}

// The 96 m road texture overlaps its neighbour by 64 m. While the next
// patch is drawn, keep the old one and its world coordinates together.
export function roadUse(){
  const plan=roadPlan()
  const map=new T.DataTexture(null,resolution,resolution)
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  const centre=new T.Vector2(NaN,NaN)
  let requested:P|undefined, worker:Worker|undefined
  let paint:ReturnType<typeof printRoad>|undefined
  function apply({centre:[x,z],pixels}:Patch){
    if(!requested||requested[0]!==x||requested[1]!==z)return
    centre.set(x,z)
    map.image.data=new Uint8Array(pixels)
    map.needsUpdate=true
  }
  function direct(){
    if(!paint){
      const canvas=document.createElement('canvas')
      canvas.width=canvas.height=resolution
      paint=printRoad(canvas.getContext('2d',{willReadFrequently:true})!,plan)
    }
    if(requested)apply({centre:requested,pixels:paint(...requested)})
  }
  function prepare(){
    if(typeof __ROAD_WORKER__==='undefined'||typeof OffscreenCanvas==='undefined')return
    const url=URL.createObjectURL(new Blob([__ROAD_WORKER__],{type:'text/javascript'}))
    try{
      worker=new Worker(url)
      worker.onmessage=({data}:MessageEvent<Patch>)=>apply(data)
      worker.onerror=event=>{
        event.preventDefault()
        worker?.terminate()
        worker=undefined
        direct()
      }
      // All of the street furniture is in place at the first ground update.
      worker.postMessage(plan)
    }catch{
      worker?.terminate()
      worker=undefined
    }finally{
      URL.revokeObjectURL(url)
    }
  }
  function update([x,z]:P){
    if(requested&&Math.abs(requested[0]-x)<18&&Math.abs(requested[1]-z)<18)return
    if(!requested)prepare()
    requested=[Math.round(x/32)*32,Math.round(z/32)*32]
    // Map jumps and the opening frame need a complete patch immediately.
    if(worker&&Math.abs(centre.x-x)<39&&Math.abs(centre.y-z)<39)worker.postMessage(requested)
    else direct()
  }
  return {update,uniforms:{roadMask:{value:map},wearCentre:{value:centre},wearSpan:{value:span}}}
}
