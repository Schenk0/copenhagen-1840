import {through} from '../archway'
import {archway} from '../courts'
import type {Frame} from '../geometry'
import {face} from '../holmen/yard/plan'
import {arch,archFace,cornice,sides,type Wall} from '../mason'
import {dress} from '../models'
import {course} from '../moulding'
import {casement,pierced,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {lights} from '../soelvgade/masonry'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import type {Range} from './site'

export const ivory=0xe0d4bd,stone=0xcab491,iron=0x433d37,dark=0x4b514c,rose=0xb28269
export const tile=0xa44c34,dusk=0x555656,ochre=0xc69257,green=0x485a52

export function finial(w:YardWork,f:Frame,x:number,h:number,n:number){
  const profile=[[0,.286],[.193,.286],[.262,.199],[.437,.121],[.48,.232],[.768,.311],
    [.994,.21],[1.041,.297],[1.147,.17],[1.21,.06],[1.326,.116],[1.424,.011]]
  turnings(w.body.stone,stone,f,x,n,profile.map(([a,r])=>[a+h,r]),9)
}

export function pier(w:YardWork,f:Frame,x:number,low:number,high:number,width:number,colour=stone){
  const length=high-low
  w.body.stone.box(colour,f,x,low+length/2,.083,width,length,.264)
  w.body.stone.box(0xb8a587,f,x,low+.318,.119,width+.176,.695,.329)
  for(const [h,c] of [[low+.679,.177],[high-.553,.11],[high-.189,.268]])
    w.body.stone.box(ivory,f,x,h,.173,width+.236,c,.428)
  course(w.trim.stone,colour,f,x-width*.614,x+width*.614,high-.388,
    [[-.156,.229],[-.046,.271],[.065,.317],[.098,.39],[.201,.417]])
}

type Face={count:number; high:number; paint:number; rows:[number,number][]; wall?:Wall; cap?:number;
  sash?:number; width?:number; grand?:boolean; spring?:number; rise?:number; blind?:number[]}

// Cut the openings on both faces before fitting the stone reveals.
// The rear opening uses its own offset when the front is asymmetric.
export function frontage(w:YardWork,h:Range,j:number,d:Face){
  const {f,w:span}=face(h,j)
  const {rows,count,paint,high,sash=0xf0e3c9,cap=ivory}=d
  const gap=j%2?undefined:archway(h,j===2)
  const top=(d.spring??3.11)+(d.rise??.872)
  const holes:Hole[]=[]
  if(gap)holes.push({x:gap.x,w:gap.w,y:-.09,h:top+.09})
  const width=d.width??Math.min(1.751,span/count*.533)
  const seed=Math.abs(Math.round(f.x*397-f.z*11))
  for(let i=0;i<count;i++){
    const x=(i+.5)*span/count
    if(d.blind?.includes(i))continue
    for(const [k,[y,a]] of rows.entries()){
      if(gap&&y<top+.19&&Math.abs(x-gap.x)<(width+gap.w)*.5+.415)continue
      const light={x,y,h:a,w:width}
      holes.push(light)
      const style=d.grand?k===1?'upper':!k?'lower':'plain':k===0?'plain':'attic'
      casement(w,f,light,seed+i*3+k,style,sash)
    }
  }
  pierced(w.body.get(d.wall??'render'),f,span,paint,high,holes)
  for(const [a,b] of gap?[[0,gap.x-gap.w/2],[gap.x+gap.w/2,span]]:[[0,span]]){
    const y=rows[0][0]*.708
    w.body.stone.box(0x887765,f,(a+b)*.5,y*.49,.038,b-a,y+.044,.159)
    w.body.stone.box(cap,f,(a+b)*.5,y,.068,b-a,.133,.227)
  }
  cornice(w.body,f,span,high-.061,cap,true)
}

export function entry(w:YardWork,h:Range,spring=3.11,rise=.872,grand=false,door=green){
  through(w.body,w.trim,h,spring,rise,grand,door)
}

type Home={bays:number;paint:number;high?:number;rise?:number;tile?:number;
  one?:boolean;doors?:number[];rearDoors?:number[];sash?:number;wall?:Wall;spring?:number;chimneys?:number[];dormers?:number[];ends?:boolean}

export function quarters(w:YardWork,h:Range,d:Home){
  const {one,bays,paint,high=one?4.387:8.164,spring=2.911}=d
  const rows:[number,number][]=one?[[1.011,high-1.812]]:[[1.128,high*.269],[high*.614,high*.258]]
  for(let j=0;j<4;j++){
    const gap=j%2?undefined:archway(h,j===2)
    const opening=gap?{x:gap.x,y:-.112,w:gap.w,h:spring+.948}:undefined
    const count=j%2?d.ends?Math.round(h.depth/2.95):0:bays
    const doors=j===0?d.doors:j===2?d.rearDoors:undefined
    lights(w,h,j,high,{rows,bays:count,colour:paint,paint:d.sash,wall:d.wall??'render',doors,opening})
    if(one)continue
    const {w:width,f}=face(h,j)
    w.body.stone.box(stone,f,width/2,high*.526,.05,width,.152,.181)
  }
  if(h.gate)entry(w,h,spring,.836)
  const top=d.tile??tile
  const chimney=pitched(w.body,h.p,high,d.rise??Math.min(h.depth*.429,5.156),top,.353)
  for(const u of d.chimneys??[.293,.784])chimney(u)
  for(const x of d.dormers??[])dormer(w.body,h.f,x,high,-.379,Math.floor(h.f.x+x),false,top)
}

export function hoist(w:YardWork,h:Range,base:number,width:number,high:number,colour:number){
  const x=h.gate?.[0]??h.w*.5,f=h.f,b=w.body.wood
  const top=base+high,rear=-h.depth*.5
  const g=w.body.get('render')
  const eave=width*.5+.171
  g.box(colour,f,x,base+high*.5,(rear+.048)*.5,width,high,.048-rear)
  for(const n of [rear,.048])
    g.tri(colour,f.pos(x-eave,top,n),f.pos(x,top+1.901,n),f.pos(x+eave,top,n))
  for(const s of sides){
    const u=x+s*eave
    b.box(dark,f,x+s*(eave-.181),base+high*.5,.109,.127,high+.11,.184)
    b.box(dark,f,u-s*.109,top-.064,(rear+.36)*.5,.272,.139,.36-rear)
    w.body.roof.quad(tile,f.pos(u,top,rear),f.pos(u,top,.374),f.pos(x,top+1.901,.374),f.pos(x,top+1.901,rear))
    b.box(green,f,x+s*.533,base+high*.453,.119,1.015,high*.711,.18)
    for(let i=1;i<=3;i++)w.trim.iron.box(iron,f,x+s*.73,base+high*(.21+i*.133),.227,.719,.086,.091)
  }
  const cap=archFace(f,x,top+.41,.338,.316)
  arch(w.trim.stone,stone,cap,0,.076,.067,.158)
  b.box(iron,f,x,top+.291,.967,.246,.233,2.731)
  w.trim.iron.box(iron,f,x,top+.069,2.199,.038,.517,.039)
  dress(f)('lantern',x,top-.36,2.199,0,1.023)
}
