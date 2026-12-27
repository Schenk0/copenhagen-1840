import {type Batch,clamp,frame,type V} from '../geometry'
import {waterline} from '../landing'
import {MarketCloth} from '../marketCloth'
import {Work,sides} from '../mason'
import {rod} from '../moulding'
import {Docks} from '../timbers'
import type {YardWork} from '../wing'
import {fleet} from './fleet'
import {length,sheer} from './gangway'
import {rig} from './standingRig'

const tar=0x262321,coal=0x181916,oak=0x865937,iron=0x383531,brass=0xb58646
const wash=[0xd4b885,0xc0ad89,0xbda577,0xe2cca1,0xc6a270]
const hullPaint=[0x302b28,0x35312d,0x393631,0x2a2926,0x272623]

// The channel chart and all five hulls share centres and headings. Model the
// smaller frigates with a single battery, still using the same body plan.
function station(id:number,{body,trim}:YardWork){
  const [x,z,k,dx]=fleet[id]
  const f=frame([x,z],dx,Math.sqrt(1-dx*dx))
  const p=(u:number,h:number,n:number)=>f.pos((u-length*.5)*k,waterline+h*k,n*k)
  const offset=([x,y,z]:V,u:number,h:number,n:number):V=>
    [x+k*(f.dx*u+f.dz*n),y+k*h,z+k*(f.dz*u-f.dx*n)]
  const box=(b:Batch,c:number,u:number,h:number,n:number,w:number,r:number,d:number)=>
    b.box(c,f,(u-length*.5)*k,waterline+h*k,n*k,w*k,r*k,d*k)
  const double=id%2===0
  const bare=id===1||id===2
  const deck=double?5.86:4.49
  const cap=deck+.625,black=hullPaint[id],buff=wash[id]
  const bottom=double?1.39:2.41,upper=double?3.62:2.41
  const spacing=3.47,firstGun=5.22+(double?1.62:.731)
  // Each strake starts at the given height. Use the same seams at the
  // stem and transom so they meet the curved sides at every station.
  const stripe=(h:number)=>[[h,buff-0x0d0e0c],[h+.231,buff],[h+1.136,buff-0x070806],[h+1.344,black]]
  const rows=[
    [-2.26,0x594335],[-.064,0x211d16],[.159,0x67472c],[.316,black],
    ...(double?stripe(bottom):[]),...stripe(upper),
    [deck-.082,tar],[deck,black],[cap,oak]
  ]
  const lift=(u:number)=>.81*(1-u/length)**6+.92*(u/length)**6
  // At the water the stem rakes back and the quarters run in to the
  // sternpost. Above the main wale the topsides tumble back towards the deck.
  const section=(u:number,h:number)=>{
    const t=u/length
    const under=clamp(1-h/2.39,0,1.22)
    const high=clamp((h-2)/(deck-2),0,1.21)
    const rake=2.126*(1-t)**9*(1-h/(deck+1))-t**8*(.92+1.6*under**2)
    const bow=clamp(1-12*t,0,1)
    const beam=sheer(u)+bow*(.196+.875*(1-bow))
    const width=beam*(1-.093*high**2-.045*under**2-.58*t**13*under**2)
    return [u+rake,h+lift(u)*clamp(h/1.26,0,1),Math.max(.203,width)] as const
  }
  const edge=(u:number,h:number,side:number,out=0)=>{
    const [x,y,n]=section(u,h)
    return p(x,y,side*(n+out))
  }
  const fine=new Work()
  return {id,k,p,offset,box,edge,section,deck,cap,lift,double,bare,body,trim,fine,black,buff,bottom,upper,rows,firstGun,spacing}
}

export type Warship=ReturnType<typeof station>

