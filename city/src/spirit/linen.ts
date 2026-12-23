import type {Group} from 'three'
import {resident} from '../crowd'
import {along,random,type Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {mould,pointed,sphere} from '../trinity/carving'
import {Chapel,brass,cream,cutArch,gable,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {leaf} from '../latin/openings'
import {ashlar,drab,oil,shadow} from './lights'
import {pt,tau} from './site'
import {booths} from './yardPlan'

const spring=1.992,r=.938,top=3.149
const stock=[0xe9dfca,0xd7b785,0x964e38,0xcab691,0x5b7772,0xe7dcb6,0xb88559,0x5e4936,0xf1dfc8,0x4b5260,0x9c5e40]
const paint=[0x4a5142,0x786952,0x464b45,0x5d6863,0x5a402f,0x5f6552,0x82755a]
const folded=0x59402d

// A single long tiled ridge. The little temples drawn by Lund are
// individual shop fronts projecting up in front of this roof.
function shell(w:Chapel,{f,a,b}:typeof booths[number]){
  const {body,trim}=w
  const p=f.pos,len=b-a,x=(a+b)*.5
  const back=along(f.point(b,-2.698),f.point(a,-2.698))
  body.get('render').box(shadow,f,x,1.572,-2.551,len+.019,3.239,.261)
  wall(body.get('render'),drab,back,0,len,.211,top,0)
  body.stone.box(0x95836e,back,len*.5,.111,.008,len,.363,.16)
  body.stone.box(ashlar,back,len*.5,top-.153,.038,len,.17,.154)
  body.get('render').box(shadow,f,x,top+.033,-1.348,len,.195,2.68)
  for(const u of [a,b]){
    body.get('render').box(drab,f,u,1.566,-1.349,.137,3.236,2.707)
    body.get('render').tri(drab,p(u,top,0),p(u,4.217,-1.394),p(u,top,-2.7))
  }
  for(const n of [.129,-2.873]){
    const ridge=-1.349
    body.roof.quad(0x83533e,p(a-.117,top,n),p(a-.117,4.23,ridge),p(b+.117,4.23,ridge),p(b+.117,top,n),len*.267,.52)
    body.wood.box(folded,f,x,top-.038,n,len+.236,.158,.15)
    rod(trim.iron,0x4b4b42,p(a,top-.065,n+.082),p(b,top-.065,n+.082),.058,7)
  }
  rod(trim.stone,0x9f6647,p(a-.083,4.243,-1.349),p(b+.11,4.243,-1.349),.078,7)
}

function front(w:Chapel,f:Frame,width:number,mark:string,c:number){
  const {body,trim,fine}=w,head=pointed(f,0,spring,r,r)
  const half=width*.5
  cutArch(body.get('render'),oil,f,0,.052,r,spring,top,0,-.377,14)
  mould(trim.stone,drab,head,[[0,-.049],[0,.057],[.035,.068],[.059,.028],[.112,.031],[.157,-.024]],14)
  for(const s of sides){
    const u=s*(half+r)*.5
    body.get('render').box(oil,f,u,1.523,-.186,half-r,3.274,.373)
    body.wood.box(c,f,s*(r-.031),1.032,-.261,.081,2.014,.133)
    body.stone.box(ashlar,f,u,.157,-.057,half-r-.021,.373,.339)
    trim.stone.box(cream,f,s*(r+.099),spring,.032,.272,.115,.231)
    trim.stone.box(ashlar,f,s*(r+.116),spring-.084,.011,.233,.083,.176)
    trim.stone.box(drab,f,s*(r+.076),1.123,.013,.141,1.633,.131)
    trim.wood.box(c,f,s*(half-.047),1.535,-1.327,.071,3.171,2.42)
  }
  body.stone.box(ashlar,f,0,.044,-.069,width-.027,.136,.468)
  body.stone.box(drab,f,0,top-.022,.033,width-.033,.197,.177)
  gable(body,f,0,top+.017,.181,half-.16,.586,0xe0cba9,.553)
  body.wood.box(folded,f,0,top+.239,.196,.411,.212,.049)
  lettering(trim.iron,cream,f,0,top+.172,.236,mark,.144,.339)
  const p=f.pos
  for(const s of sides){
    const i=s*(half-.189)
    trim.stone.box(ashlar,f,i,top-.119,.131,.149,.213,.233)
    trim.stone.box(cream,f,i,top-.153,.176,.151,.087,.211)
    sphere(fine.iron,brass,f,s*.174,top+.237,.225,.011,5)
  }
  // These fanlights are separated from the hinged counter below.
  const bow=pointed(f,0,spring,r-.008,r-.008)
  const pivot=p(0,spring,-.248)
  for(let i=0;i<16;i++){
    const a=bow(i/8-1,0,-.248),b=bow((i+1)/8-1,0,-.248)
    body.get('crownGlass').tri(0x88816c,pivot,a,b)
    if(i>0&&i%2===0)rod(trim.wood,c,pivot,a,.019,5)
  }
  mould(trim.wood,c,bow,[[-.073,-.314],[-.073,-.174],[.01,-.174]],14)
  mould(trim.wood,c,pointed(f,0,spring,.317,.317),[[0,-.214],[.035,-.214]],12)
  body.wood.box(c,f,0,spring,-.235,r*2,.104,.138)
}

function folds(w:Chapel,f:Frame,u:number,n:number,h:number,size:number,count:number,seed:number){
  const rng=random(seed)
  for(let i=0;i<count;i++){
    const c=stock[(seed+i*3)%stock.length]
    const x=u+(rng()-.5)*.068
    const l=size*(.868+rng()*.213)
    const y=h+.03+i*.059
    w.trim.wood.box(c,f,x,y,n,l,.058,.369)
    rod(w.fine.stone,c,f.pos(x-l*.5,y,n+.177),f.pos(x+l*.5,y,n+.177),.03,7)
  }
}

function roll(w:Chapel,t:MarketCloth,f:Frame,x:number,n:number,h:number,length:number,id:number){
  const r=.073+.014*(id%4)
  const field=stock[id%stock.length],trim=id%3===0?0xcbbd8c:0x594438
  const start=n-length*.5
  rod(w.trim.wood,field,f.pos(x,h,start),f.pos(x,h,n+length*.5),r*.948,12)
  t.patch(4,14,length,{field,trim,braid:0},(u,v)=>({
    p:f.pos(x+r*Math.sin(tau*v),h+r*Math.cos(tau*v),start+u*length),
    grain:[u*length,v*tau*r],slack:0,hem:1,
  }))
  rod(w.fine.wood,folded,f.pos(x,h,n+length*.5-.053),f.pos(x,h,n+length*.5+.013),.023)
}

const closed=[3,7,10,14,16,24]
const shades=new Map([[2,24],[6,14],[12,21],[15,26],[18,10],[21,0],[25,18]])
const keepers=new Map([[2,8],[6,9],[11,24],[15,6],[18,10],[21,23],[23,9],[25,24]])
const buyers=new Map([[2,2],[6,10],[11,3],[18,5],[21,8],[25,10]])

function display(w:Chapel,t:MarketCloth,f:Frame,i:number,c:number){
  const {body,trim,fine}=w,shade=shades.get(i),keeper=keepers.get(i)
  if(closed.includes(i)){
    for(const s of sides){
      leaf(w,f,s*.454,-.287,.092,.872,1.868,c,2)
      sphere(trim.iron,brass,f,s*.099,1.084,-.116,.046,8)
    }
    trim.iron.box(iron,f,0,1.083,-.097,.36,.043,.033)
    return
  }
  if(shade!==undefined)t.awning(body.wood,trim.iron,f,.028,2.041,2.644,shade)
  const rng=random(i+1729)
  body.wood.box(0x352419,f,0,1.078,-2.322,2.394,2.419,.138)
  for(let j=0;j<3;j++){
    const h=.878+.441*j
    trim.wood.box(0x734725,f,0,h,-2.061,2.293,.068,.524)
    for(let k=-1;k<=1;k++)folds(w,f,k*.733,-2.047,h+.031,.556,2+Math.floor(rng()*4),i+13*k+113+4*j)
  }
  const height=.831+rng()*.126
  body.wood.box(c,f,0,height*.5,-.231,1.812,height,.143)
  for(let j=-1;j<=1;j++){
    const x=j*.584
    raised(trim.wood,c,f,x,height*.5+.056,-.158,.514,height-.211,.057,.043)
    for(const s of sides)fine.iron.box(0x352d23,f,x+s*.142,height-.119,-.092,.157,.041,.033)
  }
  body.wood.box(folded,f,0,height,-.163,1.923,.096,.597)
  trim.wood.box(0x866344,f,0,height-.032,.125,1.961,.059,.067)
  const side=i%2?-1:1
  const pos=f.pos
  const base=height+.049
  if(i%3!==1){
    t.throw(f,.297*side,base+.011,-.102,.479+rng()*.363,.319+rng()*.327,3+i%6)
    folds(w,f,-.491*side,-.163,base,.434,2+i%4,i*3)
  }else{
    for(let j=0;j<4;j++)roll(w,t,f,side*(.66-j*.224),-.145,base+.091,.504+i*.003,i*4+j)
    folds(w,f,-.491*side,-.123,base,.486,4+(i%3),i*5)
  }
  const at=keeper!==undefined?-.774:-.631
  rod(trim.iron,iron,pos(-.958,1.951,at),pos(.958,1.951,at),.023,6)
  const count=keeper===undefined?2+i%2:1
  for(let k=0;k<count;k++){
    const x=side*(.698-.512*k)
    t.hanging(f,x,1.944,at,.411+rng()*.114,.634+rng()*.672,i+k)
  }
  if(keeper!==undefined){
    const p=f.point(-side*.177,-.851),a=f.point(side*.146,.857)
    const buyer=buyers.get(i)
    resident(p,Math.atan2(a[0]-p[0],a[1]-p[1]),keeper,buyer===undefined?'tend':'talk',.066)
    if(buyer!==undefined)resident(a,Math.atan2(p[0]-a[0],p[1]-a[1])+.114,buyer,'browse')
    if(i===21)resident(f.point(.739,1.043),Math.atan2(p[0]-a[0],p[1]-a[1])-.563,19,'greet')
  }
}

export function linenShops(parent:Group){
  const w=new Chapel(),t=new MarketCloth()
  for(const [index,bay] of booths.entries()){
    const {f,a,b}=bay,count=index===0?20:7,width=(b-a)/count
    shell(w,bay)
    for(let j=0;j<count;j++){
      const g=shifted(f,a+width*(j+.5),0)
      const mark=index===0?String(20-j):'ABCDEFG'[j]
      const i=index*20+j
      const c=paint[(i*3+j%3)%paint.length]
      front(w,g,width,mark,c)
      display(w,t,g,i,c)
    }
  }
  t.mesh(w.trim.group)
  const centre=pt(67.714,14.671)
  w.body.finish(parent,'Lærredsboderne',centre,158)
  w.trim.finish(parent,'Lærredsboderne · linned',centre,86)
  w.fine.finish(parent,'Lærredsboderne · stoffer',centre,65)
}
