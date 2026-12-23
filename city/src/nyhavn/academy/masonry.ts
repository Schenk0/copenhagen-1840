import type {Frame} from '../../geometry'
import {sides} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {pediment} from '../../order'
import {pierced,recess,type Hole} from '../../palace/masonry'
import {glass,mezzanine,stateRoom} from '../../windows'
import {morning} from './casements'
import type {YardWork} from '../../wing'

export const brick=0x945a40,pearl=0xd9cbb1,stone=0xb9a48a,oak=0x42322b,black=0x3d3936
export const eave=14.414,lowRoof=10.758,tile=0x443f3c,base=1.293
const putty=0xe6dfc9

export function parapet({body,trim}:YardWork,f:Frame,w:number,y:number,small=false){
  const k=small?.548:1
  const p=(a:number,b:number)=>[a*k,b*k] as [number,number]
  course(body.stone,pearl,f,0,w,y,[
    p(-1.107,-.034),p(-1.107,.11),p(-1.024,.153),p(-.939,.153),
    p(-.921,.049),p(-.546,.049),p(-.54,.168),p(-.419,.241),
    p(-.309,.241),p(-.281,.469),p(-.199,.483),p(-.179,.413),
    p(-.152,.486),p(-.071,.547),p(-.012,.548),p(.003,-.173)
  ])
  const n=Math.floor(w/(small?.277:.341))
  for(let i=0;i<n;i++)trim.stone.box(0xc0ad87,f,(i+.5)*w/n,y-.427*k,.226*k,.116*k,.235*k,.316*k)
  trim.stone.box(0x8f7e63,f,w*.5,y-.939*k,.131*k,w,.027*k,.061*k)
  body.iron.box(0x635f55,f,w*.5,y-.039*k,.553*k,w+.062,.118*k,.066*k)
}

export function spout({body,trim}:YardWork,f:Frame,u:number,top:number){
  const p=(y:number,n:number)=>f.pos(u,y,n)
  rod(body.iron,0x645b4c,p(.401,.141),p(top-1.071,.141),.066,8)
  rod(body.iron,0x655b4c,p(top-1.071,.141),p(top-.293,.585),.066,9)
  rod(body.iron,0x4e493e,p(top-.293,.585),p(top,.585),.082,9)
  rod(body.iron,0x514839,p(.411,.141),p(.173,.477),.066,9)
  for(let h=.582;h<top-1.251;h+=2.654){
    trim.iron.box(black,f,u,h,.057,.137,.071,.195)
    trim.iron.post(black,f.point(u,.142),h-.042,h+.042,.078,.078)
  }
}

// Two courses of granite with a daylight opening for each basement room.
function plinth({body,trim}:YardWork,f:Frame,x:number,w:number,vent:boolean){
  const b=body.stone
  if(w<.063){
    b.box(0x988875,f,x,.608,.011,w,1.336,.229)
    return
  }
  const s=vent?.762:0
  b.box(0x776b59,f,x,.137,.013,w,.421,.248)
  b.box(0xb8a587,f,x,1.197,.038,w,.197,.327)
  const l=x-w*.5,r=x+w*.5
  const tint=[0xa59581,0xa48e74,0x8d7e6c,0x998e7b]
  for(const [a,d] of [[l,x-s],[x+s,r]]){
    const count=Math.ceil((d-a)/1.104)
    for(let i=0;i<count;i++){
      const span=(d-a)/count,u=a+(i+.5)*span
      const index=Math.floor(u*17.23)%4
      raised(b,tint[index],f,u,.723,.049,span-.005,.768,.119,.021)
    }
  }
  if(!vent)return
  b.box(0x302a22,f,x,.742,.018,1.558,.792,.077)
  for(const u of [x-s,x,x+s])b.box(stone,f,u,.723,.113,.091,.737,.149)
  for(const y of [.418,1.026])b.box(stone,f,x,y,.113,1.503,.139,.149)
  for(let i=-6;i<=6;i++)trim.iron.box(black,f,x+i*.107,.727,.099,.022,.49,.029)
  for(const y of [.587,.709,.836])trim.iron.box(black,f,x,y,.096,1.486,.022,.019)
}

export type Light=Hole&{pediment?:boolean,clear?:boolean}

