import land from '../../data/waters.json'
import {along,clamp,dist,type P,type V} from '../geometry'

// Keep the gate and city approaches apart. The carriageway turns in the
// lee of the bank instead of offering a straight shot into Kongeporten.
export const lane:P[]=[
  [1014.68,-1331.04],[1014.509,-1354.018],[1013.776,-1359.995],[1011.761,-1364.21],
  [1007.445,-1367.559],[998.588,-1373.046],[995.096,-1376.028],[992.7,-1381.555],
  [990.427,-1391.922],[988.171,-1402.614]
]
const approach=lane.slice(1).map((b,i)=>({f:along(lane[i],b),length:dist(lane[i],b)}))
export function offset([x,z]:P){
  let near=Infinity
  for(const {f,length} of approach){
    const t=clamp((x-f.x)*f.dx+(z-f.z)*f.dz,0,length)
    near=Math.min(near,Math.hypot(x-f.x-t*f.dx,z-f.z-t*f.dz))
  }
  return near
}

// The same vertices are used for turf, grass sampling and the walk surface.
// Give the two long faces the largest banks. The road cuts through the west
// face and passes a much lower edge at the foot of the inner drawbridge.
const ring=land.ravelin as P[]
const rim=ring.map((p,i)=>{
  const left=along(ring[(i+ring.length-1)%ring.length],p),right=along(p,ring[(i+1)%ring.length])
  const m=1+left.dx*right.dx+left.dz*right.dz
  return (d:number):P=>[p[0]+d*(left.dz+right.dz)/m,p[1]-d*(left.dx+right.dx)/m]
})
export const profile=[
  [0,0],[1.84,.184],[5.997,2.77],[6.563,2.948],[8.143,2.894],[12.956,0]
]
const inside=profile.at(-1)![0]
export function mound(add:(a:V,b:V,c:V)=>void){
  for(const [i,p]of rim.entries()){
    const q=rim[(i+1)%rim.length]
    const count=Math.ceil(dist(p(0),q(0))/3.143)
    const here=(j:number)=>profile.map(([d,h]):V=>{
      const a=p(d),b=q(d)
      const x=a[0]+(b[0]-a[0])*j/count,z=a[1]+(b[1]-a[1])*j/count
      const clear=clamp((offset([x,z])-5.21)/5.827,0,1)
      const hill=clamp((z+1395)/20,.27,1)
      return [x,.029+h*hill*clear,z]
    })
    let last=here(0)
    for(let j=1;j<=count;j++){
      const side=here(j)
      for(let k=1;k<profile.length;k++){
        add(last[k-1],side[k-1],side[k])
        add(last[k-1],side[k],last[k])
      }
      last=side
    }
    const [x,z]=p(inside),[u,v]=q(inside)
    add([x,.029,z],[u,.029,v],[1008,.029,-1370])
  }
}

export const ridge=rim.map(p=>p(7.21))
ridge.push(ridge[0])
