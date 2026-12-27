import {yardPassage} from '../backyards/layout'
import type {Plan} from '../courts'
import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist,frame,type P} from '../geometry'
import {numberedHouses} from '../properties'

// The inn has two street houses on one number. Leave the far gate in
// the ordinary yards system, including its splayed pair of foundations.
export const innSeed=270
const [poetKey,[p,q,r,s]]=numberedHouses[269]
const [innKey,[a,b,c,d,e]]=numberedHouses[innSeed]
const [rearKey,range,rearSeed]=numberedHouses[271]
const passage=yardPassage(rearSeed,range)
const [g,,,h]=numberedHouses.find(([id])=>id==='Nørre:180')?.[1]??[]
if(innKey!=='Nørre:12'||poetKey!=='Nørre:11'||rearKey!==innKey||!passage||!e||!h)
  throw Error('Missing Vestergade coach houses')
export const poet:Plan=[p,q,r,s]
export const front=along(p,q),span=dist(p,q)
export const inn=along(a,b),width=dist(a,b)
export const cut=along(b,c),corner=dist(b,c)
const [l,m]=position(inn,e),[u,v]=position(inn,d)
export const back=(x:number)=>inn.point(x,m+(x-l)*(v-m)/(u-l))
// Finish the nine-bay return at the 1806 boundary against Nørre 180.
const k=back(11.25)
export const outline=[a,b,c,g,h,k,e]
export const side=along(c,g),length=dist(c,g)
export const rear=along(k,e),rearWidth=dist(k,e)
export const gate={x:1.86,half:1.474,spring:2.99,rise:.827}
export const left=gate.x-gate.half,right=gate.x+gate.half
export const depth=-position(inn,back(gate.x))[1]
export const step=width*4.5/11
const [outside,inside]=passage.path
const exit=along(inside,outside)
export const stall=frame(exit.point(-4.96,-1.78),exit.dx,exit.dz)
export const stableWidth=7.78,stableDepth=4.31
export const partitions=[.108,2.264,5.398,stableWidth-.108]
export const horse={x:3.52,n:-1.478}
export const groom={x:horse.x+.835,n:horse.n+.073}

const {point:w}=stall
const stable=[
  [w(0,.081),w(.2,.081),w(.2,-4.1),w(7.58,-4.1),w(7.58,.081),w(stableWidth,.081),
    w(stableWidth,-stableDepth),w(0,-stableDepth)],
  ...partitions.slice(1,3).map(x=>[w(x-.088,.083),w(x+.088,.083),w(x+.088,-4.1),w(x-.088,-4.1)]),
  [w(.18,-3.48),w(.18,-4.1),w(5.4,-4.1),w(5.4,-3.48)],
  [w(5.4,-3.21),w(5.4,-4.1),w(7.58,-4.1),w(7.58,-3.21)],
  [w(groom.x-.198,groom.n-.223),w(groom.x+.198,groom.n-.223),
    w(groom.x+.198,groom.n+.223),w(groom.x-.198,groom.n+.223)]
]

function blocked(p:P,y:number){
  if(y<2.58||p[0]<-566||p[0]>-518||p[1]<-60||p[1]>-2)return
  if(p[1]<-45){
    const [x,n]=position(stall,p)
    if(x>-.16&&x<stableWidth+.16&&n<.31&&n>-stableDepth-.15&&y>2.65)return true
  }else{
    const [x,n]=position(inn,p)
    if(x>left-.19&&x<right+.19&&n<.18&&n>-depth-.18&&y>gate.spring-.209)return true
  }
}

const [x,z]=inn.point(10,-6),[px,pz]=front.point(span/2,-5.7),[sx,sz]=w(3.9,-2)
const street=inn.point(gate.x,3)
const lane:P[]=[street,inn.point(gate.x,0),inn.point(gate.x,-12.5),[-537,-13.7],[-544.1,-28.5],
  [-540.72,-34.2],[-545,-45.5],[-550.2,-52.95],[-555.6,-52.25],inside,outside]
const stallView=w(4.832,1.813)
export const coach=inn.point(7.783,-21.297)
export const hjorter:District={
  sites:[
    {name:'Tre Hjorter i Vestergade',x,z,omit:[],footprints:[
      [a,inn.point(left,0),back(left),e],
      [inn.point(right,0),b,c,g,h,k,back(right)],
      [inn.point(step-.653,0),inn.point(step-.653,.69),inn.point(step+.653,.69),inn.point(step+.653,0)]
    ]},
    {name:'Garvergaarden',x:px,z:pz,omit:[poetKey],footprints:[poet]},
    {name:'Hjorternes Stald',x:sx,z:sz,omit:[],footprints:stable}
  ],
  visits:[
    look('Tre Hjorter i Vestergade',inn.point(2.468,6.859),inn.point(gate.x,0),2.512,
      'Find the three stags above the arch. The mail coaches from Zealand came in here. Walk under the fanlight, turn left in the first yard and follow the cobbles to the stable and the other gate, on Larsbjørnsstræde.'),
    look('Garvergaarden',front.point(span*.431,6.196),front.point(span/2,0),6.49,
      'Adam Oehlenschläger and his family lived one floor up at No. 11. Their letters give the address and the floor. The open windows and the writing table above the arch are imagined.'),
    look('Hjorternes Stald',stallView,w(3.831,-1.137),1.11,
      'The stable stood near the way out. Across from the end of the long range, a groom brushes down a horse within earshot of the clerk. The stalls and their occupants are reconstructed.'),
    look('Diligencen',lane[3],coach,1.391,
      'A coach from Zealand has come to rest in the first court. Look at the rack for luggage, the springs under the box and the smaller wheels at the front. The livery and fittings are imagined.'),
    look('Porten til Larsbjørnsstræde',outside,inside,2.781,
      'Look back through the tunnel. This second house on the same property gives the inn its way out. The passage through the two yards is much shorter than a walk round the block.')
  ],
  passages:[lane,[lane[8],stallView,w(1.165,1.05),w(1.165,-1.845)]],blocked
}
