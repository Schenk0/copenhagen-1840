import {look} from '../gates/site'
import {along,dist,inside,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {arch,arsenal,at,courtRoad,fod,parade,park,sideGate} from '../orlog/site'

// Bauer, pp. 276–279. Sterm shows the two chamfers at the east corners.
const half=339.25*fod/2
const west=arsenal[0].depth,east=west+161*fod
const entry=west+24*fod,end=entry+120.75*fod
const sides=[-1,1]
export const wings=sides.map(s=>house(
  parade(s*half,s<0?entry:end),parade(s*half,s<0?end:entry),50*fod))
const returnX=half-(east-end)
const line=[parade(-half,end),parade(-returnX,east),parade(returnX,east),parade(half,end)]
export const walls=line.slice(1).map((b,i)=>({f:along(line[i],b),w:dist(line[i],b)}))
export const galleries=sides.map(s=>at(park,s*(half+25*fod),-sideGate,-s*Math.PI/2))
export const opening=2.025,throat=3.494
const passages=galleries.map(f=>rectangle(f,-opening,opening,-throat/2,throat/2))
export const underGallery=(p:P)=>passages.some(span=>inside(p,span))
export const courtLimits=[
  ...walls.map(({f,w})=>rectangle(f,-.147,w+.147,-.28,.28)),
  ...galleries.flatMap(f=>sides.map(s=>rectangle(f,s*opening,s*12*fod,-throat/2,throat/2))),
  ...sides.map(s=>rectangle(park,s*2.39,s*5.08,-.457,.457))
]

// Each half of the 1768 plan shows six columns of eleven shot beds.
// Keep the broad central aisle and a service lane along each wall.
export const beds=sides.flatMap(s=>Array.from({length:6},(_,i)=>
  Array.from({length:11},(_,j)=>at(park,s*(9.231+6.334*i),-20.162-2.807*j))).flat())
export const bedLength=5.183,bedDepth=2.224
export const bedLimits=beds.map(f=>rectangle(f,-bedLength/2,bedLength/2,-bedDepth/2,bedDepth/2))

export const view=parade(3.2,52.4)
const stacks=parade(-4.3,25.9)
export const courtViews=[
  look('Arsenalet',view,arch,5.27,
    'The shot yard was enclosed on the east. Take the main aisle back to the harbour gate, or pass under a gallery to reach the open ground behind the Arsenal.'),
  look('Kuglegaarden',stacks,parade(-26,38),2.174,
    'The navy kept shot sorted by size on long beds. The two groups of six by eleven follow a plan from 1768. How full they were in June 1840 is unknown.')
]
export const crossing=parade(0,sideGate)
export const throughGate=(s:number)=>[parade(46*s,sideGate),parade(61*s,sideGate),...courtRoad(s)]
export const courtPaths:P[][]=[
  [crossing,parade(0,26),parade(0,46),view],
  [parade(0,26),stacks],
  ...sides.map(s=>[crossing,...throughGate(s)]),
  [parade(0,68),parade(0,119),parade(0,182),parade(-1,238)]
]
