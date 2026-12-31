import type {Group} from 'three'
import {promenade} from '../company'
import {bridgeHead} from '../gates/site'
import {along,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {king,norway} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {drawbridge} from '../kastellet/gates'
import {northPost,southPost} from '../kastellet/plan'
import {sides,shifted} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {lane} from './redoubt'

const brick=0x99432f,slate=0x41392d,lead=0x615951,clay=0xac583a
const oak=0x694730,moss=0x475343,cream=0xe7dcbf,gold=0xd4a35a
const outer=bridgeHead('kingsOuter'),northSpan=bridgeHead('norwayOuter')

function patrol(){
  // Follow the bend as two narrow files. At either end a sentry takes
  // a few steps across the plank deck before returning to the post.
  const path:P[]=[outer.point(0,39.6),outer.point(0,26.7),...lane.slice(0,-1),king.point(0,42)]
  const lines=(s:number)=>path.map((p,i)=>{
    const a=along(path[Math.max(0,i-1)],path[Math.min(path.length-1,i+1)])
    return [p[0]+s*a.dz*.86,p[1]-s*a.dx*.86] as P
  })
  promenade([...lines(1),king.point(0,40.5),...lines(-1).reverse(),outer.point(0,41.1)],194,[
    {at:11,clothes:[3]},{at:42,clothes:[12]},{at:82,clothes:[13]},{at:120,clothes:[8]},
    {at:176,clothes:[12]},{at:197,clothes:[7]}])
  const p=norway.point
  promenade([p(.877,33.6),p(.783,63.4),p(.44,73.2),p(-1.527,77.87),p(-5.864,80.7),
    p(-7.74,80.93),p(-5.261,79.735),p(-1.116,74.619),p(-.97,62.437),p(-.69,30.23),p(.24,29.28)],87,[
    {at:7,clothes:[12]},{at:51,clothes:[11]}])
}

function hut(work:YardWork,p:P,facing:P){
  sentryBox(work.body,p,Math.atan2(facing[0]-p[0],facing[1]-p[1]))
}

function porch(work:YardWork,b:typeof southPost){
  const {body,trim}=work
  const southern=b===southPost
  const tone=southern?brick:cream
  const h=southern?3.912:3.328
  const face:Exterior={family:'render',colour:southern?0xcd9959:0xe4c274,bays:southern?5:3,
    rows:[[.871,2.52]],cap:cream,sash:0xd9cfaf,wood:moss,door:[southern?2:1]}
  buildWing(work,b,{front:face,back:{...face,door:[]},end:{...face,bays:2,door:[]},
    roof:{high:h,rise:southern?3.013:2.762,tile:clay,stacks:[.61]}},4337)
  const f=shifted(b.f,0,b.d/2),at=f.pos
  const w=southern?5.85:2.28
  const high=h-.781
  if(southern){
    // Doors and a sheltered watch face the crossing. The barred side
    // windows recall the cells attached to the southern post.
    body.roof.quad(clay,at(-w-.127,h-.172,0),at(w+.127,h-.172,0),
      at(w+.127,high,2.391),at(-w-.127,high,2.391),5.97,1.116)
    for(const s of sides){
      const edge=along(b.p[s>0?1:3],b.p[s>0?2:0])
      for(const x of [b.d*.25,b.d*.75])for(let i=-2;i<=2;i++)
        trim.iron.box(slate,edge,x+i*.204,1.692,.094,.035,1.731,.037)
    }
  }else{
    body.get('render').tri(gold,at(-w,high,2.215),at(0,h+.317,2.215),at(w,high,2.215))
    for(const s of sides){
      body.roof.quad(clay,at(0,h+.317,-.238),at(s*(w+.162),high,-.238),
        at(s*(w+.162),high,2.392),at(0,h+.317,2.392),1.275,1.144)
      rod(body.wood,cream,at(0,h+.285,2.39),at(s*(w+.142),high-.072,2.39),.088,6)
    }
  }
  body.wood.box(tone,f,0,high-.037,2.213,2*w+.2,.219,.244)
  body.wood.box(lead,f,0,high+.011,2.387,2*w+.293,.089,.092)
  const posts=southern?5:1
  for(let i=0;i<=posts;i++){
    const u=w*(2*i/posts-1)
    body.stone.box(0x95816f,f,u,.235,2.171,.383,.489,.382)
    body.wood.box(tone,f,u,high/2,2.171,.238,high,.24)
    trim.wood.box(tone,f,u,.553,2.171,.295,.168,.298)
    beam(body.wood,tone,at(u,high-.709,2.171),at(u,high+.128,1.284),.143,.144)
    prop(rectangle(f,u,2.171,.368,.368))
    for(const s of sides){
      if(s>0?i===posts:i===0)continue
      beam(body.wood,tone,at(u,high-.871,2.171),at(u+s*.82,high-.036,2.171),.128,.134)
    }
  }
  const lamp=dress(f)
  for(const s of sides){
    body.wood.box(oak,f,s*w*.644,.539,.472,w*.487,.123,.418)
    for(const j of sides)body.wood.box(slate,f,s*w*.644+j*w*.184,.239,.47,.108,.532,.293)
    prop(rectangle(f,s*w*.644,.472,w*.487,.421))
    const x=s*(w-.38)
    beam(trim.iron,slate,at(x,high-.728,2.17),at(x,high-.08,2.17),.041,.039)
  }
  rod(trim.iron,slate,at(0,high-.084,2.213),at(0,high-.29,2.213),.025,5)
  lamp('lantern',0,high-.752,2.214,.387,.96)
}

function rails({body,trim}:YardWork,f:Frame,n:number){
  const p=f.pos
  for(const s of sides){
    const x=3.096*s
    body.wood.box(brick,f,x,1.488,n,.305,3.012,.328)
    body.wood.box(slate,f,x,.271,n,.38,.45,.393)
    body.wood.box(oak,f,x,2.958,n,.412,.153,.437)
    body.wood.post(brick,f.point(x,n),3.02,3.408,.267,.013,4)
    for(const h of [.3,1.967])body.wood.box(brick,f,x,h,n+1.559,.147,.165,3.014)
    for(let i=0;i<14;i++){
      const u=n+.214+i*.213,y=2.497-.337*Math.sin(Math.PI*i/13)
      body.wood.box(brick,f,x,y/2,u,.097,y,.179)
      trim.wood.post(0xaa4b33,f.point(x,u),y-.02,y+.15,.11,.014,4)
    }
    beam(trim.wood,oak,p(x+.096,.293,n+.126),p(x+.096,1.976,n+2.964),.125,.129)
    prop(rectangle(f,x,n+1.454,.294,3.29))
  }
}

export function outworks(parent:Group){
  for(const b of [northPost,southPost]){
    const f=b.f,at=f.point
    const southern=b===southPost
    const name=southern?'Sjællands Ravelinsvagt':'Norges Ravelin'
    project(parent,name,at(0,0),work=>{
      porch(work,b)
      if(southern){
        drawbridge(work,outer,18.611)
        rails(work,king,57.524)
        rails(work,outer,1.036)
        hut(work,king.point(-3.61,64),king.point(.88,58))
        hut(work,at(-5.475,6.457),at(.268,9.457))
        onDuty(king.point(-2.39,63.46),king.point(1.34,58.8),12,'sentry')
        onDuty(at(-4.647,7.248),at(0,11),12,'sentry')
        onDuty(at(1.722,6.217),at(3.017,6.376),13,'talk')
        onDuty(at(3.017,6.376),at(1.722,6.217),12,'watch')
      }else{
        onDuty(at(.382,6.727),at(-.812,6.393),11,'talk')
        onDuty(at(-.812,6.393),at(.382,6.727),6,'watch')
      }
    },363)
  }
  project(parent,'Ydre Norgesbro',northSpan.point(0,14.4),work=>{
    drawbridge(work,northSpan,16.58)
    rails(work,northSpan,-3.527)
    const p=northSpan.point
    hut(work,p(-4.945,-5.46),p(1.628,-3.634))
    onDuty(p(-4.012,-5.22),p(.89,2.82),12,'sentry')
  },363)
  patrol()
}
