import {hang} from '../../archway'
import {along,type Frame} from '../../geometry'
import {arch,archFace,bead,sash,sides,wall} from '../../mason'
import {MarketCloth} from '../../marketCloth'
import {dress} from '../../models'
import {raised,rod} from '../../moulding'
import {pierced} from '../../palace/masonry'
import {pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {overheadGate,prop} from '../../world'
import {cream,iron,lime,sandstone} from '../../holmen/stonework'
import {ash,elevation,plank,rows,teal,type Bay} from '../../holmen/yard/exterior'
import {face,house,rectangle,type House} from '../../holmen/yard/plan'
import {hood} from '../roofs'
import {at,gate,lodge,museum,orangery,piers,rail,walls} from './plan'

const straw=0xceae75,buff=0xdec795,lead=0x645d56,tiles=0x9d5537

function plankWall({body,trim}:YardWork){
  for(const [i,{f,w}]of walls.entries()){
    const h=i<3?2.934:2.398
    if(i===2){
      wall(body.get('render'),0xd5c196,f,0,w,-.054,h,.108)
      wall(body.get('render'),0xbda280,f,0,w,-.054,h,-.108)
      body.stone.box(ash,f,w*.5,.271,0,w,.584,.248)
    }else{
      wall(body.wood,0x765741,f,0,w,0,h,.031)
      for(const y of [.35,h-.38])body.wood.box(0x513828,f,w*.5,y,0,w,.128,.143)
      const n=Math.ceil(w/.241)
      for(let j=1;j<n;j++)trim.wood.box(0x493423,f,j*w/n,h*.5,.028,.022,h,.051)
    }
    const bays=Math.ceil(w/(i===2?5:3.34))
    for(let j=0;j<=bays;j++){
      const side=i===2?.416:.163
      body.get(i===2?'stone':'wood').box(i===2?sandstone:0x583f30,f,j*w/bays,h*.5,0,side,h+.152,side)
    }
    body.wood.box(i===2?tiles:0x544235,f,w*.5,h+.059,0,w+.142,.162,.419)
  }
}

function blind(work:YardWork,f:Frame,x:number,h:number,w:number){
  const cloth=new MarketCloth()
  cloth.patch(29,12,w,{field:0xf4e4c4,braid:0,trim:0x904537},(u,v)=>{
    const a=2*u-1
    const roll=.038*Math.sin(16*a+v)+.03*Math.sin(23*a+2*v)
    const drop=Math.max(0,v-.895)
    return {p:f.pos(x+a*w*.5,h-v*1.058-drop-.081*(1-a*a)-roll*v,
      .093+Math.min(.895,v)*1.727+roll*drop),grain:[u*w,v*2],hem:Math.min(u*w,(1-u)*w,2-2*v),slack:.206*v+.343*drop}
  })
  cloth.mesh(work.trim.group)
  for(const s of sides){
    const u=x+s*(w*.5-.024)
    rod(work.trim.iron,iron,f.pos(u,h-1.771,.047),f.pos(u,h-.971,1.641),.021,5)
  }
  rod(work.body.wood,lead,f.pos(x-w*.5,h-.964,1.651),f.pos(x+w*.5,h-.964,1.651),.033)
}

function gateWall(work:YardWork){
  const {body,trim}=work
  const head=(f:Frame,w:number,opening=false)=>{
    if(!opening)body.stone.box(ash,f,w*.5,.219,-.269,w,.491,.609)
    body.stone.box(0xbfaa89,f,w*.5,4.223,-.264,w,.142,.656)
    for(const s of sides){
      const a=s*.441-.273
      body.roof.quad(tiles,f.pos(0,4.309,a),f.pos(0,4.514,-.274),
        f.pos(w,4.514,-.274),f.pos(w,4.309,a),w*.476,.267)
    }
  }
  for(const h of [rail,...piers]){
    body.get('render').box(buff,h.f,h.w*.5,2.105,-.273,h.w,4.21,.546)
    head(h.f,h.w)
  }
  const f=along(at(gate-1.773,45.482),at(gate+1.773,45.482))
  const s=2.835,w=3.546,rise=.949
  const a=archFace(f,w*.5,s,w*.5,rise)
  for(const n of [0,-.55]){
    for(let i=0;i<24;i++){
      const l=i*Math.PI/24,r=(i+1)*Math.PI/24
      const u=a(l,0,n),v=a(r,0,n)
      body.stone.quad(buff,u,v,[v[0],4.251,v[2]],[u[0],4.251,u[2]])
      if(!n)body.stone.quad(ash,u,v,a(r,0,-.552),a(l,0,-.552))
    }
    arch(body.stone,sandstone,a,0,.252,n-.066,.133)
    bead(trim.stone,cream,a,.203,n+.024,.049)
    for(const u of [-.133,w+.133])raised(body.stone,sandstone,f,u,s*.5,n-.082,.279,s,.187,.017)
  }
  head(f,w,true)
  // The head of the gateway spans a continuous threshold.
  body.stone.box(ash,f,w*.5,.024,-.211,w,.036,.824)
  hang(trim,f,w*.5,w,s-.08,.341,Math.PI*.512,teal)
  overheadGate(rectangle(f,0,w,.36,-.87),s)
  const g=rail.f
  const b=archFace(g,3.126,2.684,1.116,.481)
  for(let i=0;i<20;i++)body.wood.tri(teal,g.pos(3.126,2.636,.009),b(Math.PI*i/20,0,.009),b(Math.PI*(i+1)/20,0,.009))
  arch(body.stone,sandstone,b,0,.139,.002,.081)
  plank(work,g,{x:3.126,y:.056,w:2.244,h:2.644,tone:teal},.076)
  for(const u of [1.961,4.302])trim.stone.box(sandstone,g,u,1.371,.053,.122,2.69,.184)
  for(const u of [-.611,w+.528])dress(f)('lantern',u,2.831,.291)
}

function stoop(work:YardWork,f:Frame,x:number){
  const h=1.106
  const {body,trim}=work
  const w=2.219,reach=1.777
  body.stone.box(ash,f,x,h*.5,reach*.491,w,h,reach)
  body.stone.box(sandstone,f,x,h-.049,reach*.5,w+.108,.129,reach+.103)
  for(let i=1;i<=6;i++){
    const y=h-i*h/7
    body.stone.box(ash,f,x,y*.5,reach+i*.276-.117,w,y,.306)
    body.stone.box(sandstone,f,x,y-.027,reach+i*.276-.093,w+.102,.078,.332)
  }
  for(const s of sides){
    const u=x+w*s*.472
    const p=(n:number,v:number)=>f.pos(u,h+v-Math.max(n-reach,0)*h/(7*.276),n)
    for(let i=0;i<=24;i++){
      const n=.115+i*.136
      rod(trim.iron,iron,p(n,-.133),p(n,.831),i%4?.013:.028,6)
    }
    for(const y of [.107,.828]){
      rod(body.iron,iron,p(.05,y),p(reach,y),.027)
      rod(body.iron,iron,p(reach,y),p(reach+1.656,y),.027)
    }
  }
  prop(rectangle(f,x-w*.5,x+w*.5,.093,reach+1.666))
}

// Holm shows two low ranges and a central two-storey library against
// Nyhavn. On the sunny side the old orangery became lodgings in stages.
function quarters(work:YardWork,h:House,side:number){
  const {body}=work
  const high=side===0
  const eave=high?8.566:4.963
  const frames={paint:high?buff:straw,eave,base:high?.119:.794,sash:0xe9e1c8,drain:true}
  for(let i=0;i<4;i++){
    if(i===1&&side===-1||i===3&&side===1)continue
    const {w,f}=face(h,i)
    if(i%2&&high){
      const holes=rows(w,3,[[5.428,2.033]],1.246)
      pierced(body.get('render'),f,w,buff,eave,holes)
      holes.forEach((v,j)=>sash(body,work.trim,f,{...v,id:9263+j,width:v.w,frame:cream}))
      continue
    }
    const count=i%2?3:high?5:7
    const bays:Bay[]=rows(w,count,[[1.71,2.019]],1.263)
    if(high)bays.push(...rows(w,count,[[5.439,2.023]],1.278))
    if(!i&&high)bays[2]={x:w*.5,w:1.591,y:.261,h:3.464,type:'door',tone:teal}
    if(i===2){
      if(high){
        for(let j=0;j<count;j++){
          bays[j].w=1.783
          bays[j].y=.658
          bays[j].h=3.098
        }
        bays[2]={x:w*.5,w:1.563,y:.143,h:3.622,type:'door',tone:teal}
      }else{
        const j=side<0?4:2
        bays[j]={x:bays[j].x,w:1.493,y:1.106,h:2.641,type:'door',tone:teal}
        // The large flight replaces the short stone treads here.
        stoop(work,f,bays[j].x)
        if(side<0)blind(work,f,(bays[1].x+bays[2].x)*.5,4.218,5.773)
      }
    }
    elevation(work,f,w,frames,bays)
    if(i===0||i===2){
      if(high){
        body.stone.box(lime,f,w*.5,4.416,.107,w+.259,.246,.264)
        for(const s of sides){
          raised(body.stone,sandstone,f,w*.5+s*.924,2.064,.011,.217,3.746,.179,.021)
          const u=w*.5+(w*.5-.307)*s
          raised(body.get('render'),0xdab784,f,u,4.265,.046,.414,8.483,.153,.026)
          body.stone.box(lime,f,u,8.128,.087,.599,.282,.294)
        }
        body.stone.box(lime,f,w*.5,3.917,.093,2.28,.197,.282)
      }else if(!i){
        for(const j of [1,3,5])hood(work,f,bays[j].x,eave,-.322,971+j+side,false)
      }
    }
  }
  const stack=pitched(body,h.p,eave,high?4.412:3.947,high?0x665145:tiles,high?.445:.512)
  if(!high){stack(.144,0xb99772,.653);stack(.833,0xb99772,.667)}
}

export function orangeryRow(work:YardWork){
  const {f,depth,w}=orangery
  const q=(w-14.531)*.5
  quarters(work,house(f.point(0,0),f.point(q,0),depth),-1)
  quarters(work,house(f.point(q,.141),f.point(w-q,.141),depth+.821),0)
  quarters(work,house(f.point(w-q,0),f.point(w,0),depth),1)
  for(const h of [lodge,museum]){
    const tall=h===museum
    const eave=tall?7.915:4.521
    for(let j=0;j<4;j++){
      if(j===(tall?0:1))continue
      const {f,w}=face(h,j)
      const count=tall?j%2?2:4:2
      const bays=rows(w,count,[[1.073,1.969]],1.23)
      if(tall)bays.push(...rows(w,count,[[4.991,1.967]],1.223))
      if(j===3)bays[1]={x:bays[1].x,w:1.287,y:.238,h:2.829,type:'door',tone:teal}
      elevation(work,f,w,{paint:tall?0xd4be97:buff,eave,base:.21,sash:cream,drain:j%2===0},bays)
    }
    pitched(work.body,h.p,eave,tall?3.301:2.13,tiles)(.551)
  }
  gateWall(work)
  plankWall(work)
}
