import * as T from 'three'
import {Batch,type Frame,type V} from '../geometry'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {texture} from '../surfaces'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import thin from '../../assets/defence/thatch.webp'
import reed from '../../assets/defence/thatch-n.webp'
import type {Barn} from './site'

export const oak=0x836043,pine=0xaf8353,tar=0x493326,iron=0x484035
export const red=0x8e412e,linen=0xe1d0aa,green=0x3e5449,brass=0xb69256
export const straw=new T.MeshStandardMaterial({map:texture(thin,true),normalMap:texture(reed),
  side:T.DoubleSide,roughness:.964,vertexColors:true,normalScale:new T.Vector2(.801,.801)})
straw.userData.outdoors=true
export const angle=(f:Frame)=>Math.atan2(f.dz,f.dx)

// A steep roof built up in courses. The projecting butt ends catch
// a line of sunlight. Crossed sticks pin the comb over the ridge.
export function thatch({body,trim}:YardWork,f:Frame,half:number,b:number,h:number,rise:number){
  const skin=new Batch(),p=f.pos
  const stop=half+.478,reach=b+.481
  const y=h-.172
  const edge=h+rise
  const layers=Math.ceil(reach/.638)
  for(const s of sides){
    const at=(u:number,i:number,extra=0):V=>{
      const t=i/layers
      return p(u,y+t*(edge-y)+extra+.044*Math.cos(u*2.087+i*.363),s*reach*(1-t))
    }
    const panels=Math.ceil(half*2.3)
    for(let i=0;i<panels;i++){
      const a=stop*(2*i/panels-1),e=stop*(2*(i+1)/panels-1)
      for(let j=0;j<layers;j++){
        const c=j%3===0?0xc7ab75:0xccb27f
        const base=j?.014:.011
        skin.quad(c,at(a,j,base),at(e,j,base),at(e,j+1),at(a,j+1),.621,.511)
        skin.quad(0x9c7d54,at(a,j,base),at(a,j,j?-.018:-.234),at(e,j,j?-.018:-.234),at(e,j,base))
      }
      skin.quad(0x866944,at(a,0,-.222),at(a,layers,-.141),at(e,layers,-.141),at(e,0,-.222),.63,3.8)
    }
    for(const t of sides){
      beam(body.wood,tar,p(t*stop,y-.192,s*reach),p(t*stop,edge-.084,0),.128,.311)
      const g=p(t*half,h-.214,s*b),top=p(t*half,edge-.183,0)
      body.wood.tri(oak,g,top,p(t*half,h-.214,0))
      beam(body.wood,tar,g,top,.143,.169)
    }
    for(let u=-half;u<=half+.02;u+=.904){
      beam(trim.wood,oak,p(u,edge-.617,.675*s),p(u,edge+.369,-.252*s),.079,.054)
    }
  }
  rod(body.wood,oak,p(-stop,edge-.097,0),p(stop,edge-.097,0),.227,8)
  skin.mesh(body.group,straw)
}

