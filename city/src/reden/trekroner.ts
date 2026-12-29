import type {Scene} from 'three'
import {along,Batch,type P,type V} from '../geometry'
import {waterline} from '../landing'
import {distant,distantWall} from '../skyline'

// Wismann, pp. 16–17. Measure along the landward wall from the
// mouth of the basin, positive depth towards the Sound.
export function trekroner(scene:Scene){
  const f=along([1987,-2902],[2057,-2782])
  const b=new Batch()
  const p=(u:number,h:number,n:number)=>f.pos(u,waterline+h,n)
  const quay:P[]=[[-15,0],[-136,0],[-140,4],[-122,68],[-40,169],[40,169],
    [122,68],[140,4],[136,0],[15,0],[15,20],[80,20],[80,68],[34,125],
    [-34,125],[-80,68],[-80,20],[-15,20]]
  for(const [i,[u,n]] of quay.entries()){
    const [v,d]=quay[(i+1)%quay.length]
    b.quad(0x514c41,p(u,-.58,n),p(u,1.8,n),p(v,1.8,d),p(v,-.58,d))
  }
  b.surface(0x967f63,quay.map(([u,n])=>f.point(u,n)),()=>waterline+1.8,()=>[0,0])

  // Granite revetment and earth parapets. Keep the centre low,
  // before the 1860s casemate and light broke the skyline.
  const profile=(s:number):V[][]=>[
    [p(69*s,1.8,1),p(72*s,3.8,1),p(74*s,5.7,6),p(77*s,5.7,13),p(78*s,1.8,19)],
    [p(136*s,1.8,1),p(135*s,3.8,1),p(131*s,6.1,6),p(120*s,6.1,14),p(86*s,1.8,22)],
    [p(122*s,1.8,68),p(121*s,3.8,68),p(116*s,6.4,66),p(108*s,6.4,65),p(86*s,1.8,65)],
    [p(40*s,1.8,169),p(40*s,3.8,168),p(38*s,5.8,163),p(35*s,5.8,155),p(31*s,1.8,131)]]
  const rampart=profile(-1).concat(profile(1).reverse())
  for(let i=1;i<rampart.length;i++){
    const a=rampart[i-1],c=rampart[i]
    for(const [j,col] of [0x635947,0x697044,0x898149,0x505632].entries())
      b.quad(col,a[j],a[j+1],c[j+1],c[j])
  }
  for(const s of [-1,1]){
    const a=s<0?rampart[0]:rampart[rampart.length-1]
    for(let i=1;i<4;i++)b.tri(0x62663e,a[0],a[i],a[i+1])
    b.box(0x885846,f,44*s,waterline+3.1,.64,58,2.6,1.24)

    // Two freestanding barracks, built by 1839. Use the same
    // filtered distant windows as the town instead of tiny panes.
    const x=46*s
    const house=(u:number,h:number,n:number)=>p(x+u,1.8+h,11+n)
    for(const side of [-1,1]){
      distantWall(b,0x964a34,(u,h)=>house((u-11)*side,h,side*5.7),22,5,2,.25,7)
      distantWall(b,0x964a34,(u,h)=>house(-11*side,h,(u-5.7)*side),11.4,2,2,.25,7)
      const e=house(-11.4,7,side*6),r=house(11.4,7,side*6)
      b.quad(0x48342d,e,r,house(5.5,10.8,0),house(-5.5,10.8,0))
      b.tri(0x47372e,house(11.4*side,7,6),house(11.4*side,7,-6),house(5.5*side,10.8,0))
      b.box(0x846656,f,x+side*4.8,waterline+12.9,11,.83,1.9,.86)
    }
  }
  const mesh=b.mesh(scene,distant,false)!
  mesh.name='Batteriet Trekroner'
  mesh.receiveShadow=false
}
