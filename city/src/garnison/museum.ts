import type {Group} from 'three'
import {hang} from '../archway'
import type {Frame} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {Chapel,brass,cream,gable,ivory,pier} from '../latin/craft'
import {cornice,sash,sides} from '../mason'
import {raised,rod} from '../moulding'
import {board} from '../nytorv/trade'
import {pitched} from '../pitched'
import {source} from '../spirit/lights'
import {overheadGate} from '../world'
import {collections} from './collection'
import {lustre} from './gallery'
import {courtEdges,courtFar,cuts,depth,hall,turn} from './site'

const eave=10.247,height=5.37,green=0x46584e,walnut=0x654328,blue=0x637b78
const sand=0xd4b383,terra=0xb98664

function wall(w:Chapel,f:Frame,span:number,door:number,count:number){
  const {body,trim,windows}=w
  const p=f.pos
  function fill(a:number,b:number,l:number,h:number){
    pier(body.get('render'),sand,f,a,b,l,h,-.229,.458)
    pier(body.get('whitewash'),blue,f,a,b,l,Math.min(h,height),-.461,.047)
  }
  const pitch=2*span/count

  for(let i=0;i<count;i++){
    const a=-span+i*pitch,b=a+pitch,x=(a+b)*.5
    const u=door&&i===1?door:.829
    fill(a,x-u,-.064,height)
    fill(x+u,b,-.064,height)
    const entrance=u===door
    fill(x-u,x+u,entrance?3.43:4.592,height)
    if(entrance){
      for(const s of sides)body.stone.box(cream,f,s*door,1.697,-.142,.163,3.519,.839)
      body.stone.box(cream,f,0,3.47,.051,2*door+.527,.232,.414)
      gable(body,f,0,4.259,.112,door+.791,.703,cream)
      board(w,f,0,3.903,3.318,'KGL. KONSTMUSEUM',0x44483d,.448)
      overheadGate(rectangle(f,-u,u,-.431,.412),3.29)
      hang(trim,f,0,2*u,3.369,.164,1.687,green)
    }else{
      fill(x-u,x+u,-.064,1.191)
      for(const [batch,c] of [[body.get('crownGlass'),0xd9dfd9],[windows,0xffffff]] as const){
        batch.quad(c,p(x-u,1.191,-.178),p(x-u,4.592,-.178),p(x+u,4.592,-.178),p(x+u,1.191,-.178),4,8)
      }
      for(const j of [-2,-1,0,1,2])body.wood.box(cream,f,x+j*u*.5,2.898,-.166,
        j%2?.036:.096,3.484,.149)
      for(let j=0;j<=8;j++)trim.wood.box(cream,f,x,1.203+j*.422,-.163,2*u,j%4?.041:.107,.15)
      for(const y of [1.162,4.641])body.stone.box(cream,f,x,y,-.211,1.883,.131,.769)
      for(const s of sides){
        body.wood.box(cream,f,x+s*u,2.899,-.447,.122,3.594,.181)
        trim.wood.box(cream,f,x+s*u,2.899,.022,.132,3.577,.109)
      }
      body.get('straw').box(terra,f,x,.346,.023,2*u,.747,.103)
    }
    const y=6.548
    fill(a,b,height,y)
    fill(a,x-.762,y,y+2.678)
    fill(x+.762,b,y,y+2.678)
    fill(a,b,y+2.678,eave)
    sash(body,trim,f,{x,width:1.524,h:2.678,y,id:1594+i,frame:cream,small:true,trim:cream,room:-1})
    if(!door){
      for(const s of sides){
        body.get('whitewash').box(0xb49874,f,x+s*.724,.522,-.496,.104,1.023,.139)
      }
      body.wood.box(walnut,f,x,1.023,-.503,pitch,.098,.173)
      body.wood.box(walnut,f,x,.076,-.484,pitch,.174,.241)
    }
  }
  body.stone.box(cream,f,0,5.984,.057,2*span,.193,.196)
  cornice(body,turn(f,-span,0,1,0),2*span,eave,cream)
}

function cases(w:Chapel){
  const {body,trim}=w
  const p=hall.pos
  body.get('floorboards').quad(0xc69b69,p(-courtFar,.037,-depth*.5),p(-courtFar,.037,depth*.5),
    p(courtFar,.037,depth*.5),p(courtFar,.037,-depth*.5),4,16)
  body.get('whitewash').box(0xe4ddca,hall,0,height+.048,0,courtFar*2,.101,depth)
  for(const s of sides){
    for(const n of [1.421,4.056]){
      body.wood.box(walnut,hall,0,.044,s*n,courtFar*2,.012,.097)
      trim.wood.box(0xd8b56f,hall,0,.049,s*(n+.013),courtFar*2,.012,.021)
    }
    for(const n of [3.683,5.168]){
      const x=n>4?.178:.097
      body.stone.box(cream,hall,0,height-x*.5,n*s,courtFar*2,x,.189)
      trim.iron.box(brass,hall,0,height-x-.028,n*s,courtFar*2,.043,.081)
    }
  }
  for(const u of cuts){
    const g=turn(hall,u,0,0,1)
    for(const s of sides){
      const x=s*3.35
      body.get('whitewash').box(blue,g,x,height*.5,0,3.8,height,.324)
      for(const n of [-.189,.189])for(const a of [1.49,4.14]){
        const v=turn(g,s*a,n,Math.sign(n),0)
        body.wood.box(cream,v,0,2.47,0,.322,5,.211)
        raised(trim.wood,ivory,v,0,2.493,.122,.16,4.496,.031,.023)
      }
      for(const h of [.153,4.746])body.stone.box(cream,g,x,h,0,3.907,.213,.691)
    }
    body.get('whitewash').box(cream,g,0,4.831,0,3.241,1.141,.522)
    for(const s of sides){
      const side=turn(g,0,s*.276,s,0)
      board(w,side,0,4.68,2.785,s*u>0?'KUNSTKAMMER':s>0?'ANTIKKER':'KUNSTSAGER')
    }
    overheadGate(rectangle(g,-1.47,1.47,-.311,.313),4.267)
  }
  for(const x of [-16,0,16]){
    const center=hall.point(x,0)
    body.stone.post(cream,center,5.251,height,.678,.711,16)
    lustre(w,hall,x,0,3.173,2.15,.723)
  }
}

export function buildMuseum(parent:Group){
  const w=new Chapel()
  for(const {f,wide,door,bays} of courtEdges)wall(w,f,wide,door,bays)
  const stack=pitched(w.body,rectangle(hall,-courtFar,courtFar,depth/2,-depth/2),eave,4.373,0x854630,.21)
  for(const k of [.069,.327,.669,.939])stack(k,0xbc8f68,.877)
  source(w,'Kunst window')
  cases(w)
  const center=hall.point(0,0)
  w.body.finish(parent,'Det Kongelige Konstmuseum',center,411)
  w.trim.finish(parent,'Konstmuseet · rammer',center,96)
  w.fine.finish(parent,'Konstmuseet · tavler',center,68)
  const collection=new Chapel()
  collections(collection)
  collection.body.finish(parent,'Konstmuseet · sale',center,94)
  collection.trim.finish(parent,'Konstmuseet · samlinger',center,58)
  collection.fine.finish(parent,'Konstmuseet · kabinetter',center,44)
}
