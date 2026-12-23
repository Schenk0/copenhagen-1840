import {along,dist,type Frame,type P} from '../geometry'
import {hospital,porch,pt,western} from './site'

export const parcel:P[]=[
  [-11.964,-18.944],[-13.178,-16.113],[-11.655,44.596],[63.52,50.239],[69.281,-1.664],
  [69.495,-21.284],[56.443,-21.832],[56.385,-27.166],[55.801,-27.165],[55.794,-32.413],
  [55.349,-32.378],[54.925,-41.227],[43.027,-37.918],[42.234,-41.175],[41.71,-48.446],
]

export const spiritLimes=[
  [-3.61,-18.648,1.016,1.107],[12.057,-26.168,1.236,1.301],[18.855,-30.237,1.323,1.15],
  [22.416,-24.018,1.144,1.196],[34.133,-37.116,1.236,1.473],[38.417,-41.338,.964,1.113],
  [36.143,-26.611,1.414,1.271],[46.413,-28.413,1.293,1.499],[42.081,-14.989,1.002,1.21],
  [51.418,-10.318,1.162,1.217],[62.067,-14.146,1.271,1.333],
  [-3.914,-5.464,.941,1.104],[-9.887,4.883,1.149,1.211],[-8.574,16.417,.947,1.237],
  [-8.079,35.745,.831,1.106],[61.192,5.811,1.071,1.216],[57.026,17.713,1.237,1.36],
  [58.629,30.117,1.352,1.478],[56.867,41.332,1.061,1.403],[47.411,42.667,1.356,1.431],
  [36.418,41.846,1.524,1.451],[25.18,41.493,1.432,1.532],[15.882,40.442,.884,1.066],
  [21.288,31.624,1.13,1.139],[33.017,32.894,1.226,1.48],[47.287,33.997,1.381,1.452],
  [46.614,21.861,1.126,1.251],[14.876,18.028,1.176,1.317],[20.376,18.416,1.187,1.141],
  [31.871,22.407,.956,1.031],
].map(([x,n,scale,height])=>({at:pt(x,n),scale,height}))

export const southLine=(x:number)=>-18.944-29.502*(x+11.964)/53.674
export const westLine=(n:number)=>-13.178+1.523*(n+16.113)/60.709
export const northLine=(x:number)=>44.596+5.643*(x+11.655)/75.175

export const rectangle=(f:Frame,a:number,b:number,n:number,d:number):P[]=>[
  f.point(a,n),f.point(b,n),f.point(b,d),f.point(a,d)
]
export type Bay={f:Frame;length:number}
export function line(a:P,b:P):Bay{
  const c=pt(...a),d=pt(...b)
  return {f:along(c,d),length:dist(c,d)}
}

type Entry={x:number;half:number;kind:'carriage'|'torv'|'yard'|'linen'}
type Segment={f:Frame;a:number;b:number}
const openings:(Entry&{f:Frame})[]=[],sections:Segment[]=[]
function run({f,length}:Bay,gates:Entry[]=[]){
  let a=0
  for(const gate of gates){
    sections.push({f,a,b:gate.x-gate.half})
    openings.push({...gate,f})
    a=gate.x+gate.half
  }
  sections.push({f,a,b:length})
}
const [corner,westernBend,northBend,linenBend,linenGate,returnWall]=parcel
const torv=line(parcel[14],corner),west=line(westernBend,northBend),north=line(northBend,linenBend)
const end=parcel[14]
run(torv,[porch,western].map(x=>({
  x:torv.length*(end[0]-x)/(end[0]-corner[0]),half:1.101,kind:'torv' as const
})))
run(line(corner,westernBend))
run(west,[{x:3.781,half:1.631,kind:'carriage'},{x:41.531,half:1.041,kind:'yard'}])
const northGateX=42.58
const northGate={x:(northGateX-northBend[0])*north.length/(linenBend[0]-northBend[0]),half:1.042,kind:'yard' as const}
// The old fire pump shed occupied the gap in the Kokkegade wall.
sections.push({f:north.f,a:0,b:7.844},{f:north.f,a:19.61,b:northGate.x-northGate.half},
  {f:north.f,a:northGate.x+northGate.half,b:north.length})
