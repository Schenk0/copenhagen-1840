import type {District} from '../district'
import type {P} from '../geometry'
import {box,pt,route,side,visit} from './site'

export const store={street:7.823,yard:21.291,start:46.186,end:73.541}
const {street,yard,start,end}=store
export const centre=(start+end)/2,width=end-start,bay=width/11,depth=yard-street
export const middle=(street+yard)/2
export const road=side(street,centre,0,1),court=side(yard,centre,0,-1)
export const big=1.583,small=1.012,wallDepth=.516
export const bents=[-4.702,-3,-1,1,3,4.702].map(i=>centre+bay*i)
export const aisles=[middle-2.332,middle+2.332]
export const home={street:7.901,yard:19.871,end:91.472}
export const carriage=end+(home.end-end)*.15

// The southern gate on Strandgade and its diagonal counterpart to
// the court are folded open. The middle pair share a broad cartway.
const piers=[street,yard-wallDepth].flatMap((x,i)=>{
  const edges=[-width/2,-bay*4-small,-bay*4+small,-big,big,width/2]
  const at=(k:number)=>centre+(i?-1:1)*edges[k]
  return [0,2,4].map(k=>box(x,x+wallDepth,at(k),at(k+1)))
})

export type Cargo='cask'|'case'|'sack'|'rope'
export type Stack={x:number;n:number;w:number;d:number;height:number;type:Cargo}
export const stacks:Stack[]=[
  {x:10.54,n:47.621,w:3.076,d:1.602,height:2,type:'cask'},
  {x:16.526,n:47.613,w:5.311,d:1.555,height:4,type:'case'},
  {x:19.734,n:51.573,w:1.614,d:4.559,height:2,type:'cask'},
  {x:10.224,n:54.21,w:2.832,d:2.938,height:4,type:'case'},
  {x:10.385,n:57.138,w:2.722,d:1.443,height:1,type:'sack'},
  {x:16.668,n:54.732,w:2.838,d:2.631,height:1,type:'rope'},
  {x:19.81,n:56.657,w:1.352,d:2.517,height:1,type:'sack'},
  {x:9.667,n:64.368,w:1.642,d:3.83,height:2,type:'cask'},
  {x:13.251,n:64.994,w:2.945,d:2.317,height:1,type:'sack'},
  {x:18.633,n:62.802,w:2.703,d:1.667,height:1,type:'cask'},
  {x:18.697,n:65.95,w:2.713,d:2.365,height:5,type:'case'},
  {x:9.96,n:69.218,w:2.388,d:3.791,height:1,type:'rope'},
  {x:14.234,n:72.143,w:4.011,d:1.523,height:2,type:'cask'},
  {x:19.019,n:72.162,w:3.253,d:1.453,height:3,type:'case'},
]
export const desk:P=[14.417,57.303]

const [x,z]=pt(middle,centre)
export const holm:District={
  sites:[{
    name:'Holms Pakhus',x,z,omit:['Christianshavns Kvarter:56'],
    footprints:[
      ...piers,box(street,yard,start,start+wallDepth),box(street,yard,end-wallDepth,end),
      ...bents.flatMap(n=>aisles.map(x=>box(x-.199,x+.199,n-.199,n+.199))),
      ...stacks.map(({x,n,w,d})=>box(x-w/2,x+w/2,n-d/2,n+d/2)),
      box(desk[0]-.716,desk[0]+.716,desk[1]-.112,desk[1]+.343),
    ],
  },{
    name:'Jacob Holm & Sønner',x:pt(15,86)[0],z:pt(15,86)[1],omit:[],footprints:[
      box(home.street,home.yard,end,carriage-1.489),box(home.street,home.yard,carriage+1.489,home.end),
      box(home.street-1.11,home.street,84.32,86.22),
      box(home.yard,home.yard+1.11,80.883,82.625),
      box(19.839,34.877,84.679,home.end),route([19.84,82.541],[22.292,84.774],[19.84,85.157]),
      box(21.28,35.093,46.221,51.754),box(31.762,35.092,58.218,70.836),box(34.771,35.094,51.71,85.057),
    ],
  }],
  visits:[
    visit('Holms Pakhus',[-1.533,75.046],[7.873,59.031],-.269,
      'The warehouse built for Bertel Madsen in 1783 has an open loading floor with three gates on either side. Through the middle doors is the yard of Jacob Holm & Sønner. The arched passage under the family home leads back to Strandgade.'),
  ],
  passages:[
    route([2.35,centre],[9.246,centre],[16.648,centre],[19.356,centre-.522],[20.436,centre-.958],
      [21.411,centre-1.014],[23.872,centre-1.294],[26.577,63.279],[26.348,72.516],
      [24.679,carriage],[18.245,carriage],[11.204,carriage],[7.12,carriage],[2.12,carriage]),
    route([4.001,49.931],[9.419,49.931],[13.909,49.933],[14.051,54.246],[12.991,56.67],
      [13.14,59.937],[15.813,61.99],[15.817,66.556],[14.431,68.78],[15.84,69.797],[22.384,69.813],[26.112,70.267]),
  ],
}
