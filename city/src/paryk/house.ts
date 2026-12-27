import type {Group} from 'three'
import {along,dist} from '../geometry'
import {cornice,sash,sides,wall,Work} from '../mason'
import {course,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {front,openings} from './front'
import {a,axis,b,c,centre,e,entry,pos,width} from './plan'
import {salon} from './salon'

const {cos,sin,PI}=Math
const plaster=0xd8ae7c,cream=0xf0deb9,ochre=0xc79361,sashPaint=0x594638
const eaves=10.16,bar=4.106,lead=0x757065
const bays=[1.57,4.094,entry.x,width-4.094,width-1.57]

// The two dormers stand outside the pediment. Their shallow segmental
// hoods lap over the edges of the leaded cheeks.
function dormer({body,trim}:YardWork,x:number,id:number){
  const y=eaves+.265,h=1.53,w=1.327
  const p=axis.pos
  const hood=(i:number,n:number)=>p(x+w*(i/12-.5),y+h+.223*sin(PI*i/12),n)
  body.wood.box(sashPaint,axis,x,y+h*.5,-.344,w,h,.166)
  glass(body.panes,cream,id,p(x-.497,y+.065,-.24),p(x-.497,y+h-.112,-.24),
    p(x+.497,y+h-.112,-.24),p(x+.497,y+.065,-.24),-1,true)
  for(const s of sides){
    const u=x+s*w*.5
    body.iron.quad(lead,p(u,y,-.269),p(u,y+h,-.269),p(u,y+h,-2.523),p(u,y,-2.523))
    trim.wood.box(cream,axis,x+s*.527,y+h*.5,-.222,.086,h,.066)
  }
  trim.wood.box(cream,axis,x,y+h*.5,-.217,.063,h,.066)
  for(let i=0;i<4;i++)trim.wood.box(cream,axis,x,y+.056+i*.455,-.215,1.139,i%3?.025:.075,.044)
  for(let i=0;i<12;i++){
    body.iron.quad(lead,hood(i,-.026),hood(i,-2.897),hood(i+1,-2.897),hood(i+1,-.026))
    body.wood.tri(sashPaint,p(x,y+h-.07,-.261),hood(i,-.261),hood(i+1,-.261))
    rod(trim.iron,lead,hood(i,-.026),hood(i+1,-.026),.043)
  }
  body.iron.box(lead,axis,x,y,-.437,w+.106,.142,.809)
}

function pediment({body,trim}:YardWork){
  const x=entry.x,w=3.45,h=1.64
  const p=axis.pos
  const high=p(x,eaves+h,.099)
  const stone=body.stone
  stone.tri(cream,high,p(x-w,eaves,.099),p(x+w,eaves,.099))
  for(const s of sides){
    const edge=x+w*s
    body.roof.quad(0x9a4935,p(x,eaves+h,-.04),p(x,eaves+h,-2.488),p(edge,eaves,-2.488),p(edge,eaves,-.04),1.821,1.31)
    for(const [dy,n,d] of [[-.144,.152,.113],[-.059,.275,.093],[.047,.298,.078],[.09,.392,.052]]){
      const at=(u:number,v:number)=>p(x+(w+.218)*s*u,eaves+dy+h-(h+.108)*u+v,n)
      stone.quad(cream,at(0,0),at(0,d),at(1,d),at(1,0))
      stone.quad(cream,at(0,0),at(1,0),p(x+(w+.218)*s,eaves+dy-.108,-.052),p(x,eaves+h+dy,-.052))
    }
    for(let i=0;i<12;i++){
      const u=(i+.5)/12
      trim.stone.box(cream,axis,x+s*w*u,eaves+h*(1-u)-.201,.167,.112,.12,.143)
    }
  }
  const y=eaves+.58
  const round=(i:number,r:number,n:number)=>p(x+cos(i*PI/14)*r,y+sin(i*PI/14)*r,n)
  for(let i=0;i<28;i++){
    body.wood.tri(0x312c26,p(x,y,.111),round(i,.24,.111),round(i+1,.24,.111))
    for(const [r,t,n,k] of [[.231,.233,.107,.196],[.233,.27,.196,.231],[.27,.301,.231,.12]]){
      trim.stone.quad(0xe4c99c,round(i,r,n),round(i+1,r,n),round(i+1,t,k),round(i,t,k))
    }
  }
}

// Five bays, a lower top storey and wall anchors based on the late
// photograph. The rear elevation follows the splayed party walls.
function shell(work:YardWork){
  const {body,trim}=work
  const upper=bays.flatMap((x,i)=>{
    const w=i===0||i===4?1.524:1.291
    return [{x,w,y:4.779,h:2.21},{x,w,y:7.868,h:1.528}]
  })
  const render=body.get('render')
  pierced(render,axis,width,plaster,eaves,[...openings,...upper],bar)
  pierced(render,axis,width,ochre,bar,openings)
  for(const [i,o] of upper.entries()){
    sash(body,trim,axis,{...o,width:o.w,id:31250+i,frame:sashPaint,room:(i+2)%8})
  }
  for(const x of [bays[0],entry.x,bays[4]]){
    rod(trim.iron,0x423b33,axis.pos(x,7.416,.007),axis.pos(x,7.486,.093),.058,7)
    trim.iron.box(0x53463c,axis,x,7.426,.034,.057,.237,.057)
  }
  course(body.stone,cream,axis,0,width,bar,[
    [-.099,-.033],[-.099,.137],[-.058,.169],[-.011,.168],[.024,.227],[.073,.226],[.079,-.027]
  ])
  cornice(body,axis,width,eaves,cream,true)
  const rear=along(c,e),length=dist(c,e)
  const holes=Array.from({length:6},(_,i)=>(i+.5)*length/6)
    .flatMap(x=>[1.16,4.844,7.884].map(y=>({x,w:1.193,y,h:y>7?1.428:1.933})))
  pierced(render,rear,length,0xc3a885,eaves,holes)
  for(const [i,o] of holes.entries()){
    sash(body,trim,rear,{...o,width:o.w,id:31317+i,frame:cream})
  }
  for(const [l,r] of [[e,a],[b,c]])wall(render,0xbda381,along(l,r),0,dist(l,r),-.14,eaves,-.034)
  const stack=pitched(body,[a,b,c,e],eaves,4.938,0xa54e3b,.018)
  stack(.155,0xc19371,.837)
  stack(.781,0xb78463,.93)
  pediment(work)
  for(const s of sides){
    dormer(work,entry.x+s*(entry.x-bays[0]),31303+s)
    const u=entry.x+s*(entry.x-.165)
    rod(body.iron,lead,pos(u,eaves-.079,-.177),pos(u,.331,-.177),.056,8)
    rod(body.iron,lead,pos(u,.331,-.177),pos(u,.13,-.395),.062,8)
    for(const y of [.487,2.685,4.433,6.886,9.382])trim.iron.box(0x494237,axis,u,y,.096,.138,.059,.207)
  }
}

export function house(parent:Group){
  const body=new Work(),trim=new Work(),room=new Work()
  const fabric=new Textiles()
  shell({body,trim})
  front({body,trim},fabric)
  salon(room,fabric)
  fabric.finish(room.group)
  body.finish(parent,'Gothersgade 17',centre,276)
  trim.finish(parent,'Bangs Udstilling',centre,79)
  room.finish(parent,'Friseurstuen',centre,48)
}
