import type {Plan} from '../courts'
import {type P} from '../geometry'
import {range} from '../christianshavn/site'
import {pt} from '../frelsers/site'
import {local} from '../rosenborg/walks'
import type {Mill} from '../defence/avenue'
import {road,powder,southernMills} from './site'

function store([x,n]:P,length:number,depth:number,angle:number){
  const u=Math.cos(angle),v=Math.sin(angle)
  const l=x-v*depth/2,b=n+u*depth/2
  return range(l-u*length/2,b-v*length/2,l+u*length/2,b+v*length/2,depth)
}
export const mills:Mill[]=southernMills.map((p,i)=>({
  name:['Lille Mølle','Breslaus Mølle','Enhorns Mølle'][i],
  at:local(pt(...p)),start:[.354,1.029,.531][i],period:[17.916,23.128,0][i]
}))
export const engine=range(-1.527,-204.382,-15.853,-204.424,23.215)
export const bake=range(-15.882,-197.857,-27.625,-197.762,8.231)
export const sacks=range(10.318,-164.412,10.585,-142.189,6.753)
export const guard=range(...road(-8.539,-36.908),...road(-8.539,-49.764),8.281)
export const rabe=[
  range(-585.107,179.815,-566.586,148.202,10.842),
  range(-600.499,202.556,-590.596,186.49,9.441),
  range(-607.679,186.335,-595.161,194.418,7.728)
]
export const asylum=range(-476.472,7.456,-446.852,8.125,11.346)
export const stores=[
  store([-758.288,368.528],38.624,12.737,-2.613),
  store([-774.921,376.536],21.638,12.072,2.1),
  store([-750.142,391.72],15.382,8.083,.528)
]

// Capped double walls under closed tiled roofs. The magazines on
// Nyholm sit within the little crescent banks drawn by Sterm.
export const magazines=powder.map((at,i)=>store(at,
  [19.9,17.4,22.17,21.5,23.371,23.39][i],i<2?12.331:13.12,[1.082,-.647,.182,.479,.776,1.071][i]))
export const fortNames=['Enhjørningens','Panterens','Vilhelms','Carls','Frederiks','Charlotte Amalies']
export const oilHouse=store([589.083,-405.27],24.427,10.615,-.048)
export const caserne=store([298.827,-365.973],31.241,12.163,-.411)

export const supports=magazines.map(({face:f,w,depth},i)=>{
  if(i<2)return []
  const late=i>=4,span=late?1.993:2.762,projection=late?2.797:1.524
  const places=late?[1.089,w/3,w*2/3,w-1.089]:[1.192,w-1.192]
  return places.flatMap(x=>[1,-1].map(side=>{
    const v=side===1?0:-depth
    const a=x-side*span/2,b=x+side*span/2,n=v+side*projection
    return [f.point(a,n),f.point(b,n),f.point(b,v),f.point(a,v)] as Plan
  }))
})
