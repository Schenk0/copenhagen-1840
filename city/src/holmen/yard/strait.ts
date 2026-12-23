import {frame,type Frame,random} from '../../geometry'
import {waterline} from '../../landing'
import {MarketCloth} from '../../marketCloth'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {stand} from '../../placement'
import {beam,Docks,ring} from '../../timbers'
import type {YardWork} from '../../wing'
import {overheadGate} from '../../world'
import {ensign,ferry,island,shelter,shelterBays} from './basin'
import {ash,clay,gabled,onDuty,pine,soot,tar} from './exterior'

function benches(work:YardWork,dock:Docks){
  const {f,w,depth}=shelter
  const p=f.pos,{body,trim}=work
  const gap=w/shelterBays
  const eave=2.478
  gabled(work,shelter,eave,1.203,clay,0xc0ad8e)
  overheadGate(shelter.p,eave-.233)
  body.wood.box(tar,f,w*.5,eave-.132,0,w,.247,.189)
  body.wood.box(0x665442,f,w*.5,eave-.132,-depth,w,.247,.182)
  for(const z of [-depth,0])for(let i=0;i<=shelterBays;i++){
    const u=i*gap
    body.wood.box(0x867052,f,u,eave*.497,z,.17,eave,.174)
    body.stone.box(ash,f,u,.139,z,.271,.32,.271)
    for(const s of sides){
      if(i===0&&s===-1||i===shelterBays&&s===1)continue
      beam(dock.pine,0x765d3f,p(u,1.621,z),p(u+s*.692,eave-.176,z),.118,.133)
    }
    if(!z)beam(dock.pine,soot,p(u,eave-.133,-depth),p(u,eave-.133,0),.16,.183)
  }
  for(const n of [-depth+.167,-depth+.367])beam(dock.pine,0x946b45,p(.099,.485,n),p(w-.099,.485,n),.201,.082)
  for(let i=0;i<=shelterBays;i++)body.wood.box(soot,f,i*gap,.215,-depth+.267,.158,.45,.413)
  for(const u of [0,w]){
    body.wood.box(0xcbb998,f,u,1.179,-depth*.5,.151,2.4,depth)
    for(let i=0;i<16;i++)trim.wood.box(0xa49679,f,u,1.17,-depth*(i+.5)/16,.178,2.361,.042)
  }
  for(let i=0;i<11;i++)body.wood.box(i%2?0x866a4a:0x7d6146,f,w*.5,.109+.203*i,-depth,w,.197,.09)
  const at=dress(f)
  for(const [x,colour] of [[3.71,0xf5ebd7],[6.391,0xd3c5a1],[12.417,0xe7d9ca]]){
    const y=1.903,n=-depth+.19
    rod(trim.iron,0x4e3b2e,p(x,y,-depth),p(x,y+.094,n+.041),.029)
    at('towel',x,y,n,Math.PI,[.637,1.02,1.14],0,.11,colour)
    at('bundle',x-.751,.531,n+.161,.037,.719)
  }
  onDuty(f.point(4.786,-.765),f.point(6.141,.089),4,'talk')
  onDuty(f.point(6.441,.367),f.point(4.786,-.765),19,'watch')
}

function raft(dock:Docks,x:number,n:number,w:number,d:number,ladder=true){
  const h=waterline+.333,p=island.pos
  const g=dock.pine
  for(const s of sides){
    const z=n+d*.5*s
    for(const k of sides)beam(g,tar,p(x-.64,h-.209,z+k*.416),p(x+w+.64,h-.209,z+k*.416),.248,.318)
    for(let j=0;j<7;j++){
      const v=z+(j-3)*.233
      beam(g,j%3===0?0x947b5c:0x7c6246,p(x-.721,h,v),p(x+w+.721,h,v),.219,.118,.008)
    }
    for(let i=0;i<=5;i++){
      const u=x+i*w/5
      g.post(soot,island.point(u,z+s*.611),h-.388,h+.789,.092)
      if(!i)continue
      const mid=p(u-w/10,h+.466,z+s*.611)
      for(const v of [u,u-w/5])rod(g,0x877059,p(v,h+.679,z+s*.611),mid,.024)
    }
  }
  for(const u of [x,x+w]){
    for(let j=0;j<6;j++){
      const v=u+(j-2.5)*.251
      beam(g,pine,p(v,h,n-d*.5+.81),p(v,h,n+d*.5-.81),.24,.138,.011)
    }
  }
  if(!ladder)return
  for(let i=0;i<3;i++){
    const a=x+4.719+i*w*.236,z=n+d*.5-.757
    for(const s of sides)rod(g,tar,p(a+s*.386,h-.852,z),p(a+s*.386,h+.866,z),.059)
    for(let j=0;j<5;j++)rod(g,pine,p(a-.379,h-.784+j*.236,z),p(a+.379,h-.784+j*.236,z),.033)
  }
}

