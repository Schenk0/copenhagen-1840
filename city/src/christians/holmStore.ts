import {DoubleSide,type Group,MeshBasicMaterial} from 'three'
import {type Batch,type Frame} from '../geometry'
import {Chapel,gable,iron,pier} from '../latin/craft'
import {cornice,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {winch} from '../nyhavn/storehouse'
import {ring} from '../timbers'
import {archTop,mould,pointed} from '../trinity/carving'
import {glass,warehouse} from '../windows'
import {warehouseFloor} from './holmFloor'
import {bay,big,centre,court,depth,middle,road,small,store,wallDepth,width} from './holmPlan'
import {granite,lead} from './lights'
import {axis,pt,side} from './site'
import {boards,pulley} from './stores'

const straw=0xceab72,brick=0xb48c5d,beige=0xd6c6a9,frame=0xefe3c9
const tar=0x463226,pine=0x735035,tile=0x514b46,red=0x88392a,ash=0x64594b
const attic=10.067,peak=16.867,loft=13.188,sky=.409
const {street,yard,start,end}=store
const faceHalf=1.493*bay
export const tackle={f:court,x:-.387,n:1.877,y:13.177,land:7.102}

type Opening={x:number;r:number;low:number;spring:number;rise:number}

function head(b:Batch,f:Frame,o:Opening,n:number,c:number){
  const at=pointed(f,o.x,o.spring,o.r,o.rise)
  for(let i=0;i<12;i++){
    const a=at(i/6-1,0,n),v=at((i+1)/6-1,0,n)
    b.tri(c,f.pos(o.x,o.spring,n),a,v,[1,0],[1-Math.cos(Math.PI*i/12),.573*Math.sin(Math.PI*i/12)],
      [1-Math.cos(Math.PI*(i+1)/12),.573*Math.sin(Math.PI*(i+1)/12)])
  }
}

// The arch lining is cut all the way through the masonry on the loading
// floor. The two upper tiers only need a reveal as far back as the sash.
function reveal(w:Chapel,f:Frame,o:Opening,top:number,ground=false){
  const {body,trim}=w
  const {x,r,low,spring,rise}=o
  const at=pointed(f,x,spring,r,rise)
  const d=ground?wallDepth:.267
  const skin=body.get('straw')
  for(const s of sides)body.stone.box(brick,f,x+s*(r+.028),(low+spring)*.5,-d*.5,.056,spring-low,d)
  const lime=body.get('render')
  for(let i=0;i<12;i++){
    const a=at(i/6-1,0,.002),b=at((i+1)/6-1,0,.002)
    // Keep the same metre UV range as wall(). Zero-based UVs pick
    // the plinth texture and leave a rectangle over every opening.
    const u=(x-r*Math.cos(i*Math.PI/12))*.37,v=(x-r*Math.cos((i+1)*Math.PI/12))*.37
    const h=20.1+top*.276
    lime.tri(straw,a,[a[0],top,a[2]],[b[0],top,b[2]],[u,20.1+a[1]*.276],[u,h],[v,h])
    lime.tri(straw,a,[b[0],top,b[2]],b,[u,20.1+a[1]*.276],[v,h],[v,20.1+b[1]*.276])
  }
  if(ground)archTop(body.get('whitewash'),beige,at,-wallDepth-.002,top,12)
  mould(skin,brick,at,[[0,-d],[0,.006],[.039,.02],[.176,.021],[.19,-.028]],12)
  const z=r>.8?.024:.014
  for(let i=1;i<12;i++){
    const a=i/6-1
    rod(trim.stone,0x92755a,at(a,.032,z),at(a,.17,z),.006,4)
  }
}

function shutters(w:Chapel,f:Frame,o:Opening,n:number,swing:number,closed=false){
  const {x,r,spring:y,low,rise}=o
  const offset=closed?0:swing*(r*2+.036)
  const hinge=closed?swing:-swing
  const paint=x<0?0x934032:red
  const u=x+offset
  const count=Math.ceil(r*2/.151)
  for(let i=0;i<count;i++){
    const v=(i+.5)*2/count-1,h=y-low+rise*Math.sqrt(1-v*v)-.013
    w.body.wood.box(paint,f,u+r*v,low+h*.5,n,2*r/count-.005,h,.071)
  }
  for(const h of [low+.199,y-.164]){
    w.trim.wood.box(paint,f,u,h,n+.051,r*1.889,.109,.063)
    w.trim.iron.box(iron,f,u+hinge*r*.216,h,n+.088,r*1.591,.041,.039)
    w.trim.iron.box(lead,f,u+hinge*r*.979,h,n+.081,.046,.179,.048)
    for(const k of [.663,-.47])rod(w.fine.iron,lead,f.pos(u+k*r*hinge,h,n+.108),f.pos(u+k*r*hinge,h,n+.119),.015,6)
  }
}

function casement(w:Chapel,f:Frame,o:Opening,id:number,lower=false){
  const {body,trim}=w,{x,r,spring:y,low}=o,p=f.pos
  const h=y-low,n=-.164
  const closed=lower?[2,9,16].includes(id%22):id%7===2
  if(!lower){
    glass(body.panes,0xd9d3be,id,p(x-r,low,n),p(x-r,y,n),p(x+r,y,n),p(x+r,low,n),warehouse,true)
    head(body.wood,f,o,n,tar)
  }else{
    for(const b of closed?[body.get('crownGlass')]:[body.get('crownGlass'),w.windows]){
      const c=b===w.windows?0xffffff:0xccdccf
      b.quad(c,p(x-r,low,n),p(x-r,y,n),p(x+r,y,n),p(x+r,low,n),4,4)
      head(b,f,o,n,c)
    }
  }
  const tone=lower?beige:frame
  body.stone.box(granite,f,x,low-.059,-.089,r*2+.169,.119,.441)
  for(const s of sides)trim.wood.box(tone,f,x+s*(r-.031),low+h*.5,n+.014,.068,h,.109)
  trim.wood.box(tone,f,x,low+.031,n+.023,r*2,.062,.105)
  trim.wood.box(tone,f,x,low+h*.5+o.rise*.5,n+.029,.057,h+o.rise,.094)
  for(let i=1;i<=4;i++)trim.wood.box(tone,f,x,low+h*i/4,n+.035,r*2,i===2?.049:.022,.048)
  if(lower)for(const s of sides)trim.wood.box(tone,f,x+s*r*.5,low+h*.5,n+.029,.022,h,.051)
  mould(trim.wood,tone,pointed(f,x,y,r,o.rise),[[-.046,n-.043],[-.046,n+.059],[.004,n+.057],[.004,n-.052]],10)
  if(lower){
    if(closed)shutters(w,f,o,-.039,1,true)
    return
  }
  const edge=Math.abs(x)>bay*4.5
  const s=x>0?1:-1
  shutters(w,f,o,closed||edge?-.044:.107,s,closed||edge)
}

function leafPair(w:Chapel,f:Frame,o:Opening,n:number,open:boolean,c:number){
  const {body,trim}=w,{x,r,low,spring:y}=o
  for(const s of sides){
    const u=x+s*(open?r*1.502:r*.499)
    boards(w,f,u,n,low,r*.491,y-low,c,s*(open?-1:1))
  }
  if(open)return
  head(body.wood,f,o,n,c)
  body.wood.box(tar,f,x,(low+y)*.5,n-.049,r*2,y-low,.037)
  const a=x-.137,h=low+(y-low)*.442
  trim.iron.box(iron,f,x,h,n+.089,.441,.067,.041)
  trim.iron.box(lead,f,a,h,n+.122,.08,.134,.072)
  ring(trim.iron,iron,f,a,h-.087,n+.2,.087,.015)
}
function gate(w:Chapel,f:Frame,o:Opening,open:boolean){
  const {body,trim}=w,{x,r,spring:y}=o
  const p=f.pos
  for(const s of sides){
    const u=x+s*(r+.126)
    body.stone.box(ash,f,u,.279,-.19,.25,.563,.567)
    body.stone.post(granite,f.point(u,.176),-.011,.593,.171,.067,9)
    body.wood.box(tar,f,x+s*(r-.044),y*.5,-.203,.082,y,.218)
  }
  if(!open){
    leafPair(w,f,o,-.226,false,red)
    for(const z of [.431,y-.282])trim.wood.box(pine,f,x,z,-.361,r*2-.122,.138,.151)
    return
  }
  // Fold the real, full-height leaves against the inside walls. The
  // covers above the shutters arch over a cart rather than a fanlight.
  for(const s of sides){
    const g=shifted(f,x+s*(r*1.511),-wallDepth-.134)
    boards(w,g,0,0,.052,r*.5,y-.027,red,-s)
    for(const q of [.321,y-.327]){
      trim.wood.box(tar,g,0,q,-.056,r,.102,.049)
      trim.iron.box(lead,f,x+s*r,q,-.427,.069,.17,.41)
      trim.iron.box(iron,g,-s*r*.149,q,-.094,r*.771,.045,.033)
    }
    ring(trim.iron,iron,g,s*(r*.5-.219),1.217,-.119,.097,.016)
  }
  const d=-wallDepth*.486
  w.skylight.quad(0xffffff,p(x-r,0,d),p(x-r,y,d),p(x+r,y,d),p(x+r,0,d))
  head(w.skylight,f,o,d,0xffffff)
}

function groundFloor(w:Chapel,f:Frame,rear:boolean){
  const {body}=w
  function fill(a:number,b:number,y:number,h:number){
    pier(body.get('straw'),brick,f,a,b,y,h,-wallDepth*.5,wallDepth)
    wall(body.get('render'),straw,f,a,b,y,h,.002)
    wall(body.get('whitewash'),beige,f,a,b,y,h,-wallDepth-.003)
    if(!y)pier(body.stone,ash,f,a,b,0,.343,-.253,wallDepth+.057)
  }
  const top=3.758
  let a=-width/2
  for(let i=-5;i<=5;i++){
    const x=i*bay,door=i===0||Math.abs(i)===4
    const o={x,low:door?0:.988,r:door?(i===0?big:small):.546,spring:door?(i===0?2.911:2.683):2.439,rise:door?.388:.232}
    const l=x-o.r,u=x+o.r
    fill(a,l,0,top)
    if(o.low)fill(l,u,0,o.low)
    reveal(w,f,o,top,true)
    if(door)gate(w,f,o,i<=0)
    else casement(w,f,o,5+i+(rear?11:0),true)
    a=u
  }
  fill(a,width/2,0,top)
}
function loading(w:Chapel,f:Frame,o:Opening,open:boolean){
  const {body}=w,p=f.pos
  const {x,r,low,spring:y}=o
  leafPair(w,f,o,open?.092:-.117,open,red)
  body.wood.box(tar,f,x,low-.083,-.24,r*2+.283,.159,.916)
  if(!open)return
  head(body.wood,f,o,-1.151,tar)
  body.wood.box(0x261d17,f,x,(low+y)*.5,-1.171,r*2,y-low,.044)
  for(const s of sides)body.wood.box(pine,f,x+s*r,(low+y)*.5,-.707,.1,y-low,1.016)
  body.wood.quad(tar,p(x-r,y,-1.171),p(x-r,y,0),p(x+r,y,0),p(x+r,y,-1.171))
  body.wood.box(pine,f,x,low-.051,-.76,r*2,.091,.982)
  if(f===court&&o.low===tackle.land)return
  const put=dress(f)
  put('case',x+.27,low,-.519,.12)
  put('sack',x-.348,low,-.433,.061,1.267)
}
function tiers(w:Chapel,f:Frame,rear:boolean){
  const {body}=w
  const c=body.get('render')
  for(let j=0;j<3;j++){
    const bottom=[3.758,6.712,attic][j],top=[6.712,attic,loft][j]
    const from=j===2?1:5,l=j===2?faceHalf:width/2
    let a=-l
    for(let i=-from;i<=from;i++){
      const x=i*bay,centre=i===0
      const floor=[3.932,tackle.land,attic+.159][j]
      const low=centre?floor:floor+.566,r=centre?.839:.432
      const o={x,low,r,spring:low+(centre?2.016:1.009),rise:centre?.301:.176}
      wall(c,straw,f,a,x-r,bottom,top)
      wall(c,straw,f,x-r,x+r,bottom,low)
      reveal(w,f,o,top)
      if(!centre)casement(w,f,o,827+i*3+j+(rear?241:0))
      else loading(w,f,o,rear?j===1:j===0||j===2)
      a=x+r
    }
    wall(c,straw,f,a,l,bottom,top)
  }
}

function roofHatch(w:Chapel,f:Frame,x:number,row:number){
  const p=f.pos
  const n=row?-2.871:-.656,h=attic+(row?3.161:.961),r=.474
  for(const s of sides){
    const a=x+r*s
    w.body.wood.tri(ash,p(a,h,n),p(a,h+1.018,n),p(a,h+1.019,n-1.228))
    w.body.roof.quad(tile,p(a,h+1.03,n+.111),p(x,h+1.291,n+.111),
      p(x,h+1.291,n-1.416),p(a,h+1.031,n-1.416),.324,.733)
    w.trim.wood.box(ash,f,a,h+.474,n,.052,1.093,.111)
  }
  w.body.wood.tri(ash,p(x-r,h+1.017,n),p(x,h+1.286,n),p(x+r,h+1.017,n))
  boards(w,f,x,n,h-.057,r,1.094,red,1)
  w.trim.iron.box(lead,f,x,h-.056,n+.032,r*2+.16,.093,.162)
}
function rooftops(w:Chapel,f:Frame,rear:boolean){
  const {body,trim}=w,p=f.pos,d=depth*.5
  for(const s of sides){
    const a=s*faceHalf,b=s*width*.5
    body.roof.quad(tile,p(a,attic+.073,.315),p(a,peak,-d),p(b,peak,-d),p(b,attic+.073,.315),3.493,5.032)
    const u=s>0?a:-width*.5,len=width*.5-faceHalf
    cornice(body,shifted(f,u,0),len,attic,beige)
    const limit=loft+.074
    body.get('straw').tri(brick,p(a,attic,0),p(a,limit,0),p(a,limit,-3.563))
    body.roof.quad(tile,p(a,limit,.11),p(0,peak,.11),p(0,peak,-d),p(a,limit,-d),2.602,3.54)
    body.roof.tri(tile,p(a,limit,-3.07),p(a,peak,-d),p(0,peak,-d),[0,0],[0,2.1],[2,2.1])
    rod(body.iron,lead,p(a,attic+.079,.263),p(b,attic+.079,.263),.077,8)
    for(let i=0;i<3;i++){
      const v=s*(faceHalf+bay*(i+1))
      roofHatch(w,f,v,0)
      roofHatch(w,f,v+sky*s,1)
    }
    for(let i=0;i<30;i++){
      const x=u+(i+.5)*len/30
      trim.stone.box(beige,f,x,attic-.301,.061,.118,.121,.156)
    }
  }
  gable(body,f,0,loft,0,faceHalf,peak-loft,straw,.97)
  rod(body.iron,lead,p(0,peak,.111),p(0,peak,-d),.081)
  if(rear)winch(w,f,tackle.x,tackle.y+.26,tackle.n)
  else pulley(w,f,0,13.418,1.642,4.619)
}

function gables(w:Chapel){
  for(const s of sides){
    const n=s<0?start:end
    const f=side(middle,n,s,0),a=depth*.5
    pier(w.body.get('straw'),brick,f,-a,a,.014,attic,-wallDepth*.5,wallDepth)
    wall(w.body.get('whitewash'),beige,f,-a,a,0,3.765,-wallDepth-.003)
    wall(w.body.get('render'),straw,f,-a,a,0,attic,.003)
    const p=f.pos
    w.body.get('straw').tri(straw,p(-a,attic,0),p(0,peak,0),p(a,attic,0))
    for(const j of sides)rod(w.body.stone,ash,p(j*a,attic,.011),p(0,peak,.011),.148,7)
  }
  rod(w.body.iron,lead,axis.pos(middle,peak,start),axis.pos(middle,peak,end),.106,9)
  w.body.wood.box(pine,axis,(street+yard)/2,3.891,centre,depth-.5,.144,width-.5)
}

export function buildHolmStore(group:Group){
  const w=new Chapel()
  for(const f of [road,court]){
    const rear=f===court
    groundFloor(w,f,rear)
    tiers(w,f,rear)
    rooftops(w,f,rear)
  }
  gables(w)
  warehouseFloor(w)
  for(const [b,name] of [[w.windows,'Holm window'],[w.skylight,'Holm door']] as const){
    const m=b.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
    if(m){m.name=name;m.visible=false}
  }
  const at=pt(middle,centre)
  w.body.finish(group,'Holms Pakhus · magasin',at,289)
  w.trim.finish(group,'Holms Pakhus · tømmer',at,97)
  w.fine.finish(group,'Holms Pakhus · beslag',at,57)
}
