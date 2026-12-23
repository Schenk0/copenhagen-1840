import earcut from 'earcut'
import {beam} from '../timbers'
import {along,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {type Frelsers} from './fabric'
import {gallery} from './site'
import {decks,halfRoom,landing,loft,passage,runs,shaft,slope,transept,watchFloor,type Box,type Deck,type Run} from './landings'

const oak=0x875736,heart=0x65432d,iron=0x453731,paint=0x84402b,trim=0xa66443

function newel(w:Frelsers,g:Frame,u:number,n:number,y:number,dressed:boolean){
  const b=w.room.wood,c=dressed?paint:heart
  b.box(c,g,u,y+.409,n,.119,1.29,.119)
  if(dressed){
    const t=w.fittings.wood
    raised(t,trim,g,u,y+1.03,n-.08,.16,.098,.16,.014)
    turnings(t,heart,g,u,n,[
      [y+1.067,.049],[y+1.102,.037],[y+1.128,.074],[y+1.174,.062],[y+1.256,.006]
    ],8)
  }else b.box(oak,g,u,y+1.054,n,.144,.069,.15)
}

function slopeRail(w:Frelsers,r:Run,n:number){
  const {x,end,low,top,index}=r,dressed=index<5
  const b=w.room.wood,c=dressed?paint:heart
  for(const [h,width,depth,tone] of [
    [-.064,.108,.389,c],[.921,.091,.13,c],[.999,.106,.043,heart],
    [.204,.096,.089,c],[.582,.052,.095,c],
  ]){
    const a=shaft.pos(x,low+h,n),d=shaft.pos(end,top+h,n)
    beam(b,tone,a,d,width,depth)
  }
  const count=Math.floor(Math.abs(end-x)/(dressed?1.061:1.411))
  for(let j=0;j<=count;j++){
    const u=x+(end-x)*j/count,y=slope(r,u)
    if(!j||j===count)newel(w,shaft,u,n,y,dressed)
    else b.box(c,shaft,u,y+.491,n,.094,1.024,.091)
    for(const h of [-.07,.227,.601,.886])for(const s of sides){
      const p=shaft.pos(u,y+h,n+s*.064)
      rod(w.fittings.iron,iron,p,shaft.pos(u,y+h,n+s*.071),.019,5)
    }
  }
}

function flight(w:Frelsers,r:Run){
  const {x,mid,tread,south,north,low,rise,count,index}=r
  const b=w.room.wood,t=w.fittings.wood,boards=w.room.get('floorboards')
  const span=north-south
  const tones=[0xd1b091,0xf3d2a8,0xcead84,0xe5c09b]
  for(let i=0;i<count;i++){
    const y=low+rise*(i+.5),u=x+tread*(i+.5)
    const front=u-.555*tread,back=u+.526*tread
    const a=shaft.pos(front,y,south),d=shaft.pos(front,y,north)
    const q=shaft.pos(back,y,north),p=shaft.pos(back,y,south)
    const color=tones[(i*7+index*3)%tones.length]
    const uv=.119+(i%11)*.064
    boards.tri(color,a,p,q,[0,uv],[0,uv+.088],[span*.459,uv+.088])
    boards.tri(color,a,q,d,[0,uv],[span*.459,uv+.088],[span*.459,uv])
    const run=Math.abs(tread)
    b.box(i%3?oak:heart,shaft,u,y-.042,mid,run+.026,.079,span)
    if(index<5)b.box(0x714832,shaft,u-tread*.36,y-rise*.5-.036,mid,.037,rise+.047,span-.071)
    t.box(0xa27851,shaft,front,y-.021,mid,.025,.038,span-.084)
    for(const s of sides)w.fittings.iron.post(iron,shaft.point(u-tread*.212,mid+s*(span*.5-.139)),y-.012,y+.004,.013,.013,6)
  }
  for(const n of [south+.038,north-.038])slopeRail(w,r,n)
}

function fence(w:Frelsers,a:P,d:P,y:number){
  const length=Math.hypot(d[0]-a[0],d[1]-a[1])
  if(length<.076)return
  const g=along(shaft.point(...a),shaft.point(...d))
  const b=w.room.wood
  const count=Math.max(1,Math.ceil(length/1.49))
  for(let i=0;i<=count;i++)newel(w,g,i*length/count,0,y,y<loft)
  for(const h of [.129,.553,.973])b.box(h<.2?heart:oak,g,length*.5,y+h,0,length,.096,.105)
}

function ring([l,r,a,b]:Box,ap?:number):P[]{
  if(!ap)return [[l,a],[l,b],[r,b],[r,a]]
  const k=ap*Math.tan(Math.PI/8)
  return [[-ap,-k],[-ap,k],[-k,ap],[k,ap],[ap,k],[ap,-k],[k,-ap],[-k,-ap]]
}

function platform(w:Frelsers,d:Deck){
  const {y,box,well,apothem}=d
  const b=w.room.wood
  const p=ring(box,apothem)
  const q=well?ring(well):[]
  const v=p.concat(q),indices=earcut(v.flat(),well?[p.length]:[],2)
  const top=y===gallery?w.room.get('sheet'):w.room.get('floorboards')
  const at=(i:number,h:number)=>shaft.pos(v[i][0],h,v[i][1])
  const uv=(i:number):P=>[v[i][0]*.417,v[i][1]*.417]
  for(let i=0;i<indices.length;i+=3){
    const l=indices[i],r=indices[i+1],m=indices[i+2]
    top.tri(y===gallery?0x816344:0xe8c59d,at(l,y),at(r,y),at(m,y),uv(l),uv(r),uv(m))
    b.tri(oak,at(l,y-.116),at(r,y-.116),at(m,y-.116),uv(l),uv(r),uv(m))
  }
  for(const edge of [p,q])for(let i=0;i<edge.length;i++){
    const [x,n]=edge[i],[u,s]=edge[(i+1)%edge.length]
    const h=y-.132
    beam(b,heart,shaft.pos(x,h,n),shaft.pos(u,h,s),.112,.254)
  }
  if(well){
    const [l,r,s,n]=well
    fence(w,[l,s],[r,s],y)
    fence(w,[l,n],[r,n],y)
    const end=runs.find(f=>f.top===y)?.end
    const other=end===r?l:r
    fence(w,[other,s],[other,n],y)
  }else if(y!==loft && y!==landing){
    const [l,r,s,n]=box
    const outer=r>0?r:l
    const sides=y>=watchFloor
    if(sides || y>loft)fence(w,[l,n],[r,n],y)
    if(sides){
      fence(w,[l,s],[r,s],y)
      fence(w,[outer,s],[outer,n],y)
    }
  }
  // Support the boarded landings on oak joists. Splitting these beams
  // at the stairwell keeps the last step open on every return.
  const [l,r,s,n]=box
  const count=Math.ceil((r-l)/.926)
  for(let i=0;i<count;i++){
    const x=l+(r-l)*(i+.5)/count
    const radius=apothem?Math.SQRT2*apothem-Math.abs(x):99
    const a=Math.max(s,-radius),t=Math.min(n,radius)
    const spans=well&&x>well[0]-.127&&x<well[1]+.127?[[a,well[2]],[well[3],t]]:[[a,t]]
    for(const [c,f] of spans){
      if(f>c)b.box(heart,shaft,x,y-.223,(c+f)*.5,.139,.186,f-c)
    }
  }
}

function braces(w:Frelsers){
  const b=w.room.wood
  for(const {box:[l,r,s,n],y,well} of decks){
    if(well||y<=loft)continue
    for(const z of [s+.028,n-.028]){
      const x=l<0?l:r,end=l<0?r:l
      if(y>watchFloor){
        const post=x>0?2.667:-2.667
        const base=watchFloor,top=gallery-.324
        b.box(heart,shaft,post,(base+top)*.5,z,.164,top-base,.153)
      }
      beam(b,oak,shaft.pos(x,y-1.653,z),shaft.pos(x+(end-x)*.826,y-.251,z),.154,.167)
      b.box(heart,shaft,x,y-.96,z,.182,1.658,.185)
    }
  }
}

function undercroft(w:Frelsers){
  const {x,south,north,end,top}=runs[0]
  const b=w.room.wood
  b.box(0x58382a,shaft,(x+end)*.5,landing-.327,(north+south)*.5,end-x,.542,north-south)
  for(const s of sides){
    for(let i=0;i<19;i++){
      const u=x+(end-x)*(i+.5)/19,cap=slope(runs[0],u)-.111
      if(cap<=landing)continue
      b.box(i%3?0x633f2c:0x684431,shaft,u,(landing+cap)*.5,s>0?north:south,(end-x)/19-.005,cap-landing,.052)
    }
  }
  b.box(heart,shaft,(end+halfRoom)*.5,(top+landing)*.5-.212,-(passage+transept)*.5,halfRoom-end,top-landing,transept-passage)
}

export function joinery(w:Frelsers){
  for(const deck of decks)platform(w,deck)
  for(const r of runs)flight(w,r)
  braces(w)
  undercroft(w)
}
