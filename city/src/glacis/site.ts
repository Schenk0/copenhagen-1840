import land from '../../data/fields.json'
import {along,dist,type P} from '../geometry'
import type {Grove} from '../rosenborg/walks'

const {base,step,span,cols,rows,heights}=land
const width=span*cols+1,depth=span*rows+1
const data=Uint8Array.from(atob(heights),c=>c.charCodeAt(0))

export const drives=land.drives as P[][]
// The four roads through the gates have room for two carts to pass.
// The side road on Amager and the north exit from Kastellet are narrower.
export const roads=drives.map((route,i)=>({
  route,width:i===4?4.65:i===5?5.7:8.238,sides:i<4?[-1,1]:[0]
}))

// Keep the narrow wheel lines inside the road on long bends. Street
// carts follow short splines, but survey points can be 300 m apart.
export const carriageways=roads.flatMap(({route:points,width,sides})=>{
  return sides.map(side=>{
    const track:P[]=[]
    for(let j=1;j<points.length;j++){
      const a=points[j-1],b=points[j],road=along(a,b)
      const length=dist(a,b),offset=side*width*.226
      const pieces=Math.ceil(length/16)
      for(let k=0;k<pieces;k++)track.push(road.point(k*length/pieces,offset))
      if(j===points.length-1)track.push(road.point(length,offset))
    }
    return track
  })
})
export const paths=land.paths as P[][]
export const pastures=[
  [-630,626,28],[-971,461,22],[-827,-544,22],[-380,-1217,29],[-671,-1598,29],
  [224,-1747,25],[1429,902,36],[1768,740,29],[1876,906,30]
]
export const plots=land.plots
export const countryTrees:Grove[]=[]
export const grade=.024
export const grid={origin:base,span,step,cols,rows,width,data,shore:land.surfaces as P[][]}

// Interpolate on the same pair of triangles as the meadow mesh. The
// height map is in centimetres and fades to zero by the roads and quays.
export function elevation(x:number,z:number){
  const u=(x-base[0])/step,v=(z-base[1])/step
  const i=Math.floor(u),j=Math.floor(v)
  if(i<0||j<0||i>=width-1||j>=depth-1)return 0
  const k=j*width+i
  const a=data[k],b=data[k+1],c=data[k+width],d=data[k+width+1]
  if(!(a|b|c|d))return 0
  const s=u-i,t=v-j
  return .01*(s+t<=1?a+(b-a)*s+(c-a)*t:d+(c-d)*(1-s)+(b-d)*(1-t))
}

export function countryLevel([x,z]:P){
  if(x> -530&&z> -1250&&x<1040&&z<590&&(x>0||z> -779))return
  return elevation(x,z)||undefined
}
