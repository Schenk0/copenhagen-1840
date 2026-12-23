import type {Group} from 'three'
import {face,pt} from '../frelsers/site'
import {type Batch,type Frame,random} from '../geometry'
import {sides} from '../mason'
import {MarketCloth} from '../marketCloth'
import {rod} from '../moulding'
import {Docks,beam} from '../timbers'
import {groundContact} from '../traffic'
import {Works} from '../rasphus/building'
import {rectangle} from '../placement'
import {prop} from '../world'
import {finish,hemp,iron,oak,soot,spar} from './joinery'

const {sin,cos,PI}=Math
const sawn=[0xbf8e59,0xb68756,0xbe9768,0x966d49,0xa3794f,0xae865b]
const bark=[0x67452e,0x5c4331,0x786141,0x72583e,0x7d5e43]

function protect(f:Frame,length:number,width:number){
  const p=f.point(length*.5,0)
  prop(rectangle(f,length*.5,0,length,width))
  groundContact(p,Math.atan2(f.dz,f.dx),length,width,.79)
}

export function tree(b:Batch,c:number,f:Frame,l:number,r:number,n:number,y:number,d:number,taper=.837){
  const rng=random(Math.abs(n*13271+y*419))
  const points=Array.from({length:11},(_,i)=>{
    const a=2*PI*i/11
    const radius=d*(.965+.062*rng())
    return {y:radius*cos(a),z:radius*sin(a)}
  })
  const p=f.pos
  for(const [j,u] of points.entries()){
    const v=points[(j+1)%points.length]
    const lo=p(l,y+u.y,n+u.z),end=p(r,y+u.y*taper,n+u.z*taper)
    const a=p(l,y+v.y,n+v.z),z=p(r,y+v.y*taper,n+v.z*taper)
    const s=(j%5+.5)*.2
    const t=j*.131,m=t+(r-l)*.389
    b.tri(c,lo,end,z,[s-.049,t],[s-.049,m],[s+.049,m])
    b.tri(c,lo,z,a,[s-.049,t],[s+.049,m],[s+.049,t])
    b.tri(0xc39664,lo,a,p(l,y,n))
    b.tri(0xb38859,end,z,p(r,y,n))
  }
}

function sleepers(b:Batch,f:Frame,length:number,width:number){
  const p=f.pos,count=Math.max(2,Math.round(length/4.14))
  for(let i=0;i<count;i++){
    const u=1.074+(length-2.148)*i/(count-1)
    beam(b,soot,p(u,.123,-width*.5),p(u,.123,width*.5),.316,.234,.019)
  }
  protect(f,length,width)
}

function logs(w:Works,b:Batch,f:Frame,length:number,columns:number,levels:number,d:number){
  const rng=random(f.x*7421)
  const width=columns*2*d+.358,p=f.pos
  sleepers(b,f,length,width)
  for(const s of sides)for(const x of [1.451,length-1.433]){
    const n=s*(width*.5-.088)
    const h=(levels-.461)*d*1.72+.682
    beam(b,oak,p(x,.027,n),p(x,h,n+.069*s),.223,.188,.014,f)
    w.joinery.iron.box(iron,f,x,h-.156,n+.059*s,.237,.081,.217)
  }
  for(let j=0;j<levels;j++)for(let i=0;i<columns-j;i++){
    const n=(2*i-columns+j+1)*d
    const y=.224+d*(1+j*1.728)
    const u=rng()*.763,v=length-rng()*1.214
    tree(b,bark[Math.floor(rng()*bark.length)],f,u,v,n,y,d*(.91+.094*rng()),.939)
  }
}

