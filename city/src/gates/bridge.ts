import {type Work,sides} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {barrier} from '../world'
import {north as f} from './site'

const red=0x844433,pine=0x8c4c36,dark=0x56352a,iron=0x3e3732
function posts(w:Work,n:number,width:number,high:number){
  const b=w.wood
  for(const s of sides){
    const x=s*width
    b.box(red,f,x,high/2,n,.393,high,.464)
    b.box(dark,f,x,high+.022,n,.486,.131,.561)
    b.box(pine,f,x,high+.123,n,.419,.072,.497)
    b.post(pine,f.point(x,n),high+.155,high+.428,.261,.033,4)
    b.box(dark,f,x,.469,n,.461,.783,.546)
    for(const y of [.785,high-.233])w.iron.box(iron,f,x,y,n,.404,.105,.477)
  }
}

// Masonry piers, short timber braces and open barrier leaves appear in
// the 1831 view across the ravelin and in Troels Lund’s side view.
export function span(w:Work){
  const b=w.wood
  for(let i=0;i<9;i++){
    const n=7.141+i*6.376
    w.get('red').box(0xb38868,f,0,-1.052,n,9.284,1.665,1.109)
    w.stone.box(0x95816f,f,0,-.361,n,9.557,.22,1.376)
    for(const s of sides)for(const d of sides)
      beam(b,dark,f.pos(4.413*s,-1.032,n+d*.513),f.pos(4.413*s,-.147,n+d*1.737),.174,.162)
  }
  posts(w,8.36,4.633,2.117)
  posts(w,61.17,4.691,2.689)
  posts(w,66.293,4.655,2.772)
  for(const s of sides){
    const x=3.186*s
    w.stone.box(0x8b7b68,f,s*6.188,.268,4.152,2.186,2.738,9.192)
    w.stone.box(0xb9a797,f,s*6.188,1.669,4.152,2.287,.223,9.503)
    w.stone.box(0x766456,f,s*5.442,1.18,7.879,.558,2.471,.554)
    postsCap(w,s*5.442,7.879)
    for(const n of [61.117,66.283]){
      const xn=4.69*s
      b.box(red,f,(x+xn)/2,.61,n,1.673,1.051,.193)
      b.box(pine,f,(x+xn)/2,1.156,n,1.643,.173,.294)
      for(let j=0;j<7;j++){
        const at=x+s*(.164+j*.201)
        w.iron.post(iron,f.point(at,n),1.182,2.068,.022,.021,7)
        w.iron.post(iron,f.point(at,n),2.052,2.218,.059,.004,6)
      }
    }
    const p=(u:number,y:number,d=0)=>f.pos(x+s*(d+.078*u),y,66.346-u)
    b.box(pine,f,x,1.722,66.295,.29,3.376,.293)
    for(const y of [.361,.731,1.623,1.95])
      beam(b,dark,p(0,y),p(3.043,y),.11,.132)
    for(const u of [.15,1.671,3.008])
      beam(b,red,p(u,.211),p(u,2.566),.149,.148)
    beam(b,pine,p(0,.381),p(3.013,1.959),.109,.112)
    for(let i=0;i<15;i++){
      const u=.202+i*.194,y=2.49-.271*Math.sin(Math.PI*i/14)
      beam(b,red,p(u,.309,.021),p(u,y),.061,.069,.003)
      rod(w.iron,iron,p(u,y),p(u,y+.142),.031)
    }
    ring(w.iron,iron,f,x,2.421,66.498,.136,.021)
    for(const u of [0,5.143]){
      const n=61.137+u
      rod(w.iron,iron,f.pos(4.69*s,2.342,n),f.pos(4.638*s,1.048,n+(u?-2:2)),.037)
    }
    barrier([f.point(4.91*s,61),f.point(3.026*s,61),f.point(3.026*s,66.627),f.point(4.91*s,66.627)],'rail')
  }
}
function postsCap(w:Work,x:number,n:number){
  w.stone.box(0xbcab96,f,x,2.463,n,.731,.131,.737)
  w.stone.post(0xb09d88,f.point(x,n),2.532,2.744,.446,.113,4)
  w.iron.post(iron,f.point(x,n),2.689,2.883,.058,.053,7)
}