function bathing(dock:Docks){
  const g=dock.pine,f=island,p=f.pos,h=waterline+.161
  // Floating booms enclose the outer basin. The open-water side keeps
  // its low profile in the view from the dock and the opposite harbour.
  for(let j=0;j<=13;j++){
    const u=3.063+9.103*j
    for(const n of [-32.16,-28.87]){
      if(j!==0&&j!==13&&n>-30)continue
      g.post(tar,f.point(u,n),h-.83,h+.623,.127,.106)
    }
    if(j)beam(g,soot,p(u-9.104,h-.111,-32.16),p(u,h-.111,-32.16),.283,.266,.085)
    if(j===0||j===13){
      for(let i=0;i<5;i++){
        const n=-32.16+6.151*i
        beam(g,tar,p(u,h-.09,n),p(u,h-.09,n+6.182),.308,.29,.099)
        g.post(soot,f.point(u,n+6.178),h-.78,h+.536,.128)
      }
    }
  }
  raft(dock,38.191,-14.75,26.103,10.425)
  raft(dock,72.491,-12.883,18.906,8.34,false)
  for(const [x,n] of [[43.949,-8.843],[82.114,-7.969]]){
    for(let i=0;i<7;i++){
      const u=x+(i-3)*.201
      beam(g,0x866944,p(u,.113,.292),p(u,h+.223,n),.193,.161,.011)
    }
    for(const s of sides){
      const u=x+s*.681
      g.post(tar,f.point(u,-.201),h-.347,1.127,.106)
      g.post(tar,f.point(u,n),h-.533,h+1.068,.104)
      beam(g,pine,p(u,.998,.084),p(u,h+1.023,n),.101,.117,.018)
    }
  }
}

function stones({body}:YardWork){
  const rng=random(847),b=body.stone
  const greys=[0x868071,0x807566,0x65645f,0x6a675c]
  for(const s of sides){
    const n=s===1?15.837:0
    for(let u=.471;u<125.116;u+=.631){
      const h=-.096-rng()*.233
      const r=.291+rng()*.234
      const c=greys[Math.floor(rng()*4)]
      b.post(c,island.point(u,n+s*.653),-1.42,h-.743,r*1.521,r*.602,5)
      b.post(c,island.point(u,n+s*.273),-1.133,h,r*1.237,r*.618,5)
    }
  }
}

export function smaloe(work:YardWork){
  const dock=new Docks()
  benches(work,dock)
  bathing(dock)
  stones(work)
  dock.finish(work.body.group)
}

// Before the 1856 change the tails were as long as the rectangular part
// of the naval ensign. Both hoist fields are three cross-widths square.
function splitFlag({body}:YardWork,f:Frame,x:number,n:number){
  const p=f.point(x,n),h=9.119
  body.wood.post(0x9a7951,p,-.04,h+.42,.141,.064,12)
  body.wood.post(0x5c4333,p,-.05,1.223,.188,.169,8)
  body.iron.post(0xad8a4c,p,h+.386,h+.527,.109,.09,10)
  const spread=frame(p,.955,-.2965),v=spread.pos
  rod(body.wood,0x9e845c,v(.108,.842,0),v(.108,h+.29,0),.011)
  const cloth=new MarketCloth(),unit=.209
  function panel(a:number,b:number,top:number,bottom:number,tint:number,tip?:number){
    const w=unit*(b-a)
    cloth.patch(Math.ceil(w*16),8,w,{field:tint,trim:tint,braid:0},(u,t)=>{
      const x=a+(b-a)*u,q=x/17
      const r=top+(bottom-top)*t
      const y=tip===undefined?r:r*(1-u)+tip*u
      const fall=.482*q+.055*Math.sin(x*.641)*q
      const n=(.178*Math.sin(x*.782+y*.246)+.039*Math.sin(x*2.038-y*.31))*q
      return {p:v(x*unit*.935+.106,h-y*unit-fall,n),grain:[x*unit,y*unit],slack:q*1.92,hem:.311}
    })
  }
  const red=0x9c2527,linen=0xefe9d6
  for(const [l,r] of [[0,3],[3,4],[4,8.5]]){
    for(const [t,b] of [[0,3],[3,4],[4,7]])panel(l,r,t,b,l===3||t===3?linen:red)
  }
  panel(8.5,17,0,3,red,0)
  panel(8.5,17,4,7,red,7)
  cloth.mesh(body.group)
}

export function ferryStair(work:YardWork){
  splitFlag(work,ferry,ensign,1.946)
  const dock=new Docks(),g=dock.pine,x=35.828,f=ferry,p=f.pos
  const at=dress(f),set=stand(f)
  for(let i=0;i<6;i++)beam(g,0x786146,p(x-1.343,.073-i*.16,-.077-i*.392),p(x+1.343,.073-i*.16,-.077-i*.392),.411,.161)
  for(const s of sides){
    const u=x+1.238*s
    beam(g,soot,p(u,-.057,0),p(u,-.963,-2.36),.223,.219)
    g.post(tar,f.point(u,-2.33),-1.47,.36,.153)
    g.post(tar,f.point(u,-.011),-1.44,1.114,.137)
    beam(g,pine,p(u,1.08,-.027),p(u,.224,-2.344),.128,.127)
    for(const y of [.054,.138])ring(work.trim.wood,0x795b35,f,u,y,-2.33,.16,.031,Math.PI*.5)
  }
  for(let j=0;j<19;j++)beam(g,pine,p(x-1.509,-.771,-2.304-j*.197),p(x+1.509,-.771,-2.304-j*.197),.19,.132)
  for(const u of [x-1.433,x+1.433])g.post(soot,f.point(u,-5.736),-1.46,-.292,.176)
  dock.finish(work.body.group)
  set('cask',32.3,1.419,.387)
  set('case',31.485,2.067,-.123)
  at('hawser',31.391,.369,2.032,.011,.743)
  onDuty(f.point(36.846,1.714),f.point(36.11,-.816),4,'watch')
  onDuty(f.point(29.931,1.818),f.point(28.53,2.292),2,'talk')
  onDuty(f.point(28.63,2.168),f.point(29.931,1.818),5)
}