// The surface boards over each rank are spare deals, weighted down with
// offcuts. Air gaps and cross-sticks carry right through the pile.
function rack(w:Works,b:Batch,f:Frame,length:number,width:number,tiers:number,roof=false){
  const p=f.pos,rng=random(f.z*617)
  sleepers(b,f,length,width+.234)
  const layers=4,step=.481,h=.233+step*tiers
  for(let k=0;k<tiers;k++){
    const y=.232+k*step
    for(const a of [.862,length*.519,length-.966]){
      w.main.wood.box(soot,f,a,y+.058,0,.196,.112,width+.091)
    }
    const l=.178+rng()*.397,r=length-rng()*.343-.13
    w.main.wood.box(0x664630,f,(l+r)*.5,y+.282,0,r-l,.318,width-.147)
    for(let i=0;i<layers;i++){
      const colour=sawn[Math.floor(rng()*sawn.length)]
      const z=y+.149+i*.092
      for(const s of sides){
        const n=(width*.5-.075+rng()*.051)*s
        beam(b,colour,p(l-rng()*.162,z,n),p(r+rng()*.154,z,n),.128,.087,0)
        const span=Math.round(width/.261)
        for(let j=1;j<span-1;j++){
          const d=width/span
          const x=s>0?r-.133+rng()*.166:l+.077-rng()*.129
          w.joinery.wood.box(sawn[Math.floor(sawn.length*rng())],f,x,z,(j+.5)*d-width*.5,.263,.086,d-.005)
        }
      }
    }
  }
  if(!roof){
    for(let x=0;x<width;x+=.309)beam(b,0x966f4b,p(.183,h+.042,x+.119-width*.5),p(length-.139,h+.042,x+.119-width*.5),.303,.086,0)
    return
  }
  const ridge=h+.678,r=width*.574
  w.main.wood.box(0x64452e,f,length*.5,h+.355,0,length,.699,.17)
  const n=Math.ceil(length/.316)
  for(const s of sides){
    for(let i=0;i<n;i++){
      const x=length*(i+.5)/n
      const c=bark[Math.floor(rng()*bark.length)]
      beam(b,c,p(x,h+rng()*.079,s*r),p(x,ridge+.042,.027*s),length/n-.007,.079,0)
    }
    for(const x of [1.415,length-1.315]){
      beam(b,0x76513a,p(x,h+.013,s*(r-.223)),p(x,ridge+.194,0),.166,.16)
    }
  }
  beam(b,0x604632,p(-.066,ridge+.105,0),p(length+.032,ridge+.105,0),.234,.137)
}

function crooks(w:Works,b:Batch,f:Frame,length:number,width:number){
  const p=f.pos
  sleepers(b,f,length,width)
  for(let k=0;k<6;k++){
    const h=.357+k*.264
    for(let i=0;i<5;i++){
      const t=width*(i*.182-.42)
      const u=length*(.23+.053*i)
      const a=p(.211+k*.103,h,t),corner=p(u,h,t+.141),z=p(length-.334-k*.092,h,t+1.184)
      const c=sawn[(i+2*k)%sawn.length]
      beam(b,c,a,corner,.232,.255,.011)
      beam(b,c,corner,z,.236,.253,.011)
    }
  }
  for(const x of [1.245,length-1.25])for(const s of sides)w.main.wood.box(oak,f,x,.94,s*(width*.5-.058),.166,1.882,.131)
}

export function trestles(b:Batch,f:Frame,length:number,rough=false){
  const p=f.pos
  protect(f,length,1.118)
  const count=Math.max(2,Math.ceil(length/5.321))
  for(let i=0;i<count;i++){
    const u=1.351+i*(length-2.702)/(count-1)
    beam(b,oak,p(u,.722,-.654),p(u,.722,.654),.189,.216)
    for(const s of sides){
      beam(b,soot,p(u-.203,.018,.593*s),p(u,.731,.227*s),.142,.177)
      beam(b,soot,p(u+.201,.018,.592*s),p(u,.731,.227*s),.146,.174)
    }
  }
  if(rough)tree(b,0x927552,f,0,length,0,1.072,.257)
  else beam(b,0xaa7949,p(0,1.017,0),p(length,1.017,0),.345,.39,.037)
}

function tarpaulin(w:Works,cloth:MarketCloth,f:Frame,width:number,depth:number,high:number){
  const p=f.pos
  for(const x of [0,width]){
    const y=high+.103
    w.main.wood.box(spar,f,x,y*.5,0,.167,y,.172)
    rod(w.main.wood,hemp,p(x,y,0),p(x,.19,-depth*.487),.021)
    for(const s of sides){
      const n=depth*.5*s
      w.main.wood.box(soot,f,x,(high-.75)*.5,n,.143,high-.614,.147)
      rod(w.main.wood,hemp,p(x,y,0),p(x,high-.769,n),.029)
    }
  }
  const k={field:0xb69a70,trim:0x735c47,braid:0}
  for(const s of sides)cloth.patch(46,8,width,k,(u,v)=>{
    const x=u*width,n=s*v*depth*.5
    const droop=sin(PI*u)*(.161+.334*v)+.069*v*sin(PI*u*7.018)
    return {p:p(x,high-.797*v-droop,n),grain:[x,n],slack:.147*v,hem:depth*.5*(1-v)}
  })
  prop(rectangle(f,width*.5,0,width+.197,depth+.172))
  groundContact(f.point(width*.5,0),Math.atan2(f.dz,f.dx),width,depth,.771)
}

