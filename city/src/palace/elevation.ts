import {casement} from './sashes'
import {type Frame, type P} from '../geometry'
import {archFace, bead, shifted, sides} from '../mason'
import {dress} from '../models'
import {course, raised} from '../moulding'
import {balustrade} from '../order'
import type {YardWork} from '../wing'
import {ash, beds, column, lead, pale, pediment, pierced, plinth, sandstone, type Hole} from './masonry'

export const eaves=27.93, cordon=12.21, ridge=35.294
export const lime=0xc6b69e, courses=0xbf9e83, portland=0xdecfb7, marble=0xece5d5
const stone=0xbaa890

export function stringCourse({body,trim}:YardWork,f:Frame,w:number,y=cordon,base=2.431){
  const sections:P[]=[[-.536,-.035],[-.518,.052],[-.462,.185],[-.367,.21],[-.31,.284],
    [-.292,.441],[-.183,.424],[-.154,.547],[-.092,.571],[-.026,.721],[.069,.72],[.064,-.037]]
  course(body.stone,portland,f,-.088,w+.088,y,sections)
  trim.stone.box(ash,f,w/2,y-.263,.411,w+.114,.034,.087)
  if(base>0)course(body.stone,stone,f,0,w,base,[[-.239,-.033],[-.194,.127],[-.051,.174],
    [.016,.249],[.107,.249],[.144,.141],[.267,.1],[.278,-.041]])
}

export function ceiling({body,trim}:YardWork,f:Frame,w:number,high=eaves,deep=false){
  const span=deep?.911:.249
  course(body.stone,portland,f,-span,w+span,high,[
    [-1.024,-.027],[-1.02,.049],[-.831,.103],[-.7,.28],[-.61,.473],
    [-.417,.476],[-.311,.548],[-.291,.71],[-.24,.842],[-.17,.838],
    [-.142,.912],[-.028,1.016],[.071,1.015],[.11,-.247]
  ])
  body.iron.box(lead,f,w/2,high+.11,.407,w+2*span+.039,.066,1.36)
  body.stone.box(0x887661,f,w/2,high-.6,.404,w+.19,.372,.16)
  const n=Math.max(2,Math.round(w/.81))
  for(let i=0;i<n;i++){
    const u=w*(i+.467)/n
    trim.stone.box(pale,f,u,high-.503,.468,.321,.287,.432)
    trim.stone.box(portland,f,u,high-.401,.526,.358,.098,.386)
  }
}

function shutters({body,trim}:YardWork,f:Frame,u:number,high:number){
  const frame=shifted(f,u,-.25)
  body.wood.box(0x474137,frame,0,high+.429,.014,1.945,.862,.091)
  for(const s of sides){
    trim.wood.box(0xad9775,frame,s*.565,high+.43,.071,.752,.745,.112)
    for(let i=0;i<8;i++)trim.wood.box(0x665848,frame,s*.565,high+.143+i*.082,.118,.695,.036,.082)
    trim.wood.box(0xe4ddca,frame,.124*s,high+.439,.117,.075,.785,.212)
  }
}

function basement(work:YardWork,f:Frame,u:number,seed:number){
  const o={x:u,w:1.858,h:1.214,y:.654}
  casement(work,f,o,seed,'attic',0x907865)
  for(let i=-3;i<=3;i++)
    work.trim.iron.box(0x403631,f,u+i*.241,1.238,-.043,.031,1.23,.035)
  work.trim.iron.box(lead,f,u,1.291,-.042,1.87,.041,.039)
  return o
}

// The state room window in each one-bay corner pavilion has a pair
// of little columns and a segmental head of its own.
function balcony(work:YardWork,f:Frame,o:Hole){
  const {body,trim}=work
  const {x,y,h,w}=o, from=y-.184, head=y+h+.287
  body.stone.box(portland,f,x,from-.083,.318,w+1.249,.217,1.243)
  for(const s of sides){
    const u=x+s*(w/2+.229)
    column(work,f,u,.347,from,head,.24,pale)
    trim.stone.box(portland,f,u,from-.024,.349,.727,.127,.724)
  }
  balustrade(body,trim,f,x,w+.134,.378,from,pale)
  const base=head+.379
  const span=w/2+.826
  body.stone.box(pale,f,x,head+.174,.189,2*span-.109,.384,1.056)
  course(body.stone,portland,f,x-span,x+span,base,[
    [-.263,-.05],[-.229,.521],[-.195,.611],[-.071,.758],[.02,.822],[.028,-.047]
  ])
  const at=archFace(f,x,base,span-.04,.869)
  for(let i=0;i<32;i++)
    body.stone.tri(sandstone,f.pos(x,base,.31),at(i*Math.PI/32,0,.31),at((i+1)*Math.PI/32,0,.31))
  bead(body.stone,pale,at,-.021,-.08,.451,36)
  bead(trim.stone,portland,at,.026,.354,.212,37)
  bead(trim.iron,lead,at,.316,.428,.071,37)
}

function quoins({trim}:YardWork,f:Frame,x:number,stop:number){
  for(let j=0;j<21;j++){
    const w=j%2===0?.479:.778
    const u=x===0?w/2:stop-w/2
    raised(trim.stone,j%2===0?courses:portland,f,u,2.833+.432*j,-.021,w,.421,.084,.013)
  }
}

