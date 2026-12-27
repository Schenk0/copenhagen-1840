import {type Frame,random} from '../geometry'
import type {Workshop} from '../latin/craft'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {iron,granite} from './lights'
import {divisions,gardenWalls,gates,returns} from './site'

type Run=typeof returns[number]
const paint=0xb9ad96,shade=0x938872,edge=0xd5c8ae

// A curved line of sawn heads between square posts. The pickets are
// solid so the foreshortened fence still reads as timber down the street.
function slats({body}:Workshop,f:Frame,length:number,h:number,leaf=false){
  const count=Math.max(2,Math.round((length-.139)/.216))
  const span=(length-.139)/count,half=Math.min(span*.276,.061)
  const b=body.wood,rnd=random(Math.round(f.z*100))
  const tones=[0xb2a58f,paint,0xb7aa91,0xaca18d,0xc0b29c]
  for(let i=0;i<count;i++){
    const u=(i+.5)/count,x=u*(length-.139)+.0695
    const top=h+.092*(1-(2*u-1)**2)+rnd()*.013
    const c=tones[Math.floor(rnd()*tones.length)],bottom=leaf?.137:.082
    const l=x-half,r=x+half,y=top-.059
    const v=f.pos(l,bottom,.056),a=f.pos(l,y,.056),d=f.pos(r,y,.056),e=f.pos(r,bottom,.056)
    const p=f.pos(l,bottom,-.006),q=f.pos(l,y,-.006),j=f.pos(r,y,-.006),k=f.pos(r,bottom,-.006)
    const tip=f.pos(x,top,.025)
    b.quad(c,v,a,d,e)
    b.quad(c,k,j,q,p)
    b.quad(c,p,q,a,v)
    b.quad(c,e,d,j,k)
    b.tri(c,a,tip,d)
    b.tri(c,d,tip,j)
    b.tri(c,j,tip,q)
    b.tri(c,q,tip,a)
  }
  for(const y of [.291,h-.285])b.box(shade,f,length*.5,y,-.041,length,.134,.078)
}

function post(w:Workshop,f:Frame,x:number,inner=false){
  const h=inner?1.092:1.877
  w.body.wood.box(paint,f,x,h*.5,0,.172,h,.177)
  w.trim.wood.box(edge,f,x,h+.013,0,.216,.074,.218)
  if(!inner)sphere(w.trim.wood,paint,f,x,h+.141,0,.107,6,.12)
}

function fence(w:Workshop,{f,length}:Run,inner=false){
  const count=Math.max(1,Math.round(length/3.456)),span=length/count
  for(let i=0;i<count;i++){
    slats(w,shifted(f,i*span,0),span,inner?1.092:1.877)
    if(i>0)post(w,f,i*span,inner)
  }
}

function entrance(w:Workshop,{f,r,post,wicket,leaves}:typeof gates[number]){
  const h=wicket?2.093:2.442
  for(const s of sides){
    const u=s*(r+post),d=2*post,b=w.body.wood
    b.box(paint,f,u,h*.5,0,d,h,d)
    w.body.stone.box(granite,f,u,.151,0,d+.061,.302,d+.059)
    for(const [y,height,out] of [[.352,.109,.05],[.449,.081,.017],[h-.267,.054,.022],[h-.15,.088,.036],[h-.057,.094,.084]]){
      b.box(edge,f,u,y,0,d+out,height,d+out)
    }
    if(wicket)sphere(w.trim.wood,paint,f,u,h+.112,0,.122)
    else{
      for(const sign of sides){
        w.trim.wood.box(shade,f,u,1.321,sign*post,d-.126,1.453,.029)
        w.trim.wood.box(paint,f,u,1.321,sign*(post+.013),d-.177,1.379,.039)
      }
      turnings(w.trim.wood,edge,f,u,0,[[h,.146],[h+.041,.132],[h+.08,.071],[h+.129,.078],
        [h+.198,.15],[h+.275,.185],[h+.364,.163],[h+.451,.104],[h+.5,.129],[h+.532,.129],[h+.539,0]],10)
      sphere(w.trim.wood,paint,f,u,h+.56,0,.064)
    }
  }
  for(const {f:g,length:l} of leaves){
    const h=wicket?1.879:2.052
    slats(w,g,l,h,true)
    for(const x of [.038,l-.038])w.body.wood.box(paint,g,x,h*.5+.057,-.009,.095,h-.099,.132)
    rod(w.trim.wood,shade,g.pos(.069,.292,-.043),g.pos(l-.066,h-.275,-.043),.069,4)
    for(const y of [.289,h-.281]){
      w.trim.iron.box(iron,g,l*.228,y,.067,l*.489,.052,.025)
      w.trim.iron.box(iron,g,.019,y,.06,.062,.197,.09)
      for(const x of [.064,.263,.421])w.fine.iron.box(iron,g,x*l,y,.089,.029,.029,.021)
    }
    w.trim.iron.box(iron,g,l-.079,1.102,.067,.219,.098,.035)
    rod(w.fine.iron,iron,g.pos(l-.113,1.131,.11),g.pos(l-.113,.978,.147),.02,6)
  }
}

export function boundary(w:Workshop){
  for(const gate of gates){
    for(const span of gate.spans)fence(w,span)
    entrance(w,gate)
  }
  for(const span of returns){
    fence(w,span)
    for(const x of [.064,span.length-.064])post(w,span.f,x)
  }
  for(const span of divisions){
    fence(w,span,true)
    for(const x of [.083,span.length-.083])post(w,span.f,x,true)
  }
  for(const {f,length:l,w:r} of gardenWalls){
    w.body.get('red').box(0x9e5948,f,l/2,1.179,0,l,2.358,r*2)
    w.body.stone.box(granite,f,l/2,.116,0,l,.232,r*2+.055)
    w.body.get('red').box(0xab6652,f,l/2,2.278,0,l,.101,r*2+.08)
    for(const s of sides){
      const n=(r+.106)*s
      w.body.roof.quad(0x9e5139,f.pos(0,2.326,n),f.pos(0,2.467,0),
        f.pos(l,2.467,0),f.pos(l,2.326,n),.153,l*.477)
    }
    rod(w.body.wood,0x965138,f.pos(0,2.469,0),f.pos(l,2.469,0),.067,6)
  }
}
