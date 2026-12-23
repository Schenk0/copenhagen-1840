import {along,type Frame} from '../../geometry'
import {iron,pierce} from '../../holmen/stonework'
import {cornice,sash,shifted,sides} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {frame,leaf} from '../../nyhavn/lodging/joinery'
import {pediment} from '../../order'
import {recess} from '../../palace/masonry'
import {outline,sphere,tongue} from '../../trinity/carving'
import {stateRoom} from '../../windows'
import type {YardWork} from '../../wing'
import {door,floor,front,light,middle,pitch,school as f,width} from './site'

const chalk=0xeeddbb,paint=0xe0c7a2,sashPaint=0xc4bda6
export {chalk,paint,sashPaint}
export const roof=0x823f2e,eave=8.273
const stone=0xb9a68a,ivory=0xdfd5bd
const central=shifted(f,0,.259),half=pitch*1.5

// The two lower lights share a clear opening. A mullion at the centre
// would sit directly on the camera's optical axis.
function casements({body,trim}:YardWork,g:Frame,i:number){
  const {x,y,w,h}=light(i)
  const t=y+h,bar=y+.653*h,n=-.164
  const depth=front+(g===central?.259:0),wood=body.wood
  recess(body.get('whitewash'),g,light(i),ivory,depth)
  body.stone.box(0xbbaa92,g,x,y-.054,-.031,w+.184,.116,.391)
  trim.stone.box(0x877666,g,x,y-.131,.071,w+.096,.034,.081)
  wood.box(ivory,g,x,y-.043,-.119-depth*.5,w+.128,.089,depth+.116)
  for(const s of sides){
    const u=x+s*(w*.5-.028)
    wood.box(sashPaint,g,u,y+h*.5,n,.062,h,.155)
    trim.wood.box(ivory,g,u+s*.054,y+h*.5,-depth,.107,h+.092,.053)
  }
  for(const v of [y+.031,bar,t-.032])wood.box(sashPaint,g,x,v,n,w,.066,.139)
  wood.box(sashPaint,g,x,(bar+t)/2,n,.064,t-bar,.139)
  for(const s of sides){
    const hinge=x+s*(w*.5-.067),span=w*.5-.071
    const a=i===6?1.796-.124*s:i===4&&s===1?1.277:i===1&&s===-1?.768:0
    for(const high of [false,true]){
      const l=high?bar+.036:y+.061,r=high?t-.063:bar-.034
      const angle=high?0:a
      const b=along(g.point(hinge,n+.031),g.point(hinge-s*span*Math.cos(angle),n+.031+span*Math.sin(angle)))
      const p=b.pos,u=high?span-.03:span,rows=high?2:4
      body.get('crownGlass').quad(0xc8cec3,p(0,l,0),p(0,r,0),p(u,r,0),p(u,l,0),2,rows)
      for(const q of [0,u*.5,u])wood.box(sashPaint,b,q,(l+r)*.5,0,q===u*.5?.025:.051,r-l,.056)
      for(let j=0;j<=rows;j++){
        const edge=!j||j===rows
        trim.wood.box(sashPaint,b,u*.5,l+(r-l)*j/rows,0,u,edge?.046:.022,edge?.056:.033)
      }
      if(high)continue
      trim.iron.box(iron,b,u-.033,l+.602,s*.038,.019,.079,.016)
      rod(trim.iron,iron,p(u-.033,l+.616,s*.039),p(u-.088,l+.649,s*.079),.012,6)
      if(angle)rod(trim.iron,iron,p(u*.617,l+.13,.023),g.pos(hinge-s*.164,l+.13,n),.011,5)
    }
  }
}

function portal(work:YardWork){
  const {body,trim}=work
  const {x,w,h}=door
  const g=central,oak=0x554330
  recess(body.stone,g,{...door,y:floor-.008,h:h+.008},stone,front+.259)
  body.stone.box(0xb7aa96,g,x,floor*.5,-.172,w+.646,floor,1.486)
  body.stone.box(0xbba998,g,x,.049,.691,w+.746,.098,.312)
  frame(work,g,x,floor,w,h,stone)
  for(const s of sides){
    const b=x+s*w*.5
    body.wood.box(oak,g,b,floor+h*.5,-.209,.09,h,.181)
    raised(body.stone,stone,g,b+s*.143,1.783,.011,.259,3.567,.166,.037)
    for(const z of [.054,.216])trim.stone.box(chalk,g,b+z*s,1.766,.164,.061,3.459,.056)
    const hinge=along(g.point(b-.036*s,-.257),g.point(b+.112*s,-1.265))
    leaf(work,hinge,w*.5-.048,floor+.012,h-.131,oak)
  }
  body.wood.box(oak,g,x,floor+h-.059,-.208,w,.126,.191)
  raised(body.stone,stone,g,x,3.713,.023,2.638,.49,.138,.029)
  course(body.stone,chalk,g,x-1.621,x+1.621,3.949,[
    [-.116,-.024],[-.103,.174],[-.036,.198],[.036,.252],[.072,.256],
    [.091,.394],[.177,.412],[.195,.479],[.251,.486],[.261,-.038]
  ])
  for(let i=-6;i<=6;i++)trim.stone.box(stone,g,x+i*.213,3.977,.256,.127,.118,.165)
}

