import {along,dist,type Frame,type P} from '../geometry'
import {sash,shifted,sides} from '../mason'
import {course,rod} from '../moulding'
import {outline,turnings} from '../trinity/carving'
import {type Chapel,cream,cutArch,gable,grey,iron,pier,plaster,rake,sandstone} from './craft'
import {leaf} from './openings'
import {
  at,buttress,choirEave,choirTop,crossing,eastLine,eave,endDoor,high,inside,north,northBay,
  northFace,outer,pocket,pt,ribs,side,sill,south,southBay,southFace,stairs,towerAt,transepts,
} from './petriSite'
import {blindArch,chalk,infill,lancet,marl,plasterwork,sage,slate,stoneWall,white} from './petriGlass'
import {tau} from './site'

function abutment(w:Chapel,f:Frame,x:number,span=.899,h=8.789,n=buttress){
  const {body,trim}=w
  const p=plasterwork(w)
  const back=-.211
  pier(p,0xcab08b,f,x-span*.5,x+span*.5,-.137,h-1.047,(n+back)*.5,n-back)
  pier(p,0xc7ac86,f,x-span*.493,x+span*.493,h-1.047,h,(n+back)*.5-.087,n-back-.165)
  const m=f.pos
  for(const [a,d,y] of [[n,n-.171,h-1.061],[n-.169,.116,h-.057]]){
    const l=x-span*.536,r=x+span*.536
    const cap=y+.098+.67*(a-d)
    body.stone.quad(0x877661,m(l,y,a+.043),m(l,cap,d),m(r,cap,d),m(r,y,a+.043),span,1)
    body.stone.box(0x877162,f,x,y-.029,a,span*1.082,.074,.135)
    for(const u of [l,r])p.tri(marl,m(u,y,a+.041),m(u,cap,d),m(u,y,d))
  }
  trim.stone.box(0xb69b81,f,x,.136,(n+back)*.5,span+.036,.343,n-back+.044)
}
function tie(w:Chapel,f:Frame,x:number,h:number,n=.037){
  const metal=w.trim.iron
  rod(metal,iron,f.pos(x-.031,h-.478,n),f.pos(x+.031,h+.374,n),.025,5)
  rod(metal,iron,f.pos(x-.094,h+.019,n),f.pos(x+.093,h-.016,n),.03,5)
  metal.box(iron,f,x,h,n-.039,.108,.073,.189)
}

function peak(w:Chapel,f:Frame){
  const {body,trim}=w
  const p=plasterwork(w)
  const rakeHeight=high+.101
  const edge:P[]=[[-.081,-.447],[-.061,.026],[.036,.123],[.089,.154],[.163,.149],[.173,-.488]]
  const cap:P=[0,rakeHeight]
  p.tri(chalk,f.pos(-outer,eave,0),f.pos(0,rakeHeight,0),f.pos(outer,eave,0))
  white(w).tri(plaster,f.pos(-outer,eave-.066,-.904),f.pos(0,rakeHeight,-.904),f.pos(outer,eave-.066,-.904))
  for(const s of sides){
    const foot:P=[outer*s,eave-.121]
    rake(body.stone,marl,f,s<0?foot:cap,s<0?cap:foot,edge)
    for(let i=0;i<16;i++){
      const u=s*(i+.433)*outer/16
      const y=rakeHeight-(i+.477)*(rakeHeight-eave)/16
      trim.stone.tri(i%2?stoneWall:0xc2ac90,f.pos(u,y,.012),f.pos(u,y-.691,.012),f.pos(u-.597*s,y-.691,.012))
    }
    for(const x of [3.02,6.937,9.151])tie(w,f,s*x,eave-.932)
    blindArch(w,f,2.273*s,eave+.946,.564,eave+1.903,.557)
  }
  tie(w,f,0,eave+6.142)
  for(const y of [eave+.932,eave+3.951])blindArch(w,f,0,y,.719,y+.922,.642)
  const hole=high-2.057
  body.iron.box(0x463c35,f,0,hole,.006,.682,.423,.035)
  outline(trim.stone,stoneWall,f,0,hole,.056,.465,.318,.074)
  outline(trim.stone,grey,f,0,hole,.087,.367,.231,.054)
}

