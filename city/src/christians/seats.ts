import {frame,type Frame,type P} from '../geometry'
import {type Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {course,raised} from '../moulding'
import {tongue,turnings} from '../trinity/carving'
import {back,balcony,ends,floor,lengths,pews,side,widths} from './site'

export const oak=0xa36b3f,umber=0x774627,lustre=0xbc8757,shade=0x573321
const seam=0x39271a
// The 1787 numbering runs from 1 to 30. The present choir stalls
// carry repeated numbers from a later repainting.
const titles:Record<number,string>={
  1:'OFFICIER STUHL',10:'OFFICIER STUHL',15:'SCHULHALTER STUHL',16:'CANTOR STUHL',
  20:'FAMILIEN STUHL',21:'OFFICIER FRAUEN STUHL',30:'OFFICIER FRAUEN STUHL',
}
function crest(w:Chapel,f:Frame,x:number,h:number){
  const b=w.fine.wood
  const p=f.pos
  const edges:P[]=[[.101,0],[.104,.021],[.079,.042],[.076,.071],[.097,.099],[.102,.15],
    [.091,.179],[.069,.201],[.033,.206],[.019,.237],[0,.252]]
  const path:P[]=[[.089,.024],[.063,.043],[.061,.078],[.09,.106],[.097,.094],[.087,.085]]
  const spring:P[]=[[.032,.073],[.057,.115],[.041,.149],[.048,.183],[.067,.191],[.089,.162],
    [.069,.156],[.064,.176]]
  for(const s of sides){
    const edge=(j:number,n:number)=>p(x+s*edges[j][0],h+edges[j][1],n)
    for(let i=1;i<edges.length;i++){
      const a=edge(i-1,.073),d=edge(i,.073)
      b.quad(umber,a,d,edge(i,-.071),edge(i-1,-.071))
      b.tri(oak,a,p(x,h,.118),d)
      b.tri(umber,edge(i-1,-.071),edge(i,-.071),p(x,h,-.073))
    }
    for(const line of [path,spring])tongue(b,lustre,f,x,h,.096,line.map(([u,y])=>[s*u,y]),.009)
  }
  turnings(w.trim.wood,oak,f,x,0,[[h,.104],[h+.041,.113],[h+.081,.078],[h+.133,.093],
    [h+.175,.081],[h+.211,.032],[h+.238,.037],[h+.254,0]],7)
}
function endScreens(w:Chapel,g:Frame,edge:number,s:number,depth:number,first:number,step:number){
  const {body,trim,fine}=w,sep=depth/5
  const f=frame(g.point(edge,depth*.5),-s*g.dz,s*g.dx)
  for(let i=0;i<6;i++){
    const u=s*(depth*.5-sep*i),high=floor+1.273
    body.wood.box(umber,f,u,floor+.636,0,.146,1.278,.147)
    trim.wood.box(oak,f,u,floor+.643,.069,.113,1.114,.061)
    for(const [h,y,a] of [[.101,.179,.153],[.212,.062,.157],[1.146,.053,.147],[1.221,.092,.183],[1.269,.032,.221]]){
      trim.wood.box(lustre,f,u,floor+h,.003,a,y,a)
    }
    crest(w,f,u,high)
    if(i===5)continue
    const centre=u-s*sep*.5,id=first+i*step
    body.wood.box(oak,f,centre,floor+.575,-.008,sep-.134,1.092,.082)
    trim.wood.box(lustre,f,centre,floor+1.129,.003,sep-.137,.068,.131)
    raised(trim.wood,umber,f,centre,floor+.57,.031,sep-.283,.823,.055,.033)
    raised(trim.wood,oak,f,centre,floor+.57,.082,sep-.354,.748,.034,.023)
    for(const t of [floor+.223,floor+.884])fine.iron.box(0x413326,f,centre-s*(sep*.5-.122),t,.084,.144,.041,.028)
    fine.iron.box(0x56391e,f,centre+s*(sep*.5-.139),floor+1.027,.073,.098,.084,.039)
    lettering(fine.wood,seam,f,centre,floor+1.002,.066,''+id,.061,.163)
    if(id in titles)lettering(fine.wood,seam,f,centre,floor+.828,.119,titles[id],.043,sep-.41)
  }
}
function bank(w:Chapel,g:Frame,width:number,depth:number,choir:boolean){
  const {body,trim,fine}=w
  const half=width*.5
  for(let i=0;i<=5;i++){
    const n=i*depth/5
    body.wood.box(umber,g,0,floor+.58,n,width,1.128,.104)
    body.wood.box(oak,g,0,floor+1.117,n,width,.069,.119)
    trim.wood.box(lustre,g,0,floor+1.179,n,width,.078,.177)
    trim.wood.box(umber,g,0,floor+1.232,n,width,.044,.194)
    if(i>0){
      body.wood.box(oak,g,0,floor+.486,n-.238,width,.096,.399)
      body.wood.box(umber,g,0,floor+.406,n-.402,width,.079,.114)
      for(let j=1;j<=9;j++){
        const u=(j/10-.5)*width
        fine.wood.box(seam,g,u,floor+.541,n-.258,.014,.017,.336)
      }
    }
    if(i<5)trim.wood.box(oak,g,0,floor+.901,n+.114,width,.061,.173)
    if(i%5===0){
      const size=width/6,s=i===0?-1:1
      const f=frame(g.point(0,n),s*g.dx,s*g.dz)
      for(let j=0;j<6;j++){
        const u=(j-2.5)*size
        raised(trim.wood,oak,f,u,floor+.577,.048,size-.104,.847,.069,.041)
        raised(fine.wood,umber,f,u,floor+.577,.117,size-.171,.786,.024,.016)
        raised(fine.wood,oak,f,u,floor+.577,.141,size-.219,.746,.028,.021)
      }
      course(trim.wood,umber,f,-half,half,floor,[[.048,.034],[.053,.124],[.124,.126],[.142,.094],[.186,.071]])
    }
    if(choir&&i===4){
      const count=Math.floor(width/.117)
      for(let j=0;j<count;j++){
        const u=width*((j+.5)/count-.5)
        turnings(fine.wood,lustre,g,u,n,[[floor+1.227,.034],[floor+1.259,.041],[floor+1.379,.02],[floor+1.481,.036],
          [floor+1.54,.02],[floor+1.583,.04]],5)
      }
      trim.wood.box(umber,g,0,floor+1.597,n,width,.073,.093)
    }
  }
  if(!choir)body.wood.box(oak,g,0,floor+.593,depth*.5,.087,1.175,depth)
}
function folding(w:Chapel,f:Frame,x:number,width:number,count:number){
  const {body,trim}=w
  const projection=.279,step=width/count
  body.wood.box(umber,f,x,floor+.633,.056,width,.577,.106)
  body.wood.box(oak,f,x,floor+.951,.071,width,.089,.144)
  for(let i=0;i<count;i++){
    const u=x+(i+.5-count*.5)*step
    raised(trim.wood,oak,f,u,floor+.736,.109,step-.108,.286,.041,.033)
    trim.wood.box(oak,f,u,floor+.47,projection,step-.024,.074,.377)
    trim.wood.box(umber,f,u,floor+.401,projection+.154,step-.011,.084,.055)
  }
  for(const s of sides)trim.wood.box(umber,f,x+s*(width*.5-.102),floor+.204,projection,.094,.418,.288)
}
export function pewBanks(w:Chapel){
  const span=pews.right-pews.left,run=pews.last-pews.first,depth=ends-daisStart
  for(const s of sides){
    const g=side(s*(pews.left+pews.right)*.5,pews.first,1,0)
    bank(w,g,span,run,false)
    endScreens(w,g,-s*span*.5,-s,run,s<0?1:30,-s)
    endScreens(w,g,s*span*.5,s,run,s<0?10:21,s)
    const f=side(s*ends,(-back+lengths[0])*.5,0,s)
    bank(w,f,3.713,depth,true)
    endScreens(w,f,s*1.8565,s,depth,s<0?11:20,-s)
    const front=side(0,balcony,-1,0),end=side(s*ends,0,0,s)
    for(let i=0;i<3;i++){
      folding(w,front,s*(widths[i]+widths[i+1])*.5,widths[i+1]-widths[i]-.589,i===0?4:5)
      folding(w,end,s*(lengths[i]+lengths[i+1])*.5,lengths[i+1]-lengths[i]-.668,5)
    }
  }
}
const daisStart=7.613