// Follow Christensen's view around 1830. Later views suggest a simpler
// monogram but the date of the change is uncertain.
function trophies({body,trim}:YardWork){
  const y=eave+.181,span=half+.035,high=3.331
  const g=shifted(f,middle,.419),p=g.pos,b=trim.stone
  pediment(body,g,0,y,0,span,high,chalk)
  const centre=y+1.286
  for(const s of sides){
    const end=s*span
    body.stone.quad(0xa5957d,p(end,y+.104,.038),p(0,y+high+.137,.038),p(0,y+high+.137,-3.598),p(end,y+.104,-3.598))
    for(const [a,d] of [[.622,2.102],[1.244,1.781],[2.43,1.348]]){
      const x=a*s,h=y+d
      rod(b,stone,p(.273*s,y+.23,.031),p(x,h,.036),.056,6)
      sphere(b,chalk,g,x,h,.051,.097,6)
      const fold=(q:number,t:number)=>p(x+s*(q*.541-.43*t),h-.617*t-.26*q+.051*Math.sin(q*7),.053+.066*Math.sin(9*q+3*t))
      for(let i=0;i<8;i++)b.quad(chalk,fold(i/8,0),fold(i/8,1),fold((i+1)/8,1),fold((i+1)/8,0))
    }
    const at=(u:number)=>p(s*(1.021+u*2.761),y+.391+.401*u,.056)
    rod(b,stone,at(0),at(1),.141,9)
    for(const i of [0,.084,.317,.942])rod(b,chalk,at(i),at(i+.043),.175,9)
    for(let i=0;i<8;i++)sphere(b,chalk,g,s*(1.217+i*.348),y+.295,.092,.146,7)
    tongue(b,chalk,g,0,centre,.037,[[0,-.911],[.642*s,-.432],[.691*s,.359],[.424*s,.603],[0,.6]],.097)
    for(const x of [.134,.385])tongue(b,chalk,g,0,centre,.041,[[.448*s,.693],[x*s,.993],[.286*s,1.211],[0,1.164]],.082)
  }
  sphere(b,stone,g,0,centre,.019,.48,10,.558)
  outline(b,chalk,g,0,centre,.098,.478,.598,.068,20)
  outline(b,chalk,g,0,centre,.099,.321,.436,.034,20)
  rod(b,chalk,p(-.49,centre+.666,.074),p(.49,centre+.666,.074),.095)
  rod(b,chalk,p(0,centre+.976,.088),p(0,centre+1.452,.088),.037)
  rod(b,chalk,p(-.101,centre+1.343,.088),p(.101,centre+1.343,.088),.039)
}

export function foundry(work:YardWork){
  const {body,trim}=work
  for(const [l,r,first,last,g] of [[0,middle-half,-7,-2,f],[middle-half,middle+half,-1,1,central],[middle+half,width,2,7,f]] as const){
    const indices=Array.from({length:last-first+1},(_,i)=>i+first)
    const lower=indices.map(i=>i?light(i):door)
    const upper=indices.map(i=>({x:light(i).x,y:4.617,w:i?1.527:2.274,h:2.397}))
    pierce(body.get('render'),g,l,r,-.057,eave,[...lower,...upper],paint)
    cornice(body,shifted(g,l,0),r-l,eave-.024,chalk)
    for(const i of indices){
      const v=light(i),{x,w,h,y}=upper[i-first]
      if(i===-1||i===1||i>=4)casements(work,g,i)
      else if(i)sash(body,trim,g,{...v,width:v.w,id:7173+i,frame:sashPaint,room:stateRoom})
      sash(body,trim,g,{x,y,width:w,h,id:7213+i,frame:sashPaint,room:stateRoom})
      if(!i)for(const s of sides)trim.wood.box(sashPaint,g,x+.558*s,y+h*.5,-.086,.075,h,.098)
    }
  }
  for(const s of sides){
    const x=middle+half*s
    body.stone.box(paint,f,x,eave*.5,.13,.057,eave,.269)
    const edge=middle+s*(door.w*.5+.214),outer=s>0?width:0
    body.stone.box(0x968a7e,f,(edge+outer)*.5,.307,.019,Math.abs(outer-edge),.727,.084)
    body.stone.box(0xa79983,central,(edge+x)*.5,.307,.019,Math.abs(x-edge),.729,.082)
    rod(body.iron,0x776b56,f.pos(x+s*.129,.325,.172),f.pos(x+s*.129,eave-.151,.172),.061,8)
    for(let i=1;i<=5;i++)body.iron.post(iron,f.point(x+s*.129,.172),i*1.417,i*1.417+.046,.072)
  }
  portal(work)
  trophies(work)
}