export function lumber(parent:Group){
  const w=new Works(),yards=new Docks(),b=yards.pine
  const cloth=new MarketCloth()
  // Mast pieces are longest. Lay the sawn deals crosswise nearer the
  // sheds, leaving two broad lanes for turning a timber cart.
  for(const [x,n,x2,n2,len,count,levels,d] of [
    [209.16,166.34,211.45,184.66,28.37,7,5,.279],
    [215.28,166.81,217.57,185.16,23.18,8,4,.259],
    [211.97,207.29,214.12,231.44,21.32,8,5,.228],
    [227.18,168.25,229.32,189.66,23.871,6,4,.318],
    [287.18,174.37,290.43,202.55,17.22,8,4,.334],
    [321.24,198.42,325.82,225.71,21.81,7,3,.26],
    [327.72,199.03,331.13,224.61,19.01,6,4,.349],
    [266.17,238.77,269.81,252.11,18.42,6,4,.244],
    [224.27,296.74,239.31,294.32,10.81,5,3,.289],
    [172.97,302.57,176.37,324.11,15.77,5,3,.298],
    [228.8,314.43,248.16,310.82,12.021,5,4,.25],
  ])logs(w,b,face(x,n,x2,n2),len,count,levels,d)
  for(const [x,n,x2,n2,len,span,tiers,roof] of [
    [213.41,197.581,239.45,194.261,16.817,3.126,6,1],
    [218.762,204.831,249.834,201.21,17.151,3.781,9,1],
    [219.534,211.863,244.245,208.162,18.349,3.412,7,0],
    [220.021,217.607,246.321,213.641,17.423,2.536,4,0],
    [220.747,222.683,247.323,218.522,18.894,3.154,8,1],
    [242.83,168.047,245.583,185.336,21.781,3.53,7,1],
    [249.321,168.643,251.713,188.978,21.706,3.46,7,1],
    [256.49,168.518,259.176,189.753,16.096,3.552,5,0],
    [267.321,216.618,288.693,213.242,21.366,3.423,8,1],
    [266.183,223.519,294.509,218.513,23.119,3.663,7,1],
    [265.093,229.835,290.017,225.881,18.412,3.566,4,0],
    [300.372,170.693,322.771,167.743,18.317,4.116,7,1],
    [303.481,178.167,323.538,175.811,18.351,3.547,6,1],
    [303.752,185.333,323.312,181.277,17.816,3.017,5,0],
    [225.681,302.893,238.27,301.047,11.67,2.593,3,0],
    [179.718,304.621,181.624,319.431,11.13,2.294,5,0],
  ])rack(w,b,face(x,n,x2,n2),len,span,tiers,!!roof)
  crooks(w,b,face(231.793,237.593,230.646,214.16),6.471,4.173)
  crooks(w,b,face(250.91,258.911,269.017,256.183),7.732,4.281)
  const a=face(333.513,167.82,335.327,185.162)
  tarpaulin(w,cloth,a,7.861,4.292,4.58)
  const q=dressStack(w,b,a,7.861)
  w.main.wood.box(soot,a,3.841,q+.061,0,7.404,.122,2.427)
  cloth.mesh(w.main.group)
  yards.finish(w.main.group)
  finish(parent,w,'Tømmeroplaget',pt(253.393,229.341))
}

function dressStack(w:Works,b:Batch,f:Frame,length:number){
  const p=f.pos
  const count=8
  for(const n of [-.8,-.4,0,.4,.8]){
    for(let j=0;j<count;j++){
      const c=sawn[(j+Math.round(n*5)+6)%sawn.length]
      const x=.22+.191*sin(j+n)
      const y=.172+.321*j
      beam(b,c,p(x,y,n),p(length-.261,y,n),.366,.318,.016)
    }
    w.main.wood.box(oak,f,.307,1.312,n,.188,2.664,.073)
  }
  return .337+.321*(count-1)
}
