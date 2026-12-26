import {clumps} from '../garden/site'
import {surface} from '../defence/bank'
import {briars} from '../defence/briars'
import {nearYard} from '../defence/yard'
import * as T from 'three'
import {dist,inside,random,type P} from '../geometry'
import {estate,local,rotunda} from './walks'
import {foliage,plant,Row} from './plants'
import type {Paths} from './meadow'
import leaves from '../../assets/rosenborg/shrub_02.webp'
import box from '../../assets/rosenborg/hedgerow0.webp'
import broad from '../../assets/rosenborg/hedgerow1.webp'

export type Bed={u:number;n:number;y:number;w:number;h:number;angle:number;gain:number;tone:number}
function beds({grass}:Paths,bank:Paths['grass']){
  const r=random(18380610)
  const patches:Bed[]=[]
  function mass([x,z,a,b,h]:number[],raised=false){
    for(let i=0;i<Math.max(3,Math.floor(a*b*.518));i++){
      const spin=6.283*r(),reach=Math.sqrt(r())
      const u=x+a*Math.sin(spin)*reach,n=z+b*Math.cos(spin)*reach
      const clear=raised ? bank(u,n)&&!nearYard([u,n]) : grass(u,n)&&inside([u,n],estate)
      if(!clear)continue
      const y=raised?surface(u,n):.014
      if(y===undefined)continue
      const w=.864+.928*r()
      patches.push({u,n,y,w,h:h*(.262+.211*r())*(1.166-.612*reach),angle:r()*6.284,
        gain:.612+r()*.518,tone:r()>.227?0xb3d28b:0xc9bd74})
    }
  }
  for(const s of [
    ...clumps,
    [48,37,8,3,3.54],[58,40.74,9,3.8,3.95],[63.6,35,3.9,6.4,4.51],
    [54,51.51,7.94,4.73,3.873],[66,51.89,6.75,2.696,3.61],[70.447,53.631,3.48,2.3,1.882],
    [66.31,12.952,4.811,3.634,2.939],[61.42,9.81,5.786,2.641,3.468],
    [66.291,-7.969,6.212,6.646,3.902],[76.147,-12.357,5.412,6.923,4.197],
    [75.328,17.625,5.937,6.091,3.286],[88.321,43.189,3.351,6.614,3.727],
    [76.716,39.734,5.114,4.479,3.393],[45.329,40.331,4.553,3.227,2.227],
    [14.492,27.331,9.381,2.977,4.191],[-9.721,27.529,11.739,3.81,3.889],
    [59,13,9,5,1.97],[69,10,8,2,1.45],[66,21,5,6,1.475],[51,19,4,8,1.44],
    [63,55,7,9,2.053],[61,37,8,7,1.48],[65,69,4.7,6,1.63],[43,28,8,4,1.732],
    [51,45,11,8,1.818],[62,84,7,7,2.246],[66,-35,7,16,1.918],[57,-53,7,19,1.634],
    [22,43,9,4,1.811],[-1,41,9,3,1.186],[-5,63,18,4,1.638],[-51,-24,6,7,1.462],
    [18,-30,9,4,1.22],[41,-28,3.8,7,1.81],[43,-19,4,6,1.27],[58,-12,6,4,1.589],
    [67,-4,5,10,1.59],[85,65,6,12,1.911],[90,37,4,11,1.282],[79,19,5,7,1.227]
  ])mass(s)
  for(let i=0;i<106;i++){
    const u=74+279*r(),n=-173+r()*336
    if(Math.hypot(u-rotunda[0],n-rotunda[1])<27||u<99&&n>=0)continue
    mass([u,n,2.653+6*r(),3.17+8.438*r(),.671+1.168*r()])
  }
  briars(mass)
  return patches
}

export function thicket(parent:T.Group,paths:Paths,bank:Paths['grass'],plots:Bed[]){
  const patches=beds(paths,bank).concat(plots)
  const stalks=foliage(leaves,.371)
  const coarse=foliage(box,.161,true),wide=foliage(broad,.172,true)
  const stems=['osier','willow','withe','switch'].map(name=>new Row(parent,name,plant(name),stalks,25))
  const plane=new T.PlaneGeometry(2.472,2.472)
  plane.translate(0,.82,0)
  const short=new Row(parent,'Krat',plane,coarse,patches.length*2)
  const long=new Row(parent,'Buske',plane,wide,patches.length)
  const rows=[...stems,short,long]
  let last:P=[Infinity,Infinity]
  return (at:P)=>{
    if(dist(last,at)<1.224)return
    last=[...at]
    const [x,z]=local(at)
    for(const row of rows)row.clear()
    for(const {u,n,y,w,h,angle,gain,tone}of patches){
      const d=Math.hypot(u-x,n-z)
      if(d>263)continue
      short.add(u,n,angle,w,h,tone,gain,y)
      long.add(u,n,angle+1.51,w,h*.993,tone,gain,y)
      if(d<63)short.add(u,n,angle-.804,w*.941,h*.84,tone,gain,y)
      if(d<8.633){
        const scale=Math.min(1,(8.633-d)*.393)
        for(let i=0;i<stems.length;i++){
          const a=angle+i*1.415
          stems[i].add(u+.23*Math.cos(a),n+.18*Math.sin(a),a,w,h*scale,tone,gain,y+.008)
        }
      }
    }
    for(const row of rows)row.upload()
  }
}