openings.push({...northGate,f:north.f})
for(let i=5;i<10;i++)run(line(parcel[i],parcel[i+1]))

export const linenNorth=line(linenBend,linenGate),linenSouth=line(linenGate,returnWall)
export const booths:Segment[]=[
  {f:linenNorth.f,a:0,b:linenNorth.length-1.865},
  {f:linenSouth.f,a:1.887,b:linenSouth.length},
]
const egg=along(linenNorth.f.point(linenNorth.length-1.865,0),linenSouth.f.point(1.887,0))
openings.push({f:egg,x:1.864,half:1.09,kind:'linen'})
export const gates=openings,wallRuns=sections
export const yardBlocks=[
  ...sections.map(({f,a,b})=>rectangle(f,a,b,.027,-.389)),
  ...booths.map(({f,a,b})=>rectangle(f,a,b,.058,-2.698)),
  ...gates.flatMap(({f,x,half,kind})=>[-1,1].map(s=>rectangle(f,x+s*half,x+s*(half+(kind==='carriage'?1.112:.736)),.174,-.643))),
]
export const cartWay=-12.328
export const gatesPass=[
  [[-18.784,cartWay],[westLine(cartWay),cartWay],[-7.469,-13.343],[western,-14.722]],
  [[-15.224,hospital.door],[westLine(hospital.door),hospital.door],[-8.23,hospital.door]],
  [[northGateX,54.819],[northGateX,northLine(northGateX)],[northGateX,39.279],[42.821,25.351]],
  [[73.998,-1.797],[69.272,-1.661],[55.682,-1.21],[55.637,25.444],[34.917,25.384]],
  [[71.661,-28.631],[71.867,-6.512],[71.861,-1.64],[65.877,49.771],[65.478,54.579]],
] satisfies P[][]

// Sizes and names from the inventory. The grouping of the four
// northern ledgers is recorded, their exact positions here are inferred.
type Ledger=[x:number,n:number,width:number,length:number,names:string[],form?:'oval'|'gable']
export const ledgers:Ledger[]=[
  [19.993,19.718,1.2,1.92,['C. C. HAMMERICH','1792','CAY HAMMERICH','CHRISTINE SACCO','1816'],'gable'],
  [20.012,21.208,1.01,1.76,['HANS','FEDERSEN','1758']],
  [19.971,22.728,1.25,1.92,['HANS KOEFOED','1795'],'oval'],
  [20.066,23.991,1.1,1.9,['BØRGE RIISBRIGH','1809','G. T. THORLACIUS','1806']],
  [-3.001,7.263,.9,1.72,['CHRISTIAN','HØEG','1829']],
]
type Memorial=[x:number,n:number,width:number,height:number,name:string,year:number]
export const headstones:Memorial[]=[
  [11.497,-17.756,.65,.97,'ARVED C. LINDE',1762],
  [13.211,-17.593,.57,.97,'GABRIEL LINDE',1791],
  [14.848,-17.684,.65,.97,'C. D. LINDE',1826],
  [32.376,-31.783,.47,.73,'M. C. MÜLLER',1829],
  [35.069,-31.931,.48,.8,'J. E. TAAGERUP',1833],
  [37.744,-32.067,.45,.65,'R. M. C. IPSEN',1839],
  [11.386,17.716,.56,.95,'ABEL M. HANSEN',1796],
  [11.314,20.433,1.25,1.28,'SARA LIEBENBERG',1801],
  [28.544,28.573,.5,.66,'E. K. PHISTER',1803],
  [28.618,30.125,.5,.74,'S. THORLACIUS',1815],
  [28.587,31.662,.6,.86,'ODIN WOLFF',1830],
]
export const sumps:P[]=[[39.682,-17.421],[38.923,27.846],[-9.931,-8.428]]
