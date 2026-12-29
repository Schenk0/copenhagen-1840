import {along,dist,type P,type V,type Frame} from '../geometry'
import {sash,sides,shifted} from '../mason'
import {pierced} from '../palace/masonry'
import {gardenGables} from './gabled'
import {oldGable,wineRoof} from './oldRoofs'
import {cornerRoof,lambWindow} from './kirketerpRoof'
import {gallery} from './loggia'
import {rod} from '../moulding'
import {pediment} from '../order'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {cream,iron,lime} from '../holmen/stonework'
import {slope,type Front} from './fronts'
import {houses,type House} from './houses'
import {finishRoof} from './quayRoofs'
import {dress} from '../models'
import {beam} from '../timbers'

const mix=(a:P,b:P,q:number):P=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]
const sky=([x,z]:P,y:number):V=>[x,y,z]
const brown=0x594637

// The old street has many very low dormers with a shallow metal bonnet.
export function hood({body,trim}:YardWork,f:Frame,x:number,h:number,n:number,id:number,wide:boolean){
  const half=wide?.742:.631
  const head=h+1.654,low=h+.464
  const p=f.pos
  const cap=(u:number,z:number)=>p(x+u*(half+.099),head+.147*(1-u*u),n-z)
  const tint=id%3===0?0xc1bba4:0x676455
  const metal=body.get('sheet')
  for(let j=0;j<8;j++){
    const u=j*.25-1,v=u+.25
    metal.quad(0x736d5b,cap(u,-.162),cap(u,2.597),cap(v,2.597),cap(v,-.162),.372,1.301)
    rod(trim.iron,iron,cap(u,-.163),cap(v,-.163),.029,5)
    body.wood.tri(tint,p(x,head-.063,n),cap(u,0),cap(v,0))
  }
  for(const s of sides){
    const u=x+s*half
    body.wood.quad(tint,p(u,low-.187,n),p(u,head,n),p(u,head,n-2.484),p(u,low-.187,n-2.484))
    body.wood.box(tint,f,u,(head+low)/2,n,.137,head-low+.102,.137)
  }
  for(const y of [head,low])body.wood.box(tint,f,x,y,n,half*2+.181,.124,.133)
  body.wood.box(brown,f,x,low-.12,n,half*2+.114,.182,.097)
  glass(body.panes,lime,id,p(x-half,low,n),p(x-half,head,n),p(x+half,head,n),p(x+half,low,n),-1,true)
}

// A wall dormer carries the house colour up to its own ridge. The
// height of its cheeks determines where they meet the main roof.
function tallGable(work:YardWork,h:Front,d:House){
  const {body,trim}=work,{w,f,depth}=slope(h)
  const x=w*.5,count=d.gableBays??2
  const half=w/d.bays*(count*.5+.087),head=d.eave+2.344
  const high=Math.min(d.rise-2.441,half*(count>2?.975:.631))
  const top=head+high,p=f.pos,join=depth*.5
  const front=shifted(f,x-half,.132)
  const bays=Array.from({length:count},(_,i)=>({
    x:(i+.5)*half*2/count,y:d.eave+.394,w:Math.min(1.11,half*1.247/count),h:1.576
  }))
  const b=body.get(d.family??'render')
  pierced(b,front,half*2,d.paint,head,bays,d.eave)
  for(const [i,o] of bays.entries())sash(body,trim,front,{...o,width:o.w,id:h.lot*27+i,frame:d.sash??cream})
  for(const s of sides){
    const u=x+s*half
    b.quad(d.paint,p(u,d.eave,.123),p(u,head,.123),p(u,head,-join),p(u,d.eave,-join))
    body.roof.quad(d.roof,p(x,top,.26),p(x,top,-join),p(u,head,-join),p(u,head,.26),
      (half+.149)/2.09,join*.547)
    body.stone.box(lime,f,u,head-1.159,.176,.162,2.443,.243)
  }
  if(count<=2)pediment(body,f,x,head,.234,half+.071,high,lime)
  else{
    b.tri(d.paint,p(x-half,head,.131),p(x,top,.131),p(x+half,head,.131),[0,20.5],[1,21.5],[2,20.5])
    const put=dress(f)
    put(h.lot===21?'pladsRake':'gableTie',x,head+.062,.129,0,[half/3.2,high/2.95,.914])
    const loft=count===3
    if(loft){
      sash(body,trim,shifted(f,0,.341),{x,width:1.051,y:head+.088,h:1.376,id:h.lot*37,frame:cream})
      gallery(work,f,x,head+.031,1.298,.552)
      put('loftWinch',x,top-.831,.153,0,[1,1,1.31])
    }else{
      for(const s of sides)sash(body,trim,shifted(f,0,.316),{
        x:x+s*.741,width:.939,y:head+.274,h:1.097,id:h.lot*37+s,frame:cream
      })
    }
  }
  rod(body.wood,d.roof,p(x,top,.257),p(x,top,-join),.093,7)
}

