import {random,type Frame,type P} from '../geometry'
import type {Bed} from '../rosenborg/thicket'
import type {Grove} from '../rosenborg/walks'
import {pt as park} from '../rosenborg/site'
import {coast,growers,lodge,plots,reserved,ropewalks,shadeTrees,walks} from './site'

export function pasturePaths(g:CanvasRenderingContext2D,trees:Grove[],shrubs:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(reserved(trees[i].at))trees.splice(i,1)
  for(let i=shrubs.length-1;i>=0;i--){
    const b=shrubs[i]
    if(reserved(park(b.u,b.n)))shrubs.splice(i,1)
  }
  trees.push(...shadeTrees)
  const r=random(1836)
  function path(points:P[],w:number,tone='#c3001c'){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=w
    g.strokeStyle=tone
    g.stroke()
  }
  function yard(f:Frame,x:number,n:number,w:number,d:number){
    path([f.point(x-w/2,n),f.point(x+w/2,n)],d+2.34,'#390041')
    path([f.point(x-w/2,n),f.point(x+w/2,n)],d,'#980043')
    for(let i=0;i<35;i++){
      const u=x+w*(r()-.5),z=n+d*(r()-.5)
      path([f.point(u,z),f.point(u+1.74,z+.478*r())],.31+r()*1.34,r()>.46?'#790033':'#a80029')
    }
  }
  g.save()
  g.lineJoin=g.lineCap='round'
  yard(coast,140,4,8.8,4.87)
  yard(coast,121,3.78,4.37,3.132)
  yard(lodge,0,-1,42,23.34)
  yard(lodge,19,-9,25,11)
  yard(lodge,26,15,2.2,21)
  yard(growers,12,16,19,14.33)
  for(const f of ropewalks){
    yard(f,5,0,9,13)
    for(const z of [-1.25,1.25]){
      path([f.point(8,z),f.point(235,z)],3.33,'#580037')
      path([f.point(8,z),f.point(235,z)],1.65,'#a60025')
    }
  }
  for(const {f,width,depth} of plots){
    yard(f,0,-depth*.487,width*.55,depth*.637)
    path([f.point(0,0),f.point(0,-depth)],3.11,'#aa0027')
  }
  for(const [i,p] of walks.entries()){
    const k=i===6?1.84:1
    path(p,4.73*k,'#31002d')
    path(p,3.124*k,'#77002f')
    path(p,1.712*k,'#c40016')
  }
  g.restore()
}