function tympana(w:Chapel){
  for(const s of sides){
    const f=s<0?southFace:northFace
    const span=outer*2/3,thick=.938
    for(let j=-1;j<2;j++){
      const x=j*span,a=x-span*.5,b=x+span*.5
      const entrance=s===-1&&j===0
      const y=entrance?4.252:2.217,r=1.106
      infill(w,f,a,x-r-.234,-.048,eave,thick)
      infill(w,f,x+r+.234,b,-.048,eave,thick)
      if(!entrance)infill(w,f,x-r-.234,x+r+.234,-.048,y,thick)
      else{
        const p=white(w)
        cutArch(p,plaster,f,x,sill,endDoor,2.206,y,0,-thick)
        for(const q of sides)p.box(plaster,f,q*(endDoor+r+.233)*.5,y*.5,-.489,r+.24-endDoor,y,.918)
      }
      lancet(w,f,{x,bottom:y,spring:6.231,rise:1.393,half:r,thick,top:eave})
    }
    for(const x of ribs)abutment(w,f,x,.881,8.678,1.016)
    peak(w,f)
  }
}
function transept(w:Chapel){
  const {body,trim}=w
  const thick=outer-inside
  for(const s of sides){
    const f=side(s*outer,0,0,-s)
    for(const [a,b] of [[south-.049,-pocket],[pocket,north+.049]]){
      course(body.stone,stoneWall,f,s>0?-b:a,s>0?-a:b,eave,[[-.447,-.126],[-.426,.061],[-.316,.099],[-.236,.195],[-.072,.296],[.056,.296],[.072,-.54]])
    }
    for(const [n0,n1] of [[south,-pocket],[pocket,transepts[3]],[transepts[3],north]]){
      const x=-s*(n0+n1)*.5,h=(n1-n0)*.5
      const northDoor=s>0&&n0===pocket
      const chapel=s<0&&n1===north
      const bottom=northDoor?4.43:chapel?4.264:2.263
      const r=1.132
      for(const q of sides){
        const l=x+q*h,u=x+q*(r+.234)
        infill(w,f,Math.min(l,u),Math.max(l,u),-.064,eave,thick)
        tie(w,f,x+q*(h-.778),9.083)
      }
      infill(w,f,x-r-.234,x+r+.234,-.066,bottom,thick)
      lancet(w,f,{x,bottom,spring:6.285,rise:1.442,half:r,thick,top:eave,blind:chapel})
      if(northDoor){
        blindArch(w,f,x,.18,1.311,2.714,.446)
        for(const q of sides)leaf(w,f,x+q*.572,.147,.196,1.139,2.491,sage)
        trim.stone.box(grey,f,x,.103,.313,2.827,.231,.942)
      }
    }
    for(const n of [southBay,15.148,northBay])abutment(w,f,-s*n,.926,8.668,1.137)
    if(s>0)for(const n of [-crossing,crossing])abutment(w,f,-n,.931,8.912,1.219)
  }
}

function terminal(w:Chapel){
  const {body,trim}=w
  const f=side(21.398,0,0,-1)
  const y=choirEave
  const base=y+5.885
  const edge=4.681
  for(const s of sides){
    const a=at(19.241,y-.186,4.628*s),b=f.pos(-1.734*s,y-.186,0),d=f.pos(-1.734*s,base,0)
    plasterwork(w).tri(chalk,a,b,d)
    for(let k=1;k<=4;k++){
      const u=1.674+.531*k
      const top=y+5.934-(u-1.537)*1.352
      const p=along(pt(19.17,4.593*s),pt(21.319,1.622*s))
      const q=along(pt(21.319,-1.622*s),pt(19.17,-4.593*s))
      const x=3.686*(1-(u-1.622)/3.109)
      blindArch(w,s>0?p:q,s>0?x:3.686-x,y-.037,.211,top-.383,.281)
    }
    rod(body.stone,stoneWall,a,d,.102)
  }
  body.stone.box(stoneWall,f,0,(y+base)*.5,-.118,3.644,base-y+.193,.495)
  for(const x of [-1.262,-.418,.418,1.262])blindArch(w,f,x,y+.237,.256,base-.314,.292,.169)
  gable(body,f,0,base,.291,1.939,1.189,sandstone)
  turnings(trim.stone,cream,f,0,.104,[
    [choirTop-.549,.371],[choirTop-.218,.359],[choirTop-.138,.249],[choirTop+.17,.128],
    [choirTop+.39,.294],[choirTop+.649,.194],[choirTop+.701,.073],[choirTop+.857,0],
  ],12)
  course(body.stone,stoneWall,f,-edge*.395,edge*.395,y,[[-.297,-.111],[-.198,.138],[-.017,.293],[.102,.346],[.114,-.412]])
}

