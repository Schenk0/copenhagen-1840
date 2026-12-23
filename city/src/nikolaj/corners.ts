import {along,dist,type P} from '../geometry'
import {path,pt,rect} from './site'

type Parcel=121|139|142

// First three edges are the left street, the broken corner and the
// right street, ordered around the property with the road to the left.
function house(id:Parcel,points:P[],bays:[number,number,number]){
  const plot=path(...points)
  const faces=plot.map((a,i)=>{
    const b=plot[(i+1)%plot.length]
    const g=along(a,b),w=dist(a,b),count=bays[i]??0
    return {g,w,i,count,id,step:count?w/count:w}
  })
  return {id,plot,faces}
}
export type Corner=ReturnType<typeof house>
export type Elevation=Corner['faces'][number]

// The earlier cadastral outline missed Köhler's cut corner. Both the
// assessment and Holm's watercolour put the shop door in that bay.
export const kohler=house(142,[
  [94.814,-38.92],[100.91,-38.59],[103.49,-40.69],[104.12,-48.46],
  [98.07,-48.96],[97.838,-46.891],[96.66,-45.77],[95.177,-45.83],
],[3,1,4])

export const cellar=house(121,[
  [121.534,-34.669],[112.46,-35.09],[109.94,-32.48],[110.28,-17.926],[122.377,-17.929],
],[5,1,7])

export const borup=house(139,[
  [114.6,-62.8],[113.43,-45.594],[115.89,-42.9],[126.875,-42.503],
  [127.481,-62.58],[122.04,-63.85],[121.81,-61.989],
],[8,1,5])

function landing(e:Elevation,u:number,r:number,d:number){
  return rect(e.g,u-r,u+r,0,d)
}
const [a,b]=kohler.faces
const c=cellar.faces[1],d=borup.faces[1],e=cellar.faces[2]
const centre=pt(108.461,-37.496)
export const crossroads={
  name:'Holmensgade ved Viingaardstræde',x:centre[0],z:centre[1],
  omit:['Øster:121','Øster:139','Øster:142'],
  footprints:[kohler.plot,cellar.plot,borup.plot,landing(a,a.step*.5,.752,.396),
    landing(b,b.w*.5,.844,.672),landing(c,c.w*.5,1.052,.577),landing(d,d.w*.5,.877,.691),
    landing(e,e.step*5.5,.877,.391)],
}
