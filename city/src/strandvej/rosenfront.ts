import {box,turn} from '../faelled/site'
import {floor,iron,type Yard} from '../faelled/yard'
import {along,type Frame,type P} from '../geometry'
import {cornice,sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {beds,pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {glass} from '../windows'
import {front,type Exterior} from '../wing'
import {prop} from '../world'
import {others,rosendal} from './site'

const ochre=0xf2cc79,rose=0xd7987d,join=0x76513f,limestone=0xceae8a,edge=0xdcc09b
const red=0x9d5436,tile=0x46362f
const high=6.874,rise=4.867,centre=12.406,forward=.71,eaves=9.413,peak=11.656

// The lower halves swing out over the sill. Keep the corresponding
// part of the room shader open so there is no second reflection.
function windowLight(w:Yard,f:Frame,o:Hole,id:number,colour:number,open=0,diamond=false){
  const {body,trim}=w,{x,y,h,w:width}=o,p=f.pos
  const l=x-width/2,r=x+width/2,top=y+h,bar=y+.659*h
  recess(body.stone,f,o,0xa88f74,.215)
  glass(body.panes,colour,id,p(l,y,-.19),p(l,top,-.19),p(r,top,-.19),p(r,y,-.19),-1,false,open)
  body.stone.box(0xa28b71,f,x,y-.051,-.017,width+.174,.105,.411)
  for(const u of [l+.031,x,r-.031])trim.wood.box(colour,f,u,y+h/2,-.164,.061,h,.108)
  for(const a of [y+.031,bar,top-.037])trim.wood.box(colour,f,x,a,-.16,width,.067,.108)
  if(diamond){
    // Leaded upper lights in each of the four attic windows.
    const tip=(i:number,b:number)=>p(l+width*i/8,b?top-.053:bar+.029,-.141)
    for(let i=0;i<6;i++)for(const b of [0,1])beam(trim.wood,join,tip(i,b),tip(i+2,1-b),.018,.021,0)
  }
  if(!open)return
  const angle=Math.abs(open),s=Math.sign(open)
  const u=x-s*(width*.5-.068),n=angle>1.4?.039:-.083
  const g=along(f.point(u,n),f.point(u+s*Math.cos(angle),n+Math.sin(angle)))
  const span=width*.5-.09,lo=y+.064,hi=bar-.042
  // The lower casements project into the path at the walker's eye level.
  if(lo<1.62&&hi>1.62)prop(box(g,span*.5,0,span,.045))
  for(const t of [.022,span-.021])body.wood.box(colour,g,t,(lo+hi)*.5,0,.043,hi-lo,.044)
  for(const a of [lo+.024,(lo+hi)*.5,hi-.019])trim.wood.box(colour,g,.5*span,a,0,span,.038,.053)
  for(const a of [lo+.116,hi-.116])rod(trim.iron,iron,p(u,a,-.157),p(u,a,n),.022,5)
  body.get('crownGlass').quad(0xcdd4c1,g.pos(0,lo,0),g.pos(0,hi,0),g.pos(span,hi,0),g.pos(span,lo,0),1,2)
  rod(trim.iron,iron,g.pos(span-.02,lo+.048,0),p(x,lo+.023,-.113),.009,5)
}

function door(w:Yard,f:Frame,o:Hole){
  const {x,y,w:width,h}=o,{body,trim}=w
  const green=0x696b52
  recess(body.stone,f,o,limestone,.212)
  body.wood.box(green,f,x,y+h*.5,-.177,width,h,.069)
  for(const s of sides){
    const u=x+s*width*.25
    for(const [low,top] of [[.088,.496],[.593,1.67],[1.776,h-.085]])
      raised(trim.wood,0x818165,f,u,y+(low+top)*.5,-.146,width*.5-.158,top-low,.046,.026)
    trim.wood.box(green,f,x+s*(width*.5-.02),y+h*.5,-.101,.086,h,.118)
    trim.wood.box(0x342d21,f,x+s*.096,y+.932,-.123,.067,.206,.047)
    rod(trim.iron,0xbb8b53,f.pos(x+s*.092,y+.941,-.087),f.pos(x+s*.092,y+.941,-.012),.033)
  }
  trim.wood.box(0x31372e,f,x,y+h*.5,-.138,.02,h,.019)
}

// The two tall openings above the balcony have flared, tied-back
// summer curtains. Keep their tops fixed while the hems catch the air.
function summer(w:Yard,f:Frame,o:Hole){
  const {x,y,h,w:width}=o
  const top=y+h+.097,outer=width*.5+.147
  const flax={field:0xf2eed5,trim:0xc2be9e,braid:1}
  rod(w.body.iron,iron,f.pos(x-outer,top,.143),f.pos(x+outer,top,.143),.023)
  w.cloth.patch(16,6,2*outer,flax,(u,v)=>{
    const bow=Math.sin(u*Math.PI),drape=.093+.353*bow
    return {p:f.pos(x+outer*(u*2-1),top-v*drape,.16+v*.268*bow+.029*Math.sin(13*v)),
      grain:[u*2*outer,v*drape],slack:.131*bow*v,hem:(1-v)*drape}
  })
  for(const s of sides){
    const tieX=x+s*(outer-.053)
    rod(w.trim.iron,iron,f.pos(tieX,top,0),f.pos(tieX,top,.164),.021)
    w.cloth.patch(10,11,outer,flax,(u,v)=>{
      const tie=Math.abs((v-.702)/.702)
      const drape=.097+.702*tie*tie+.213*Math.max(0,1-v*1.63)
      const wave=16.78*u+.71*Math.sin(5.83*v)+x*s
      const t=.42*Math.sin(Math.PI*v)
      return {p:f.pos(tieX-s*u*drape,top-v*h+.078*Math.sin(wave)*v*v,
        .147+t+.079*Math.cos(wave)*(.24+tie)),
        grain:[u*outer,v*h],slack:tie*v*.63+.097*Math.sin(v*Math.PI),hem:(1-v)*h}
    })
    const tieY=top-.7*h
    rod(w.trim.iron,iron,f.pos(tieX,tieY,0),f.pos(tieX,tieY,.508),.013)
    beam(w.trim.wood,0xc3a475,f.pos(tieX-.124*s,tieY,.508),f.pos(tieX+.035*s,tieY,.508),.069,.05)
  }
}

function balcony(w:Yard,f:Frame,base:number){
  const {body,trim}=w
  const level=base+3.263
  body.stone.box(0xa18b70,f,0,level,.539,5.839,.223,1.37)
  course(body.stone,edge,f,-2.974,2.974,level,[[.008,1.174],[.07,1.259],[.117,1.261],[.117,1.135]])
  for(const s of sides){
    for(const u of [.55,2.521]){
      const x=u*s
      beam(body.stone,limestone,f.pos(x,level-.821,.012),f.pos(x,level-.18,1.017),.253,.288)
      body.stone.box(edge,f,x,level-.193,.51,.368,.171,1.094)
    }
  }
  // Slim uprights paired at the middle and corners under a capped rail.
  function railing(g:Frame,width:number,n:number){
    for(let i=0;i<=n;i++){
      const u=i*width/n
      const post=i===0||i===n||i===n/2
      const r=post?.049:.022
      trim.iron.box(iron,g,u,level+.575,0,r,.939,r)
      if(post)trim.iron.box(iron,g,u,level+1.052,0,.089,.073,.089)
    }
    for(const a of [.177,.922,1.031])body.iron.box(iron,g,width/2,level+a,0,width,.042,.043)
    trim.wood.box(0x5a402a,g,width/2,level+1.068,0,width,.044,.063)
  }
  railing(turn(f,-2.822,1.166),5.644,30)
  for(const s of sides)railing(turn(f,s*2.822,0,Math.PI/2),1.166,6)
}

// Købke shows two yellow bays on either side of four pink ones.
// The centre projects forward. Its own roof dies into the main pitch.
function elevation(w:Yard,f:Frame,width:number,base:number,side=0){
  const {body,trim}=w
  const projecting=side===0
  const face=turn(f,-width/2,0),count=projecting?4:2
  const cuts:Hole[]=[]
  for(let i=0;i<count;i++){
    const x=(i+.5)*width/count
    const french=projecting&&(i===1||i===2)
    const lower={x,w:1.496,y:base+(french?.259:.661),h:french?2.425:2.021}
    const upper={x,w:french?1.794:1.515,y:base+(french?3.415:3.796),h:french?2.664:2.283}
    cuts.push(lower,upper)
    const id=(projecting?165:side>0?330:441)+i*3
    if(french)door(w,face,lower)
    else windowLight(w,face,lower,id,join,i===0?.85+id%3*.251:0)
    windowLight(w,face,upper,id+1,join,projecting&&i===0?-1.13:0)
    if(french)summer(w,face,upper)
    if(!projecting)continue
    const attic={x,w:1.331,y:base+7.299,h:1.425}
    cuts.push(attic)
    windowLight(w,face,attic,id+2,join,0,true)
    for(let k=-3;k<=3;k++){
      const q=upper.w*k/7
      beam(trim.stone,0x996c58,face.pos(x+q,base+6.086,.026),face.pos(x+q*1.678,base+6.497,.026),.019,.023,0)
    }
  }
  const shade=projecting?rose:ochre
  const y=base+(projecting?eaves:high)
  pierced(body.get('render'),face,width,shade,y,cuts,base-.023)
  body.stone.box(0xa08c75,face,width/2,base+.113,-.043,width,.473,.132)
  cornice(body,face,width,y-.034,projecting?0xd4a180:0xe1b873)
  if(projecting){
    beds(w,face,width,cuts,base+.483,.399,15)
    cornice(body,face,width,base+high-.052,0xd4a180)
    balcony(w,f,base)
  }
}

function roof(w:Yard,base:number){
  const {f,w:width,d}=rosendal,{body,trim}=w
  const p=f.pos,render=body.get('render')
  const eave=base+high,ridge=eave+rise
  const depth=d/2+.403,end=width/2+.203,hip=end-2.27
  const rows=Math.round(Math.hypot(depth,rise)/.328),breakAt=Math.round(rows*.573)
  const knee=depth*(1-breakAt/rows),shoulder=ridge-rise*knee/depth
  const rake=eave+rise*(1-d*.5/depth)
  // The roof only turns down over the top of each gable. The two
  // outer corners stay square all the way up to the shoulder.
  for(const s of sides){
    // One lip per row of the Blender tile field. Slightly different
    // battens and overhangs break up long glints along a glazed pan.
    const half=(j:number)=>end-(end-hip)*Math.max(0,j-breakAt)/(rows-breakAt)
    const line=(j:number,k:number,h=0)=>p(k*half(j),eave+rise*j/rows+h,s*depth*(1-j/rows))
    for(let i=0;i<rows;i++){
      const shift=.009*Math.sin(i*7.524)
      const uv=(j:number,k:number):P=>[(k*half(j)+end+shift)/2.18,j*.328/2.07]
      const lip=.014+.004*Math.sin(i*3.875)
      const a=line(i,-1,lip),b=line(i,1,lip)
      body.roof.tri(tile,a,line(i+1,-1),b,uv(i,-1),uv(i+1,-1),uv(i,1))
      body.roof.tri(tile,line(i+1,-1),line(i+1,1),b,uv(i+1,-1),uv(i+1,1),uv(i,1))
      body.wood.quad(0x41332d,line(i,-1),a,b,line(i,1))
    }
    const a1=p(end*s,shoulder,-knee),a2=p(end*s,shoulder,knee),tip=p(hip*s,ridge,0)
    body.roof.tri(tile,a1,tip,a2,[0,0],[knee/2.09,Math.hypot(ridge-shoulder,end-hip)/1.984],[knee/1.045,0])
    const x=width*.5*s
    // Continue the limewash coordinates of the rendered wing up under
    // the rake so the younger plaster still shows patches of old brick.
    const uv=(z:number,y:number):P=>[(z+d/2)*.37,20.1+(y-base)*.276]
    for(const [a,b,l,h] of [[d/2,d/2,eave-.024,rake],[d/2,knee,rake,shoulder]]){
      render.tri(ochre,p(x,l,-a),p(x,h,-b),p(x,h,b),uv(-a,l),uv(-b,h),uv(b,h))
      render.tri(ochre,p(x,l,-a),p(x,h,b),p(x,l,a),uv(-a,l),uv(b,h),uv(a,l))
    }
    beam(body.wood,0x684930,a1,a2,.134,.126)
    for(const k of sides){
      const a=k>0?a2:a1
      beam(body.wood,0x684930,p(end*s,eave,depth*k),a,.116,.148)
      rod(body.wood,tile,a,tip,.097,8)
    }
    const chimney=7.807*s
    body.stone.box(0xe3c595,f,chimney,ridge-.168,0,1.08,2.911,.809)
    body.stone.box(0xd0b897,f,chimney,ridge+1.224,0,1.266,.193,.936)
    trim.stone.box(0x88725d,f,chimney,ridge+1.348,0,1.217,.071,.916)
    trim.wood.box(0x383128,f,chimney,ridge+1.393,0,.82,.018,.638)
    body.wood.box(0x715031,f,0,eave-.071,s*(depth-.231),width+.435,.133,.485)
    body.iron.box(0x645546,f,0,eave,s*depth,width+.494,.099,.085)
  }
  rod(body.wood,tile,p(-hip,ridge,0),p(hip,ridge,0),.097,8)
  const wallN=d/2+forward,lip=wallN+.381
  const crown=base+peak,soffit=base+eaves
  const apex=p(0,crown,lip)
  const half=centre/2
  render.tri(rose,p(-half,soffit,wallN),p(0,crown,wallN),p(half,soffit,wallN))
  rod(body.wood,red,apex,p(0,crown,0),.081,8)
  for(const s of sides){
    const x=s*half
    render.quad(rose,p(x,base-.023,d/2),p(x,soffit,d/2),p(x,soffit,wallN),p(x,base-.023,wallN))
    render.quad(rose,p(x,eave,0),p(x,soffit,0),p(x,soffit,d/2),p(x,eave,d/2))
    const corner=p(x*1.043,soffit,lip)
    body.roof.quad(red,corner,p(x*1.043,soffit,0),p(0,crown,0),apex,3.257,lip/2)
    beam(body.wood,0xe2b995,corner,apex,.191,.183)
    beam(trim.wood,0x784c35,p(x*1.044,soffit+.091,lip+.071),p(0,crown+.091,lip+.071),.08,.069)
    body.wood.box(0xae8061,f,x+s*.126,soffit-.054,lip*.5,.356,.161,lip)
  }
}

export function countrySeat(w:Yard){
  const {f,w:width,d,p}=rosendal
  const base=floor(f)
  const end:Exterior={family:'render',colour:ochre,sash:join,wood:join,cap:0xe1b873,bays:3,rows:[[.66,2.682],[3.796,6.079]]}
  const out=turn(f,0,d/2+forward)
  w.raise(base,()=>{
    front(w,along(p[2],p[3]),width,high,{...end,bays:9,door:[4]},541)
    front(w,along(p[1],p[2]),d,high,end,344)
    front(w,along(p[3],p[0]),d,high,{...end,blind:[0]},432)
  })
  const {body}=w
  body.stone.box(0x837665,f,0,base-.102,0,width+.057,.574,d+.042)
  for(const s of sides){
    const side=turn(f,s*(width+centre)*.25,d/2)
    elevation(w,side,(width-centre)/2,base,s)
    const x=(width-.664)*.5*s
    rod(w.trim.iron,0x655444,f.pos(x,base+.263,d/2+.115),f.pos(x,base+high-.452,d/2+.115),.052,8)
    rod(w.trim.iron,0x655444,f.pos(x,base+high-.452,d/2+.115),f.pos(x,base+high,d/2+.414),.052,8)
    rod(w.trim.iron,0x655444,f.pos(x,base+.263,d/2+.115),f.pos(x,base+.146,d/2+.321),.061,8)
  }
  elevation(w,out,centre,base)
  roof(w,base)
  body.stone.box(0x857664,out,0,base+.027,.461,5.992,.181,.364)
  body.stone.box(0xa48d76,out,0,base+.04,.103,5.824,.438,.399)
  prop(box(out,0,-forward/2,centre,forward))
  prop(box(out,0,.231,5.992,.468))
}

// Just beyond the poplars there is a lower yellow house with two
// storeys of white windows. A picket fence continues in front of it.
export function neighbour(w:Yard){
  const home=others[0]
  const {f,w:width,d,p}=home,base=floor(f)
  const end:Exterior={family:'render',colour:0xedbd62,sash:0xeee1c5,wood:join,cap:0xc99759,bays:3,
    rows:[[.741,2.565],[3.281,5.293]]}
  const g=along(p[0],p[1])
  const h=5.84
  w.raise(base,()=>{
    front(w,along(p[2],p[3]),width,h,{...end,bays:6,door:[3]},197)
    front(w,along(p[1],p[2]),d,h,end,943)
    front(w,along(p[3],p[0]),d,h,end,248)
    pitched(w.body,p,h,3.53,0x6a392a,.199)(.375,0xc8ab7a)
  })
  const cuts:Hole[]=[]
  for(let i=0;i<6;i++)for(const j of [0,1]){
    const [y,top]=end.rows[j]
    const o={x:width*(i+.5)/6,y:base+y,w:1.393,h:top-y}
    if(!j&&i===2){
      o.y=base+.154
      o.h=top-.154
      door(w,g,o)
      w.body.stone.box(0x957f6c,g,o.x,base+.043,.16,1.684,.227,.476)
    }else{
      windowLight(w,g,o,189+i*4+j,0xf5ebd6,j&&i>=4?2.36+(i-4)*.391:0)
      if(j&&i===5)dress(g)('plantpot',o.x-.274,o.y+.006,.032,.271)
    }
    cuts.push(o)
  }
  pierced(w.body.get('render'),g,width,end.colour,base+h,cuts,base-.023)
  cornice(w.body,g,width,base+h-.023,0xd4a15b)
  w.body.stone.box(0x837665,f,0,base-.103,0,width+.057,.518,d+.052)
}
