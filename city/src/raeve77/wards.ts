import {along,dist,type Frame} from '../geometry'
import {elevation,rows,type Bay} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {rectangle} from '../placement'
import {lantern} from '../svane/lamps'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {relief} from './relief'
import {provisions} from './service'
import type {Hospital} from './survey'

const pearl=0xefe3c9,sand=0xcfba93,iron=0x43403a,tile=0x91452d,sash=0xe0d4b8
const door=0x425749,brick=0xd7bd8e
const windows=21

// The gabled caps over the pavilion doors echo the tympanum of the ward.
function pediment({body,trim}:YardWork,f:Frame,x:number,y:number,half:number,rise:number,large=false){
  const front=large?.279:.199,t=large?.167:.092
  const p=(u:number,h:number,n:number)=>f.pos(x+u,y+h,front+n)
  body.stone.tri(large?sand:pearl,p(-half,0,0),p(0,rise,0),p(half,0,0))
  course(body.stone,pearl,f,x-half-.08,x+half+.08,y,[[-t,-.046],[-t,front],[0,front+t],[t*.25,-.019]])
  for(const s of sides){
    const u=s*half
    const a=large?-2.44:-.238
    body.stone.quad(pearl,p(u,0,a),p(0,rise,a),p(0,rise,.019),p(u,0,.019))
    for(const [h,n,k,c] of [[-.35,.15,.38,0xc0ad8e],[.21,.48,.819,pearl],[.97,.59,.566,0xd3c2a8]]){
      rod(trim.stone,c,p(u,h*t,n*t),p(0,rise+h*t,n*t),k*t,5)
    }
  }
}

function entry(w:YardWork,f:Frame,o:Bay,centre:boolean){
  const {body,trim}=w,{x,y,h,w:width}=o
  const top=y+h
  for(const s of sides){
    const u=x+s*(width*.5+.129)
    raised(body.stone,pearl,f,u,y+h*.5,-.022,.244,h,.215,.023)
    raised(trim.stone,sand,f,u,top-.084,.063,.361,.178,.211,.024)
    raised(trim.stone,0xb6a48b,f,u,y+.132,.069,.308,.269,.153,.018)
  }
  if(centre){
    course(body.stone,pearl,f,x-1.602,x+1.602,top,[[0,-.021],[0,.21],[.141,.288],[.241,.346],[.335,-.021]])
    for(const s of sides)raised(trim.stone,sand,f,x+s*1.193,top-.231,.109,.234,.473,.229,.024)
  }else pediment(w,f,x,top+.082,width*.5+.422,.496)

  // Keep the walk at ground level. These three doors open onto raised
  // flights over the service basement and mark the end of the visit.
  const run=.365+.234*(Math.round(y/.17)-1),a=width/2+.198
  prop(rectangle(f,x,run/2,a*2,run))
  for(const s of sides){
    const at=(n:number,r:number)=>f.pos(x+a*s,.084+y*(1-n/run)+r,n)
    for(const n of [.161,run*.477,run-.168])rod(trim.iron,iron,at(n,-.055),at(n,.941),.021,6)
    rod(trim.iron,iron,at(.028,.941),at(run,.941),.033,7)
    rod(trim.iron,iron,at(.028,.219),at(run,.219),.015,5)
  }
}

function longHouse(w:YardWork,{main,eaves}:Hospital){
  const {p}=main
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],f=along(a,b),length=dist(a,b)
    const bays=i%2?4:windows
    const lights=rows(length,bays,[[1.857,2.035],[5.574,1.951]],1.384)
    const basement=rows(length,bays,[[.274,.691]],1.226)
    for(const [k,o] of basement.entries()){
      if(i===0&&[4,10,16].includes(k)){
        const centre=k===10
        lights[k]={...lights[k],y:1.324,h:centre?3.194:2.796,w:centre?2.119:1.677,type:'door',tone:door}
        entry(w,f,lights[k],centre)
      }else lights.push({...o,type:'cellar'})
    }
    elevation(w,f,length,{eave:eaves,paint:0xe9d9b8,base:.197,sash,drain:true},lights)
    course(w.body.stone,sand,f,0,length,1.207,[[0,-.043],[0,.078],[.084,.097],[.125,-.023]])
    if(i===0){
      const x=length*.5,half=length/windows*1.512
      for(const s of sides){
        const u=x+s*half
        raised(w.body.stone,pearl,f,u,eaves*.5,-.012,.344,eaves,.147,.014)
        raised(w.trim.stone,sand,f,u,1.159,.022,.508,.352,.211,.043)
        raised(w.trim.stone,sand,f,u,eaves-.387,.029,.498,.227,.221,.039)
      }
      pediment(w,f,x,eaves,half+.287,1.652,true)
      relief(w.trim.stone,f,x,eaves+.097,.276)
    }
  }
  const ridge=pitched(w.body,p,eaves,4.918,tile)
  for(let i=0;i<6;i++)ridge(i/5,0xa97b59,.729)
  for(const i of [0,2]){
    const f=along(p[i],p[(i+1)%4])
    for(const k of [1,4,7,13,16,19]){
      const x=main.width*(k+.5)/windows
      dormer(w.body,f,x,eaves+.132,-.49,915+k+i*31,false,tile)
    }
  }
}