type WingStyle='palace'|'side'|'end'|'back'|'court'
export function casements(work:YardWork,f:Frame,w:number,count:number,style:WingStyle,seed:number){
  const {body,trim}=work
  const end=style==='end',inner=style==='court'
  const framed=inner||style==='back'
  const lower:Hole[]=[], upper:Hole[]=[]
  for(let i=0;i<count;i++){
    const x=(i+.5)*w/count, id=seed+i*7
    const middle={x,y:9.44,w:end?2.104:1.914,h:1.282}
    const first={x,y:3.913,w:end?2.257:1.982,h:3.621}
    const high={x,y:20.218,w:end?2.192:2.126,h:3.493}
    const second={x,y:end?12.743:13.373,w:end?2.357:2.191,h:end?4.583:4.021}
    lower.push(basement(work,f,x,id),first,middle)
    upper.push(high,second)
    const sun=style==='palace',screen=inner||style==='side'
    const open=sun?(seed===33?i===3||i===4:i===1):screen&&(seed+i)%9===3
    casement(work,f,first,id+1,'lower',0xe8e0cb,open?'open':screen&&id%17<2)
    casement(work,f,middle,id+2,'attic')
    casement(work,f,high,id+3,'plain',0xf3ebd7,screen&&id%12===5?'open':(sun||screen)&&i>0&&i<3&&seed%3===0)
    casement(work,f,second,id+4,end?'plain':framed?'pediment':'upper',0xf2e6cf,
      ((sun||inner)&&i===count-1&&seed%3===0)?'open':(sun&&i>=(seed===33?1:3)&&i<=(seed===33?2:5))||(screen&&(i+seed)%11<3))
    if(end)balcony(work,f,second)
    if(!end){
      const o={x,y:26.176,h:.852,w:1.825}
      if((id+seed)%11===2&&style==='side'){
        shutters(work,f,x,o.y)
        body.stone.box(sandstone,f,x,o.y-.031,-.04,1.957,.082,.517)
        for(const s of sides)body.stone.box(sandstone,f,x+s*.949,o.y+.42,-.069,.097,1.011,.471)
      }else casement(work,f,o,id+5,'attic',0xab9b7d)
      upper.push(o)
    }
  }
  pierced(body.get('render'),f,w,end?lime:inner?0xb7a391:courses,cordon,lower)
  pierced(body.get('render'),f,w,inner?0xb9ac96:lime,eaves,upper,cordon)
  if(end){
    quoins(work,f,0,w)
    quoins(work,f,w,w)
    pediment(work,shifted(f,0,.133),w/2,eaves+.071,w+.727,3.368,7.372,pale)
  }else beds(work,f,w,lower,2.849,.442,20)
  plinth(work,f,w,.379)
  stringCourse(work,f,w)
  course(body.stone,portland,f,0,w,25.678,[
    [-.197,-.037],[-.186,.097],[-.079,.108],[-.033,.207],[.083,.371],[.135,.368],[.141,-.07]
  ])
  ceiling(work,f,w,eaves,end)
  if(w>12&&style!=='end')for(const u of [.54,w-.54]){
    trim.iron.post(lead,f.point(u,.22),.089,eaves-.468,.096,.091,10)
    for(let i=0;i<8;i++)trim.iron.box(0x675a4b,f,u,1.103+i*3.48,.139,.201,.068,.37)
  }
}

// Giant order in the inner courtyard. The grooves are cut in relief
// between flat fillets so the light changes continuously around the corner.
export function giant({body,trim}:YardWork,f:Frame,x:number){
  const low=cordon+.31, top=25.449
  const crest=top-1.719
  body.stone.box(pale,f,x,low,.241,1.93,.607,.582)
  body.stone.box(portland,f,x,(low+crest)/2,.166,1.524,crest-low,.524)
  body.stone.box(portland,f,x,crest+.753,.109,1.639,1.64,.581)
  body.stone.box(pale,f,x,top-.061,.391,2.343,.337,.936)
  course(body.stone,portland,f,x-.878,x+.878,low,[
    [.287,-.061],[.291,.667],[.381,.664],[.463,.586],[.524,.462],[.66,.431],[.681,.514],[.769,.498],[.849,.417],[.88,.313]
  ])
  dress(f)('acanthus',x,crest,.035,0,[2.662,2.582,2.416])
  for(let i=0;i<7;i++){
    const u=x+(i-3)*.199
    const v=(j:number,y:number)=>f.pos(u+(j-2)*.043,y,.508-.072*Math.sin(j*Math.PI/4))
    for(let j=0;j<4;j++)trim.stone.quad(j===1||j===2?0xbfb39f:marble,
      v(j,low+.847),v(j,crest),v(j+1,crest),v(j+1,low+.847))
    trim.stone.box(marble,f,u-.098,((low+crest)/2)+.424,.465,.027,crest-low-.841,.09)
    for(const y of [low+.857,crest])trim.stone.box(portland,f,u,y,.447,.199,.073,.141)
  }
}
