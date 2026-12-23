import type {Volume} from '../../lightSurvey'
import {axis,face,local,path,pt,rect} from '../../frelsers/site'
import {look} from '../../gates/site'
import type {P,V} from '../../geometry'

// Use the church grid for both sides of Sankt Annægade. The spire
// behind the centre of the smithy is the key to Holm's courtyard view.
export const front=-61.582,street=-51.551
export const forge=face(front,0,front,1),span=19.071,half=span/2,depth=street-front
export const archRadius=.881,step=span/6,spring=3.082,arcade=.713
export const gates=[12.23,-12.347],gateWidth=2.856
export const dwelling=14.989,stable=-15.171,study=29.221,prinsesse=-32.031
export const smithyDepth=depth-.528
export const stalls=-20.441
export const schoolFlues:V[]=[forge.pos(4.767,13.233,-depth*.5)]
export const bench=4.767
export const striking=forge.point(bench,-3.428)
export const farrier=forge.point(bench+.651,-3.428)
export const schoolTrees=[
  {at:pt(-85.374,13.891),scale:.613,height:1.021},
  {at:pt(-77.732,16.414),scale:.774,height:.913},
  {at:pt(-70.471,14.911),scale:.562,height:.926},
  {at:pt(-91.132,17.119),scale:.726,height:.779},
  {at:pt(-68.515,19.234),scale:.477,height:.768},
]

const piers=Array.from({length:7},(_,i)=>{
  const x=-half+step*i
  return rect(forge,Math.max(x-step/2+archRadius,-half),Math.min(x+step/2-archRadius,half),-arcade,.066)
})
const smithy=[
  ...piers,
  rect(forge,-half,half,-depth,-smithyDepth),
  rect(forge,-half,-half+.492,-smithyDepth,0),
  rect(forge,half-.492,half,-smithyDepth,0),
  rect(forge,bench-1.144,bench+1.144,-5.914,-4.347),
  rect(forge,bench-.293,bench+.292,-3.797,-3.065),
  rect(forge,-bench-1.091,-bench+1.091,-5.915,-4.313),
  rect(forge,bench+1.52,bench+2.476,-5.612,-4.454),
  rect(forge,8.739,9.034,-8.866,-6.094),
  rect(forge,1.976,6.664,-9.348,-8.551),
]

const gatesides=gates.flatMap(x=>{
  const l=x<0?stable:half,r=x<0?-half:dwelling
  const a=x-gateWidth*.5,b=x+gateWidth*.5
  return [rect(forge,l,a,-depth,-depth+.651),rect(forge,b,r,-depth,-depth+.651),
    rect(forge,a-.241,a+.068,-depth+.651,-depth+2.091),
    rect(forge,b-.068,b+.241,-depth+.651,-depth+2.091)]
})
const centre=pt(-72.713,1.112)
export const school={
  name:'Den Kongelige Veterinairskole',x:centre[0],z:centre[1],omit:['Christianshavns Kvarter:283'],
  footprints:[
    ...smithy,...gatesides,
    rect(axis,front,street,dwelling,study),rect(axis,front-1.617,front,19.541,21.736),
    rect(axis,front,street,prinsesse,stable),
    rect(axis,-100.347,front,prinsesse,stalls),
    rect(axis,-99.394,front,23.465,study),
    rect(axis,-99.967,-95.425,stalls,23.465),
    rect(axis,-95.425,-65.969,10.713,23.465),
  ],
}
const view:P=[-87.526,-6.837],smith:P=[-59.754,4.516]
export const schoolVisits=[
  look('Veterinairskolen',pt(...view),pt(-61.547,-5.21),4.158,
    'The spire belongs to the church across the street. Army horses were a chief reason for founding Denmark’s first veterinary school in 1773. The sick stable and student rooms are on the right.'),
  look('Veterinairskolens Smedie',pt(...smith),pt(-58.137,5.071),1.287,
    'A print from around 1821 shows these six arches facing the school yard. The smithy opened in 1806. The lesson at the anvil is imagined.',.031),
]
export const schoolPaths=[
  path([-43.743,-.417],[-46.728,12.23],[-57.713,12.23],[-67.421,7.573],view,
    [-81.754,-2.613],[-75.682,-2.492],[-72.537,-9.185],[-63.173,-12.297],[-46.147,-12.347]),
  path([-80.962,-.188],[-65.316,1.571],[-59.156,1.57],[-58.997,-1.582],[-64.537,-1.583]),
  path([-69.684,4.836],[-61.456,4.737],smith,[-59.787,1.581],[-66.53,1.58]),
]
// A little sand on top of the paving, worn away along the edge.
export function yardHeight(x:number,n:number){
  const u=Math.abs(x+79.856)-14.761,v=Math.abs(n+4.31)-13.948
  const verge=Math.hypot(Math.max(0,u),Math.max(0,v))+Math.min(0,Math.max(u,v))
  const edge=.209*Math.sin(n*1.715+x*.114)+.257*Math.cos(x*2.319+n*.841)
  const rough=.004*Math.sin(x*3.147+n)*Math.cos(n*4.116-x)
  return Math.min(.022+rough,.041*(.931-verge+edge))
}

export function schoolLevel(p:P){
  if(p[0]<925||p[0]>1005||p[1]<456||p[1]>573)return
  const [x,n]=local(p)
  if(x>=front&&x<=street&&Math.abs(n)<half)return .031
  if(x> -97&&x<front&&n>stalls&&n<11)return Math.max(0,yardHeight(x,n))
}

export function schoolCeiling(p:P,y:number){
  if(y<2.8||p[0]<925||p[0]>1005||p[1]<456||p[1]>573)return
  const [x,n]=local(p)
  if(x>=front-.219&&x<=street+.36&&Math.abs(n)<half){
    const u=(n+half)%step-step/2
    const vault=3.418+.998*Math.sqrt(Math.max(0,1-(2*u/step)**2))
    const opening=spring+Math.sqrt(Math.max(0,archRadius**2-u*u))
    if(y>(x>=front+arcade?vault:opening)-.193)return true
  }
  if(x>=street-.923&&x<=street+.216&&y>2.897){
    for(const c of gates)if(Math.abs(n-c)<gateWidth*.5)return true
  }
}

export const schoolVolume:Volume={
  frame:forge,origin:[-11.5,-11.5],size:[47,28,13],
  contains:(x,n,y)=>{
    if(Math.abs(x)>half-.49||y>4.49||n< -smithyDepth||n>.107)return false
    const u=(x+half)%step-step/2
    if(n> -arcade)return u*u+Math.max(0,y-spring)**2<archRadius**2
    return (2*u/step)**2+Math.max(0,y-3.418)**2<1.014
  },
}
