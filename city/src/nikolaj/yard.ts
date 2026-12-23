import type {Group} from 'three'
import {along,dist,random,type Batch,type V} from '../geometry'
import {shifted,Work} from '../mason'
import {runoff} from '../traffic'
import {grasses} from '../holmen/garden'
import {shrubs} from '../latin/planting'
import {Joiner,plankWall} from './woodwork'
import {stoneHeaps,fences} from './stockyard'
import {oldTrees,pt,axis,local} from './site'

const {sin,cos,PI}=Math

function palings(b:Joiner,r:()=>number){
  const oak=0x5d4935
  const patina=[0x675743,0x775942,0x917456,0x706554,0x795b46,0x7d6953]
  for(const {g,len,h,rail} of fences){
    const panels=Math.ceil(len/2.39)
    for(let i=0;i<=panels;i++){
      const x=len*i/panels,top=h+.026+.083*r()
      b.wood.box(0x503728,g,x,top*.5,-.047,.139,top,.157)
      b.wood.box(0x76513a,g,x,top,-.047,.166,.057,.175)
    }
    for(const high of [.281,h-.183])b.wood.box(oak,g,len*.5,high,-.045,len,.114,.101)
    if(rail)continue
    const count=Math.ceil(len/.183)
    for(let i=0;i<count;i++){
      const x=len*i/count,n=.042+.022*r(),y=h-.083*r()+.049*sin(i*.431)
      const w=len/count-.011*r()
      const c=patina[Math.floor(r()*patina.length)]
      plankWall(b.boards,c,g,x,x+w,.081*r(),y,n,i)
      plankWall(b.boards,c,g,x,x+w,.028,y,n-.044,i)
      const {pos:p}=g
      b.wood.quad(oak,p(x,y,n),p(x+w,y,n),p(x+w,y,n-.044),p(x,y,n-.044))
      for(const u of [x,x+w])b.wood.quad(oak,p(u,.044,n),p(u,y,n),p(u,y,n-.044),p(u,.044,n-.044))
      if(i%3===0)b.iron.box(0x554331,g,x+.077,h-.183,n,.016,.018,.024)
    }
  }
}

function edge(b:Work){
  for(const [x,n,u,t,gate] of [
    [-3.528,-37.267,56.29,-34.097,30.77],[62.197,-33.785,106.597,-31.434,12.823],
    [-14.728,38.008,56.66,40.79,31.25],
    [-3.393,-37.187,-7.286,-12.24,15.77],[-11.241,11.347,-15.683,37.092,18.3],
  ]){
    const a=pt(x,n),d=pt(u,t)
    const f=shifted(along(a,d),0,-1.39)
    b.drain(f,dist(a,d),gate,189)
    runoff([a,d])
  }
}

const cobbles=[0x817366,0x72695f,0x966d5c,0x746e64,0x695f55,0x847970,0x686159,0x847865,0x8e8477]
function cobble(b:Batch,r:()=>number,x:number,y:number,n:number,size:number){
  const c=cobbles[Math.floor(r()*cobbles.length)]
  const l=.81+.52*r(),z=.63+.33*r(),a=r()*2*PI
  const high=.54+r()*.65
  const base:V[]=[],side:V[]=[],rim:V[]=[]
  for(let i=0;i<5;i++){
    const q=i*2*PI/5+.42*r()
    const u=sin(q)*l*size,v=cos(q)*z*size
    const dx=u*cos(a)+v*sin(a),dn=u*sin(a)-v*cos(a)
    const shift=r()*.47
    base.push(axis.pos(x+dx*.84,y-.871*size,n+dn*.84))
    side.push(axis.pos(x+dx,y+size*(.177+shift),n+dn))
    rim.push(axis.pos(x+dx*.699,y+size*(high+shift*.617),n+dn*.699))
  }
  for(let j=0;j<5;j++){
    const k=j===4?0:j+1
    b.quad(c,base[j],side[j],side[k],base[k])
    b.quad(c,side[j],rim[j],rim[k],side[k])
    if(k>j&&j)b.tri(c,rim[0],rim[j],rim[k])
  }
}

// A mass below the heap keeps light out of the cracks between stones.
// Sizes follow the rounded paving visible in the market's street surface.
function paving(b:Work,r:()=>number){
  for(const [x,n,w,d,h] of stoneHeaps){
    const size=(q:number)=>h*(1.042-q*q*.384-.734*q)
    const at=(i:number,q:number)=>axis.pos(x+cos(2*PI*i/18)*q*w,size(q)-.092,n+sin(2*PI*i/18)*q*d)
    for(let i=0;i<18;i++){
      for(let j=0;j<3;j++){
        const a=j/3,t=(j+1)/3
        b.stone.quad(0x514537,at(i,a),at(i,t),at(i+1,t),at(i+1,a))
      }
    }
    const count=w*d*87
    for(let i=0;i<count;i++){
      const s=Math.sqrt(i/count),a=i*2.39996+r()*.057
      const u=x+w*s*cos(a),v=n+d*s*sin(a)
      const y=Math.max(.018,size(s)+.129*r()-.131)
      cobble(b.stone,r,u,y,v,.112+.069*r())
    }
    for(let j=0;j<97;j++){
      const a=2*PI*r(),q=1+.546*r()**2
      cobble(b.stone,r,x+w*q*sin(a),.02,n+d*q*cos(a),.016+.074*r())
    }
  }
}

function plants(b:Work,r:()=>number){
  const grass=grasses({trim:b,body:b},axis,r)
  const hedge=shrubs(b,axis,1864)
  for(const p of oldTrees){
    const [x,n]=local(p)
    for(let i=0;i<12;i++){
      const a=r()*PI*2,d=.172+1.153*r()
      const h=.213+1.313*r()**2
      hedge.plant(x+d*cos(a),n+d*sin(a),h,.72+h*.578)
    }
    for(let k=0;k<93;k++){
      const a=r()*PI*2,d=.386+2.661*r()**2
      grass.tussock(x+d*cos(a),n+d*sin(a),.69+1.076*r())
    }
  }
  hedge.row(16.983,-13.775,21.581,-16.233,1.52,1.413)
  hedge.row(40.583,-28.789,45.296,-28.876,1.174,1.614)
  hedge.row(29.35,12.371,34.34,12.921,1.016,1.506)
  hedge.row(69.613,-3.84,73.317,-3.952,1.262,1.771)
  hedge.row(98.159,-6.055,104.609,-6.69,1.041,1.394)
  hedge.row(47.613,-15.442,50.942,-17.247,1.336,1.455)
  hedge.row(51.942,30.032,51.118,25.505,1.39,1.69)
  for(const {g,len} of fences){
    const n=Math.floor(len*5.2)
    for(let i=0;i<n;i++){
      const [x,z]=local(g.point(len*r(),(r()-.5)*.873))
      grass.tussock(x,z,.622+1.02*r())
      if(i%11===1)hedge.plant(x,z,.243+r()*.326,.648)
    }
  }
  hedge.finish()
  grass.finish()
}

export function yard(parent:Group){
  const timber=new Joiner()
  const b=new Work()
  const r=random(79974)
  palings(timber,r)
  plants(timber,r)
  timber.assemble(parent,'Nicolai · kirkesti',pt(57,0))
  paving(b,r)
  edge(b)
  b.finish(parent,'Nicolai · sten',pt(45,4),143)
}
