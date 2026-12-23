import {type P} from '../geometry'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings,sphere} from '../trinity/carving'
import {type Tower,sides} from './masonry'
import {axis,balcony,loft,roof,watch} from './site'
import {type Box,bells,gear,highTank,tank,tiers} from './stair'

const bronze=0x9b7748, brass=0xcb9e53, iron=0x423e38, oak=0x805536, pine=0x9e7547
const tau=2*Math.PI
const p=axis.pos

function bell(w:Tower,x:number,n:number,y:number,r:number){
  const b=w.room.iron
  const shoulder:P[]=[
    [1.476,0],[1.466,.384],[1.392,.515],[1.311,.548],[1.257,.544],[1.244,.529],
    [1.214,.549],[.819,.601],[.616,.651],[.443,.72],[.271,.836],[.206,.874],
    [.195,.903],[.142,.907],[.084,.995],[0,1.015],[-.016,.9],[.193,.767],
    [.46,.62],[.77,.514],[1.227,.438],[1.313,.291],[1.329,0],
  ]
  turnings(b,bronze,axis,x,n,shoulder.map(([h,a])=>[y+r*h,r*a]),36)
  for(const [h,a] of [[.132,.93],[.242,.886],[1.002,.594],[1.069,.583],[1.306,.564]]){
    turnings(w.fittings.iron,brass,axis,x,n,[[y+r*(h-.018),r*(a-.026)],[y+r*h,r*a],[y+r*(h+.018),r*(a-.026)]],36)
  }
  rod(b,iron,p(x,y+1.385*r,n),p(x+.028*r,y-.284*r,n),.047*r)
  sphere(b,iron,axis,x,y+.079*r,n,.141*r,12)
  for(const s of [-1,0,1]){
    const height=y+1.437*r,mid=n+s*r*.186
    const at=(i:number)=>p(x+r*.16*Math.cos(i*.314),height+r*.294*Math.sin(i*.314),mid)
    for(let i=0;i<10;i++)rod(b,bronze,at(i),at(i+1),.052*r)
  }
}

// Gamst's large bell struck the hours and rang at noon. A separate
// smaller bell marked the quarters. The framing follows Schmidt's section.
function frame(w:Tower){
  const [l,r,s,n]=bells,x=(l+r)*.5,v=(s+n)*.5
  const y=loft
  const a=w.room.wood,b=w.room.iron
  for(const side of sides){
    const u=x+side*1.152
    beam(a,oak,p(u,y+.19,s),p(u,y+.19,n),.313,.35)
    beam(a,oak,p(u,y,v),p(u,y+3.474,v),.282,.286,.018,axis)
    for(const z of [s+.182,n-.182]){
      beam(a,oak,p(u,y+.28,z),p(u,y+3.272,v),.217,.228)
      b.box(iron,axis,u,y+.233,z,.325,.282,.088)
    }
    for(const h of [.496,1.685,2.798]){
      a.box(pine,axis,u,y+h,v,.311,.111,1.217)
      rod(b,iron,p(u-.187,y+h,v),p(u+.187,y+h,v),.039,6)
    }
    a.box(oak,axis,x,y+.29,v+side*.814,r-l,.244,.268)
  }
  a.box(oak,axis,x,y+3.637,v,r-l,.343,.332)
  rod(b,iron,p(l,y+3.243,v),p(r,y+3.243,v),.079,10)
  a.box(pine,axis,x-.166,y+3.244,v,1.914,.286,.222)
  for(const u of [x-.996,x-.414,x-.213,x+.581,x+1.181])b.box(iron,axis,u,y+3.236,v,.083,.366,.284)
  bell(w,x-.324,v,y+2.056,.752)
  bell(w,x+.712,v,y+2.521,.392)
  const lever=x-.979
  beam(a,pine,p(lever,y+3.201,v-.076),p(lever,y+3.493,n+.197),.11,.141)
  rod(a,0x927c57,p(lever,y+3.477,n+.157),p(lever,y+.095,n+.082),.021,8)
  const sounder=x+.432
  rod(b,iron,p(sounder,y+2.252,v+.529),p(sounder,y+2.715,v+.364),.025)
  sphere(b,iron,axis,sounder,y+2.711,v+.352,.088)
}

function cistern(w:Tower,[l,r,a,b]:Box,y:number,ht:number){
  const x=(l+r)/2,n=(a+b)/2,radius=(r-l)/2
  const wood=w.room.wood,m=w.room.iron
  for(const s of [-1,0,1])wood.box(oak,axis,x+s*radius*.539,y+.061,n,.21,.122,radius*1.867)
  wood.post(oak,axis.point(x,n),y+.115,y+ht,radius,radius*.98,28)
  for(let i=0;i<28;i++){
    const a=2*Math.PI*i/28
    const edge=(z:number,r:number)=>p(x+Math.cos(a)*r,z+y,n+Math.sin(a)*r)
    rod(wood,i%4?pine:0x5c4230,edge(.11,radius),edge(ht-.014,radius*.982),.017,4)
  }
  for(const h of [.168,.149*ht,.375*ht,.656*ht,.86*ht,ht-.108]){
    const e=radius*(1-h/ht*.02)+.022
    turnings(m,iron,axis,x,n,[[y+h-.039,e-.033],[y+h-.036,e],[y+h+.039,e],[y+h+.042,e-.033]],28)
    for(const sign of sides){
      m.box(iron,axis,x+sign*.061,y+h,n+e,.034,.099,.094)
      rod(m,bronze,p(x-.097,y+h,n+e+.031),p(x+.097,y+h,n+e+.031),.022)
    }
  }
  rod(m,bronze,p(x,y+.828,b-.083),p(x,y+.828,b+.16),.073,10)
  rod(m,bronze,p(x,y+.85,b+.141),p(x,y+.658,b+.141),.051,8)
  rod(m,bronze,p(x,y+.837,b+.077),p(x,y+.977,b+.077),.021,8)
  m.box(brass,axis,x,y+.981,b+.077,.151,.038,.057)
  rod(m,iron,p(4.086,y+ht+.144,-3.589),p(x,y+ht+.087,n),.063)
  rod(m,iron,p(x,y+ht+.149,n),p(x,y+ht-.073,n),.063)
}

