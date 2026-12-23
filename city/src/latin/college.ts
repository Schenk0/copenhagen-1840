import {along,dist,type Frame} from '../geometry'
import {archFace,bead,sash,sides} from '../mason'
import {course,rod} from '../moulding'
import {pitched} from '../pitched'
import {buildWing,type Exterior} from '../wing'
import {outline,sphere} from '../trinity/carving'
import {type Chapel,cream,cutArch,grey,iron,pier,rake,sandstone} from './craft'
import {leaf} from './openings'
import {lettering} from './inscriptions'
import {type Range,gatesAt,openingCentre,port,ranges,yardWalls} from './campusPlan'
import {green} from './academy'

function consistory(w:Chapel,r:Range){
  const {body,trim}=w
  const p=r.p,[a,b,c,d]=p
  const l=dist(a,b),depth=dist(b,c),h=r.high
  const brick=body.get('red')
  const red=0x91503e
  for(const s of sides){
    const f=s>0?along(a,b):along(c,d)
    const n=s>0?.063:0
    brick.box(red,f,l*.5,h*.5,-.634,l,h,.559)
    const gap=l/4
    for(let i=0;i<4;i++){
      const u=(i+.5)*gap,x=u-.868,y=2.174,height=2.241
      sash(body,trim,f,{x:u,y,width:1.75,h:height,id:716+i,frame:green,room:7})
      pier(brick,red,f,x,u+.878,y+height,h,-.321,.647)
      for(const q of sides){
        const m=u+gap*.5*q
        pier(brick,red,f,Math.min(m,u+.865*q),Math.max(m,u+.865*q),y,y+height,-.362,.733)
      }
      const curve=archFace(f,u,4.32,.933,.747)
      bead(trim.get('red'),0x804425,curve,.037,.017,.067,21)
    }
    pier(brick,red,f,0,l,.147,2.185,-.321,.659)
    body.stone.box(0x736658,f,l/2,.137,-.082,l,.388,.284)
    for(let i=-1;i<=1;i++){
      const x=l/2+i*4.211
      body.wood.box(0x2d2722,f,x,.526,.034,.738,.821,.092)
      for(const j of [-2,-1,0,1,2])trim.iron.box(iron,f,x+j*.122,.579,.104,.033,.877,.052)
      const curve=archFace(f,x,.888,.353,.142)
      for(let j=0;j<12;j++)body.wood.tri(0x352a21,f.pos(x,.887,.082),curve(j*Math.PI/12,0,.082),curve((j+1)*Math.PI/12,0,.082))
      bead(trim.get('red'),0x784327,curve,.043,.09,.069)
      for(const v of sides){
        trim.get('red').box(0x783c28,f,x+v*.421,.566,.119,.078,.833,.104)
        rod(trim.get('red'),0x7d442f,f.pos(x,1.539,.079),f.pos(x+v*.437,.824,.083),.048,5)
      }
    }
    if(s>0){
      const x=.641
      body.stone.box(0xb59068,f,x,4.604,.147,.647,.882,.321)
      trim.stone.box(sandstone,f,x,4.934,.236,.782,.182,.344)
      lettering(trim.iron,0x684d2e,f,x,4.507,.313,'CV',.219,.473)
      lettering(trim.iron,0x684d2e,f,x,4.338,.314,'1671',.103,.361)
      for(let i=0;i<23;i++){
        const a=(i+.5)*l/23
        if(Math.abs((a-l*.5)/4.21-Math.round((a-l*.5)/4.21))<.142)continue
        for(const v of sides)for(const d of sides){
          rod(trim.get('red'),0x78422c,f.pos(a,1.106+.351*v,n),f.pos(a+d*.273,1.106,n),.031,4)
        }
      }
    }
    for(let j=0;j<49;j++)trim.get('red').box(0x834724,f,(j+.5)*l/49,h-.327,n,.158,.146,.256)
    course(brick,red,f,-.133,l+.133,h,[[-.413,-.231],[-.434,.078],[-.281,.104],[-.176,.199],[-.071,.317],[.043,.317],[.131,-.526]])
    const g=s>0?along(b,c):along(d,a)
    brick.box(red,g,depth/2,h/2,-.188,depth,h,.377)
    const nr=7
    for(let j=0;j<nr;j++){
      const t=j/nr
      const step=depth*(1-t)
      brick.box(red,g,depth/2,h+(j+.53)*r.rise/nr,.014,step,r.rise/nr+.207,.387)
      const y=h+(j+1)*r.rise/nr+.143
      for(const d of sides)trim.roof.box(0x864127,g,depth/2+.5*step*d-d*.279,y,.016,.661,.167,.601)
    }
  }
  pitched(body,p,h,r.rise,0xa74c2a,0)
}