function broadside(v:Warship,planks:Batch){
  const {body,trim,deck,cap,double,edge,bottom,upper,rows}=v
  const ports=new Map<number,{y:number;closed:boolean}>()
  for(let i=0;i<14;i++){
    const start=i*v.spacing-.56
    if(double)ports.set(5.22+start,{y:bottom+.231,closed:v.bare||i!==2&&i!==13})
    ports.set(v.firstGun+start,{y:upper+.231,closed:v.bare||i===0||i===13})
  }
  const cuts=[0,.642,1.455,2.95,3.951,...[...ports.keys()].flatMap(x=>[x,x+1.12]),53.72,55.41,length]
  const b=body.wood
  const boards=body.get('floorboards')
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],d=cuts[i]
    const port=ports.get(a)
    const width=(d-a)*.201
    // Put the seams of the scanned boards fore-and-aft rather than
    // restarting a vertical grain on every plank and every gunport.
    for(const s of sides){
      const at=(u:number,h:number,n=0)=>edge(u,h,s,n)
      for(let j=1;j<rows.length;j++){
        const [h,c]=rows[j-1],y=rows[j][0]
        if(port?.y===h){
          batteryPort(v,s,a+.56,h,port.closed)
          continue
        }
        const u=h*.39,t=y*.39,l=a*.243,r=d*.243
        planks.tri(c,at(a,h),at(a,y),at(d,y),[u,l],[t,l],[t,r])
        planks.tri(c,at(a,h),at(d,y),at(d,h),[u,l],[t,r],[u,r])
      }
      b.quad(oak,at(a,cap),at(d,cap),at(d,cap,-.174),at(a,cap,-.174),width,.12)
      trim.wood.quad(0x653c2d,at(a,deck),at(d,deck),at(d,cap,-.174),at(a,cap,-.174),width,.36)
    }
    const top=(u:number,direction:number)=>edge(u,deck,direction)
    boards.quad(0xceb08d,top(a,-1),top(d,-1),top(d,1),top(a,1),width,2.7)
  }
  for(const s of sides){
    // Wale, sheer moulding and a fine ochre fillet below the caprail.
    for(const [h,depth,tall,c] of [[bottom-.206,.088,.177,tar],[upper+1.34,.097,.192,tar],[cap-.149,.073,.08,brass]]){
      for(let i=0;i<28;i++){
        const a=i*length/28,d=(i+1)*length/28
        const at=(u:number,y:number,n:number)=>edge(u,h+y,s,n)
        const m=trim.wood
        m.quad(c,at(a,0,depth),at(a,tall,depth),at(d,tall,depth),at(d,0,depth),.166,.81)
        m.quad(c,at(a,tall,depth),at(a,tall,-.043),at(d,tall,-.043),at(d,tall,depth))
        if(c===tar)m.quad(tar,at(a,0,depth),at(a,0,-.043),at(d,0,-.043),at(d,0,depth))
      }
    }
  }
}

function batteryPort(v:Warship,side:number,u:number,h:number,closed:boolean){
  const at=(x:number,y:number,d:number)=>v.edge(u+x,h+y,side,d)
  const b=v.body.wood,w=v.fine.wood
  const inset=closed?-.09:-.411
  const corners=(d:number)=>[at(-.56,0,d),at(-.56,.905,d),at(.56,.905,d),at(.56,0,d)] as const
  const front=corners(0),back=corners(inset)
  b.quad(closed?0x493a2b:0x100f0e,...back)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    b.quad(i===3?oak:0x53372a,front[i],front[j],back[j],back[i])
  }
  // The lifted lid shades a real recess. Fit a dark cast muzzle to the
  // open battery ports on vessels being equipped.
  if(!closed){
    const hinge=(x:number)=>at(x,.907,.037)
    const run=v.double?.813:.512, rise=v.double?1.349:1.643
    const tip=(x:number)=>at(x,rise,run)
    const lip=(x:number)=>at(x,rise+.071,run-.044)
    v.trim.wood.quad(0x633f32,hinge(-.56),hinge(.56),tip(.56),tip(-.56))
    w.quad(v.black,tip(-.56),tip(.56),lip(.56),lip(-.56))
    w.quad(v.black,hinge(-.56),hinge(.56),lip(.56),lip(-.56))
    for(const x of [-.56,.56])w.tri(tar,hinge(x),lip(x),tip(x))
    const y=.44,muzzle=v.double?.279:.222
    rod(v.trim.iron,iron,at(0,y,-.395),at(0,y,muzzle-.022),.15*v.k,8)
    rod(v.fine.iron,iron,at(0,y,muzzle-.097),at(0,y,muzzle),.172*v.k,8)
    const centre=at(0,y,muzzle+.002)
    const rim=(i:number,r:number)=>v.offset(centre,r*Math.sin(i*Math.PI/4),r*Math.cos(i*Math.PI/4),0)
    for(let i=0;i<8;i++){
      v.fine.iron.quad(0x544d42,rim(i,.168),rim(i+1,.168),rim(i+1,.099),rim(i,.099))
      w.tri(0x0d0e0e,centre,rim(i,.099),rim(i+1,.099))
    }
  }
  for(const x of [-.35,.35]){
    if(closed)v.fine.iron.quad(iron,at(x-.038,.269,-.059),at(x+.038,.269,-.059),at(x+.038,.92,-.059),at(x-.038,.92,-.059))
    rod(v.fine.iron,tar,at(x-.103,.937,.039),at(x+.103,.937,.039),.037*v.k,4)
  }
}

