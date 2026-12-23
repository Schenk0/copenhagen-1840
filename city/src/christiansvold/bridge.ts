import {type Work,sides} from '../mason'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import {barrier} from '../world'
import {amager as f} from './site'

const red=0x8c412d,wood=0x6a392a,iron=0x372f2a
// In the drawing of the bridge the overhead frame spans two fixed
// panels and a much narrower pair of swinging gates.
function grille(w:Work,n:number){
  const b=w.wood
  const p=(u:number,y:number,d=0)=>f.pos(u,y,n+d)
  for(const s of sides){
    const u=s*3.112,v=s*4.344
    for(const x of [u,v]){
      b.box(red,f,x,2.489,n,.261,4.981,.29)
      b.box(wood,f,x,.672,n,.312,1.211,.369)
      for(const h of [.644,1.216,3.456,4.594])
        w.iron.box(iron,f,x,h,n,.299,.113,.334)
    }
    for(const h of [.28,1.208,2.573,4.806])
      b.box(red,f,(u+v)*.5,h,n,1.367,.152,.117)
    for(let i=1;i<=5;i++)
      b.box(red,f,u+.206*s*i,2.474,n,.069,4.432,.089)
    const a=2.963*s
    for(const h of [.308,1.234,2.527]){
      beam(b,wood,p(a,h,-.127),p(s*3.33,h,-3.04),.101,.144)
      w.iron.post(iron,f.point(a,n-.139),h-.148,h+.149,.063,.071,7)
    }
    for(let i=0;i<15;i++){
      const x=a+s*.027*i,t=n-.143-.204*i
      b.box(red,f,x,1.46,t,i===14?.143:.072,2.381,i===14?.169:.075)
    }
    rod(w.iron,iron,p(a+ .375*s,1.281,-3.094),p(a+.402*s,1.297,-3.198),.051,8)
    ring(w.iron,iron,f,a+.4*s,1.217,n-3.237,.093,.017)
    barrier([f.point(a,n-.051),f.point(a+s*.354,n-3.056)],'rail')
    barrier([f.point(a,n),f.point(v,n)],'rail')
  }
  b.box(red,f,0,4.922,n,8.933,.278,.26)
  b.box(wood,f,0,5.118,n,9.079,.124,.34)
  for(let i=0;i<30;i++){
    const at=(j:number)=>p(2.98*Math.cos(Math.PI*j/30),3.124+1.666*Math.sin(Math.PI*j/30))
    beam(b,red,at(i),at(i+1),.213,.184)
  }
  for(const x of [-2.661,0,2.661])b.post(wood,f.point(x,n),5.173,5.542,.182,.047,6)
}

export function approach(w:Work){
  const b=w.wood
  for(let i=0;i<9;i++){
    const n=6.273+6.506*i
    w.get('red').box(0xb19475,f,0,-1.074,n,8.942,1.673,1.273)
    w.stone.box(0x9d8c76,f,0,-.353,n,9.183,.216,1.498)
    for(const s of sides)for(const d of sides)
      beam(b,0x694e37,f.pos(s*4.291,-1.098,n+.613*d),f.pos(s*4.291,-.139,n+1.674*d),.17,.169)
  }
  for(const s of sides){
    const u=4.901*s
    b.box(wood,f,u,.499,1.549,.432,1.164,.413)
    w.stone.box(0x796c60,f,u,-.313,.882,1.06,2.659,2.862)
    w.stone.box(0xb49b7d,f,u,1.086,.864,1.223,.248,2.936)
  }
  grille(w,42.796)
}
