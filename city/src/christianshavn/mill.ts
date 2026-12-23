import {type V,random} from '../geometry'
import {type YardWork,buildWing,type Exterior} from '../wing'
import {cargoDoor} from '../renaissance'
import {shifted,sides} from '../mason'
import {stand,rectangle} from '../placement'
import {prop} from '../world'
import {groundContact} from '../traffic'
import {onDuty} from '../holmen/yard/exterior'
import {barrow} from '../carts'
import {rice,kilns,stacks} from './site'

function flue({body,trim}:YardWork,[x,h,z]:V){
  const brick=body.get('red')
  brick.post(0xb28972,[x,z],.05,h*.41,1.33,1.065)
  const bands=[0,.382,.529,.665,.733,.855,.929,.977,.992,1]
  for(let i=1;i<bands.length;i++){
    const t=bands[i],lo=bands[i-1]
    const size=1.27-t*.551+(i===8?.181:i===9?.067:0)
    brick.post(i===9?0x513f33:i>6?0x91634f:0xac7860,[x,z],lo*h,t*h,size+(t-lo)*.551,size)
    if(i>2&&i<8)trim.iron.post(0x44332f,[x,z],lo*h,lo*h+.088,size+.046)
  }
  body.iron.post(0x191716,[x,z],h,h+.016,.651,.651,12)
}

export function manufactory(w:YardWork){
  for(const [i,r] of [...rice,...kilns].entries()){
    const k=i-rice.length
    const store=i===1||k===0
    const house=k===3||i===6
    const hi=house?7.163:store?5.129:3.766
    const bays=Math.max(3,Math.floor(r.w/(store?3.481:3.847))|1)
    const details:Exterior={family:i%3===2?'straw':'render',colour:k===0?0xc68a67:
      i===1?0xc8b79e:i%3===2?0xb7a17e:i%3?0xcab58c:0xdbcdac,
      rows:house?[[.912,2.717],[4.12,6.192]]:store?[[1.359,3.546]]:[[1.448,2.689]],
      bays,door:house?[1,bays-2]:[bays>>1],sash:house?0xc7c3b9:0x736855,
      shutter:house?[0,3,4,7]:[],wood:i%2?0x503c2f:0x5e664f}
    const rise=Math.min(r.w*.451,r.depth*.453,5.303)
    buildWing(w,r,{front:details,back:{...details,door:[1]},end:store?{...details,bays:3}:undefined,
      roof:{high:hi,rise,hip:store?.089:.309,tile:k===0||house?0xa64a35:i%2?0x934831:0xa96a49,
        stacks:house?[.127,.484,.889]:i===4||i===7?[.326]:[],dormers:house?[r.w*.28,r.w*.69]:[]}},7276+i*157)
    if((i<=2||k===0)&&r.w>14){
      cargoDoor(w,shifted(r.face,0,.358),r.w*.5,2.528,2.166,0x554237)
      const width=r.w/bays
      for(const j of [1,bays-2]){
        for(const y of [.438,hi-.223])w.body.wood.box(0x69543e,r.face,(j+.5)*width,y,.081,width,.116,.169)
      }
    }
  }
  for(const p of stacks)flue(w,p)
}

// Ranks of casks and timber echo the 1840 view into the working yard.
// Aisles remain open between the warehouses and the canal.
export function cargo({body,trim}:YardWork){
  const rnd=random(3985)
  const f=rice[1].face,lay=stand(f)
  for(const [x,n,w] of [[-13.782,3.541,9],[-8.336,3.836,5],[4.419,4.138,7],[20.114,3.529,8]]){
    for(let i=0;i<w;i++){
      const u=x+.974*(i%4)+.097*rnd(),d=n+Math.floor(i/4)*1.12+.043*rnd()
      lay('cask',u,d,rnd()*2,.891+.163*rnd())
    }
  }
  for(const [x,n,l,m] of [[-10.764,15.884,13,14],[-9.448,19.443,11,9],[7.512,19.617,9,13],[27.717,15.07,8,7]]){
    const layers=m*.176
    prop(rectangle(f,x,n,l+.452,2.581))
    groundContact(f.point(x,n),Math.atan2(f.dz,f.dx),l,2.569,.933)
    body.wood.box(0x4a392e,f,x,layers*.5,n,l,layers,2.231)
    for(let i=0;i<m;i++){
      const y=i*.176+.093
      if(i%4===0){
        for(let j=0;j<6;j++)trim.wood.box(0x684d34,f,x+l*(j-2.5)/6,y,n,.191,.152,2.693)
      }else{
        for(let j=0;j<8;j++){
          trim.wood.box(i%2?0xa67b53:0x967053,f,x+.313*rnd()-.144,y,n+(j-3.5)*.312,l+rnd()*.519,.147,.297)
        }
      }
    }
    for(const s of sides)body.wood.box(0x715639,f,x,layers+.079,n+s*.725,l,.154,.249)
  }
  const v=f.point(5.641,7.223)
  barrow(v,Math.atan2(f.dz,f.dx)+.24,'cargo')
  onDuty(f.point(4.484,6.082),v,3,'stoop')
  onDuty(f.point(6.981,8.514),v,4,'watch')
  onDuty(f.point(-6.07,6.933),f.point(-7.186,7.364),8,'talk')
  onDuty(f.point(-7.192,7.439),f.point(-6.07,6.933),4)
}
