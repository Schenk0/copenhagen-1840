import {type P,inside,dist} from '../geometry'
import {volumes} from '../lightSurvey'
import {banks} from '../coast'
import {green,nearest} from '../world'
import {centre,deck,radius} from '../trinity/site'
import {parkPlot} from '../rosenborg/walks'

// Follow the feet through a doorway even while the shoulder camera
// hangs back in the street. Reuse the actual room and vault outlines.
const chambers=[
  [volumes.vorFrue,1.9],[volumes.spirit,1.81],[volumes.christians,1.76],
  [volumes.petri,1.85],[volumes.hospital,1.34],[volumes.kapel,1.29],
  [volumes.vestibule,1.18],[volumes.domhus,1.21],[volumes.frelsers,1.07],
  [volumes.nikolaj,.93],[volumes.north,.96],[volumes.amager,.92],
  [volumes.school,.613],[volumes.stables,.792],[volumes.holm,.632],
  [volumes.exchange,.944],[volumes.pavilions,.753],[volumes.academy,.814],
  [volumes.garnison,1.34],[volumes.kunst,.739],[volumes.ward,.791],[volumes.society,.832],[volumes.enghave,.821],
  [volumes.bager,.394],[volumes.vaertshuus,.483],[volumes.wahl,.325],[volumes.svane,.448],[volumes.paryk,.492],[volumes.kobbertryk,.441],[volumes.sophiegade,.391],[volumes.drill,1.08],[volumes.spring,.697],
  [volumes.magasin,.95],[volumes.theatre,.871],[volumes.arsenal,1.22],[volumes.garrison,1.55],[volumes.west,.93],
  [volumes.east,.919],[volumes.cottages,.312],[volumes.holms,.293],[volumes.study,.583],[volumes.lodging,.316]
] as const

export function chamber([x,z]:P,y:number){
  for(const [room,tail] of chambers){
    const {frame:f,origin:[u0,n0],size:[w,d,h]}=room
    if(y>=h*.5)continue
    const u=(x-f.x)*f.dx+(z-f.z)*f.dz
    if(u<u0||u>u0+w*.5)continue
    const n=(x-f.x)*f.dz-(z-f.z)*f.dx
    if(n<n0||n>n0+d*.5||!room.contains(u,n,y))continue
    const wood=room===volumes.bager||room===volumes.vaertshuus||room===volumes.wahl||room===volumes.svane&&y>.25||room===volumes.paryk||room===volumes.kobbertryk||room===volumes.sophiegade||room===volumes.theatre||room===volumes.holms||room===volumes.cottages||room===volumes.lodging||room===volumes.holm||room===volumes.study||
      room===volumes.enghave||room===volumes.society||room===volumes.ward||room===volumes.kunst||room===volumes.academy||room===volumes.nikolaj&&y>5||room===volumes.frelsers&&y>7
    return {tail,wood,church:tail>1.24,passage:room===volumes.north||room===volumes.amager||
      room===volumes.spring||room===volumes.drill||room===volumes.magasin||room===volumes.west||room===volumes.east||room===volumes.pavilions||room===volumes.school}
  }
  if(y<deck&&dist(centre,[x,z])<radius)return {tail:1.04,wood:false,church:false,passage:false}
}

// Index a bank or a lawn only once. The moat has hundreds of bends but
// the ear need only check the ones in this neighbourhood.
export function waterside(){
  const cell=(x:number)=>Math.floor(x/64)
  const key=(x:number,z:number)=>x*1024+z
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
    const x=poly.map(p=>p[0]),z=poly.map(p=>p[1])
    for(let i=cell(Math.min(...x));i<=cell(Math.max(...x));i++)
      for(let j=cell(Math.min(...z));j<=cell(Math.max(...z));j++)bin(i,j).plots.push(poly)
  }
  function nearby([x,z]:P){return bins.get(key(cell(x),cell(z)))}
  function lawn(p:P){return nearby(p)?.plots.some(poly=>inside(p,poly))??false}
  function shore(p:P){
    let edge=p,distance=51
    for(const {a,b} of nearby(p)?.edges??[]){
      const pt=nearest(p,a,b),d=dist(pt,p)
      if(d<distance){edge=pt;distance=d}
    }
    return {edge,distance,park:lawn(p)||parkPlot(p)}
  }
  return {shore,lawn}
}
