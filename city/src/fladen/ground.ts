import type {Group} from 'three'
import {Batch,type P,type V} from '../geometry'
import {pt} from '../rosenborg/site'
import {readPathMask} from '../rosenborg/meadow'
import {banks,bankLevel,floor} from './bank'
import {yardSoil} from './soil'
import {drawYard} from './wear'

const left=1598,top=-1418,w=224,h=416,res=3
const seeds=new Uint8Array(w*h)

// The city-wide grass streamer works in the rotated axes of Kongens Have.
export function nyholmField(u:number,v:number){
  const p=pt(u,v),i=Math.floor(p[0]-left),j=Math.floor(p[1]-top)
  if(i>=0&&j>=0&&i<w&&j<h&&seeds[j*w+i])return bankLevel(p)??floor
}

// Follow the landward ends of the three slips. The wooden ways, gangway
// and edge of the quay keep their own surfaces and collision heights.
const yard:P[]=[[1652,-1007],[1648,-1074],[1653,-1086],[1653,-1108],[1662,-1120],
  [1663,-1145],[1662,-1159],[1647,-1171],[1644,-1202],[1638,-1202],
  [1632,-1324],[1628,-1325],[1628,-1337],[1617,-1351],[1613,-1369],
  [1679,-1402],[1747,-1414],[1800,-1221],[1796,-1212],[1769,-1206],
  [1792.24,-1126.07],[1794,-1120],[1819,-1026]]

export function nyholmGround(parent:Group){
  const canvas=document.createElement('canvas')
  canvas.width=w*res
  canvas.height=h*res
  const g=canvas.getContext('2d',{willReadFrequently:true})!
  g.setTransform(res,0,0,res,-left*res,-top*res)
  drawYard(g,yard)
  const {texture,pixels}=readPathMask(g)
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
    const a=4*((j*res+1)*canvas.width+i*res+1)
    if(pixels[a]<81&&pixels[a+1]<24&&pixels[a+2]<158)seeds[j*w+i]=1
  }
  const b=new Batch()
  b.surface(0xffffff,yard,()=>floor,p=>p)
  for(const {points} of banks){
    const p=(i:number,j:number):V=>{
      const {p:[x,z],y}=points[i][j]
      return [x,y,z]
    }
    for(let i=0;i<points.length-1;i++)for(let j=0;j<10;j++){
      const a=p(i,j),b0=p(i+1,j),c=p(i,j+1),d=p(i+1,j+1)
      const l=points[i],r=points[i+1]
      b.tri(0xffffff,a,c,b0,l[j].p,l[j+1].p,r[j].p)
      b.tri(0xffffff,d,b0,c,r[j+1].p,r[j].p,l[j+1].p)
    }
  }
  const mesh=b.mesh(parent,yardSoil(texture,-left,-top,w,h),false)!
  mesh.name='Nyholm · værftspladsen og Sixtus'
  mesh.userData.fixedWorld=mesh.userData.groundDetail=true
}
