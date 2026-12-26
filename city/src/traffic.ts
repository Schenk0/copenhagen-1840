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
import {along, type P} from './geometry'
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
  ...wildersTracks,...orlogTracks,...quintusTracks,...kalvebodTracks,...batteriTracks,...strandgadeTracks,...kalleTracks
]
const span=96
const groundContacts:{x:number,z:number,angle:number,a:number,b:number,strength:number}[]=[]
/** Elliptical area blocked from skylight by a crate, cask, or other street furniture. */
export function groundContact([x,z]:P,angle:number,width:number,depth:number,strength=.72) {
  groundContacts.push({x,z,angle,a:.11+width*.93,b:.11+depth*.93,strength})
}

const runnels:P[][]=[]
export function runoff(path:P[]){
  runnels.push(path)
}

export function roadUse(){
  const yards=yardMarks()
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1024
  const ctx=canvas.getContext('2d')!
  const map=new T.CanvasTexture(canvas)
  map.flipY=false
  const centre=new T.Vector2(Number.NaN,Number.NaN)
  const paths=tracks.map((points,i)=>{
    const road=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)))
    const paths=[new Path2D(),new Path2D()]
    for(let d=0,l=road.getLength();d<l;d+=.75){
      const p=road.getPointAt(d/l)
      const dir=road.getTangentAt(d/l)
      const bend=.16*Math.sin(d*.27+i*8.342)+.34*Math.sin(d*.07+i*1.94)
      for(const wheel of [0,1]){
        const shift=(wheel-.5)*1.32+bend
        paths[wheel].lineTo(p.x+dir.z*shift,p.z-dir.x*shift)
      }
    }
    return paths
  })
  const edges=houses.flatMap(([, p])=>[0,...(cornerStreets.get(p)??[])].map(i=>({a:p[i],b:p[(i+1)%p.length],gutter:true})))
  for(const s of [-1,1]){
    edges.push({a:exchangeAxis.point(-63*s,9.5*s),b:exchangeAxis.point(63*s,9.5*s),gutter:true})
  }
  for(const {footprints} of precincts){
    for(const p of footprints){
      p.forEach((a,i)=>edges.push({a,b:p[(i+1)%p.length],gutter:false}))
    }
  }
  for(const {p:[a,b]} of [post.house,post.wing,post.stalls])edges.push({a,b,gutter:true})
  edges.push({a:brew.point(0,0),b:brew.point(12.38,0),gutter:true})
  function update([x,z]:P) {
    const cx=Math.round(x/32)*32,cz=Math.round(z/32)*32
    if(centre.x===cx && centre.y===cz)return
    centre.set(cx,cz)
    const scale=canvas.width/span
    ctx.setTransform(scale,0,0,scale,scale*(span/2-cx),scale*(span/2-cz))
    ctx.globalCompositeOperation='source-over'
    ctx.fillStyle='#000'
    ctx.fillRect(cx-span/2,cz-span/2,span,span)
    ctx.globalCompositeOperation='lighten'
    ctx.lineCap='round'
    yards(ctx,cx,cz)
    for(const pair of paths){
      for(const path of pair){
        const sizes=[1.6,.79,.43,.27,.15,.07]
        sizes.forEach((s,i)=>{
          ctx.lineWidth=s
          ctx.strokeStyle='rgb('+(28+37*i)+',0,0)'
          ctx.stroke(path)
        })
      }
    }
    for(const {a,b,gutter} of edges){
      if(Math.abs(a[0]-cx)>span || Math.abs(a[1]-cz)>span)continue
      const {dz,dx}=along(a,b)
      function ridge(offset:number,width:number,colour:string){
        ctx.strokeStyle=colour
        ctx.lineWidth=width
        ctx.beginPath()
        ctx.moveTo(a[0]+dz*offset,a[1]-dx*offset)
        ctx.lineTo(b[0]+dz*offset,b[1]-dx*offset)
        ctx.stroke()
      }
      ridge(0,2.52,'#005600')
      ridge(0,1.35,'#00a000')
      ridge(0,.52,'#00ff00')
      if(!gutter)continue
      ridge(1.39,1.35,'#00004c')
      ridge(1.39,.94,'#000083')
      ridge(1.39,.59,'#0000ff')
    }
    for(const points of runnels) {
      if(Math.abs(points[0][0]-cx)>span||Math.abs(points[0][1]-cz)>span)continue
      // The blue channel already holds the wetness in the gutters.
      for(let j=1;j<points.length;j++){
        const [x,z]=points[j-1]
        const [u,v]=points[j]
        for(let i=0;i<4;i++){
          ctx.beginPath()
          ctx.moveTo(x,z)
          ctx.lineTo(u,v)
          ctx.strokeStyle='rgb(0,0,'+(53+i*63)+')'
          ctx.lineWidth=(2.65-i*.618)/j**.67
          ctx.stroke()
        }
      }
    }
    // Keep wear, drips and wheel tracks in RGB. Attenuate alpha for the
    // softer part of the contact shadows that falls outside the silhouette.
    ctx.globalCompositeOperation='destination-out'
    for(const {x,z,angle,a,b,strength} of groundContacts){
      if(Math.abs(x-cx)>span/2+3||Math.abs(z-cz)>span/2+3)continue
      ctx.save()
      ctx.translate(x,z)
      ctx.rotate(angle)
      ctx.scale(a,b)
      const ink=ctx.createRadialGradient(0,0,0,0,0,1)
      ink.addColorStop(0,'rgba(0,0,0,'+strength+')')
      ink.addColorStop(.37,'rgba(0,0,0,'+strength*.87+')')
      ink.addColorStop(.68,'rgba(0,0,0,'+strength*.18+')')
      ink.addColorStop(1,'#0000')
      ctx.fillStyle=ink
      ctx.fillRect(-1,-1,2,2)
      ctx.restore()
    }
    map.needsUpdate=true
  }
  return {update,uniforms:{roadMask:{value:map},wearCentre:{value:centre},wearSpan:{value:span}}}
}
