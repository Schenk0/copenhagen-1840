import {frame,type V} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {sheer} from './gangway'

const black=0x342d25,oak=0x886141,buff=0xd5c29b,linen=0xd8ccac
const fleet=[
  [1564,-1078,.927,-.344],[1523,-987,.752,-.368],[1456,-903,.887,-.418],
  [1444,-1157,.797,-.385],[1380,-1077,.942,-.317]
]

// At anchor in the naval basin. A handful of stations serve both
// sides of a distant hull. The rig varies with the stage of fitting.
export function anchorage({body}:YardWork){
  const flags=new MarketCloth()
  const b=body.wood
  for(const [id,[x,z,k,dx]] of fleet.entries()){
    const f=frame([x,z],dx,Math.sqrt(1-dx*dx))
    const p=(u:number,h:number,n:number)=>f.pos((u-28.45)*k,h*k-.4,n*k)
    const edge=(u:number,h:number,s:number,out=0)=>{
      const t=u/56.9
      const y=h+(.73*t**6+.92*(1-t)**5)
      return p(u,y,s*(sheer(u)+out))
    }
    const a=Array.from({length:13},(_,i)=>i*56.9/12)
    const bands=[[-2.8,black],[0,buff],[1.24,black],[2.25,buff],[3.64,black],[5.562,oak]]
    for(let i=1;i<a.length;i++){
      const l=a[i-1],r=a[i]
      b.quad(oak,edge(l,5.562,-1),edge(l,5.562,1),edge(r,5.562,1),edge(r,5.562,-1))
      for(const s of sides){
        for(let j=1;j<bands.length;j++){
          const [y,c]=bands[j-1],h=bands[j][0]
          b.quad(c,edge(l,y,s),edge(l,h,s),edge(r,h,s),edge(r,y,s))
        }
        for(const y of [.218,2.552]){
          const u=l+1.528
          const at=(d:number,t:number)=>edge(u+d,y+t,s,.084)
          b.quad(black,at(-.52,0),at(-.52,.857),at(.52,.857),at(.52,0))
        }
      }
    }
    const stern=(h:number,n:number)=>p(56.9,h,n)
    for(const [y,h,c] of [[-2,3,black],[3,4.234,oak],[4.234,4.837,black],[4.837,5.875,buff],[5.875,6.41,black]]){
      b.quad(c,stern(y,-5.11),stern(h,-5.11),stern(h,5.11),stern(y,5.11))
    }
    for(let j=-4;j<=4;j++)b.box(black,f,28.57*k,5.011*k,k*j,.13,.742*k,.686*k)
    const full=id===0||id===3||id===4
    let previous:V=p(-9,8.874,0)
    rod(b,oak,p(5,5.449,0),previous,.222,6)
    for(const [u,high] of [[12,36],[28,42],[44,31]]){
      const h=full?high:high*.67
      const head=p(u,h,0)
      rod(b,oak,p(u,5.487,0),head,.249,6)
      rod(b,black,head,previous,.053,4)
      previous=head
      const top=h*.691
      b.box(black,f,(u-28.45)*k,top*k-.42,0,1.756*k,.462,2.52*k)
      for(const s of sides){
        for(const x of [-2,1.411])rod(b,black,edge(u+x,5.612,s),p(u,top,s*.489),.072,4)
      }
      if(!full)continue
      for(const y of [h*.451,h*.757]){
        const span=high*.33*(y>h*.5?.711:1)
        const pole=(s:number,v:number)=>p(u+s*.442,y+v,s*span)
        rod(b,black,pole(-1,0),pole(1,0),.146,6)
        rod(b,linen,pole(-.857,-.281),pole(.857,-.281),.336,7)
        for(const s of sides)rod(b,black,pole(s,0),p(u,y+5.341,0),.041,4)
      }
    }
    const staff=p(55.87,14.126,0)
    rod(b,oak,staff,p(55.87,5.527,0),.094,5)
    for(const [a,d] of [[0,3],[3,4],[4,9]]){
      for(const [l,y] of [[0,3],[3,4],[4,7]]){
        const c=a===3||l===3?0xf9edd7:0x9c2026
        flags.patch(4,2,1,{field:c,trim:c,braid:0},(u,v)=>{
          const x=a+u*(d-a),r=l+(y-l)*v
          return {p:p(55.87+.331*x,14.123-.335*r-.051*x,.144*Math.sin(x)),grain:[x,r],slack:x*.114,hem:.5}
        })
      }
    }
  }
  flags.mesh(body.group)
}
