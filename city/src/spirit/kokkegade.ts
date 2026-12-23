import type {Group} from 'three'
import {resident} from '../crowd'
import {along,type Frame,type P,type V} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {outline,sphere,tongue} from '../trinity/carving'
import {Chapel,brass,gable,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {attic,bare,fan,frontage,type Face} from './facade'
import {drab} from './lights'
import {pt} from './site'
import {midwife,officers,range,school,shoemaker} from './streetPlan'

const glaze=0x594f47,red=0x9b472b

function offices(w:Chapel){
  const high=7.971
  for(const [i,{id,p:[a,b,c,d],bays,door}] of officers.entries()){
    const style:Face={
      id,high,door,rows:[[1.463,3.376],[4.897,6.893]],
      shade:[0xd6ac6c,0xd4ad72,0xd9b782,0xcca972][i],
      sash:i===0?0xd4cfba:0xe6d7bb,trim:0xe7d2ab,paint:i<2?0x4a5347:0x694738,
      shutters:i===0?[0]:i===3?[2]:undefined,
    }
    const {f,l,gap}=frontage(w,a,b,bays,style)
    if(i===0)bare(w,d,a,style)
    if(i===3)bare(w,b,c,style)
    frontage(w,c,d,bays,{...style,shutters:undefined,door:undefined,sash:0x7d6953},2)
    const u=(door+.5)*gap
    const cap=style.trim
    // A little carved stone hood above each of the paired doors.
    for(const s of sides){
      const x=u+s*.649
      w.trim.stone.box(cap,f,x,3.712,.136,.211,.202,.287)
      w.trim.stone.box(cap,f,x,3.856,.116,.257,.122,.347)
      w.fine.stone.box(0xceae81,f,x,3.778,.289,.103,.124,.027)
    }
    w.body.stone.box(drab,f,u,3.939,.113,1.688,.113,.453)
    if(i>0){
      const x=(i===2?.201:.736)*l
      w.trim.iron.box(iron,f,x,4.382,.069,.061,.581,.112)
      for(const s of sides)w.trim.iron.box(iron,f,x,4.359+.144*s,.089,.139,.034,.099)
    }
    dormer(w.body,f,l*.55,high,-.671,173+i,true,red)
  }
  const ridge=pitched(w.body,range,high,4.621,red,.108)
  for(const t of [.121,.36,.617,.906])ridge(t)
}

function boot(w:Chapel,f:Frame,x:number){
  const b=w.trim.iron
  const side=along(f.point(x,0),f.point(x,1))
  const p=side.pos
  b.box(iron,f,x,3.009,.579,.053,.064,1.164)
  b.box(iron,f,x,2.833,.042,.127,.491,.074)
  tongue(b,iron,side,0,2.741,0,[[.064,0],[.258,.033],[.513,.268],[.597,.227],[.596,.149],[.519,.126],[.498,.159]],.022)
  sphere(b,brass,side,1.17,3.003,0,.063)
  for(const u of [.666,.911])rod(b,iron,p(u,3.004,0),p(u,2.773,0),.015)
  const shape:P[]=[[.554,2.807],[.967,2.807],[.938,2.701],[.922,2.419],[1.113,2.354],
    [1.168,2.283],[1.106,2.241],[.852,2.236],[.773,2.266],[.724,2.227],[.591,2.227],[.614,2.428]]
  for(const s of sides){
    const n=s*.061
    for(let i=0;i<shape.length;i++){
      const a=shape[i],d=shape[(i+1)%shape.length]
      const v=p(...a,n),y=p(...d,n)
      b.tri(0xd0a24f,p(.763,2.422,n),v,y)
      rod(w.fine.iron,brass,v,y,.015,5)
      if(s>0)b.quad(0x916828,v,y,p(...d,-n),p(...a,-n))
    }
    for(let j=0;j<4;j++)sphere(w.fine.iron,iron,side,.883,2.634-j*.052,n,.01,6)
    b.box(0x5d452b,side,.759,2.711,n,.343,.049,.022)
  }
  w.body.wood.box(0x403229,f,x+2.139,3.387,.078,3.853,.433,.147)
  lettering(w.trim.iron,0xffd692,f,x+2.139,3.319,.164,'A. ANDERSEN   SKOMAGER',.139,3.364)
}

function neighbours(w:Chapel){
  for(const h of [midwife,shoemaker]){
    const [a,b,c,d]=h.p
    const shop=h===shoemaker
    const style:Face=shop?{
      id:h.id,high:9.78,door:h.door,shade:0xc5c5b2,paint:0x4c4335,sash:0x665437,trim:0xd9c298,
      rows:[[.901,2.976],[4.211,6.188],[7.344,9.006]],shutters:[2],
    }:{
      id:h.id,high:10.626,door:h.door,shade:0xaf7054,paint:0x4b5141,sash:0xe8dbc3,trim:0xe5ca9d,
      rows:[[1.174,3.311],[4.552,6.849],[8.013,9.766]],shutters:[0],surround:true,
    }
    const {f,l,gap}=frontage(w,a,b,h.bays,style)
    bare(w,b,c,style)
    bare(w,d,a,style)
    frontage(w,c,d,3,{...style,door:undefined,shutters:undefined},2)
    const tile=shop?red:glaze
    const ridge=pitched(w.body,h.p,style.high,4.364,tile,.019)
    ridge(shop?.107:.883)
    if(shop){
      boot(w,f,.923*gap)
      dormer(w.body,f,l*.54,style.high,-.491,h.id,false,red)
    }else attic(w,f,l*.563,style.high,3.661,2.442,style.shade,tile)
  }
}

function hipRoof(w:Chapel,high:number){
  const peak=high+3.412
  const corners=school.map((v,i):V=>{
    const f=along(v,school[(i+1)%5]),g=along(v,school[(i+4)%5])
    return [v[0]-.301*(f.dx+g.dx),high,v[1]-.301*(f.dz+g.dz)]
  })
  const a=pt(49.924,60.973),b=pt(57.939,62.195)
  const l:V=[a[0],peak,a[1]],r:V=[b[0],peak,b[1]]
  const ends=[r,l,l,r,r]
  for(let i=0;i<5;i++){
    const u=corners[i],v=corners[(i+1)%5],p=ends[i],q=ends[(i+1)%5]
    const len=Math.hypot(u[0]-v[0],u[2]-v[2])
    const uv=(x:V):P=>{
      const t=((x[0]-u[0])*(v[0]-u[0])+(x[2]-u[2])*(v[2]-u[2]))/len
      const d=((x[2]-u[2])*(v[0]-u[0])-(x[0]-u[0])*(v[2]-u[2]))/len
      return [t/2.107,Math.hypot(3.412,d)/2.111]
    }
    w.body.roof.tri(red,u,p,v,[0,0],uv(p),[len/2.107,0])
    if(p!==q)w.body.roof.tri(red,p,q,v,uv(p),uv(q),[len/2.107,0])
    rod(w.body.wood,red,u,p,.086)
    rod(w.body.wood,0x524230,u,v,.081)
  }
  rod(w.body.wood,red,l,r,.093)
  const f=along(a,b)
  for(const x of [.58,6.737]){
    w.body.get('red').box(0xa9826c,f,x,peak-.108,0,.897,2.422,.712)
    w.body.stone.box(0x776a58,f,x,peak+1.062,0,1.136,.135,.85)
    w.trim.stone.box(0x493729,f,x,peak+1.142,0,.763,.019,.561)
  }
}

function classes(w:Chapel){
  const [a,b,c,d,e]=school
  const high=8.097
  const style:Face={
    id:143,shade:0xb27457,paint:0x514339,trim:0xe8d8ba,sash:0xe3dbc6,high,
    rows:[[1.439,3.872],[4.997,7.292]],
  }
  const {f,l}=frontage(w,a,b,6,style)
  bare(w,b,c,style)
  frontage(w,c,d,6,{...style,shade:0xc5ac86},2)
  frontage(w,d,e,2,style,3)
  const corner=frontage(w,e,a,1,{...style,door:0},4)
  const g=corner.f,x=corner.l*.5
  const centre=l*.5
  hipRoof(w,high)
  for(const u of [.175,.815])dormer(w.body,f,l*u,high,-.416,1731,false,red)
  for(let j=0;j<8;j++){
    const y=1.214+.861*j
    for(const x of [.247,l-.247])w.trim.stone.box(j%2?0xbfa07f:0xc29372,f,x,y,.058,j%2?.466:.574,.803,.136)
  }
  const p=style.trim
  w.body.stone.box(p,f,centre,4.437,.072,l,.377,.219)
  w.body.wood.box(0x45473c,f,centre,4.437,.192,5.77,.572,.098)
  raised(w.trim.wood,0x31372d,f,centre,4.437,.219,5.648,.503,.048,.036)
  lettering(w.trim.iron,0xedc471,f,centre,4.339,.285,'HELLIGGEISTES KIRKESKOLE',.174,5.316)
  gable(w.body,f,centre,high,.058,3.08,.937,p,.756)
  outline(w.trim.stone,drab,f,centre,high+.452,.154,.211,.216,.041,17)
  fan(w,g,x,4.067,.533,0x493d32)
  const h=f.point(3.716,.756),k=f.point(4.609,.683)
  resident(h,Math.atan2(k[0]-h[0],k[1]-h[1])+.083,8,'watch')
  resident(k,Math.atan2(h[0]-k[0],h[1]-k[1])-.091,19,'greet')
}

export function kokkegade(parent:Group){
  const w=new Chapel(),centre=pt(30.447,55.556)
  offices(w)
  neighbours(w)
  classes(w)
  w.body.finish(parent,'Kokkegade · Helliggeistes Kirkeskole',centre,268)
  w.trim.finish(parent,'Kokkegade · embedshusene',centre,104)
  w.fine.finish(parent,'Kokkegade · messingtøj',centre,78)
}
