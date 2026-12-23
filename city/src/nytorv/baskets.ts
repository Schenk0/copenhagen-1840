import {along,dist,type Frame,type P,random} from '../geometry'
import type {Chapel} from '../latin/craft'
import {rod} from '../moulding'
import {sides} from '../mason'
import {groundContact} from '../traffic'

const cane=[0xad7641,0x956038,0xce995e,0xbe8747,0xa47446,0xca9751]
const straw=[0xc9a76b,0xead18a,0xd3a35f,0x806039,0xb6854f]

function wattle(w:Chapel,a:P,b:P,base:number,high:number,stakes:number,seed:number){
  const f=along(a,b),d=dist(a,b)
  const {wood}=w.trim,top=base+high
  const p=f.pos
  const r=random(seed)
  for(let i=0;i<stakes;i++){
    const x=i*d/stakes
    const u=x-.012+.024*r()
    rod(wood,cane[i%5],p(x,base,0),p(u,top+.018*r(),0),i===0?.025:.014,7)
  }
  const rows=Math.floor(high/.023)
  for(let j=0;j<rows;j++){
    const y=base+.016+(high-.032)*j/(rows-1)
    const c=cane[Math.floor(r()*cane.length)]
    const v=j%2===0?.016:-.016
    const at=(t:number)=>p(d*t/stakes,y+.002*Math.sin(j+3.1*t),v*Math.cos(t*Math.PI))
    for(let i=0;i<stakes;i++){
      const left=at(i),middle=at(i+.5),end=at(i+1)
      rod(w.fine.wood,c,left,middle,.009,4)
      rod(w.fine.wood,c,middle,end,.009,4)
    }
  }
  rod(wood,0x67412b,p(0,base,0),p(d,base,0),.028,6)
  for(const s of sides)rod(wood,0xac7340,p(0,top-.013,s*.016),p(d,top-.013,s*.016),.016,6)
}

function bedding(w:Chapel,f:Frame,y:number,width:number,depth:number,seed:number){
  const r=random(seed)
  w.trim.wood.box(0x875a38,f,0,y+.021,0,width,.042,depth)
  for(let i=0;i<221;i++){
    const x=width*(r()-.5),n=depth*(r()-.5),h=y+.035+r()*.027
    const u=.187*(r()-.5),v=.237*(r()-.5)
    const c=straw[Math.floor(r()*straw.length)]
    w.fine.wood.quad(c,f.pos(x-u,h,n-v),f.pos(x-u+.012,h,n-v+.012),
      f.pos(x+u+.012,h+.029,n+v+.012),f.pos(x+u,h+.029,n+v))
  }
}

export function hamper(w:Chapel,f:Frame,y:number,width:number,depth:number,high:number,seed:number){
  const corner=(s:number,t:number)=>f.point(s*width*.5,t*depth*.5)
  for(const s of sides){
    wattle(w,corner(-s,s),corner(s,s),y,high,10,seed+3*s)
    wattle(w,corner(s,s),corner(s,-s),y,high,6,seed+2*s)
  }
  bedding(w,f,y,width,depth,seed)
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),width+.057,depth+.07,.75)
}
