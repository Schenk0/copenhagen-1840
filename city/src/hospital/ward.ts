import type {Group} from 'three'
import {hang} from '../archway'
import type {Frame} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {Chapel,brass,cream,pier} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {cornice,shutters,sides} from '../mason'
import {raised,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {source} from '../spirit/lights'
import {overheadGate} from '../world'
import {linen} from './bedding'
import {register,supplies} from './supplies'
import {bay,cuts,half,partitions,port,turn,ward,width} from './site'

const ceiling=4.81,eaves=5.238,wall=.531
const sand=0xd9bf97,sage=0x657764,ivory=0xf5ebd7,oil=0x9aa99e,sash=0xe0dbca

function light({body,trim,fine,windows}:Chapel,f:Frame,x:number){
  const r=.723,y=1.056,h=4.046,p=f.pos,z=-.147
  for(const b of [body.get('crownGlass'),windows]){
    b.quad(b===windows?0xffffff:0xd9e1d7,
      p(x-r,y,z),p(x-r,h,z),p(x+r,h,z),p(x+r,y,z),4,8)
  }
  for(const s of sides){
    body.wood.box(sash,f,x+r*s,2.553,z,.081,2.99,.179)
    trim.stone.box(cream,f,x+(r+.073)*s,2.56,.02,.155,3.221,.11)
    trim.wood.box(ivory,f,x+(r+.043)*s,2.56,-wall-.013,.112,3.122,.079)
    fine.iron.box(0x756242,f,x+s*.125,2.153,z-.138,.192,.03,.046)
  }
  body.wood.box(sash,f,x,2.55,z,.108,2.99,.217)
  for(const s of sides)trim.wood.box(sash,f,x+r*.5*s,2.553,z,.031,2.99,.062)
  for(let j=0;j<=8;j++){
    const main=j%4===0
    const w=main?body:trim
    w.wood.box(sash,f,x,y+j*(h-y)/8,z,2*r,main?.084:.034,main?.151:.061)
  }
  body.stone.box(cream,f,x,y-.054,-.193,1.884,.123,.847)
  trim.stone.box(cream,f,x,h+.078,.031,1.78,.167,.118)
  trim.wood.box(ivory,f,x,h+.067,-wall-.004,1.723,.146,.143)
}

function portal({body,trim,fine}:Chapel,f:Frame,x:number){
  for(const s of sides){
    body.stone.box(cream,f,x+(port+.049)*s,1.746,-.196,.188,3.631,.778)
    trim.wood.box(sage,f,x+port*s,1.571,-.172,.108,3.242,.233)
  }
  for(const h of [3.636,3.767])body.stone.box(cream,f,x,h,.053,2.663,.164,h>3.7?.381:.23)
  trim.wood.box(sage,f,x,3.3,.085,1.756,.413,.18)
  lettering(fine.iron,brass,f,x,3.208,.185,'SYGESTUER',.174,1.55)
  hang(trim,f,x,port*2,3.045,.111,1.733,sage)
  overheadGate(rectangle(f,x-port,x+port,-.75,.388),3.071)
}

function range(w:Chapel,s:number){
  const {body,trim}=w
  const f=turn(ward,0,s*width*.5,s,0)
  function fill(a:number,b:number,y:number,h:number){
    const white=body.get('whitewash')
    pier(body.get('render'),sand,f,a,b,y,h,-wall*.5,wall)
    pier(body.stone,0x948678,f,a,b,y,Math.min(h,.642),.013,.051)
    pier(white,ivory,f,a,b,Math.max(1.134,y),h,-wall,.031)
    pier(white,oil,f,a,b,y,Math.min(1.134,h),-wall,.031)
    if(y<.108)pier(body.wood,0x5d6658,f,a,b,.032,.17,-wall-.01,.083)
    if(y<1.135&&h>1.106)pier(trim.wood,sage,f,a,b,1.095,1.153,-wall-.026,.074)
  }
  for(let i=-12;i<=12;i++){
    const x=i*bay,door=i===0||s===1&&cuts.includes(x)
    const r=door?port:.723
    fill(x-bay*.5,x-r,-.057,eaves)
    fill(x+r,x+bay*.5,-.057,eaves)
    fill(x-r,x+r,door?3.061:4.046,eaves)
    if(door){
      portal(w,f,x)
    }else{
      fill(x-r,x+r,-.057,1.056)
      light(w,f,x)
      if(s>0&&[1,6,9,13,16,19,23].includes(i+12))shutters(trim,f,x,1.056,r*2,2.99,sage)
    }
  }
  const left=turn(f,-half,0,1,0)
  cornice(body,left,half*2,eaves-.025,cream)
  for(const u of [-12.01,-4,4,12.01])rod(trim.iron,0x756c61,f.pos(u*bay,.243,.159),f.pos(u*bay,4.996,.159),.049)
  if(s<0)for(let i=0;i<6;i++)dormer(body,left,(i+.5)*half/3,eaves,-.379,182,false,0x925038)
}

function rooms({body,trim,fine}:Chapel){
  const p=ward.pos
  body.get('floorboards').quad(0xc29d71,p(-half,.04,-6.42),p(-half,.04,6.42),
    p(half,.04,6.42),p(half,.04,-6.42),4.661,28.599)
  body.get('whitewash').box(ivory,ward,0,ceiling+.066,0,half*2,.132,width)
  for(const s of sides){
    const end=turn(ward,s*(half-.364),0,0,s)
    body.get('whitewash').box(ivory,end,0,2.415,0,width,4.977,.153)
    body.get('whitewash').box(oil,end,0,.54,.08,width,1.16,.031)
    body.wood.box(sage,end,0,1.151,.097,width,.108,.086)
    body.wood.box(0x5d6658,end,0,.117,.091,width,.178,.098)
    body.wood.box(cream,ward,0,4.713,6.127*s,half*2,.196,.134)
    trim.wood.box(ivory,ward,0,4.615,6.127*s,half*2,.077,.198)
    body.wood.box(0x76604d,ward,0,.042,1.253*s,half*2,.013,.087)
  }
  for(const x of partitions){
    const f=turn(ward,x,0,0,1)
    const far=Math.abs(x)>35,mid=Math.abs(x)<6
    for(const s of sides){
      const u=s*3.784
      body.get('whitewash').box(ivory,f,u,ceiling*.5,0,4.968,ceiling,.269)
      body.get('whitewash').box(oil,f,u,.567,0,4.968,1.134,.292)
      for(const h of [.121,1.126])trim.wood.box(sage,f,u,h,0,4.968,h<1?.135:.065,.349)
      body.wood.box(ivory,f,s*1.35,1.788,0,.191,3.628,.448)
      trim.wood.box(sage,f,s*1.295,1.66,0,.102,3.32,.293)
    }
    body.get('whitewash').box(ivory,f,0,4.058,0,2.749,1.505,.265)
    body.wood.box(ivory,f,0,3.461,0,2.882,.279,.415)
    trim.wood.box(cream,f,0,3.624,0,3.043,.091,.524)
    const order=x>0?1:-1
    for(const s of sides){
      const g=turn(f,0,.158*s,s,0)
      const id=(s===order?1:0)+(mid?0:far?2:1)
      const name=id===0?'FORSTUE':id===3?'STUEKONE':'STUE '+(order>0?id:5-id)
      raised(trim.wood,sage,g,0,4,.027,1.986,.483,.072,.028)
      lettering(fine.iron,ivory,g,0,3.899,.115,name,.196,1.721)
    }
    overheadGate(rectangle(f,-1.34,1.34,-.277,.277),3.3)
  }
}

export function buildWard(parent:Group){
  const w=new Chapel()
  for(const s of sides)range(w,s)
  const stack=pitched(w.body,rectangle(ward,-half,half,width*.5,-width*.5),eaves,4.378,0x925038,.41)
  for(const k of [.071,.286,.442,.695,.932])stack(k,0xa4846d,.811)
  rooms(w)
  source(w,'Ward window')
  const centre=ward.point(0,0)
  w.body.finish(parent,'Frederiks Hospital · sygestuer',centre,473)
  w.trim.finish(parent,'Sygestuer · snedkerarbejde',centre,103)
  w.fine.finish(parent,'Sygestuer · bogstaver',centre,68)
  for(const s of sides){
    const room=new Chapel()
    linen(room,s)
    supplies(room,s)
    if(s>0)register(room)
    const at=ward.point(s*24,0)
    room.body.finish(parent,'Sygestuer · senge',at,76)
    room.trim.finish(parent,'Sygestuer · inventar',at,52)
    room.fine.finish(parent,'Sygestuer · linned',at,33)
  }
}
