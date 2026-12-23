import {type Frame} from '../geometry'
import {archFace,bead,sides,shifted} from '../mason'
import {rod,raised,course} from '../moulding'
import type {YardWork} from '../wing'
import {dress} from '../models'
import {ride} from './roomsPlan'

const {ledge}=ride
const cream=0xe6dcc8,gilt=0xe5bc63,dark=0x5c4235,bronze=0xad7e3c
const {cos,sin,PI}=Math

/** The return of the spectators’ gallery at the palace end carries
 * the raised, enclosed central box. Each outer rail stops at the box. */
export function rail({body,trim}:YardWork,f:Frame,left:number,right:number){
  const y=ledge+.113,span=right-left
  const centre=(left+right)*.5
  const t=body.wood
  for(const d of [0,.761])t.box(cream,f,centre,y+d,0,span,.106,.133)
  t.box(0xc0ad8e,f,centre,y+.84,0,span,.073,.185)
  trim.wood.box(0x826749,f,centre,y+.887,0,span,.029,.162)
  const count=Math.ceil(span/.286)
  for(let i=0;i<=count;i++){
    const u=left+span*i/count
    if(i===0||i===count||i%19===0){
      body.wood.box(cream,f,u,y+.374,0,.172,.832,.178)
      continue
    }
    const p=f.point(u,0)
    trim.wood.post(cream,p,y+.042,y+.143,.073,.067,5)
    trim.wood.post(cream,p,y+.139,y+.24,.058,.096,6)
    trim.wood.post(cream,p,y+.24,y+.353,.096,.043,6)
    trim.wood.post(cream,p,y+.352,y+.588,.042,.034,5)
    trim.wood.post(cream,p,y+.586,y+.722,.034,.079,6)
  }
}

function fan(w:YardWork,f:Frame,u:number,width:number,low:number,head:number,rise:number){
  const {body,trim}=w
  const b=body.wood,r=width*.5
  const arch=archFace(f,u,head,r,rise)
  const base=(h:number)=>f.pos(u,h,.096)
  const glass=0x454947
  b.box(glass,f,u,(head+low)*.5,.055,width,head-low,.054)
  for(let i=0;i<24;i++){
    const a=PI*i/24
    b.tri(glass,arch(a,0,.08),arch(a+PI/24,0,.08),base(head))
    if(i%3===0)rod(trim.wood,gilt,base(head),arch(a,0,.126),.014,6)
  }
  bead(b,0x806344,arch,.023,.011,.155,20)
  bead(trim.iron,gilt,arch,.006,.136,.052,20)
  for(const s of sides)b.box(cream,f,u+s*(r+.054),(low+head)*.5,.099,.108,head-low,.176)
  for(let j=0;j<=4;j++)trim.wood.box(gilt,f,u+r*(j/2-1),(low+head)*.5,.129,.036,head-low,.046)
  for(let j=0;j<=5;j++)trim.wood.box(gilt,f,u,low+(head-low)*j/5,.134,width,j===5?.091:.028,.053)
  b.box(dark,f,u,low-.088,.061,width+.31,.114,.254)
}

export function loge(w:YardWork,wall:Frame){
  const {body,trim}=w
  const front=shifted(wall,0,2.638)
  const p=front.pos
  body.wood.box(cream,front,0,8.231,-1.23,5.583,4.47,2.46)
  body.stone.box(0xc9baa1,front,0,6.1,-.632,5.877,.319,1.862)
  body.wood.box(0x776a5d,front,0,8.228,.089,5.417,3.985,.069)
  const windows=shifted(front,0,.129)
  fan(w,windows,0,1.937,7.212,9.112,.955)
  for(const s of sides){
    fan(w,windows,s*1.846,1.021,7.228,9.051,.543)
    const door=shifted(wall,s*4.782,.092)
    body.wood.box(0xb9a892,door,0,7.636,0,2.481,3.176,.108)
    for(const z of sides){
      const x=.56*z
      body.wood.box(0xac9f87,door,x,7.543,.083,1.07,2.782,.177)
      for(const y of [6.935,8.148])raised(trim.wood,cream,door,x,y,.177,.853,.992,.073,.044)
      body.wood.box(cream,door,z*1.252,7.694,.113,.197,3.224,.366)
    }
    fan(w,shifted(door,0,.174),0,2.16,8.782,9.183,.464)
    course(body.stone,0xd1bb93,door,-1.472,1.472,9.725,[[-.093,.018],[-.074,.147],[.061,.394],[.106,-.013]])
    for(const r of [1.124,2.543]){
      const x=r*s,c=front.point(x,.224)
      body.stone.box(0xbaa98c,front,x,6.764,.178,.416,1.192,.43)
      body.stone.post(0xead8b4,c,7.132,10.156,.158,.128,14)
      for(const [y,h,r,d] of [[7.064,.117,.211,.216],[7.181,.097,.192,.15],
          [9.937,.077,.155,.172],[10.014,.156,.13,.229]]){
        trim.iron.post(bronze,c,y,y+h,r,d,12)
      }
      dress(front)('ionic',x,10.043,.219,0,.39)
    }
    for(let i=0;i<3;i++){
      const n=.324+i*.203
      trim.iron.box(gilt,front,s*1.898,6.933,.198,1.245,.027,.05)
      rod(trim.iron,gilt,p(s*n,6.341,.251),p(s*n,7.116,.497),.021,6)
    }
    rail(w,shifted(wall,0,1.316),s<0?-8.863:2.796,s<0?-2.796:8.863)
  }
  course(body.stone,cream,front,-2.873,2.873,10.438,[
    [-.297,-.013],[-.215,.309],[-.118,.387],[.012,.413],[.039,.589],[.091,-.019]
  ])
  const curve=(u:number,y:number)=>p(u,y,.338+.488*(1-u*u/1.316))
  for(let i=0;i<22;i++){
    const x=(i-11)*.102
    for(const h of [6.304,7.167])rod(body.iron,gilt,curve(x,h),curve(x+.103,h),.049,7)
    if(i%2===0)rod(trim.iron,bronze,curve(x,6.311),curve(x,7.167),.022,6)
    if(i%4===0)continue
    for(let j=0;j<12;j++){
      const at=(a:number)=>curve(x+cos(a)*.091,6.735+sin(a)*.313)
      rod(trim.iron,gilt,at(PI*j/6),at(PI*(j+1)/6),.015,5)
    }
  }
  // The royal monogram rises above the projecting cornice.
  const crest=dress(shifted(front,0,.469))
  crest('oldKing',0,11.081,0,0,.58)
  crest('giltCrown',0,11.581,.032,0,.613)
  for(const s of sides)crest('festoon',s*1.146,10.884,-.114,0,[.476,.836,.418])
}