function pavilion(w:YardWork,house:Hospital['main'],index:number){
  const {p}=house,eaves=5.773
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],f=along(a,b),width=dist(a,b)
    const front=i===0&&index%2===0
    const bays:Bay[]=front?[]:rows(width,3,[[.987,1.459],[3.474,1.374]],1.039)
    const x=width*.5
    if(i===0){
      const o:Bay={x,y:.267,w:1.754,h:2.634,type:'door',tone:index<2?door:0x664332}
      if(front)bays.push(o)
      else bays[1]=o
      pediment(w,f,x,2.997,1.318,.469)
      for(const s of sides)raised(w.body.stone,pearl,f,x+s*.982,1.526,.007,.209,2.879,.174,.022)
      if(front){
        raised(w.body.stone,0xc6b38d,f,x,4.561,.011,2.327,.946,.08,.019)
        raised(w.trim.stone,pearl,f,x,4.561,.053,2.194,.813,.07,.021)
        raised(w.trim.stone,0xd9c69e,f,x,4.561,.096,2.071,.689,.048,.009)
      }
    }
    elevation(w,f,width,{eave:eaves,paint:brick,sash:0xeeead6},bays)
    for(const u of [.249,width-.249]){
      for(let j=0;j<12;j++)raised(w.trim.stone,j%3?pearl:0xe6d7b6,f,u,.554+j*.428,-.049,.618,.402,.181,.027)
    }
  }
  const stack=pitched(w.body,p,eaves,2.686,0x96492e)
  stack(.5,0xc9a073,.698)
}

function boundary({body,trim}:YardWork,{walls}:Hospital){
  for(const {f,width,depth} of walls){
    body.get('render').box(0xdac6a0,f,width/2,1.229,-depth*.5,width,2.531,depth)
    body.stone.box(0x91806d,f,width/2,.132,-depth*.5,width,.346,depth+.065)
    course(body.stone,pearl,f,-.033,width+.033,2.464,[[-.032,-depth-.067],[.082,-depth-.067],[.141,-.204],[.082,.071],[-.032,.071]])
    const parts=Math.ceil(width/4.657)
    for(let i=0;i<=parts;i++){
      const u=i*width/parts
      trim.stone.box(0xc8b48f,f,u,1.314,-depth*.5,.249,2.327,depth+.123)
      trim.stone.box(0xb9a687,f,u,2.381,-depth*.5,.328,.114,depth+.179)
    }
  }
}

function gate(w:YardWork,{f,post}:Hospital){
  const {body,trim}=w
  for(const s of sides){
    const x=s*post
    body.stone.box(pearl,f,x,1.551,-.188,.636,3.14,.774)
    for(const [y,h,span,c] of [[.267,.566,.871,0x92816d],[.575,.127,.764,0xb29b79],[2.99,.148,.774,sand],[3.163,.226,.863,pearl]]){
      body.stone.box(c,f,x,y,-.188,span,h,span+.11)
    }
    const leaf=along(f.point(x-s*.31,-.42),f.point(x-s*.583,-1.976))
    trim.wood.box(door,leaf,.771,1.271,0,1.552,2.488,.094)
    for(const e of sides){
      for(const u of [.084,1.471])trim.wood.box(0x395045,leaf,u,1.273,e*.066,.123,2.498,.061)
      for(const h of [.112,.931,2.39])trim.wood.box(0x3e5447,leaf,.775,h,e*.065,1.522,.128,.077)
      for(const y of [.498,1.659])raised(trim.wood,0x53685b,leaf,.773,y,e*.038,1.128,y>1?1.12:.535,.037,.016)
    }
    for(const h of [.198,2.298])trim.iron.box(iron,leaf,.519,h,-.072,.997,.096,.041)
    prop(rectangle(leaf,.771,0,1.552,.179))
    prop(rectangle(f,x,-.188,.871,.988))
  }
  lantern(w,f,post+1.436,2.208,.801,.721)
}

export function hospitalYard(work:YardWork,site:Hospital){
  longHouse(work,site)
  for(const [i,p] of site.pavilions.entries())pavilion(work,p,i)
  boundary(work,site)
  gate(work,site)
  provisions(work,site)
}