function slope(w:Chapel,f:Frame,length:number,width:number,high:number,rise:number){
  const {body,trim}=w
  const c=0xd7c3a2
  const b=body.get('whitewash')
  const h=high+rise
  body.stone.box(c,f,length/2,high-.183,.171,length,.362,.329)
  for(const q of sides){
    const a=length*.5+q*width*.5
    b.tri(c,f.pos(length*.5,h,.368),f.pos(a,high-.36,.368),f.pos(length*.5,high-.36,.368))
    const z=length/2
    const l=q>0?z:a,r=q>0?a:z
    rake(trim.stone,cream,f,[l,q>0?h:high],[r,q>0?high:h],[[-.177,.327],[-.143,.419],[-.056,.511],[.041,.511],[.077,-.137]])
    body.roof.quad(0xb5633b,f.pos(a,high,.468),f.pos(length/2,h,.481),f.pos(length/2,h,-4.937),f.pos(a,high,-4.937))
  }
}

// The street range still had the pilasters and plaster of the 1731 rebuilding.
// The gate axis and broad gable projections follow the mid-century engraving.
function refectory(w:Chapel,r:Range,f:Frame,len:number){
  const {body,trim}=w
  const step=len/r.bays,h=r.high
  const accent=0xc4b296
  const centres=r.type==='collegium'?[2,11]:r.gate===undefined?[]:[r.gate,10]
  for(const bay of centres){
    const x=(bay+.5)*step,width=step*3.18
    slope(w,along(f.point(x-width/2,0),f.point(x+width/2,0)),width,width,h,2.526)
    for(const s of sides){
      const u=x+step*1.451*s
      body.stone.box(accent,f,u,(h+.449)*.5,.067,.527,h-1.024,.229)
      course(trim.stone,cream,f,u-.319,u+.319,h,[[-.968,.048],[-.918,.236],[-.773,.291],[-.717,.374],[-.62,.374],[-.596,.164]])
      trim.stone.box(sandstone,f,u,.517,.142,.659,.904,.374)
      trim.stone.box(accent,f,u,.986,.127,.715,.148,.456)
    }
  }
  const between=r.type==='collegium'?[6,15]:r.gate===undefined?[3]:[7]
  for(const i of between)body.stone.box(accent,f,step*i,(h+.44)*.5,.053,.347,h-1.021,.151)
}

