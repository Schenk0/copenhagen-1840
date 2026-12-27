import type {Batch,V} from '../geometry'
import type {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {Warship} from './anchorage'

const line=0x302a23,tar=0x211e1a,hemp=0x82613f,oak=0x94613a,fir=0xc28b4e,chalk=0xeadcbe
const {cos,sin,PI}=Math

function between(a:V,b:V,t:number):V{
  return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])]
}

// A standing stay is almost straight. Give the longer running lines
// between yards and tackles a little more weight.
function stay(b:Batch,a:V,d:V,r:number,drop=0,c=line){
  if(!drop)return rod(b,c,a,d,r,3)
  let prev=a
  for(let i=1;i<=3;i++){
    const q=between(a,d,i/3)
    q[1]-=4*drop*i*(3-i)/9
    rod(b,c,prev,q,r,4)
    prev=q
  }
}

// A spar worked down towards its head.
function spar(b:Batch,c:number,a:V,d:V,r:number,end:number,n=7){
  const x=d[0]-a[0],y=d[1]-a[1],z=d[2]-a[2]
  const flat=Math.hypot(x,z),l=Math.hypot(flat,y)
  const dx=flat?x/flat:1,dz=flat?z/flat:0
  const at=(p:V,i:number,w:number):V=>{
    const u=w*cos(2*PI*i/n),v=w*sin(2*PI*i/n)/l
    return [p[0]+u*dz-v*y*dx,p[1]+v*flat,p[2]-u*dx-v*y*dz]
  }
  for(let i=0;i<n;i++)b.quad(c,at(a,i,r),at(d,i,end),at(d,i+1,end),at(a,i+1,r),.142,1.773)
}

function bowsprit({body,trim,bare,k,p,deck,edge}:Warship){
  const at=(t:number,d=0)=>p(5-14*t,deck+.218+4.622*t+d,0)
  const end=bare?.811:1
  spar(body.wood,chalk,at(0),at(.719),.391*k,.239*k)
  spar(body.wood,fir,at(.647,.272),at(end,.232),.177*k,.092*k)
  for(const t of [.415,.497,.631,.702]){
    rod(trim.wood,tar,at(t),at(t+.021),k*(.432-t*.181),6)
  }
  stay(trim.wood,at(.721),p(2.538,deck-.337,0),.059*k)
  for(const s of sides)stay(trim.wood,at(.701),edge(4.643,deck-1.771,s),.039*k)
  return [at(.538),at(.714),at(end,.237)]
}

function topPlatform({body,trim,fine,k,p,box}:Warship,u:number,h:number){
  const points=[[-1.435,-1.233],[-.727,-1.914],[1.126,-1.914],[1.126,1.914],[-.727,1.914],[-1.435,1.233]]
  const at=(i:number,d=0)=>{
    const [x,n]=points[i%points.length]
    return p(u+x,h+d,n)
  }
  for(let i=0;i<points.length;i++){
    body.wood.tri(tar,p(u,h,0),at(i),at(i+1))
    body.wood.quad(chalk,at(i),at(i+1),at(i+1,-.169),at(i,-.169))
    if(i>0&&i<4){
      stay(fine.wood,at(i,.803),at(i+1,.803),.036*k)
      stay(fine.wood,at(i),at(i,.803),.044*k)
    }
  }
  stay(fine.wood,at(4),at(4,.803),.044*k)
  for(const s of sides){
    box(trim.wood,tar,u+.474*s,h-.242,0,.224,.251,3.813)
    rod(trim.wood,tar,p(u,h-1.222,.194*s),p(u,h-.189,1.337*s),.153*k,4)
  }
}

function mast(v:Warship,u:number,high:number,index:number){
  const {p,deck,bare,body,trim,k,box}=v
  const top=high*.542,cross=high*.792
  const head=bare?top+1.822:high
  const rake=.009+.012*index
  const x=(h:number)=>u+rake*(h-deck)
  const centre=(h:number,n=0,d=0)=>p(x(h)+d,h,n)
  const at=(h:number,n=0)=>centre(h,n,bare?0:h>cross?-.654:h>top?-.398:0)
  const w=index===1?.481:index===0?.424:.357
  spar(body.wood,chalk,centre(deck),centre(top+1.79),w*k,w*.632*k,9)
  for(let i=0;i<5;i++){
    const h=deck+.493+(top-deck-1.446)*i/4
    rod(trim.iron,tar,centre(h),centre(h+.115),k*w*(1.111-i*.089),8)
  }
  rod(trim.wood,tar,centre(top-.751),centre(top+1.882),w*.771*k)
  box(body.wood,tar,x(top+1.812)-.184,top+1.812,0,1.156,.264,.771)
  topPlatform(v,x(top),top)
  if(!bare){
    spar(body.wood,fir,centre(top-.319,0,-.398),centre(cross+.884,0,-.398),.231*k,.139*k)
    spar(body.wood,oak,centre(cross-.095,0,-.654),centre(high,0,-.654),.128*k,.067*k,6)
    box(body.wood,tar,x(cross)-.398,cross,0,.814,.181,2.214)
    rod(trim.wood,chalk,at(high-.756),at(high+.113),.091*k,5)
    rod(trim.wood,tar,at(high+.08),at(high+.234),.148*k,6)
  }
  return {at,u,top,cross,head,high,index}
}

