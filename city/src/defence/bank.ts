import {nearYard} from './yard'
import {type P,type V,dist} from '../geometry'
import {local} from '../rosenborg/walks'
import {approach,western,stations,station} from './site'

type Face={a:V;b:V;c:V;inv:number}
export const faces:Face[]=[]
const bins=new Map<number,Face[]>()
const key=(x:number,z:number)=>x*2048+z
const cell=(m:number)=>Math.floor(m/16)
function triangle(a:V,b:V,c:V){
  const det=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
  if(Math.abs(det)<.00001)return
  const face={a,b,c,inv:1/det}
  faces.push(face)
  const x1=cell(Math.max(a[0],b[0],c[0])),z1=cell(Math.max(a[2],b[2],c[2]))
  for(let x=cell(Math.min(a[0],b[0],c[0]));x<=x1;x++){
    for(let z=cell(Math.min(a[2],b[2],c[2]));z<=z1;z++){
      const index=key(x,z),bin=bins.get(index)
      if(bin)bin.push(face)
      else bins.set(index,[face])
    }
  }
}
function hillock([u,n]:P){
  if(nearYard([u,n],5.67))return 0
  return .194+.219*Math.cos(u*.228+n*.049)*Math.cos(n*.191)+.167*Math.sin(u*.146-n*.164)+
    .093*Math.cos(n*.33)*Math.sin(u*.461)
}
function trace(path:typeof stations){
  let row=station(path,1,0,hillock)
  for(let i=1;i<path.length;i++){
    const steps=Math.ceil(dist(path[i-1].lip,path[i].lip)/3.884)
    for(let j=1;j<=steps;j++){
      const next=station(path,i,j/steps,hillock)
      for(let k=1;k<next.length;k++){
        triangle(row[k-1],row[k],next[k])
        triangle(row[k-1],next[k],next[k-1])
      }
      row=next
    }
  }
}
trace([approach(1),...stations])
trace([approach(-1),...western])

// The feet, grass, fences and the visible slope share one triangulation.
export function surface(u:number,n:number){
  const bin=bins.get(key(cell(u),cell(n)))
  if(!bin)return
  for(const {a,b,c,inv} of bin){
    const x=u-a[0],z=n-a[2]
    const t=(x*(c[2]-a[2])-z*(c[0]-a[0]))*inv
    if(t<-.00001||t>1.00001)continue
    const s=(z*(b[0]-a[0])-x*(b[2]-a[2]))*inv
    if(s>=-.00001&&t+s<=1.00001)return a[1]+(b[1]-a[1])*t+(c[1]-a[1])*s
  }
}
export function bankLevel(p:P){
  if(p[0]<-1024||p[0]>537||p[1]>229||p[1]<-1660)return
  return surface(...local(p))
}
