import {along,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'

// u follows the former ropewalk from Østerport towards Toldbodvejen.
// v is positive behind it, towards the water of Kastelsgraven.
export const axis=along([541.3,-1519.9],[673.9,-1130.6])
export const pt=axis.point
export const route=(...p:P[])=>p.map(a=>pt(...a))
export const hussarRide=route(
  [187,71],[194,84],[212,88],[251,84],[295,81],[319,79],[329,71],
  [325,64],[302,63],[251,62],[214,61],[195,62])

export const at=(u:number,v:number,x:number,n:number)=>along(pt(u,v),pt(x,n))
export const signs=[-1,1]
export const local=([x,z]:P):P=>[(x-axis.x)*axis.dx+(z-axis.z)*axis.dz,(x-axis.x)*axis.dz-(z-axis.z)*axis.dx]
export const plot=(l:number,r:number,a:number,b:number)=>rectangle(axis,l,r,a,b)

// There was a drop ramp at either end of the former ropewalk. Later
// openings let the artillerymen take a vehicle out from the middle.
export const span=413,depth=7.535,aisle=depth*.5
export const unit=span/100
export const doors=[13,36,61,83]
export const gates=doors.map(i=>(i+.5)*unit)
export const carriages=[4,8,11,15,17,21,28,33,38,41,46,49,53,55,59,64,69,75,80,85,87,91,95].map((k,i)=>{
  const left=i%3===1
  const u=(k+.5)*unit,v=left?1.69:depth-1.69
  const f=at(u,v,u+(left?1:-1),v)
  return {f,p:rectangle(f,-2.548,1.432,-1.047,1.047)}
})
export const ropePlot=signs.flatMap(s=>{
  const v=s>0?depth:0
  let l=0
  const p=[]
  for(const x of s>0?gates:[gates[0],gates[3]]){
    p.push(plot(l,x-1.799,v-.143,v+.143))
    l=x+1.799
  }
  p.push(plot(l,span,v-.143,v+.143))
  const end=s>0?span:0
  p.push(plot(end-.143,end+.143,0,1.848),plot(end-.143,end+.143,depth-1.848,depth))
  return p
})

function range(x:number,v:number,u:number,n:number,w:number){
  return house(pt(x,v),pt(u,n),w)
}
export const front=range(412.81,64.311,412.81,16.58,10.38)
export const tack=range(359.394,19.442,350.112,19.442,22.458)
export const droghus=range(272.353,19.21,249.917,19.21,8.27)
export const loft=range(402.41,60.417,386.44,60.417,6.244)
export const line=(u:number)=>36.73+(u-292.481)*12.041/(402.43-292.481)
export const stable=house(pt(402.43,line(402.43)),pt(292.481,36.73),11.467)
export const back=house(stable.f.point(stable.w+11.311,22.072),stable.f.point(stable.w+11.311,-stable.depth),11.311)
// Centres along the stable's oblique street front.
export const sally=[319.4,379.366].map(u=>Math.hypot(u-402.43,line(u)-line(402.43)))
export const stallPlot=[
  rectangle(stable.f,0,sally[1]-1.89,0,-stable.depth),
  rectangle(stable.f,sally[1]+1.89,sally[0]-1.89,0,-stable.depth),
  rectangle(stable.f,sally[0]+1.89,stable.w,0,-stable.depth)
]
export const gateU=411.469,gateV=12.064
export const piers=[8.517,15.747].map(v=>plot(gateU-.562,gateU+.562,v-.512,v+.512))
export const oestervoldTrees=route(
  [19.965,23.217],[25.772,18.733],[51.814,21.061],[58.611,37.283],[72.173,36.817],
  [81.15,27.008],[101.727,49.375],[106.924,16.857],[133.36,19.268],[164.474,41.633],
  [167.13,49.253],[176.358,40.434],[183.022,16.623],[206.419,37.804],[227.018,18.301],
  [224.658,50.737],[237.312,47.628],[238.81,44.266],[253.885,47.608],[266.441,51.356],
  [232.641,101.119],[249.859,99.428],[262.384,100.368],[268.392,97.512],[279.748,97.169],
  [314.874,89.036],[335.843,81.652],[353.168,82.181],[367.134,88.415],[385.735,83.142],
  [398.453,88.268],[372.423,75.412],[357.482,73.131],[342.341,66.157],
  [299.931,25.102],[340.974,28.384],[366.282,35.312],[393.339,26.633])
