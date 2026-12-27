import {random} from '../geometry'
import type {Workshop} from '../latin/craft'
import {sides} from '../mason'
import {prop} from '../world'
import type {Lettering} from './lettering'
import {graves} from './plots'
import {street} from './site'

type Slab=typeof graves[number]
const pale=0xd0bfa5,red=0xb07969,cut=0x897d70
const grey=[0x978e81,0xa59988,0x9e9b91,0x938e85,0xb7aa96,0xa99f8d]
const at=street.pos

// L6 has a 15½ cm crown above its moulded base. Subdivide the
// inscription on the same meridians, so it lies on the sandstone.
function jordan({trim,fine}:Workshop,letters:Lettering,{x,n,w,d}:Slab){
  const half=w*.5,h=.155,r=(half*half+h*h)/(2*h)
  const point=(u:number,v:number,raise=0)=>{
    const a=half-u*w
    return at(x+a,.172+h-r+Math.sqrt(r*r-a*a)+raise,n+(v-.5)*d)
  }
  trim.stone.box(0x9d958a,street,x,.154,n,w+.021,.036,d+.016)
  for(let i=0;i<16;i++){
    const l=i/16,j=(i+1)/16
    trim.stone.quad(0xaba498,point(l,1),point(l,0),point(j,0),point(j,1))
    for(const s of [0,1])trim.stone.tri(0x90897f,at(x,.172,n+(s-.5)*d),point(l,s),point(j,s))
  }
  letters.add('jordan',(u,v)=>point((1+14*u)/16,.164+.672*v,.003),14)
  for(let i=1;i<15;i++){
    const a=i/16,b=(i+1)/16
    const stripe=(l:number,r:number,t:number,k:number)=>{
      fine.stone.quad(0x746e64,point(l,t,.003),point(r,t,.003),point(r,k,.003),point(l,k,.003))
    }
    stripe(a,b,.089,.096)
    stripe(a,b,.133,.14)
    stripe(a,a+.011,i%2?.089:.107,i%2?.12:.14)
    stripe(a,b,i%2?.113:.106,i%2?.12:.113)
    stripe(a,b,.87,.879)
    stripe(a+.018,b-.018,.879,.898)
  }
}

function rosettes({fine}:Workshop,{x,n,w,d,kind}:Slab,h:number){
  for(const s of sides)for(const e of sides){
    const u=x+s*(w/2-.138),v=n+e*(d/2-.148)
    fine.stone.post(cut,street.point(u,v),h-.004,h+.006,.104,.104,10)
    fine.stone.post(pale,street.point(u,v),h+.006,h+.037,.052,.026,7)
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3
      const p=(r:number,k:number,y:number)=>at(u+r*Math.sin(a+k),h+y,v+r*Math.cos(a+k))
      fine.stone.quad(0xe4dace,p(.02,0,.032),p(.074,.41,.014),p(.093,0,.023),p(.074,-.41,.016))
    }
  }
  if(kind==='fumars'){
    const v=n+.733,b=fine.stone
    b.post(cut,street.point(x,v),h-.006,h+.005,.196,.196,14)
    b.post(pale,street.point(x,v),h,h+.047,.093,.119,10)
    b.quad(pale,at(x+.069,h+.041,v+.074),at(x+.199,h+.031,v-.054),
      at(x+.15,h+.034,v-.062),at(x+.054,h+.045,v-.016))
  }
}

function inscription(w:Workshop,letters:Lettering,slab:Slab,h:number){
  const {kind,x,n,w:width}=slab
  if(kind==='bruguier'){
    const b=w.fine.stone
    b.box(pale,street,x,h+.013,n+.183,.902,.026,1.176)
    for(let i=0;i<18;i++){
      const p=(j:number)=>at(x+.451*Math.cos(j*Math.PI/18),h+.026,n-.405-.451*Math.sin(j*Math.PI/18))
      b.tri(pale,at(x,h+.026,n-.405),p(i),p(i+1))
    }
    b.post(pale,street.point(x,n+.78),h,h+.043,.117,.094,12)
    letters.add(kind,(u,v)=>at(x+(.5-u)*.813,h+.03,n+(v-.5)*1.232))
  }else if(kind==='monod'||kind==='fumars'){
    letters.add(kind,(u,v)=>at(x+(.5-u)*(width-.193),h+.003,n-.126+(v-.5)*.686))
  }else if(kind==='fischer'){
    letters.add(kind,(u,v)=>at(x+(u-.5)*1.171,h+.003,n+.395+(.5-v)*.391))
    for(const s of sides){
      for(let j=0;j<21;j++){
        const a=n-.93+j*.09
        const p=(u:number,v:number)=>at(x+s*(width*.5-.093+u),h+.014,a+v)
        w.fine.stone.quad(0xd19c7e,p(-.034,-.04),p(-.006,.032),p(.031,.067),p(.018,.014))
      }
    }
  }
}

export function graveside(w:Workshop,letters:Lettering){
  const rnd=random(1701)
  for(const g of graves){
    const {x,n,w:width,d,kind}=g
    prop(g.foot)
    const b=w.trim.stone
    const dye=kind==='rust'||kind==='fischer'?red:kind==='pale'||kind==='bruguier'?pale:grey[Math.floor(rnd()*grey.length)]
    const h=kind==='jordan'?.147:.114+rnd()*.103
    w.body.stone.box(0x756d61,street,x,h*.453,n,width,h*.889,d)
    b.box(dye,street,x,h-.019,n,width-.043,.038,d-.043)
    if(kind==='jordan')jordan(w,letters,g)
    if(kind==='rose'||kind==='fumars')rosettes(w,g,h)
    inscription(w,letters,g,h)
  }
}
