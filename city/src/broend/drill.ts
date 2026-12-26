import type {Group} from 'three'
import {type Frame} from '../geometry'
import {Work,cornice,shifted,archFace,arch} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {at,axis,bent,drillBays,drillStart as start,drillEnd as end,drillHeight as height,
  low,high,pt,signs} from './site'
import {ivory,panes,soot,wood} from './joinery'

const half=(high-low)/2,middle=(low+high)/2
const roof=0x9a412b,red=0x733e34,paint=0x504839
const plaster=0xb9a376,loft=height+5.734

function doorway(w:YardWork,f:Frame,x:number,span:number){
  const {body,trim}=w
  const gap=span/2,h=3.595
  for(const s of signs){
    const u=x+s*(gap+.137),centre=x+s*(gap*1.52+.079)
    body.wood.box(wood,f,u,h/2,-.141,.267,h+.061,.577)
    body.stone.box(0x918471,f,u,.268,-.149,.418,.582,.641)
    body.wood.box(red,f,centre,h/2,.247,gap,h-.064,.095)
    for(let i=-4;i<=4;i++)trim.wood.box(i%2?red:0x714639,f,centre+i*gap/9,h/2,.306,gap/9-.007,h-.086,.054)
    for(const y of [.468,1.851,3.151])body.iron.box(soot,f,centre,y,.35,gap-.166,.081,.078)
    beam(trim.wood,0x6a4836,f.pos(u,.519,.372),f.pos(centre+s*.611,3.204,.372),.096,.089)
  }
  body.wood.box(wood,f,x,h+.126,-.13,span+.637,.268,.588)
  body.stone.box(0xafa38c,f,x,h+.358,.118,span+.944,.184,.491)
  const rim=archFace(f,x,4.039,1.184,1.143)
  arch(trim.stone,0xb7aa8e,rim,0,.171,.011,.106,13)
  dress(f)('lantern',x,4.053,.248,0,1.084)
}

function face(w:YardWork,f:Frame,length:number,openings:Hole[],back=false){
  const {body}=w
  const inner=shifted(f,0,-.331)
  pierced(body.get('render'),f,length,plaster,height,openings)
  pierced(body.get('whitewash'),inner,length,0xc8b899,height,openings)
  for(const o of openings){
    recess(body.stone,f,o,0xb3a38b,.331)
    if(o.y<0)doorway(w,f,o.x,o.w)
    else{
      panes(w,f,o,-.128,paint,4,back?4:8)
      body.stone.box(0xb3a48b,f,o.x,o.y-.063,-.118,o.w+.28,.166,.613)
    }
  }
  cornice(body,f,length,height-.053,ivory)
}

function ranges(w:YardWork){
  for(const s of signs){
    const street=s<0
    const f=street?at(end,low,start,low):at(start,high,end,high)
    const cuts:Hole[]=[]
    for(let i=0;i<34;i++){
      const x=4*i+2
      if(!street&&drillBays.includes(i))cuts.push({x,y:-.094,w:2.964,h:3.689})
      else cuts.push({x,y:street?2.846:1.027,w:1.856,h:street?2.126:3.972})
      if(!street&&drillBays.includes(i))continue
      w.body.stone.box(0x796c59,f,x,.264,-.032,4.003,.586,.464)
      w.body.wood.box(0x795b43,f,x,.752,-.369,4.003,.179,.106)
    }
    face(w,f,end-start,cuts,street)
    for(let i=0;i<=34;i+=5){
      const x=i*4+.337
      rod(w.trim.iron,0x70604e,f.pos(x,.193,.161),f.pos(x,height-.152,.161),.064)
    }
  }
}

function ends(w:YardWork){
  for(const s of signs){
    const f=s<0?at(start,low,start,high):at(end,high,end,low),p=f.pos
    face(w,f,half*2,[{x:half,y:-.094,w:3.27,h:3.689},...signs.map(k=>({x:half+k*4.549,y:2.28,w:1.728,h:2.347}))])
    // A small light in the triangular gable ventilates the loft.
    const b=w.body.get('render')
    for(const d of signs){
      const edge=half+d*half
      b.tri(plaster,p(edge,height,0),p(half,loft,0),p(half,height,0))
      beam(w.body.wood,0x674937,p(edge+.251*d,height-.096,.142),p(half,loft+.14,.142),.204,.206)
    }
    w.body.wood.box(0x38322f,f,half,height+1.607,.121,1.768,1.493,.126)
    for(const y of [height+.814,height+2.406])w.body.stone.box(ivory,f,half,y,.15,1.936,.107,.301)
    for(let i=-2;i<=2;i++)w.trim.wood.box(ivory,f,half+i*.427,height+1.607,.194,.069,1.55,.092)
  }
}

function frame(w:YardWork){
  const {body,trim}=w,p=axis.pos
  for(const s of signs){
    const v=s>0?high:low,x=start-.347,y=end+.347
    body.roof.quad(roof,p(x,height-.11,v+.332*s),p(x,loft,middle),
      p(y,loft,middle),p(y,height-.11,v+.332*s),(y-x)/2.057,4.332)
    for(let i=1;i<34;i++){
      const u=start+4*i
      body.wood.box(wood,axis,u,height/2,v-.471*s,.233,height,.293)
      beam(body.wood,0x71533e,p(u,3.958,v-.417*s),p(u,5.815,v-2.376*s),.206,.199)
      trim.iron.box(soot,axis,u,3.61,v-.469*s,.254,.137,.325)
    }
    body.wood.box(0x583f30,axis,(start+end)/2,5.449,v-.493*s,end-start,.141,.184)
  }
  body.roof.box(0x88402b,axis,bent(16)+2,loft,middle,end-start+.653,.177,.263)
  for(let i=0;i<=34;i++){
    const u=start+4*i
    body.wood.box(wood,axis,u,5.734,middle,.267,.29,2*half+.191)
    if(i===34)continue
    for(let j=1;j<=4;j++)trim.wood.box(0x967555,axis,u+.8*j,5.959,middle,.081,.133,half*2)
  }
  body.get('floorboards').quad(0xe0bd93,p(start,.027,low),p(start,.027,high),p(end,.027,high),p(end,.027,low),45,4.51)
  body.get('whitewash').quad(0x96785c,p(start,height,low),p(start,height,high),
    p(end,height,high),p(end,height,low),45,4.51)
}

export function buildDrill(parent:Group){
  const body=new Work(),trim=new Work(),w={body,trim}
  ranges(w)
  ends(w)
  frame(w)
  const centre=pt((start+end)/2,middle)
  body.finish(parent,'Eksercerhuset',centre,531)
  trim.finish(parent,'Eksercerhuset · vinduer',centre,163)
}
