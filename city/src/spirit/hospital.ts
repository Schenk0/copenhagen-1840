import {Group} from 'three'
import {random} from '../geometry'
import {sides} from '../mason'
import {mould,pointed,turnings} from '../trinity/carving'
import {Chapel,cream,grey,plaster} from '../latin/craft'
import {chandelier} from './lighting'
import {source} from './lights'
import {memorials} from './memorials'
import {slabs} from './slabs'
import {at,axis,base,hallHeight,hospital,infirmary,middle,pt,side} from './site'
import {web} from './vault'
import {ward} from './ward'

const {a,b}=hospital
const west=a+1.211,east=b-1.197,peak=3.813
const north=infirmary[5],south=infirmary[0]

function paving(w:Chapel){
  const block=w.body.get('honed')
  const rng=random(1651),palette=[0x9a8b7b,0xb09d88,0xa39a8b,0xad9984,0x948677,0x978e84]
  block.quad(0x46382d,at(west-.09,base-.016,south-.104),at(east+.113,base-.016,south-.104),at(east+.113,base-.016,north+.123),at(west-.09,base-.016,north+.123))
  for(let i=0;i<16;i++)for(let j=0;j<49;j++){
    const u=west-.044+(east-west+.088)*i/16,n=south-.072+(north-south+.146)*j/49
    const p=(s:number,t:number)=>at(u+s*.603,base,n+t*.598)
    const r=rng(),k=rng()
    block.quad(palette[Math.floor(rng()*palette.length)],p(0,0),p(1,0),p(1,1),p(0,1),.509+r*.349,.572+k*.311)
  }
}

// The four granite shafts had been boxed inside stepped square masses
// of whitewashed brick by 1784. The older shafts reappeared only in 1893.
function piers(w:Chapel){
  const {body,trim}=w
  const lime=body.get('whitewash')
  for(const n of infirmary.slice(1,-1)){
    body.stone.box(grey,axis,middle,.592,n,1.346,.792,1.346)
    lime.box(plaster,axis,middle,2.088,n,.956,3.713,.956)
    for(let i=0;i<4;i++){
      const a=i*Math.PI*.5
      const f=side(middle,n,Math.cos(a),Math.sin(a))
      trim.stone.box(cream,f,0,.961,.433,1.397,.103,.531)
      lime.box(plaster,f,0,2.347,.498,.625,2.739,.367)
      trim.stone.box(cream,f,0,2.407,.651,.451,2.683,.169)
      for(const s of sides)trim.stone.box(cream,f,s*.411,2.407,.529,.099,2.687,.099)
      for(const [h,r] of [[peak-.387,.691],[peak-.201,.736],[peak-.067,.811]]){
        trim.stone.box(cream,f,0,h,.522,r,.114,r*.723)
      }
    }
    body.stone.box(0xb9ac98,axis,middle,peak,n,1.553,.148,1.553)
    lime.box(plaster,axis,middle,peak+.116,n,1.409,.163,1.409)
    turnings(lime,cream,axis,middle,n,[[peak+.041,.696],[peak+.333,.573],[peak+.471,.344],[peak+.516,0]],8)
  }
}

function aisles(w:Chapel){
  const {body}=w
  for(const s of sides){
    const l=s<0?west:middle,r=s<0?middle:east
    for(let j=1;j<infirmary.length;j++){
      const n=infirmary[j-1],v=infirmary[j]
      web(w,[[l,n],[r,n],[r,v],[l,v]],peak,hallHeight,false,true)
      if(j===5)continue
      const u=s<0?l:r
      body.stone.box(0xb5ab9b,axis,u,.637,v,.431,.9,1.023)
      body.get('whitewash').box(plaster,axis,u,2.493,v,.409,2.933,.696)
      body.stone.box(cream,axis,u,peak-.083,v,.56,.183,.862)
    }
  }
  for(const n of [south,north]){
    w.body.get('whitewash').box(plaster,axis,middle,2.057,n,.811,3.749,.338)
    w.trim.stone.box(cream,axis,middle,peak-.099,n,.926,.161,.543)
  }
  const f=side(4.086,south,1,0)
  const head=pointed(f,0,2.716,1.271,.759)
  const color=0xd4cabe
  mould(w.trim.stone,0xc3b39f,head,[[0,.011],[0,.087],[.041,.121],[.134,.129],[.181,.036],[.213,.004]])
  const lime=body.get('whitewash')
  lime.box(color,f,0,1.434,.013,2.55,2.583,.047)
  for(const s of sides)w.trim.stone.box(0xc3b39f,f,s*1.356,1.472,.093,.203,2.507,.093)
  for(let i=0;i<16;i++)lime.tri(color,f.pos(0,2.709,.033),head(i/8-1,0,.033),head((i+1)/8-1,0,.033))
}

export function burialHall(parent:Group){
  const hall=new Group(),w=new Chapel()
  hall.name='Helliggeistes hospital'
  parent.add(hall)
  const centre=pt(middle,hospital.door)
  ward(w)
  paving(w)
  piers(w)
  aisles(w)
  slabs(w)
  memorials(w)
  chandelier(w,(west+middle)*.5,(infirmary[4]+north)*.5,3.087,hallHeight,'ward')
  source(w,'Helliggeistes hospital window')
  w.body.finish(hall,'Helliggeistes · kapel',centre,194)
  w.trim.finish(hall,'Helliggeistes · gravsteder',centre,102)
  w.fine.finish(hall,'Helliggeistes · tavler',centre,78)
}
