import {type Frame,type P, type V} from './geometry'
import {type YardWork} from './wing'
import {type Work,sides,wall,archFace,arch,bead} from './mason'
import {glass,warehouse} from './windows'
import {course,raised,rod} from './moulding'
import {dress} from './models'

export const ashlar=0xc6b399,cream=0xe0cdb0,umber=0x9b866f
export const red=0xb57a5a,grey=0x665b51
export const sill:P[]=[[-.125,-.063],[-.124,.141],[-.068,.148],[-.032,.218],[.061,.234],[.079,-.046]]

// Common stone cross frame. One plane of crown glass behind each light,
// with the masonry returning to the panes on all four sides.
export function light({body,trim}:YardWork,f:Frame,x:number,y:number,w:number,h:number,id:number,rows=2,clear=false){
  const at=f.pos
  const head=y+h,r=w*.5,hue=id%3===0?0x958974:0x736759
  const recess=-.123
  for(const s of sides){
    const u=x+s*r
    body.stone.quad(umber,at(u,y,.061),at(u,head,.061),at(u,head,recess),at(u,y,recess))
    body.stone.box(ashlar,f,u,head-h/2,.017,.103,h+.127,.106)
    trim.wood.box(hue,f,u-s*.039,head-h/2,recess,.093,h,.119)
    trim.stone.box(ashlar,f,x,y+(s===1?h:0),-.023,w+.176,.096,.234)
  }
  body.stone.box(ashlar,f,x,head-h/2,-.057,.128,h,.213)
  for(let i=0;i<rows;i++){
    const a=y+h*i/rows,b=y+h*(i+1)/rows
    if(i>0)body.stone.box(ashlar,f,x,a,-.057,w,.118,.213)
    if(clear){
      const offset=4*(id%31)
      const g=body.get('crownGlass')
      const l=at(x-r,a,recess),t=at(x-r,b,recess),p=at(x+r,b,recess),q=at(x+r,a,recess)
      g.tri(0xd0ded7,l,t,p,[offset,4*i],[offset,4*i+4],[offset+2,4*i+4])
      g.tri(0xd0ded7,l,p,q,[offset,4*i],[offset+2,4*i+4],[offset+2,4*i])
      for(let j=1;j<4;j++)trim.wood.box(hue,f,x,a+h*j/(4*rows),recess-.001,w,j===2?.039:.023,.043)
    }else glass(body.panes,hue,id+i,at(x-r,a,recess),at(x-r,b,recess),at(x+r,b,recess),at(x+r,a,recess),warehouse,true)
    trim.wood.box(hue,f,x,a+.068,-.104,w,.072,.054)
  }
  course(trim.stone,cream,f,x-r-.117,x+r+.117,y-.027,sill)
}

export function cargoDoor({body,trim}:YardWork,f:Frame,x:number,w:number,spring:number,tone:number){
  const {pos}=f
  const stone=body.stone
  const r=w/2,peak=spring+r
  // The gates to the forty original store rooms were under alternate
  // lights. The wide centre seam is where the two oak leaves meet.
  const skew=archFace(f,x,spring,r,r)
  for(let i=0;i<18;i++){
    const t=i*Math.PI/18,p=(i+1)*Math.PI/18
    body.wood.tri(tone,pos(x,spring,-.094),skew(t,0,-.094),skew(p,0,-.094))
    const a=skew(t,0,.005),b=skew(p,0,.005)
    stone.quad(umber,a,b,[b[0],peak,b[2]],[a[0],peak,a[2]])
  }
  const shade=0x382a22
  wall(body.wood,tone,f,x-r,x+r,.018,spring,-.094)
  for(const s of sides){
    stone.box(ashlar,f,x+s*(r+.048),spring/2,.003,.192,spring,.251)
    const gap=r-.055
    for(let i=-6;i<11;i++){
      const y=i*.206+.03
      const start=Math.max(0,-y)
      const end=Math.min(gap,spring-y)
      if(end>start){
        const p=(u:number,h:number):V=>pos(x+s*(gap-u),y+u+h,-.074)
        trim.wood.quad(shade,p(start,0),p(start,.012),p(end,.012),p(end,0))
        trim.wood.quad(0x877059,p(start,.011),p(start,.019),p(end,.019),p(end,.011))
      }
    }
    trim.wood.box(tone,f,x+s*.026,spring/2,-.041,.046,spring,.092)
    trim.wood.box(0x533d2b,f,x+s*gap,spring/2,-.073,.089,spring,.074)
    trim.iron.box(0x40362e,f,x+s*.076,.965,.018,.104,.261,.038)
    trim.iron.post(0x63544a,f.point(x+s*.092,.069),.942,1.08,.029)
  }
  for(const d of [.409,spring-.267])trim.iron.box(0x574e44,f,x,d,-.047,w,.037,.039)
  trim.wood.box(0x463526,f,x,spring-.014,-.053,w,.117,.148)
  for(let i=0;i<5;i++){
    const v=(i-2)*.124
    const h=spring+Math.sqrt(r*r-v*v)
    if(Number.isFinite(h))trim.iron.box(0x392f2a,f,x+v,(h+spring)/2,-.054,.031,h-spring,.047)
  }
  arch(trim.stone,ashlar,skew,0,.181,-.126,.217,9)
  bead(stone,cream,skew,-.016,-.095,.148,12)
  for(const s of sides)raised(trim.stone,cream,f,x+s*(r+.059),spring,.081,.217,.099,.151,.02)
  stone.box(umber,f,x,.051,.035,w+.198,.116,.419)
}

