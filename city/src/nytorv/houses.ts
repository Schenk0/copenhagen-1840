import {through} from '../archway'
import {archway,type Wing} from '../courts'
import {along,dist,type Frame} from '../geometry'
import {type Chapel,brass,cream,grey,iron} from '../latin/craft'
import {leaf} from '../latin/openings'
import {lettering} from '../latin/inscriptions'
import {cornice,sash,shifted,sides,wall,type Wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {sphere,tongue} from '../trinity/carving'
import {front} from '../wing'
import {frontage} from './parcel'
import {display,type Stock} from './trade'

export type Storeys=[lower:number,upper:number][]
export type Bay={x:number;w:number}
type Entry={spring:number;rise:number;paint:number}
export type Profile={
  id:number
  high:number
  rows:Storeys
  bays:number|Bay[]
  cellar?:number
  door?:number
  basementDoor?:number
  gate?:Entry
  masonry?:Wall
  shade:number
  sash?:number
  edge?:number
  paint?:number

  surround?:(column:number,row:number)=>boolean
  arch?:(column:number,row:number)=>boolean
  shop?:(column:number)=>Stock|undefined
  return?:number
  blind?:number
  formal?:boolean
  projection?:number
  rear?:number
  roof?:{tile:number;rise:number;hip?:number;stacks:number[];dormers?:number[]}
}
const ash=0xaa9e89,slab=0x958777,deep=0x392b24
export function rhythm(bays:number,width:number,w:number){
  return Array.from({length:bays},(_,i)=>({x:width*(i+.5)/bays,w}))
}
function stairs(w:Chapel,f:Frame,x:number,width:number){
  const k=width+.239
  for(let i=0;i<4;i++){
    const h=(4-i)*.152
    w.body.stone.box(i%2?ash:slab,f,x,h*.5,(i+.5)*.242,k+.037*i,h,.253)
    w.trim.stone.box(0xbdb098,f,x,h-.039,(i+1)*.242,k+.036*i,.056,.073)
  }
  for(const s of sides){
    const u=x+s*(k*.5-.028),g=along(f.point(u,0),f.point(u,1))
    const p=(n:number,y:number)=>g.pos(n,y,0)
    rod(w.trim.iron,iron,p(.131,1.548),p(.874,1.13),.028,7)
    for(const n of [.138,.868])rod(w.trim.iron,iron,p(n,.216),p(n,1.617-.54*n),.024)
    rod(w.fine.iron,iron,p(.136,1.257),p(.874,.857),.013)
    tongue(w.fine.iron,iron,g,.874,1.13,0,[[0,0],[.098,.013],[.126,.104],[.091,.173],
      [.033,.182],[-.018,.161],[.037,.146],[.051,.109]],.018)
    sphere(w.fine.iron,brass,f,u,1.253,.958,.041)
  }
}

function door(w:Chapel,f:Frame,{x,w:width}:Bay,top:number,style:Profile){
  const {body,trim,fine}=w
  const sill=.609,cap=top-.477,level=(sill+cap)*.5
  const c=style.paint??0x4c4334,k=style.edge??cream
  const d=width*.5
  body.wood.box(deep,f,x,top*.5,-.227,width+.024,top,.061)
  for(const s of sides){
    const u=x+s*d
    body.stone.box(slab,f,u+s*.039,(top+sill)*.5,-.067,.101,top-sill,.311)
    trim.stone.box(k,f,u+s*.055,(top+sill)*.5,.047,.12,top-sill,.163)
    trim.wood.box(c,f,u-s*.033,level,-.112,.069,cap-sill,.108)
    trim.stone.box(ash,f,u+s*.067,sill-.067,.071,.241,.453,.291)
    if(width>1.537)leaf(w,f,x+.477*d*s,-.131,sill,d-.051,cap-sill-.019,c,4)
  }
  if(width<=1.537)leaf(w,f,x,-.131,sill,width-.112,cap-sill-.021,c,3)
  const handle=x+(width>1.537?.164:d-.175)
  dress(f)('latch',handle,sill+.974,.019)
  trim.wood.box(c,f,x,cap,-.088,width,.107,.173)
  body.get('crownGlass').box(0xb8a78d,f,x,top-.24,-.117,width,.457,.035)
  for(const s of sides)for(const j of sides)rod(trim.wood,c,
    f.pos(x+s*d*.492,cap+.034,-.077),f.pos(x+s*d*.492+j*d*.485,top,-.077),.017,5)
  course(trim.stone,k,f,x-d-.193,x+d+.193,top,[
    [-.049,-.059],[-.029,.139],[.053,.161],[.073,.203],[.11,.239],[.151,.242],[.209,-.044],
  ])
  fine.wood.box(0x454239,f,x,top+.036,.212,.31,.169,.065)
  lettering(fine.iron,0xffdb94,f,x,top-.006,.249,String(style.id),.09,.272)
  stairs(w,f,x,width)
}

function cellar(w:Chapel,f:Frame,b:Bay,low:number,entry:boolean,style:Profile){
  const {body,trim,fine}=w
  const {x}=b,width=Math.min(1.63,b.w-.023)
  const h=low-.317,y=h*.5+.053
  const k=style.paint??0x564738
  const d=width*.5
  body.wood.box(0x2d2726,f,x,y,.033,width,h+.129,.107)
  for(const s of sides)trim.stone.box(ash,f,x+s*(d+.044),y,.055,.092,h+.086,.146)
  if(entry){
    leaf(w,f,x,.102,-.461,width-.077,h+.503,k,3)
    const n=.823
    for(const s of sides){
      const u=x+s*(d+.059),g=along(f.point(u,0),f.point(u,1))
      const p=g.pos
      rod(trim.iron,iron,p(n,.154,0),p(n,.945,0),.021)
      rod(trim.iron,iron,p(n,.953,0),p(.178,.553,0),.023)
      rod(trim.iron,iron,p(n,.585,0),p(.178,.176,0),.012)
      sphere(fine.iron,brass,f,u,1.007,n,.041)
      trim.stone.box(ash,g,.563,.092,0,.926,.199,.158)
      tongue(trim.stone,style.edge??cream,g,.071,h+.083,0,
        [[0,0],[.484,0],[.42,-.092],[.311,-.136],[.164,-.276],[.088,-.39],[0,-.423]],.078)
    }
    trim.wood.box(0x4b4339,f,x,.049,.551,width,.057,.784)
    for(let i=0;i<5;i++)trim.stone.box(slab,f,x,.06+.017*i,.262+i*.132,width-.114,.041,.129)
    body.stone.box(style.edge??cream,f,x,h+.136,.287,width+.357,.133,.666)
    return
  }
  body.get('crownGlass').box(0x99866c,f,x,y,.089,width-.021,h*.917,.016)
  for(let i=1;i<7;i++)trim.iron.box(iron,f,x+width*(i/7-.5),y,.129,.024,h,.043)
  trim.iron.box(iron,f,x,y,.127,width,.041,.034)
  trim.wood.box(0x60594c,f,x,y,.121,.064,h,.039)
  trim.stone.box(0x82715d,f,x,.047,.092,width+.116,.193,.241)
}

function pipe(w:Chapel,f:Frame,x:number,high:number){
  const c=0x665a49,p=(y:number,n:number)=>f.pos(x,y,n)
  rod(w.trim.iron,c,p(.319,.181),p(high-.581,.181),.061,8)
  rod(w.trim.iron,c,p(.351,.181),p(.099,.397),.063,8)
  rod(w.trim.iron,c,p(high-.594,.181),p(high-.226,.461),.062,8)
  rod(w.trim.iron,c,p(high-.242,.461),p(high,.467),.077,9)
  for(let h=.711;h<high-.81;h+=2.161){
    w.trim.iron.box(iron,f,x,h,.095,.152,.066,.207)
    rod(w.fine.iron,iron,p(h-.042,.181),p(h+.043,.181),.069)
  }
  w.trim.stone.box(0x89765a,f,x,.043,.661,.261,.083,.941)
  for(const s of sides)w.fine.stone.box(grey,f,x+s*.101,.091,.66,.046,.054,.99)
}

export function stringCourse(w:Chapel,f:Frame,l:number,r:number,y:number,c:number){
  if(r<=l)return
  course(w.trim.stone,c,f,l,r,y,[[-.081,-.042],[-.081,.103],[-.039,.111],[-.007,.142],
    [.006,.165],[.029,.18],[.073,.186],[.096,-.055]])
}

// Street front, party walls and the return facing the yard share the
// shell. Each bay is cut to its actual row height and has its own reveals.
export function house(w:Chapel,wing:Wing,style:Profile){
  const {body,trim}=w
  const {f:base,l}=frontage(wing)
  const {shade,sash:paint=0xebe2ce,edge=cream,rows,high,id,gate,roof}=style
  const p=wing.p
  const line=typeof style.bays==='number'?rhythm(style.bays,l,Math.min(1.45,.593*l/style.bays)):style.bays
  const lower=style.cellar??rows[0][0]-.297,b=body.get(style.masonry??'render')
  const open=archway(wing,false)
  const top=gate?gate.spring+gate.rise:0
  for(const [i,bay] of line.entries()){
    const {x}=bay
    const a=i?(x+line[i-1].x)*.5:0,d=i===line.length-1?l:(x+line[i+1].x)*.5
    const out=(i===0||i===line.length-1)?style.projection:undefined
    const f=out?shifted(base,0,out):base
    if(out)for(const edge of [a,d]){
      const flank=along(base.point(edge,0),base.point(edge,out))
      wall(b,shade,flank,-.019,out+.006,-.066,high)
    }
    const entry=i===style.door,under=i===style.basementDoor
    const passage=open&&x>open.x-open.w*.5&&x<open.x+open.w*.5
    if(passage){
      wall(b,shade,f,a,open.x-open.w*.5,-.098,top)
      wall(b,shade,f,open.x+open.w*.5,d,-.098,top)
    }else if(!entry){
      wall(body.stone,0x9b8e79,f,a,d,-.066,lower)
      body.stone.box(0xbbae96,f,x,lower-.026,.055,2*Math.min(d-x,x-a),.127,.189)
      if(lower>.719)cellar(w,f,bay,lower,under,style)
    }
    let y=passage?top:entry?-.041:lower
    for(const [k,[bottom,up]] of rows.entries()){
      if(passage&&!k)continue
      const isDoor=k===0&&entry
      const width=isDoor?Math.min(bay.w,1.633):bay.w
      const sill=isDoor?-.045:bottom
      wall(b,shade,f,a,d,y,sill)
      wall(b,shade,f,a,x-width*.5,sill,up)
      wall(b,shade,f,x+width*.5,d,sill,up)
      const stock=k?undefined:style.shop?.(i)
      if(isDoor)door(w,f,{x,w:width},up,style)
      else if(stock)display(w,f,bay,bottom,up,stock)
      else{
        sash(body,trim,f,{x,width,y:bottom,h:up-bottom,id:91+id*57+i*6+k,frame:paint,
          small:k===0||k===rows.length-1,trim:style.surround?.(i,k)?edge:undefined,arch:style.arch?.(i,k)})
      }
      y=up
    }
    wall(b,shade,f,a,d,y,high)
  }
  const f=base
  if(rows.length>1)stringCourse(w,f,0,l,rows[1][0]-.446,edge)
  cornice(w.body,f,l,high,edge,style.formal)
  pipe(w,f,.174,high)
  if(l>12)pipe(w,f,l-.178,high)
  w.trim.drain(f,l,open?.x??line[style.door??-1]?.x??-1,234+id)
  for(let i=1;i<=3;i++){
    const a=p[i],d=p[(i+1)%4],length=dist(a,d),side=along(a,d)
    const n=i===2?line.length:i===3?style.return:i===1?style.blind:undefined
    const hole=i===2?archway(wing,true):undefined
    if(!n){
      wall(body.get('render'),0xb7a993,side,0,length,-.057,high)
    }else{
      const pale=i===2
      front(w,side,length,high,{rows,bays:n,cellar:lower>.711,sash:paint,colour:pale?(style.rear??0xc7ab77):shade,
        family:pale?'render':style.masonry??'render',cap:edge},id*73+i*19,hole&&{...hole,top})
    }
  }
  if(open&&gate){
    const out=style.projection
    const tunnel:Wing=out?{p:[f.point(0,out),f.point(l,out),p[2],p[3]],gate:wing.gate}:wing
    through(body,trim,tunnel,gate.spring,gate.rise,false,gate.paint)
  }
  if(roof){
    const stack=pitched(body,p,high,roof.rise,roof.tile,roof.hip??.048)
    for(const u of roof.stacks)stack(u,0x9e8367,.819)
    for(const u of roof.dormers??[])dormer(body,f,u,high,-.447,id*113+Math.floor(u),false,roof.tile)
  }
  return {f,l,line}
}