function lodging(w:Chapel,r:Range,id:number){
  if(r.type==='consistory')return consistory(w,r)
  const {p,door,bays,high,rise,type}=r
  const {body,trim}=w
  const west=type==='hall'||type==='collegium',home=type==='court',clergy=type==='vicarage'
  const color=home?0xab9d80:clergy?0xbc8b66:west?0xbfa277:type==='annexe'?0xc59c71:0xc9a57c
  const rows:[number,number][]=west?[[1.192,3.664],[5.024,7.263]]:home?[[.961,3.072],[4.441,6.388]]:[[.981,high*.5-.447],[high*.5+.413,high-.91]]
  const street:Exterior={
    family:'render',colour:color,sash:home||clergy?0xe0d0b1:green,wood:green,bays,rows,
    door:door===undefined?undefined:[door],room:type==='anatomy'?9:5,cellar:west||clergy,surrounds:home||clergy,
  }
  const courtyard:Exterior={...street,door:home?undefined:[bays>8?3:1],family:type==='collegium'?'red':street.family,colour:type==='collegium'?0x915843:color}
  const gate=r.gate===undefined?undefined:openingCentre(r)
  const rear:Exterior={...street,bays:3,door:undefined,surrounds:false}
  const end=type==='collegium'||r.gate!==undefined?undefined:rear
  const wing=gate===undefined?{p}:{p,gate:[gate,gate,port] as [number,number,number]}
  const stacks=bays>10?[.21,.72]:bays>5?[.132,.808]:[.493]
  const len=dist(p[0],p[1])
  buildWing(w,wing,{front:street,back:courtyard,end,entry:gate===undefined?undefined:{spring:2.616,rise:.907,colour:green},
    roof:{tile:west?0xb25e3d:home?0xbe6541:0xa55536,hip:west?.026:.419,high,rise,stacks}},id)
  const f=along(p[0],p[1])
  if(west)refectory(w,r,f,len)
  if(type==='collegium'){
    const g=along(p[3],p[0]),end=dist(p[3],p[0])
    // Older blind central arch at the southwest corner, opposite the church.
    const wall=body.get('whitewash')
    wall.box(0xc29d70,g,end*.5,4.359,.044,end,8.839,.144)
    const r=1.644
    for(const y of [1.759,5.219])studyPair(g,end/2,y)
    function studyPair(g:Frame,u:number,y:number){
      const z=along(g.point(0,.388),g.point(end,.388))
      sash(body,trim,z,{x:u,y,width:1.329,h:1.793,id:id+50,frame:0x684c31,room:7})
    }
    bead(body.stone,0xd3b386,archFace(g,end/2,5.976,r,r),.076,.164,.117,21)
    for(const s of sides)body.stone.box(0xcdab83,g,end/2+r*s,3.122,.19,.207,5.82,.217)
    slope(w,g,end,end,high,4.463)
    for(let k=0;k<2;k++){
      const q=along(p[2],p[3])
      const a=2.871+5.416*k
      body.stone.box(sandstone,q,a,4.569,.059,1.674,1.007,.209)
      lettering(trim.iron,0x5e4430,q,a,4.475,.176,k?'1728':'1641',.171,1.39)
    }
  }
  if(home||west){
    const d=home?len*.464:8.051
    if(home){
      slope(w,f,len,d,high,rise)
      const x=len*.5
      outline(trim.stone,cream,f,x,high+2.493,.411,.421,.331,.049)
      trim.wood.box(0x614329,f,x,high+2.483,.403,.723,.461,.043)
      trim.wood.box(cream,f,x,high+2.48,.438,.069,.542,.113)
    }
    if(west&&r.gate!==undefined){
      const x=openingCentre(r)
      body.stone.box(sandstone,f,x,4.056,.185,4.182,.718,.214)
      lettering(trim.iron,0x493823,f,x,4.006,.297,'COMMUNITETS CONTOIR',.147,3.733)
      const u=along(p[2],p[3])
      sphere(body.iron,iron,u,len-x-1.966,2.238,.073,.117,9)
    }
  }
}

function courtEdges(w:Chapel){
  const {body,trim}=w
  for(const [i,p] of yardWalls.entries()){
    const f=along(p[0],p[1]),l=dist(p[0],p[1])
    const h=i===0?2.447:i===3?2.723:2.543
    body.get('whitewash').box(0xc1a586,f,l/2,h/2,-.216,l,h,.433)
    body.stone.box(grey,f,l*.5,.204,-.213,l,.493,.564)
    body.roof.box(0x9d5a39,f,l/2,h,-.226,l+.082,.149,.727)
    const count=Math.ceil(l/5.38)
    for(let j=0;j<=count;j++)trim.stone.box(0xb49875,f,j*l/count,h/2,-.258,.484,h+.167,.699)
  }
  const [outside,inside]=gatesAt
  const g=along(outside[0],outside[1]),d=dist(outside[0],outside[1])
  for(const s of sides){
    const n=s>0?d:0
    const f=along(g.point(n,-1.082-1.104*s),g.point(n,-1.082+1.104*s))
    body.stone.box(sandstone,g,n,1.713,-.224,.627,3.473,.851)
    body.stone.box(cream,g,n,3.274,-.167,.863,.211,.967)
    leaf(w,f,d*.24,-.39,.015,1.64,2.531,green,3)
  }
  const k=along(inside[0],inside[1]),l=dist(inside[0],inside[1])
  const p=body.get('whitewash')
  cutArch(p,0xc8a278,k,l/2,0,l*.416,2.046,5.136,0,-.619)
  for(const s of sides)p.box(0xc8a278,k,l*.5+s*l*.461,2.573,-.322,l*.085,5.149,.65)
  body.roof.box(0xb56639,k,l*.5,5.225,-.364,l+.127,.245,.967)
}

export function quarter(w:Chapel){
  ranges.forEach((r,i)=>lodging(w,r,i*17+231))
  courtEdges(w)
}
