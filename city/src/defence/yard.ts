import {type Frame,type P,dist} from '../geometry'
import {block} from '../rosenborg/lots'
import {local} from '../rosenborg/walks'
import {mills} from './avenue'
import {windward} from './wind'

// The L on Sterm’s plan lies south of Gothers Mølle. The house by
// Dronningens Mølle is placed by analogy to the later photographs.
export const cottages=[
  block(-165.241,-261.372,87.166,18.483,8.371),
  block(-177.512,-267.124,177.166,15.972,6.057),
  block(5.43,790.599,-20.3,17.39,7.239)
]

function footprint(f:Frame,x:number,n:number,w:number,d:number){
  return [f.point(x-w/2,n-d/2),f.point(x+w/2,n-d/2),f.point(x+w/2,n+d/2),f.point(x-w/2,n+d/2)]
}
export const millSites=mills.map(({name,at,post},i)=>{
  const f=windward(at)
  const footprints=post?[
    footprint(f,0,0,.746,6.221),footprint(f,0,0,6.221,.746),
    footprint(f,-.519,-6.852,1.249,7.732),
    footprint(f,0,-2.729,4.226,.581)
  ]:[footprint(f,0,0,11.928,11.928)]
  if(i===8)footprints.push(Array.from({length:8},(_,j)=>{
    const a=(j-.5)*Math.PI/4
    return f.point(3.488*Math.sin(a),3.488*Math.cos(a))
  }))
  if(!i)footprints.push(cottages[0].p,cottages[1].p)
  if(i===4)footprints.push(cottages[2].p)
  return {x:f.x,z:f.z,name,footprints,omit:[]}
})

const walls=cottages.map(c=>c.p.map(local))
export function nearYard(p:P,border=0){
  return mills.some(({at,post})=>dist(p,at)<border+(post?6.6:10.133))||
    walls.some(([a,,c])=>dist(p,[(a[0]+c[0])/2,(a[1]+c[1])/2])<border+10.36)
}