type Panel=(u:number,h:number,out:number)=>V

// A curved bank of glazed lights, framed in ochre. The same joinery
// continues round the corners on the projecting quarter galleries.
function windows(v:Warship,face:Panel,base:number,count:number){
  const w=v.trim.wood,f=v.fine.wood
  const sill=base-.115,lintel=base+1.122
  for(let i=0;i<count;i++){
    const at=(x:number,y:number,d:number)=>face(2*(i+x)/count-1,y,d)
    const panel=(b:Batch,c:number,x:number,x1:number,y:number,h:number,d:number)=>
      b.quad(c,at(x,y,d),at(x,y+h,d),at(x1,y+h,d),at(x1,y,d))
    panel(w,brass,0,1,sill,lintel-sill,.052)
    panel(v.trim.iron,i%3===0?0x354549:0x263336,.114,.886,base,1,.08)
    for(const y of [sill,lintel-.012]){
      panel(w,v.buff,0,1,y,.083,.167)
      for(const h of [y,y+.083])w.quad(0x714825,at(0,h,.046),at(0,h,.167),at(1,h,.167),at(1,h,.046))
    }
    for(const y of [.317,.653])panel(f,v.buff,.097,.903,base+y,.036,.113)
    panel(f,v.buff,.481,.519,base,1,.117)
    for(const x of [.085,.915])panel(f,0x684528,x-.018,x+.018,base-.043,1.083,.112)
  }
}

function transom(v:Warship,planks:Batch){
  const {p,body,trim,fine,k,double,deck}=v
  const end:Panel=(t,h,out)=>{
    const [u,y,n]=v.section(length,h)
    const arch=1-t*t
    return p(u+.424*arch+out,y+.189*arch,t*n)
  }
  const {cap,rows}=v
  const aft=body.wood
  for(let i=0;i<8;i++){
    const l=i*.25-1,r=l+.25
    for(let j=1;j<rows.length;j++){
      const lo=rows[j-1][0],hi=rows[j][0]
      const c=lo<0?0x352a21:v.black
      const a=lo*.39,b=hi*.39,u=l*1.22,t=r*1.22
      planks.tri(c,end(l,lo,0),end(l,hi,0),end(r,hi,0),[a,u],[b,u],[b,t])
      planks.tri(c,end(l,lo,0),end(r,hi,0),end(r,lo,0),[a,u],[b,t],[a,t])
    }
    // Return the taffrail to the deck, closing the arch above the sternpost.
    const inner=(x:number)=>end(x,cap,-.211)
    const rail=(x:number)=>end(x,deck,-.454*(1-x*x)-.024)
    trim.wood.quad(oak,end(l,cap,0),end(r,cap,0),inner(r),inner(l))
    trim.wood.quad(0x5c362a,inner(l),inner(r),rail(r),rail(l))
    trim.wood.quad(brass,end(l,cap-.163,.035),end(l,cap-.087,.035),end(r,cap-.087,.035),end(r,cap-.163,.035))
  }
  v.box(aft,tar,55.519,.346,0,1.611,3.93,.469)
  for(const h of [.31,1.213])v.box(trim.iron,iron,55.521,h,0,1.661,.141,.49)
  const base=double?3.758:2.536
  windows(v,end,base,double?9:7)
  if(double)windows(v,end,1.618,9)
  for(const s of sides){
    const quarter:Panel=(t,h,d)=>v.edge(54.772+1.915*t,h,s,d+.116+.164*(1-t*t))
    windows(v,quarter,base,3)
    const bottom=base-.104
    for(let i=0;i<3;i++){
      const a=i*2/3-1,d=(i+1)*2/3-1
      trim.wood.quad(0x674529,quarter(a,bottom,.094),quarter(d,bottom,.094),quarter(d,bottom-.588,-.337),quarter(a,bottom-.588,-.337))
      trim.wood.quad(v.black,quarter(a,base+1.124,.124),quarter(d,base+1.124,.124),
        quarter(d,base+1.431,-.329),quarter(a,base+1.431,-.329))
    }
    for(const t of sides){
      trim.wood.quad(oak,quarter(t,bottom,.094),quarter(t,base+1.193,.094),
        quarter(t,base+1.4,-.234),quarter(t,bottom-.514,-.278))
    }
    // Pairs of gilt rising scrolls either side of the central sunburst.
    const curl=(t:number)=>end(s*(.087+t*.851),cap-.591-.285*Math.sin(t*Math.PI)+.144*t,.087)
    for(let i=0;i<8;i++)rod(fine.wood,brass,curl(i/8),curl((i+1)/8),.049*k,4)
  }
  const centre=end(0,cap-.67,.304)
  const ray=(i:number)=>{
    const a=i*Math.PI/12,r=i%2?.279:.542
    return end(.232*r*Math.cos(a),cap-.67+r*Math.sin(a),.154)
  }
  for(let i=0;i<24;i++)fine.wood.tri(i%2?0xa16d35:0xcfa45a,centre,ray(i),ray(i+1))
}

