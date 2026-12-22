import { along,dist, type P,type Frame,type V } from './geometry'
import type { Plan } from './courts'
import { type Work,sides } from './mason'
import { rod } from './moulding'
import {glass} from './windows'

function between(a:P,b:P,q:number):P{
  return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]
}
function point(a:P,y:number):V{return [a[0],y,a[1]]}

// A hipped, unbroken covering even when the old party walls are not square.
export function pitched(main:Work,p:Plan,eaves:number,rise:number,colour:number,hp=.46){
  const [a,b,c,d]=p
  const sideA=between(a,d,.5),sideB=between(b,c,.5)
  const span=dist(sideA,sideB)
  const f=along(sideA,sideB)
  const end=(a:P,b:P)=>Math.min(span*.46,dist(a,b)*hp)
  const A=f.point(end(a,d),0),B=f.point(span-end(b,c),0)
  const y=eaves+rise
  const corners=p.map((q,i)=>{
    const l=along(q,p[(i+3)%4]),r=along(q,p[(i+1)%4])
    return [q[0]-(l.dx+r.dx)*.331,q[1]-(l.dz+r.dz)*.331] as P
  })
  for(let i=0;i<4;i++){
    const l=corners[i],r=corners[(i+1)%4]
    const len=dist(l,r)
    const s=along(l,r)
    const uv=([x,z]:P):P=>{
      const u=(x-l[0])*s.dx+(z-l[1])*s.dz
      const d=(z-l[1])*s.dx-(x-l[0])*s.dz
      return [u/2.09,Math.hypot(d,rise)/1.984]
    }
    const a=point(l,eaves),b=point(r,eaves)
    const low=i===0||i===3?A:B
    const high=i===0||i===1?B:A
    const u=point(low,y)
    main.roof.tri(colour,a,u,b,[0,0],uv(low),[len/2.09,0])
    if(low!==high)main.roof.tri(colour,u,point(high,y),b,uv(low),uv(high),[len/2.09,0])
    rod(main.wood,colour,a,u,.086,8)
    main.wood.box(0x5c4232,s,len/2,eaves-.046,-.139,len,.109,.412)
    main.wood.box(0x837464,s,len/2,eaves-.075,.038,len+.04,.093,.055)
  }
  rod(main.wood,colour,point(A,y),point(B,y),.116,8)
  return (q:number,c=0xa18562,size=.814)=>{
    const u=end(a,d)+dist(A,B)*q
    const b0=main.get('red')
    b0.box(c,f,u,y-.045,0,size,2.638,size*.858)
    b0.box(c,f,u,y+1.092,0,size+.073,.199,size*.858+.073)
    main.stone.box(0x806956,f,u,y+1.265,0,size+.153,.127,size*.858+.139)
    main.wood.box(0x362b25,f,u,y+1.331,0,size*.814,.015,size*.62)
    return f.pos(u,y+1.35,0)
  }
}

export function dormer(main:Work,f:Frame,u:number,h:number,n:number,id:number,dark=false,colour=0x9d5436){
  const size=.741
  const bottom=h+.31,top=h+1.898
  const peak=top+size*.755
  const {pos}=f
  const tone=dark?0x676056:0xd9cbb6
  const sash=dark?0xe1dfd3:0xeee7d1
  main.wood.box(tone,f,u,(bottom+top)*.5,n-.099,size*2,top-bottom,.205)
  main.wood.tri(tone,pos(u-size,top,n),pos(u,peak,n),pos(u+size,top,n))
  const a=pos(u-.499,bottom+.069,n+.009),b=pos(u-.499,top-.106,n+.009)
  const c=pos(u+.499,top-.106,n+.009),d=pos(u+.499,bottom+.069,n+.009)
  glass(main.panes,sash,id,a,b,c,d)
  main.wood.box(tone,f,u,top+.018,n+.049,1.66,.102,.164)
  main.wood.box(tone,f,u,bottom-.048,n+.041,1.612,.096,.183)
  for(const s of sides){
    main.wood.box(tone,f,u+.552*s,(bottom+top)*.5,n+.015,.085,top-bottom,.116)
    const x=u+size*s
    main.wood.quad(tone,pos(x,bottom,n),pos(x,top,n),pos(x,top,n-2.197),pos(x,bottom,n-2.197))
    main.roof.quad(colour,pos(u,peak,n+.221),pos(u,peak,n-2.737),pos(x+s*.115,top-.071,n-2.737),pos(x+s*.115,top-.071,n+.221),.6,1.3)
    rod(main.wood,tone,pos(u,peak,n+.191),pos(x+s*.098,top-.057,n+.191),.048,5)
  }
  rod(main.wood,colour,pos(u,peak,n+.227),pos(u,peak,n-2.737),.051,7)
}