type Mast=ReturnType<typeof mast>

function shrouds(v:Warship,{u,index,top,cross,head,at}:Mast){
  const {body,trim,fine,k,bare,deck,edge}=v
  const span=index===2?4.296:6.293
  const fore=u-1.153
  // Gather the chainplates on the solid planking between gunports.
  const feet:number[]=[]
  for(let gun=v.firstGun;gun<fore+span;gun+=v.spacing){
    const l=Math.max(fore+.107,gun+.768)
    const r=Math.min(fore+span-.107,gun+v.spacing-.768)
    if(l>r)continue
    const n=bare?0:Math.floor((r-l)/.521)
    if(!n)feet.push(((l+r)*.5-fore)/span)
    else for(let i=0;i<=n;i++)feet.push((l+(r-l)*i/n-fore)/span)
  }
  for(const s of sides){
    // Wide channels keep the lower shrouds off the topsides.
    const sole=(t:number,h=0,d=0)=>edge(fore+span*t,deck-.416+h,s,.506+d)
    for(let i=0;i<4;i++){
      const a=i/4,b=(i+1)/4
      trim.wood.quad(tar,sole(a),sole(b),sole(b,0,-.833),sole(a,0,-.833))
      trim.wood.quad(0x58402c,sole(a),sole(a,-.187),sole(b,-.187),sole(b))
      trim.wood.quad(tar,sole(a,-.187),sole(b,-.187),sole(b,-.187,-.779),sole(a,-.187,-.779))
    }
    const start=(t:number)=>sole(t,.129,-.069)
    const end=(t:number)=>at(top-.068,.305*s+.068*(t-.5))
    const first=feet[0],last=feet[feet.length-1]
    for(const t of feet){
      const foot=start(t),head=end(t)
      stay(t===first||t===last?body.wood:trim.wood,foot,head,k*.043)
      const strap=sole(t,-1.842,-.437)
      stay(trim.iron,strap,foot,.052*k)
      for(const d of [0,.054]){
        const mid=between(foot,head,d)
        const face=v.offset(mid,0,0,s*.078)
        const rim=(i:number)=>v.offset(face,.157*cos(i*PI/3),.157*sin(i*PI/3),0)
        rod(fine.wood,tar,v.offset(mid,0,0,-s*.078),face,.157*k,6)
        for(let i=0;i<6;i++)fine.wood.tri(0x724a2b,face,rim(i),rim(i+1))
      }
      rod(fine.wood,hemp,foot,between(foot,head,.054),.084*k,4)
    }
    if(bare)continue
    for(let i=1;i<=3;i++){
      const t=i/4
      stay(trim.wood,v.p(u-.721+1.398*t,top,1.861*s),at(cross,.193*s),.033*k)
    }
    const foot=sole(1,.086)
    stay(trim.wood,foot,at(cross,.191*s),.036*k)
    stay(trim.wood,edge(u+span+.111,deck+.597,s),at(head-.554,.117*s),.032*k)
    // Each ratline spans the outer shrouds. Use narrow strips in the
    // shroud plane so even a complete ladder needs just two faces per rung.
    const rung=(t:number,y:number)=>{
      const q=between(start(t),end(t),y)
      return [q[0],q[1]+.045*k,q[2]] as V
    }
    const count=Math.floor((top-deck)/.523)
    for(let i=2;i<count-1;i++){
      const t=i/count
      fine.wood.quad(line,between(start(first),end(first),t),rung(first,t),rung(last,t),between(start(last),end(last),t))
    }
  }
}

type Yard=(t:number,y?:number,d?:number)=>V

function furled(v:Warship,cloth:MarketCloth,at:Yard,span:number,scale:number){
  const ties=Math.ceil(span*.76)
  const colour=v.id===0?0xd4c19e:0xc2b395
  // The canvas sags into bundles between gaskets. Its loose folds
  // catch the same gusts as the ensign, held fast along the yard.
  const roll=(u:number,t:number,extra=0)=>{
    const x=2*u-1
    const belly=sin(PI*ties*u)**2
    const slack=sin(PI*t)
    const swell=(.811+.146*cos(x*8.637)+.155*belly+.032*sin(51.226*u))*(1-.541*x**6)
    const d=(.272+extra+.062*slack)*cos(PI*t)*swell
    const y=.035-(.126+slack*(.557+extra+.182*belly))*swell+.024*sin(t*16.442+u*5.82)
    return {p:at(.872*x,y*scale,d*scale),grain:[u*span*.777,t*.44] as [number,number],
      slack:belly*slack*.322,hem:.5}
  }
  cloth.patch(ties*4,5,span*1.744,{field:colour,trim:colour,braid:0},roll)
  for(let i=1;i<ties;i++){
    const u=i/ties
    for(let j=0;j<4;j++){
      const tie=(x:number,t:number)=>roll(x,t,.042).p
      const d=.027/span
      v.fine.wood.quad(hemp,tie(u-d,j/4),tie(u+d,j/4),tie(u+d,(j+1)/4),tie(u-d,(j+1)/4))
    }
  }
}