function choir(w:Chapel){
  const top=choirEave
  for(const s of sides){
    const reveal=side(9.371,4.461*s,1,0)
    white(w).box(plaster,reveal,0,4.658,.011,.975,9.418,.414)
  }
  for(let i=0;i<eastLine.length-1;i++){
    const [x,n]=eastLine[i],[u,v]=eastLine[i+1]
    const a=pt(x,n),b=pt(u,v),f=along(a,b)
    const l=dist(a,b),centre=l/2,r=i>=2&&i<=4?.856:.982,thick=.889
    const y=i===0||i===5?4.891:2.381
    infill(w,f,-.117,centre-r-.219,-.097,top,thick)
    infill(w,f,centre+r+.219,l+.117,-.097,top,thick)
    infill(w,f,centre-r-.219,centre+r+.219,-.097,y,thick)
    // In 1816 a light was reopened above the sacristy and the next
    // opening to the east filled in. It remained blind until 1918.
    lancet(w,f,{x:centre,bottom:y,spring:6.603,rise:1.309,half:r,thick,top,blind:i===1||i===3||i===5})
    course(w.body.stone,stoneWall,f,-.124,l+.124,top,[[-.628,-.143],[-.619,.046],[-.481,.079],[-.311,.092],[-.227,.215],[-.13,.263],[.058,.267],[.074,-.414]])
    for(let j=0;j<Math.ceil(l/.234);j++)w.trim.stone.box(0xb8a38e,f,(j+.495)*l/Math.ceil(l/.234),top-.42,.113,.126,.163,.093)
    if(i>0){
      const d=(i-1)*Math.PI/5
      abutment(w,side(x,n,Math.cos(d),-Math.sin(d)),0,.944,8.211,1.095)
    }
  }
  terminal(w)
}

function turret(w:Chapel,x:number,n:number,r:number,h:number){
  const {body,trim}=w
  const p=plasterwork(w)
  const f=side(x,n,1,0)
  turnings(p,0xcdb08e,f,0,0,[[-.12,r],[h,r]],8,Math.PI/8)
  turnings(body.stone,marl,f,0,0,[[h-.217,r-.012],[h-.092,r+.086],[h+.087,r+.173]],8,Math.PI/8)
  turnings(body.get('sheet'),0x687363,f,0,0,[[h+.05,r+.171],[h+.314,r*.867],[h+1.237,.159],[h+1.302,0]],8,Math.PI/8)
  for(let i=0;i<8;i++){
    const a=i*tau/8,b=a+tau/16
    const u=side(x+r*.932*Math.cos(a),n+r*.932*Math.sin(a),Math.sin(a),-Math.cos(a))
    const y=1.361+(i%4)*1.173
    body.wood.box(0x392c1f,u,0,y,.006,.167,.594,.04)
    trim.stone.box(0x9d8b7b,u,0,y-.303,.026,.267,.076,.146)
    rod(trim.iron,0x596257,at(x+(r+.16)*Math.cos(b),h+.037,n+(r+.16)*Math.sin(b)),at(x+.14*Math.cos(b),h+1.213,n+.14*Math.sin(b)),.024)
  }
}