function anchor(v:Warship,s:number){
  const {p,box,trim,fine,k}=v
  const h=v.deck+.517
  // Cat the heavy anchor by its ring. Its iron shank lies obliquely
  // across the bow above the water, with a timber stock at the head.
  box(trim.wood,tar,6.34,h,s*5.214,.38,.42,3.396)
  box(fine.iron,brass,6.34,h,s*6.791,.412,.436,.148)
  const eye=(a:number)=>p(6.34+.238*Math.cos(a),h-.978+.238*Math.sin(a),s*6.501)
  for(let i=0;i<8;i++)rod(fine.iron,iron,eye(i*Math.PI/4),eye((i+1)*Math.PI/4),.065*k,6)
  for(const d of sides){
    rod(trim.wood,0x765633,p(6.34+.086*d,h,6.515*s),eye(1.57+d*.528),.054*k,4)
  }
  const point=(u:number,y:number,n=0)=>p(6.34+2.581*u+.875*y,h-1.153-2.316*u+.686*y,s*(6.501+n))
  rod(trim.iron,coal,point(0,0),point(1.04,0),.146*k)
  rod(trim.wood,oak,point(.113,-1.318,-.805),point(.113,1.318,.805),.192*k,5)
  for(const d of sides){
    rod(fine.iron,iron,point(.113,d*.961,d*.585),point(.113,d*1.055,d*.645),.214*k,5)
    rod(trim.iron,coal,point(1,0),point(.936,d*.543),.146*k,5)
    rod(trim.iron,iron,point(.936,d*.543),point(.692,d*1.102),.113*k,5)
    const tip=point(.522,d*1.149)
    for(const n of sides){
      trim.iron.tri(iron,point(.754,d*.824,n*.21),point(.761,d*1.301,n*.151),tip)
      trim.iron.tri(coal,point(.739,d*1.057),point(.754,d*.824,n*.21),tip)
    }
  }
  rod(trim.wood,0x614831,point(.938,0),v.edge(9.482,v.deck+.586,s),.067*k,4)
}

function bow(v:Warship){
  const {deck,edge,body,trim,fine,p,k}=v
  const rise=v.double?0:.641
  for(let i=1;i<v.rows.length;i++){
    const a=v.rows[i-1][0],b=v.rows[i][0]
    body.wood.quad(tar,edge(0,a,-1),edge(0,b,-1),edge(0,b,1),edge(0,a,1))
  }
  for(const s of sides){
    const nose=(t:number)=>p(1.452-3.065*t,deck-.154+(1.944+rise)*t,s*.16)
    body.wood.quad(tar,nose(.348),nose(1),edge(.962,deck+.221,s),edge(0,deck-2.062,s))
    const head=(t:number,h:number)=>p(-1.053-.463*h+(6.572+.463*h)*t,
      deck+1.204+h*.541+rise*(1-t)-1.851*Math.sin(t*2.381),s*(.164+3.516*t))
    for(let j=0;j<7;j++){
      for(const h of [0,1])rod(trim.wood,h?brass:tar,head(j/7,h),head((j+1)/7,h),.108*k,6)
      if(j%2)rod(fine.wood,oak,head(j/7,0),head(j/7,1),.064*k,4)
    }
    const hawse=(a:number,r:number)=>edge(3.022+r*Math.cos(a),deck-2.521+r*Math.sin(a),s,.18)
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5,b=a+Math.PI/5
      fine.iron.tri(coal,hawse(0,0),hawse(a,.19),hawse(b,.19))
      fine.iron.quad(iron,hawse(a,.19),hawse(b,.19),hawse(b,.304),hawse(a,.304))
    }
    if(!v.bare)anchor(v,s)
  }
  rod(body.wood,tar,p(1.452,deck-.154,0),p(-1.613,deck+1.79+rise,0),.243*k,7)
  rod(trim.wood,brass,p(-1.308,deck+1.391+rise,0),p(-1.753,deck+1.894+rise,0),.276*k,6)
  // Keep the cable within the bow's footprint on the boatman's chart.
  const side=v.id%2===0?1:-1
  const line=edge(3.022,deck-2.521,side,.187)
  const bend=p(2.248,1.35,3.226*side)
  rod(trim.wood,tar,line,bend,.087*k)
  rod(trim.wood,tar,bend,p(.481,-.761,3.728*side),.087*k)
}

