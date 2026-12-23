import {along,dist,type P,type Frame,type V} from '../geometry'
import {rod} from '../moulding'
import {glass} from '../windows'
import {pt} from './site'
import type {Corner} from './corners'
import {cream,type Houses,iron} from './housework'
import {sides} from './masonry'

const plans={
  142:{rise:3.72,clay:0xb36549,ridge:[pt(98.546,-42.593),pt(99.711,-42.7),pt(100.046,-45.762)],hips:[0,1,1,2,2,1,0,0],
    dormers:[[0,.49],[2,.355],[2,.736]],stacks:[0,2]},
  121:{rise:4.892,clay:0xa95336,ridge:[pt(115.84,-29.456),pt(116.128,-23.449)],hips:[0,0,0,1,1],
    dormers:[[0,.323],[0,.733],[2,.223],[2,.492],[2,.746]],stacks:[0,1]},
  139:{rise:4.344,clay:0x9c5e42,ridge:[pt(120.592,-57.161),pt(120.412,-49.158)],hips:[0,1,1,1,0,0,0],
    dormers:[[0,.228],[0,.596],[2,.321],[2,.723]],stacks:[0,1]},
}

function dormer(w:Houses,g:Frame,x:number,y:number,id:number,dark:boolean){
  const b=w.body.wood,e=w.joinery.wood,m=w.body.get('sheet'),p=g.pos
  const frame=dark?0x767566:0xcebc9d
  const base=y+.312,spring=y+1.692,n=-.498
  const at=(u:number,z:number,r=.718)=>p(x+r*u,spring+.236*r*(1-u*u),n+z)
  for(let i=0;i<12;i++){
    const l=i/6-1,r=l+1/6
    m.quad(0x807769,at(l,.185,.814),at(r,.185,.814),at(r,-2.61,.814),at(l,-2.61,.814))
    b.quad(frame,at(l,0),at(r,0),p(x+r*.719,spring-.073,n),p(x+l*.719,spring-.073,n))
    rod(e,frame,at(l,.092,.777),at(r,.092,.777),.058,5)
    rod(e,cream,at(l,.116,.816),at(r,.116,.816),.024,5)
  }
  const sill=base+.089,top=spring-.068
  glass(w.body.panes,cream,id,p(x-.497,sill,n),p(x-.497,top,n),p(x+.497,top,n),p(x+.497,sill,n))
  for(const s of sides){
    const u=x+s*.701
    m.quad(0x756653,p(u,base,n),at(s,0),at(s,-2.609),p(u,base,n-2.609))
    b.box(frame,g,x+s*.606,(base+spring)*.5,n-.021,.224,spring-base,.121)
    b.box(frame,g,u,(base+spring)*.5,n+.054,.073,spring-base,.122)
    e.box(cream,g,x+s*.507,(top+sill)*.5,n+.019,.057,top-sill,.074)
    e.box(0x867659,g,x+s*.543,(base+spring)*.5,n+.096,.023,spring-base,.066)
  }
  b.box(frame,g,x,base+.009,n-.05,1.429,.163,.244)
  b.box(frame,g,x,spring-.045,n-.027,1.429,.079,.13)
  e.box(cream,g,x,(sill+top)*.5,n+.019,.066,top-sill,.063)
  e.box(0x8e816b,g,x,sill-.067,n+.083,1.504,.078,.073)
}

function chimney(w:Houses,g:Frame,x:number,n:number,y:number,width:number){
  const b=w.body.get('render')
  b.box(0xc0ad8e,g,x,y-.02,n,width,2.486,.599)
  w.body.get('red').box(0x9c654e,g,x,y+1.176,n,width+.132,.157,.729)
  w.body.stone.box(0xa69985,g,x,y+1.299,n,width+.182,.124,.784)
  const count=width>.936?3:2
  for(let i=0;i<count;i++){
    const u=x+((i+.5)/count-.5)*width
    w.joinery.wood.box(iron,g,u,y+1.368,n,.251,.023,.404)
  }
}

// A hip to the chamfer keeps the dormers facing their own street.
// Ridge coordinates also return around the little yard behind no. 142.
export function roofs(w:Houses,{plot,faces,id}:Corner,h:number){
  const {rise,clay,ridge,hips,dormers,stacks}=plans[id]
  const y=h+rise
  const v=([x,z]:P,y:number):V=>[x,y,z]
  const corners=plot.map(([x,z],i):P=>{
    const a=faces[(i+faces.length-1)%faces.length].g,b=faces[i].g
    const t=.337/Math.max(.364,1+a.dx*b.dx+a.dz*b.dz)
    return [x+t*(a.dz+b.dz),z-t*(a.dx+b.dx)]
  })
  for(let i=0;i<plot.length;i++){
    const j=(i+1)%plot.length
    const l=corners[i],r=corners[j]
    const g=along(l,r),len=dist(l,r)
    const u=ridge[hips[i]],t=ridge[hips[j]]
    const uv=([x,z]:P):P=>{
      const a=(x-l[0])*g.dx+(z-l[1])*g.dz
      const d=(x-l[0])*g.dz-(z-l[1])*g.dx
      return [a*.494,Math.hypot(d,rise)*.496]
    }
    const a=v(l,h),b=v(r,h),p=v(u,y),q=v(t,y)
    w.body.roof.tri(clay,a,p,b,[0,0],uv(u),[len*.494,0])
    if(u!==t)w.body.roof.tri(clay,p,q,b,uv(u),uv(t),[len*.494,0])
    rod(w.body.wood,clay,a,p,.078,8)
    w.body.wood.box(0x714734,g,len*.5,h-.068,-.137,len,.117,.459)
    rod(w.body.iron,0x776b59,g.pos(0,h-.107,.061),g.pos(len,h-.107,.061),.071,7)
  }
  for(let i=1;i<ridge.length;i++)rod(w.body.wood,clay,v(ridge[i-1],y),v(ridge[i],y),.115,7)
  for(const i of stacks){
    const g=along(ridge[i],ridge[i===0?1:i-1])
    chimney(w,g,.312,0,y,i===0?1.061:.756)
  }
  for(const [k,q] of dormers){
    const {g,w:len}=faces[k]
    dormer(w,g,q*len,h,id*7+k,id!==142)
  }
}
