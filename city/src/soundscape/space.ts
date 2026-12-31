import {type P,inside,dist} from '../geometry'
import {volumes} from '../lightSurvey'
import {banks} from '../coast'
import type {terrain} from '../terrain'
import {green,nearest} from '../world'
import {wildersBank} from '../wilders/site'
import {centre,deck,radius} from '../trinity/site'
import {lakes} from '../stadsgrav/site'
import {pond} from '../garden/site'
import {moat} from '../rosenborg/water'
import {parkPlot} from '../rosenborg/walks'

// Follow the feet through a doorway even while the shoulder camera
// hangs back in the street. Reuse the actual room and vault outlines.
// A number marks the height above which the floor changes to timber.
const chambers=[
  [volumes.vorFrue,1.9],[volumes.spirit,1.81],[volumes.christians,1.76],
  [volumes.petri,1.85],[volumes.hospital,1.34],[volumes.kapel,1.29],
  [volumes.vestibule,1.18],[volumes.domhus,1.21],[volumes.frelsers,1.07,7],
  [volumes.nikolaj,.93,5],[volumes.north,.96,'passage'],[volumes.amager,.92,'passage'],
  [volumes.school,.613,'passage'],[volumes.stables,.792],[volumes.holm,.632,'wood'],
  [volumes.exchange,.944],[volumes.pavilions,.753,'passage'],[volumes.academy,.814,'wood'],
  [volumes.garnison,1.34],[volumes.kunst,.739,'wood'],[volumes.ward,.791,'wood'],
  [volumes.society,.832,'wood'],[volumes.enghave,.821,'wood'],
  [volumes.saebe,.448],[volumes.skomager,.37,'wood'],[volumes.bager,.394,'wood'],[volumes.vaertshuus,.483,'wood'],[volumes.wahl,.325,'wood'],
  [volumes.svane,.448,.25],[volumes.paryk,.492,'wood'],[volumes.kobbertryk,.441,'wood'],
  [volumes.parasol,.419,'wood'],[volumes.sypose,.375,'wood'],[volumes.sadel,.41,0.26],
  [volumes.lys,.388,'wood'],
  [volumes.peblinge,.217,'wood'],
  [volumes.optik,.419,'wood'],
  [volumes.nybo,.327,'wood'],
  [volumes.frimand,.368,'wood'],
  [volumes.oesterbroegade,.425,.29],[volumes.little,.471,'passage'],
  [volumes.overgade,.369,'wood'],
  [volumes.parkvej,.373,'passage'],
  [volumes.holmensgade,.43,.031],
  [volumes.teglgaard,.463,.037],
  [volumes.ostergade,.417,.044],
  [volumes.hotel,.56,.052],
  [volumes.kladebo,.423,.027],
  [volumes.sophiegade,.391,'wood'],
  [volumes.drill,1.08,'passage'],[volumes.spring,.697,'passage'],[volumes.magasin,.95,'passage'],
  [volumes.theatre,.871,'wood'],[volumes.arsenal,1.22],[volumes.garrison,1.55],
  [volumes.west,.93,'passage'],[volumes.east,.919,'passage'],[volumes.cottages,.312,'wood'],
  [volumes.holms,.293,'wood'],[volumes.study,.583,'wood'],[volumes.lodging,.316,'wood'],
  [volumes.gunsmiths,.386,'wood']
] as const

export function chamber([x,z]:P,y:number){
  for(const [room,tail,floor] of chambers){
    const {frame:f,origin:[u0,n0],size:[w,d,h]}=room
    if(y>=h*.5)continue
    const u=(x-f.x)*f.dx+(z-f.z)*f.dz
    if(u<u0||u>u0+w*.5)continue
    const n=(x-f.x)*f.dz-(z-f.z)*f.dx
    if(n<n0||n>n0+d*.5||!room.contains(u,n,y))continue
    const wood=floor==='wood'||typeof floor==='number'&&y>floor
    // The counters and racks in these single-storey shops block the
    // walker, but a voice or pen still carries across the room.
    const shop=room===volumes.saebe||room===volumes.skomager||room===volumes.bager||room===volumes.wahl||room===volumes.vaertshuus
    const within=shop?([a,b]:P)=>room.contains((a-f.x)*f.dx+(b-f.z)*f.dz,(a-f.x)*f.dz-(b-f.z)*f.dx,y):undefined
    return {tail,wood,church:tail>1.24,passage:floor==='passage',within}
  }
  if(y<deck&&dist(centre,[x,z])<radius)return {tail:1.04,wood:false,church:false,passage:false,within:undefined}
}

// The moat and the islands along the shore have hundreds of bends.
// Only the banks and lawns within earshot need to be tested.
export type Surface=ReturnType<typeof terrain>['surface']
export function waterside(surface:Surface){
  const cell=(x:number)=>Math.floor(x/64)
  const key=(x:number,z:number)=>x*1024+z
  const quiet=new Set([...lakes,pond,moat].flat())
  const bins=new Map<number,{edges:typeof banks;plots:P[][]}>()
  function bin(i:number,j:number){
    const k=key(i,j)
    let list=bins.get(k)
    if(!list)bins.set(k,list={edges:[],plots:[]})
    return list
  }
  for(const e of banks){
    const {a,b}=e
    for(let i=cell(Math.min(a[0],b[0])-51);i<=cell(Math.max(a[0],b[0])+51);i++)
      for(let j=cell(Math.min(a[1],b[1])-51);j<=cell(Math.max(a[1],b[1])+51);j++)
        bin(i,j).edges.push(e)
  }
  for(const poly of green){
    if(wildersBank(poly))continue
    const x=poly.map(p=>p[0]),z=poly.map(p=>p[1])
    for(let i=cell(Math.min(...x));i<=cell(Math.max(...x));i++)
      for(let j=cell(Math.min(...z));j<=cell(Math.max(...z));j++)bin(i,j).plots.push(poly)
  }
  function nearby([x,z]:P){return bins.get(key(cell(x),cell(z)))}
  function lawn(p:P){return nearby(p)?.plots.some(poly=>inside(p,poly))??false}
  function footing(p:P){return surface(p)??(lawn(p)?'grass':undefined)}
  function shore(p:P){
    let edge=p,distance=51,sheltered=false
    for(const {a,b} of nearby(p)?.edges??[]){
      const pt=nearest(p,a,b),d=dist(pt,p)
      if(d<distance){edge=pt;distance=d;sheltered=quiet.has(a)}
    }
    return {edge,distance,sheltered,park:lawn(p)||parkPlot(p)}
  }
  return {shore,footing}
}