function yards(v:Warship,cloth:MarketCloth,m:Mast,next:Mast){
  const {body,trim,k,offset,id}=v
  const {top,high,cross,index}=m
  const levels=id===0&&index!==2?3:2
  for(let i=0;i<levels;i++){
    const y=[top-1.618,top+3.066,cross+1.201][i]
    const span=high*[.311,.242,.164][i]
    const w=[.232,.177,.118][i]
    const twist=(id===3?-.104:.052)+index*.014
    const at:Yard=(t,h=0,d=0)=>offset(m.at(y),d+span*twist*t-.419,h+t*.071,t*span)
    const lift=m.at(i===0?top+1.636:i===1?cross-.136:high-.957)
    for(const s of sides){
      spar(body.wood,id===3?fir:0x684527,at(0),at(s),w*k,w*.442*k,6)
      rod(trim.wood,tar,at(.867*s),at(1.026*s),w*.622*k,6)
      stay(body.wood,at(s),lift,.029*k)
      const brace=next.at(i===0?next.top-.762:next.cross-.4,s*.215)
      stay(trim.wood,at(.976*s),brace,.027*k,.371*k)
      stay(trim.wood,at(.835*s),v.edge(m.u+1.271,v.deck+.592,s),.026*k)
      stay(trim.wood,at(s*.221),at(s*.891),.025*k,.721*k)
    }
    rod(trim.wood,tar,at(-.079),at(.079),w*1.187*k)
    if(id===0||id===4&&i===0)furled(v,cloth,at,span,w/.218)
  }
}

function colours(v:Warship,cloth:MarketCloth,main:Mast){
  const {p,body,k,deck,id}=v
  const mast=p(55.953,14.085,0)
  rod(body.wood,oak,p(55.222,deck+.654,0),mast,.091*k,6)
  const red=0x9d1c24,white=0xf5ebd6
  // Warp the fly around the fork. Adjacent red and white panels share
  // their cut edges and slack so the cross never tears in the wind.
  for(const [a,b] of [[0,3],[3,4],[4,12]]){
    for(const [l,h] of [[0,3],[3,4],[4,7]]){
      const c=l===3||a===3?white:red
      cloth.patch(a===4?8:3,l===3?2:4,1,{field:c,trim:c,braid:0},(u,v)=>{
        const y=l+v*(h-l)
        const x=a+u*(b-a-(b===12?5.523*(1-Math.abs(1-y/3.5)):0))
        const billow=sin(.96*x+y*.259+id)*Math.min(x*.066,.248)
        const point=p(55.953-.168*x-.032*y+billow,14.043-.397*y-.078*x+.066*billow,.359*x+.3*billow)
        return {p:point,grain:[x*.178,y*.178],slack:.095*x,hem:.5}
      })
    }
  }
  const [x,y,z]=main.at(main.head)
  cloth.patch(25,2,7,{field:red,trim:white,braid:0},(u,t)=>{
    const l=u*k
    return {p:[x+l*7.213,y-.461*l-t*k*(.323-.245*u)+l*.183*sin(u*21.49),z-2.117*l+.361*l*cos(16.342*u)],
      grain:[u*3,t*.136],slack:u*1.911,hem:.5}
  })
}

export function rig(v:Warship,cloth:MarketCloth){
  const {body,trim,bare,k}=v
  const jib=bowsprit(v)
  const masts=[mast(v,12,37.6,0),mast(v,28,42.38,1),mast(v,44,31.1,2)]
  for(const [i,m] of masts.entries()){
    const fore=masts[i-1]
    shrouds(v,m)
    const foot=fore?fore.at(fore.top-.612):jib[0]
    stay(body.wood,foot,m.at(m.top+1.325),.047*k)
    if(bare)continue
    stay(trim.wood,fore?fore.at(fore.top*.531):jib[1],m.at(m.cross-.15),.034*k,.191*k)
    stay(body.wood,fore?fore.at(fore.cross):jib[2],m.at(m.head-.417),.032*k)
    yards(v,cloth,m,masts[i+1]??masts[1])
  }
  if(!bare)colours(v,cloth,masts[1])
}