export function panes(work:YardWork,f:Frame,o:Light,id:number){
  const {body,trim}=work
  const {x,y,h,w}=o,attic=h<1.81
  const left=x-w*.5,right=x+w*.5,head=y+h,t=-.168
  const p=f.pos
  recess(body.stone,f,o,0x94816e,.239)
  const open=!o.clear&&!attic&&w>1.3&&w<1.78&&id%13<3
  if(open)morning(work,f,o,id,putty)
  else if(o.clear)body.get('crownGlass').quad(0xcdd1bf,p(left,y,t),p(left,head,t),p(right,head,t),p(right,y,t),4,6)
  else glass(body.panes,putty,id,p(left,y,t),p(left,head,t),p(right,head,t),p(right,y,t),attic?mezzanine:stateRoom,true)
  const glazing=trim.wood
  const division=y+h*(attic?.5:2/3)
  for(const u of [left+.035,x,right-.035])glazing.box(putty,f,u,y+h*.5,t+.023,.086,h,.099)
  for(const v of [y+.031,division,head-.034])glazing.box(putty,f,x,v,t+.027,w,.086,.102)
  for(const a of sides){
    const u=x+a*w*.25
    if(!open)glazing.box(putty,f,u,y+h*.5,t+.021,.031,h,.043)
    const b=x+a*(w*.5+.047)
    body.stone.box(pearl,f,b,y+h*.5,-.029,.101,h+.195,.177)
    trim.stone.box(0xb3a187,f,b+.049*a,y+h*.5,.053,.041,h+.221,.066)
  }
  if(!attic&&!open)for(const [low,high,n] of [[y,division,4],[division,head,2]]){
    for(let j=1;j<n;j++)glazing.box(putty,f,x,low+(high-low)*j/n,t+.017,w,.027,.039)
  }
  body.stone.box(pearl,f,x,y-.057,.019,w+.316,.121,.289)
  body.stone.box(pearl,f,x,head+.06,.01,w+.301,.12,.171)
  if(attic)return
  course(trim.stone,pearl,f,left-.167,right+.167,head,[
    [.101,-.016],[.101,.092],[.133,.118],[.158,.165],[.188,.167],[.207,.216],[.237,.216],[.238,-.018]
  ])
  body.iron.box(0x756650,f,x,head+.223,.067,w+.459,.041,.356)
  if(o.pediment)pediment(body,f,x,head+.265,.177,w*.5+.239,.554,stone)
}

type Bay={x:number,narrow?:boolean,ornament?:boolean}
type Wall={
  gate?:Hole,academy?:'square'|'court',low?:boolean,quiet?:boolean,from?:number,
  tone?:number,height?:number
}

// An entrance reads as a single bay on the two upper floors.
export function facade(work:YardWork,f:Frame,w:number,bays:Bay[],opts:Wall={}){
  const {body}=work
  const y=opts.height??(opts.low?lowRoof:eave)
  const holes:Light[]=[]
  const gate=opts.gate
  if(gate)holes.push(gate)
  for(const {x,narrow,ornament} of bays){
    const entrance=gate&&Math.abs(x-gate.x)<.1
    const width=narrow?.871:1.591
    const sal=!!opts.academy&&Math.abs(x-w*.5)<8
    const court=opts.academy==='court'
    const clear=sal||court&&x<w*.5
    if(!entrance&&(opts.from??0)<1)holes.push({x,w:width,y:2.101,h:2.314,clear:court&&x<w*.5})
    if(entrance&&gate.w>3.317)holes.push({x,w:1.951,y:5.711,h:3.765,clear})
    else if((opts.from??0)<2)holes.push({x,w:width,y:6.173,h:3.156,pediment:ornament,clear})
    if(!opts.low)holes.push({x,w:width,y:11.314,h:1.612,clear:sal})
  }
  const tone=opts.tone??brick
  pierced(body.get('red'),f,w,tone,y,holes)
  if(gate){
    const a=gate.x-gate.w*.5,b=gate.x+gate.w*.5
    bottom(0,a)
    bottom(b,w)
  }else bottom(0,w)
  function bottom(l:number,r:number){
    const columns=bays.filter(b=>b.x>l&&b.x<r)
    if(!columns.length){
      if(r>l)plinth(work,f,(l+r)*.5,r-l,false)
      return
    }
    for(const [i,{x,narrow}] of columns.entries()){
      const a=i===0?l:(x+columns[i-1].x)*.5
      const b=i===columns.length-1?r:(x+columns[i+1].x)*.5
      const span=Math.min(x-a,b-x)
      plinth(work,f,x,2*span,!narrow&&!opts.quiet&&span>.994)
      if(x-a-span>.001)plinth(work,f,(x+a-span)*.5,x-a-span,false)
      if(b-x-span>.001)plinth(work,f,(x+b+span)*.5,b-x-span,false)
    }
  }
  for(const [i,o] of holes.entries()){
    if(o!==gate&&!(opts.academy==='square'&&o.w===1.951))panes(work,f,o,Math.round((f.x+f.z)*117)+i*17)
  }
  parapet(work,f,w,y,opts.low)
}