function reservoirs(w:Tower){
  cistern(w,tank,tiers[2],3.235)
  cistern(w,highTank,loft,2.061)
  const m=w.room.iron
  const at=(y:number)=>p(4.086,y,-3.589)
  rod(m,iron,at(2.893),at(roof+.052),.076,9)
  rod(m,iron,at(2.939),p(4.086,2.721,-4.271),.076,9)
  for(const h of [3.31,7.53,11.948,15.284,18.825,21.244,24.113,28.246,31.599,36.352,40.119,43.866]){
    rod(m,bronze,at(h),at(h+.043),.09,9)
    m.box(iron,axis,4.086,h+.022,-3.732,.041,.046,.319)
  }
  turnings(m,iron,axis,4.086,-3.589,[[roof,.074],[roof+.016,.142],[roof+.041,.132]],12)
}

function wheel(w:Tower,x:number,y:number,n:number,r:number,count:number){
  const m=w.fittings.iron
  const at=(t:number,d:number,z:number)=>p(x+Math.cos(t)*d*r,y+Math.sin(t)*d*r,n+z)
  for(let i=0;i<count;i++){
    const a=i/count*tau,b=(i+1)/count*tau
    const c=a+(b-a)*.253,e=b-(b-a)*.253
    for(const d of [-.038,.038]){
      m.quad(brass,at(a,.892,d),at(b,.892,d),at(b,1,d),at(a,1,d))
      m.quad(0xb38244,at(c,.988,d),at(e,.988,d),at(e,1.062,d),at(c,1.062,d))
    }
    for(const d of [.892,1]){
      m.quad(bronze,at(a,d,-.038),at(b,d,-.038),at(b,d,.038),at(a,d,.038))
    }
    m.quad(brass,at(c,1.062,-.038),at(e,1.062,-.038),at(e,1.062,.038),at(c,1.062,.038))
  }
  for(let i=0;i<6;i++)rod(m,bronze,at(i*tau/6,.016,0),at(i*tau/6,.932,0),.029,6)
  rod(m,iron,p(x,y,n-.842),p(x,y,n+.174),.039,7)
  rod(m,brass,p(x,y,n-.074),p(x,y,n+.081),.079,10)
}

function movement(w:Tower){
  const [l,r,a,b]=gear
  const x=(l+r)/2,n=(a+b)/2,h=balcony
  const m=w.room.iron
  for(const z of [n-.573,n+.584]){
    w.room.wood.box(oak,axis,x,h+.206,z,2.247,.394,.337)
    for(const u of [l+.194,r-.194]){
      m.box(iron,axis,u,h+1.538,z,.133,2.413,.103)
      m.box(iron,axis,u,h+.519,z,.193,.178,.176)
    }
    for(const y of [.408,1.624,2.573])m.box(iron,axis,x,h+y,z,2.192,.101,.144)
  }
  for(const [u,z] of [[x-.413,n-.485],[x+.435,n-.462],[x-.015,n-.498]]){
    m.box(iron,axis,u,h+1.539,z,.087,2.184,.138)
    m.box(iron,axis,u,h+1.539,n+.531,.072,2.184,.093)
  }
  for(const [u,v] of [[x-.413,1.287],[x+.435,1.543],[x-.015,2.106]]){
    rod(m,bronze,p(u,h+v,n+.427),p(u,h+v,n+.596),.068,9)
    m.box(brass,axis,u,h+v,n+.502,.149,.143,.112)
  }
  wheel(w,x-.413,h+1.287,n+.349,.476,60)
  wheel(w,x+.435,h+1.543,n+.397,.362,42)
  wheel(w,x-.015,h+2.106,n+.343,.319,36)
  rod(m,iron,p(0,h+1.963,n-.18),p(0,watch-1.21,n-.18),.049)
  const top=watch-1.236
  // Carry the northern shaft around the rising stair with two
  // right-angle returns. A direct crossing would cut through headroom.
  rod(m,iron,p(-4.623,top,0),p(4.623,top,0),.046)
  rod(m,iron,p(0,top,-3.94),p(0,top,0),.045)
  rod(m,iron,p(1.364,top,0),p(1.364,top,3.41),.045)
  rod(m,iron,p(1.364,top,3.41),p(0,top,3.41),.045)
  rod(m,iron,p(0,top,3.41),p(0,top,3.94),.045)
  for(const [u,z] of [[0,0],[0,n-.18],[1.364,0],[1.364,3.41],[0,3.41]]){
    m.box(iron,axis,u,top,z,.379,.319,.347)
    rod(m,brass,p(u,top,z),p(u,top,z+.222),.121,8)
  }
}

export function equipment(w:Tower){
  frame(w)
  reservoirs(w)
  movement(w)
}
