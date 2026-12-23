import {clamp,type P} from '../geometry'
import type {District} from '../district'
import {pt} from '../rosenborg/site'
import {stroll,westWalk} from '../defence/site'
import {north as f,cross,crown,depth,half,look,position} from './site'

export const opening=1.887,spring=4.031,rise=1.446
export const passage=1.512,lintel=8.398,soffit=.826
export const lodge={x:-12.311,n:-33.436,w:11.92,d:9.19}
const rect=(x:number,n:number,w:number,d:number)=>[
  f.point(x-w/2,n-d/2),f.point(x+w/2,n-d/2),f.point(x+w/2,n+d/2),f.point(x-w/2,n+d/2)
]
const piers=[-1,1].flatMap(s=>[
  rect(s*(half+opening)/2,-depth/2,half-opening,depth),
  rect(s*(5.982+opening)/2,-.33,5.982-opening,1.916)
])

const near=([x,z]:P)=>Math.abs(x-f.x)<43&&Math.abs(z-f.z)<43
export const northRoad=[f.point(0,-72),f.point(0,0),f.point(0,66)]
export const overpass=[pt(...westWalk.stroll(12)),pt(...westWalk.stroll(0)),f.point(-6,cross),
  f.point(6,cross),pt(...stroll(0)),pt(...stroll(12))]

// A lower barrel vault carries Frederiksborggade out of town. The
// crossing in the gatehouse runs along the parapet one storey above.
function level(p:P,y=0){
  if(!near(p)||y<3.12)return
  const [x,n]=position(f,p)
  if(Math.abs(x)<half+.017&&Math.abs(n-cross)<passage+.115)return crown
}

function limit(p:P,y:number,pad:number){
  if(!near(p)||y<3.12)return
  const [x,n]=position(f,p)
  if(Math.abs(x)>half+pad+.01||n>0||n< -depth)return
  const width=passage-pad
  if(Math.abs(n-cross)>width&&Math.abs(x)>half)
    return f.point(Math.sign(x)*(half+pad),n)
  return f.point(x,cross+clamp(n-cross,-width,width))
}

function blocked(p:P,y:number){
  if(!near(p))return
  const [x,n]=position(f,p)
  if(Math.abs(x)>half+.143||n>.107||n< -depth-.11)return
  if(y<crown){
    const t=Math.min(1,Math.abs(x)/(opening-.141))
    return t>=1||y>spring-.11+rise*Math.sqrt(1-t*t)
  }
  const t=Math.min(1,Math.abs(n-cross)/(passage-.11))
  return t>=1||y>lintel-.109+soffit*Math.sqrt(1-t*t)
}

export const gate:District={
  sites:[{name:'Nørreport',x:f.x,z:f.z,omit:[],footprints:[
    ...piers,rect(lodge.x,lodge.n,lodge.w,lodge.d)
  ]}],
  visits:[
    look('Nørreport',f.point(18.144,-59.412),f.point(-1,-37),3.824,
      'The captain’s quarters sit over the carriageway. Step through to the bridge, turn and look up. This is the side the king’s guests saw on their way into Copenhagen.'),
    look('Nørreport · Stadsgraven',f.point(-1.081,26.764),f.point(.017,0),5.676,
      'Two figures stand between the columns of the north gate. Piety and Justice were the words of Christian V’s motto. His portrait looks out from the trophies above.'),
    look('Nørreport · Voldgangen',f.point(12.683,cross+.447),f.point(-6,cross),crown+2.335,
      'A second arch crosses the road at right angles. Continue through it and take the avenue towards Vesterport. The guardhouse below looks down Frederiksborggade.',6.123)
  ],
  passages:[northRoad],
  level,limit,blocked
}