export function roof(work:YardWork,h:Front,d:House){
  const {body}=work
  const {p,f,w}=slope(h)
  const {eave,rise,attic}=d
  if(h.lot===1)return wineRoof(work,h,d)
  const [a,b,c,z]=p
  const top=eave+rise
  const A=mix(a,z,.5),B=mix(b,c,.5)
  const ridge=along(A,B),run=dist(A,B)
  if(attic==='hip')pitched(body,p,eave,rise,d.roof,.233)
  else{
    // Every roof spans the skew quadrilateral of its own parcel. The
    // exposed triangles belong to the party wall of the taller house.
    for(const [l,r,lo,hi] of [[a,b,A,B],[c,z,B,A]] as const){
      const fw=along(l,r),L=dist(l,r)
      const sides=attic==='mansard'?[[0,0],[.312,.613],[1,1]]:[[0,0],[1,1]]
      const at=(s:number,t:number,y:number)=>{
        const start=s?fw.point(L,.293):fw.point(0,.293)
        return sky(mix(start,s?hi:lo,t),eave+rise*y)
      }
      for(let j=1;j<sides.length;j++){
        const [t,y]=sides[j-1],[u,v]=sides[j]
        const length=Math.hypot((u-t)*dist(l,lo),(v-y)*rise)
        body.roof.quad(d.roof,at(0,t,y),at(0,u,v),at(1,u,v),at(1,t,y),L/2.09,length/1.984)
        if(j>1)rod(body.iron,0x64594e,at(0,t,y),at(1,t,y),.077,7)
        for(const s of [0,1]){
          const lcap=at(s,t,y),rcap=at(s,u,v)
          body.stone.tri(0xb9a893,sky(s?hi:lo,eave),lcap,rcap)
          if(d===houses[h.lot]&&[3,6,9,12,16,18,23,27,32,33,273,277].includes(h.lot)){
            // Rendered party walls project through the covering on the
            // higher houses, with a narrow coping above the tile line.
            const up=([x,y,z]:V,a:number):V=>[x,y+a,z]
            beam(body.stone,0xcdbb97,up(lcap,.067),up(rcap,.067),.213,.307,0)
            beam(body.stone,0x806854,up(lcap,.267),up(rcap,.267),.284,.078,0)
          }else rod(body.wood,brown,lcap,rcap,.062)
        }
      }
      body.wood.box(brown,fw,L/2,eave-.041,.132,L,.115,.321)
      rod(body.iron,0x695d50,fw.pos(0,eave,.321),fw.pos(L,eave,.321),.078,7)
    }
    rod(body.wood,d.roof,sky(A,top),sky(B,top),.098,8)
    if([275,276,280,282].includes(h.lot))gardenGables(work,h,d)
    else if(attic==='gable')tallGable(work,h,d)
    if(h.lot===5)oldGable(work,h,d)
    if(h.lot===25)cornerRoof(work,h,d)
    if(h.lot===26)lambWindow(work,f,w,d)
    if(attic==='pediment'||attic==='mansard'&&h.lot!==22&&h.lot!==276)pediment(body,f,w*.5,eave,.296,w*.268,1.13,cream)
  }
  finishRoof(work,h,d,ridge,run,d===houses[h.lot])
}