// Open the middle bay on both façades. In the glue house tall slatted
// panels admit a cross-draught, in the dairy the panels are limewashed.
export function aisle(w:YardWork,h:Barn,kind:'dry'|'fish'|'milk'){
  const {body,trim}=w
  const {f,bays,pitch,half,b,high}=h,p=f.pos
  const lime=kind==='milk',air=kind==='dry'
  const rise=.863*b
  const mid=Math.floor(bays/2)
  thatch(w,f,half,b,high,rise)
  contact(f,0,0,2.1*half,2.19*b)
  body.get('floorboards').box(0x957653,f,0,.026,0,2*half,.045,2*b)
  for(let i=0;i<=bays;i++){
    const u=i*pitch-half
    body.wood.box(tar,f,u,high-.219,0,.184,.236,2*b+.712)
    for(const s of sides){
      const n=s*b
      body.stone.box(0x877566,f,u,.198,n,.35,.386,.421)
      body.wood.box(tar,f,u,high/2,n,.216,high,.228)
      beam(body.wood,oak,p(u,high-.27,s*(b+.258)),p(u,high+rise-.19,0),.143,.176)
      beam(body.wood,tar,p(u,high-1.071,n),p(u,high-.249,s*(b-.911)),.141,.135)
      if(i===bays||i===mid)continue
      const x=u+pitch/2
      const tint=air?0xcfa665:lime?0xe2d6ae:0x725335
      const wall=lime||air?body.get('render'):body.wood
      wall.box(tint,f,x,.692,n,pitch,1.327,.146)
      body.wood.box(tar,f,x,.187,n,pitch,.224,.239)
      body.wood.box(tar,f,x,1.297,n,pitch,.131,.21)
      if(air||(!lime&&i===0)){
        for(let k=0;k<12;k++){
          const a=u+pitch*(k+.5)/12
          body.wood.box(k%3?oak:0x73492f,f,a,(1.273+high)/2,n,.134,high-1.274,.072)
        }
      }else if(lime||i%2){
        const edge=(pitch-1.094)/2
        for(const t of sides){
          wall.box(tint,f,x+t*(pitch-edge)/2,(1.298+high)/2,n,edge,high-1.289,.146)
          body.wood.box(green,f,x+t*.552,1.879,n,.067,1.316,.223)
        }
        for(const z of [-.241,.244])trim.wood.box(0xcbbf96,f,x+z,1.842,n,.044,1.211,.064)
        trim.wood.box(0xdac99e,f,x,1.907,n,1.106,.054,.084)
        body.get('crownGlass').box(0x839497,f,x,1.843,n,1.082,1.168,.017)
        wall.box(tint,f,x,(2.396+high)/2,n,pitch,high-2.396,.146)
      }else wall.box(tint,f,x,(1.261+high)/2,n,pitch,high-1.26,.146)
      if(i===0||i===bays-1)beam(trim.wood,tar,p(u,.226,n+.096*s),p(u+pitch,1.302,n+.096*s),.093,.138)
    }
  }
  for(const s of sides){
    const x=s*half
    const wall=lime?body.get('render'):body.wood
    wall.box(lime?0xdbd1b3:0x785334,f,x,high/2,0,.181,high,2*b)
    for(const j of [-.72,-.34,0,.34,.72])body.wood.box(tar,f,x,high/2,b*j,.242,high,.142)
    body.wood.box(tar,f,0,high-.089,b*s,half*2+.472,.196,.231)
    const n=s*(b+.182)
    for(const t of sides){
      const u=t*(pitch*.761+.087),wide=pitch*.494
      body.wood.box(lime?green:red,f,u,high*.45,n,wide,high*.889,.092)
      for(let i=1;i<8;i++)trim.wood.box(tar,f,u+wide*(i/8-.5),high*.45,n+s*.049,.013,high*.889,.014)
      for(const y of [.53,high-.842])trim.iron.box(iron,f,u,y,n+s*.067,wide*.94,.072,.036)
      beam(trim.wood,tar,p(u-.413*wide,.411,n+s*.063),p(u+.413*wide,high-.734,n+s*.063),.064,.117)
    }
  }
  for(const x of [-pitch,pitch]){
    const h=high-1.032
    rod(trim.iron,iron,p(x,h+.443,0),p(x,high-.091,0),.016)
    dress(f)('lantern',x,h,0,.234,.879)
  }
}

export function rails({body,trim}:YardWork,f:Frame,length:number,h=1.114){
  const count=Math.ceil(length/2.865),step=length/count
  prop(box(f,0,0,length,.124))
  for(let i=0;i<=count;i++){
    const x=i*step-length/2
    body.wood.post(oak,f.point(x,0),-.08,h+.093+.077*Math.sin(i*9),.094,.069,6)
    if(i===count)continue
    for(const y of [.373,.843])beam(trim.wood,y<.5?oak:pine,
      f.pos(x,h*y,.067),f.pos(x+step,h*y+.034*Math.cos(i*4.86),.073),.083,.116)
  }
}