function deckFittings(v:Warship){
  const {p,box,edge,deck,lift,trim,fine,k}=v
  for(const s of sides){
    // Boarding steps occupy the gap between two staggered gunports.
    const u=25.115
    for(let i=0;i<Math.floor(deck/.316);i++){
      const y=.446+.316*i
      const at=(x:number,h:number,n:number)=>edge(u+x,y+h,s,n)
      fine.wood.quad(oak,at(-.306,0,.159),at(.306,0,.159),at(.306,.086,.159),at(-.306,.086,.159))
      fine.wood.quad(0xad8151,at(-.306,.086,.159),at(.306,.086,.159),at(.306,.086,-.073),at(-.306,.086,-.073))
    }
    for(const x of [u-.322,u+.322]){
      const lead=edge(x,2.51,s,.121)
      rod(fine.wood,0x87623c,edge(x,.485,s,.117),lead,.038*k,4)
      rod(fine.wood,0x87623c,lead,edge(x,deck+.642,s),.038*k,4)
    }
    for(const [start,count] of [[5,7],[34,10]]){
      const rail=(i:number,h:number)=>edge(start+i*2.091,deck+h,s,-.064)
      for(let i=0;i<=count;i++){
        rod(trim.wood,tar,rail(i,.602),rail(i,1.128),.065*k,4)
        if(i>0)rod(trim.wood,oak,rail(i-1,1.128),rail(i,1.128),.081*k,5)
      }
    }
  }
  for(const u of [8.14,36.57,50.333]){
    const y=deck+lift(u)
    box(trim.wood,0x61422c,u,y+.162,0,3.737,.482,3.127)
    box(trim.wood,tar,u,y+.456,0,3.389,.122,2.857)
    for(let i=-5;i<=5;i++)box(fine.wood,oak,u+.297*i,y+.521,0,.132,.065,2.894)
  }
  // An upturned ship's boat on chocks amidships, or a peaked timber
  // shelter on a vessel laid up without her upper spars.
  const y=deck+.51
  for(const u of [17.12,22.86])box(trim.wood,tar,u,y-.266,0,.388,.664,3.646)
  if(v.bare){
    const l=15.6,r=24.6
    box(trim.wood,0x5d4131,20.1,y+.172,0,8.984,1.313,4.267)
    for(const s of sides){
      trim.wood.quad(0x714637,p(l,y+.74,s*2.383),p(l,y+1.548,0),p(r,y+1.548,0),p(r,y+.74,s*2.383),.738,2.376)
      const u=s===1?l:r
      trim.wood.tri(oak,p(u,y+.811,-2.131),p(u,y+1.538,0),p(u,y+.811,2.131))
    }
  }else{
    for(const s of sides){
      const boat=(i:number,h:number)=>{
        const t=i*.2-1,w=1.521*(1-.91*t*t)
        return p(20+4.976*t,y-.072+.249*t*t+h*.921,s*w*(1-.669*h*h))
      }
      for(let i=0;i<10;i++){
        const keel=(j:number)=>p(20+4.976*(j*.2-1),y+.926+.249*(j*.2-1)**2,0)
        trim.wood.quad(0xb78b53,boat(i,0),boat(i,1),boat(i+1,1),boat(i+1,0))
        trim.wood.quad(0x986135,boat(i,1),keel(i),keel(i+1),boat(i+1,1))
        rod(trim.wood,tar,boat(i,0),boat(i+1,0),.074*k,4)
      }
    }
    box(trim.wood,0x68442d,20,y+.954,0,9.349,.148,.156)
  }
  const capstan=(r:number,h:number,top:number,c:number)=>{
    const [x,a,z]=p(32,deck+h,0)
    trim.wood.post(c,[x,z],a,a+(top-h)*k,r*k,r*k,8)
  }
  capstan(.393,0,1.204,0x884735)
  capstan(.606,1.136,1.348,tar)
}

export function anchorage(w:YardWork){
  const flags=new MarketCloth(),hulls=new Docks()
  for(const [id,[x,z,k]] of fleet.entries()){
    const v=station(id,w)
    broadside(v,hulls.pine)
    transom(v,hulls.pine)
    bow(v)
    deckFittings(v)
    rig(v,flags)
    v.fine.finish(w.trim.group,'Flaadens Leie · '+(id+1),[x,z],k*141)
  }
  hulls.finish(w.body.group)
  flags.mesh(w.body.group)
}