export function herm({body,trim}:YardWork,f:Frame,x:number,y:number,h:number,k:number){
  const cap=y+h-.77
  const top=f.pos(x,cap,.062)
  const bottom=f.pos(x,y+.51,.053)
  const side=(s:number,p:V,r:number,z:number):V=>[p[0]+s*r*f.dx+z*f.dz,p[1],p[2]+s*r*f.dz-z*f.dx]
  const at=(s:number,p:V,z:number)=>side(s,p,p===top?.201:.126,z)
  body.stone.quad(ashlar,at(-1,bottom,.143),at(-1,top,.143),at(1,top,.143),at(1,bottom,.143))
  for(const s of sides)body.stone.quad(umber,at(s,bottom,.143),at(s,top,.143),at(s,top,-.077),at(s,bottom,-.077))
  body.stone.box(ashlar,f,x,cap+.391,.094,.343,.782,.195)
  body.stone.box(ashlar,f,x,y+.287,.091,.282,.573,.191)
  trim.stone.box(cream,f,x,cap-.015,.117,.427,.094,.342)
  trim.stone.box(cream,f,x,y+.489,.118,.381,.139,.31)
  course(trim.stone,cream,f,x-.218,x+.218,y+.096,sill)
  // Groove, rosette and pendant on the lower taper.
  const len=cap-y-.74
  if(len>.18){
    raised(trim.stone,umber,f,x,y+.562+len*.5,.194,.153,len,.021,.011)
    raised(trim.stone,ashlar,f,x,y+.571+len*.5,.211,.106,len-.057,.023,.008)
    trim.stone.post(cream,f.point(x,.231),cap-.329,cap-.167,.085,.047,7)
  }
  dress(f)(k%2?'draped':'laurel',x,cap+.021,.213,Math.PI,k%3?.986:1.04)
}

// Rolled sandstone on the exposed shoulders of the stepped gables.
export function curl(trim:Work,f:Frame,x:number,y:number,n:number,s:number,r:number){
  const at=(t:number)=>{
    const a=9.6*t-.583
    const radius=r*(1.-t*.904)
    return f.pos(x+s*radius*Math.cos(a),y+radius*Math.sin(a),n)
  }
  let a=at(0)
  for(let i=1;i<=27;i++){
    const b=at(i/27)
    rod(trim.stone,cream,a,b,r*.111,5)
    a=b
  }
  rod(trim.stone,cream,a,f.pos(x,y,n+.043),r*.132,6)
}

export function shield(b:Work,f:Frame,x:number,y:number,n:number,w:number,h:number){
  raised(b.stone,cream,f,x,y,n,w,h,.067,.028)
  raised(b.stone,ashlar,f,x,y,n+.062,w-.143,h-.115,.076,.027)
  for(const s of sides){
    for(const t of sides){
      const a=f.pos(x+s*(w*.5-.057),y+t*h*.5,n+.06)
      const e=f.pos(x+s*(w*.5+.011),y+t*(h*.5+.09),n+.106)
      rod(b.stone,cream,a,e,.094,8)
    }
    rod(b.stone,cream,f.pos(x,y+s*h*.49,n+.04),f.pos(x,y+s*h*.51,n+.154),.175,12)
  }
  for(let i=-1;i<2;i++)rod(b.stone,ashlar,f.pos(x+w*.16*i,y,n+.119),f.pos(x+w*.16*i,y,n+.18),h*.183,7)
}