function appendages(w:Chapel){
  const {body,trim}=w
  for(const [x,n] of stairs)turret(w,x,n,1.151,6.113)
  turret(w,-11.28,6.844,1.641,8.011)
  for(const s of sides){
    const h=s>0?4.284:6.202
    const a=s>0?9.792:14.634,b=s>0?14.362:19.465
    const edge=s>0?8.887:-10.341
    const reach=Math.abs(edge)-4.714
    const f=side(s>0?a:b,edge,s,0)
    const l=b-a
    plasterwork(w).box(0xc3aa83,f,l*.5,h*.5,-reach*.5,l,h,reach)
    for(const q of sides){
      const g=side(q<0?a:b,edge-s*reach*.5,0,-q)
      const u=shifted(g,0,.189)
      if(s>0&&q>0){
        leaf(w,g,-.732,.124,.139,1.385,2.413,sage,3)
        trim.stone.box(grey,g,-.731,.089,.22,1.559,.189,.598)
      }else if(q>0)sash(body,trim,u,{x:1.447,y:1.648,width:1.275,h:2.187,id:390,frame:sage,room:7})
    }
    if(s<0){
      leaf(w,f,l*.5,.087,.176,1.673,2.752,sage,3)
      blindArch(w,f,l*.5,3.449,.583,4.56,.593,.039)
      gable(body,f,l*.5,h,0,l*.5,1.348,stoneWall)
      for(const q of sides){
        const u=(q+1)*l*.5
        body.roof.quad(slate,f.pos(u,h,.156),f.pos(l*.5,h+1.337,.156),f.pos(l*.5,h+1.337,-reach),f.pos(u,h,-reach),1.338,reach*.43)
      }
    }else{
      body.get('sheet').box(0x696b61,f,l*.5,h,-reach*.5,l+.342,.168,reach+.312)
      for(const u of [1.223,l-1.223])sash(body,trim,shifted(f,0,.206),{x:u,y:1.331,width:1.211,h:1.763,id:511,frame:sage,room:5})
    }
    course(body.stone,marl,f,-.079,l+.079,h,[[-.26,-.04],[-.147,.123],[-.019,.175],[.049,-.206]])
  }
}

function roofs(w:Chapel){
  const {body}=w
  // The roof valleys are shared edges. A pair of uninterrupted roof
  // planes would cut straight across the highest ribs at the crossing.
  const extent=outer+.391,depth=pocket+.238
  const crest=extent*(high-choirTop)/(high-eave)
  for(const s of sides){
    const edge=extent*s
    const a=at(edge,eave,south),b=at(edge,eave,north),c=at(0,high,north),d=at(0,high,south)
    const foot=at(edge,eave,-depth),top=at(edge,eave,depth)
    const notch=at(crest*s,choirTop,0)
    const w=body.roof
    const u=(south+depth)*-.481,v=(north-depth)*.481
    const l=at(0,high,-depth),r=at(0,high,depth)
    w.quad(slate,a,d,l,foot,u,7.673)
    w.quad(slate,top,r,c,b,v,7.673)
    w.tri(slate,foot,l,notch,[0,0],[0,7.673],[2.857,4.864])
    w.tri(slate,l,r,notch,[0,7.673],[5.714,7.673],[2.857,4.864])
    w.tri(slate,notch,r,top,[2.857,4.864],[5.714,7.673],[5.714,0])
    rod(body.iron,0x584e45,a,foot,.084,8)
    rod(body.iron,0x584e45,top,b,.084,8)
    const end=s>0?21.143:towerAt
    const crown=at(end,choirTop,0)
    for(const sign of sides){
      const valley=at(edge,eave,depth*sign)
      const low=at(s>0?19.218:towerAt,choirEave,(s>0?4.822:depth)*sign)
      const full=Math.abs(end-crest*s)*.481
      w.tri(slate,valley,notch,crown,[3.06,0],[0,4.986],[full,4.986])
      w.tri(slate,valley,crown,low,[3.06,0],[full,4.986],[full-.866,0])
      if(s>0)w.tri(slate,low,crown,at(21.532,choirEave,sign*1.759),[0,0],[1.815,4.725],[1.8,0])
      rod(body.iron,0x4a4644,notch,valley,.169,8)
      rod(body.iron,0x534f49,valley,low,.11,8)
    }
  }
  rod(body.wood,0x4d483e,at(0,high,north),at(0,high,south),.107,8)
  for(const s of sides)rod(body.wood,0x484139,at(crest*s,choirTop,0),at(s>0?21.147:towerAt,choirTop,0),.089,8)
}

export function masonry(w:Chapel){
  tympana(w)
  transept(w)
  choir(w)
  appendages(w)
  roofs(w)
}
