import {along} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {coach,inn} from './plan'

const {PI}=Math
const black=0x332a21,red=0x683728,yellow=0xc58a34,gold=0xd4a348,iron=0x413b32
const f=along(coach,inn.point(7.58,-22.297))

// The coach stands off the line from one court to the next. The four
// existing wheels are centred on their hubs, with the smaller pair ahead.
export function diligence({body,trim}:YardWork){
  const put=dress(f),p=f.pos,b=body.wood,metal=trim.iron
  const angle=Math.atan2(f.dz,f.dx)
  prop(rectangle(f,-.039,0,3.722,2.073))
  groundContact(f.point(0,0),angle,3.56,1.606,.678)
  for(const [x,r,scale,fore] of [[-1.153,.696,1.094,false],[1.113,.542,1.044,true]] as const){
    rod(body.iron,iron,p(x,r,-.896),p(x,r,.896),.056,8)
    for(const s of sides){
      const n=.866*s
      put(fore?'forewheel':'hindwheel',x,r,n,s>0?PI:0,scale,0,0,0xf2c9a1)
      groundContact(f.point(x,n),angle,.49,.219)
      b.box(red,f,x,r+.071,s*.519,.468,.129,.124)
      b.box(red,f,x,r+.178,s*.519,.129,.292,.133)
      const spring=(i:number)=>p(x+i*.129,.785+.023*i*i,.523*s)
      for(let j=-3;j<3;j++)beam(metal,iron,spring(j),spring(j+1),.063,.041,0)
      for(const i of [-3,3])rod(metal,black,spring(i),p(x+.085*i,1.063,.561*s),.024)
    }
  }
  for(const s of sides)beam(b,red,p(-1.531,.916,s*.422),p(1.462,.916,s*.422),.073,.107)
  b.box(black,f,-.133,.994,0,2.299,.133,1.214)
  b.box(red,f,-.143,1.134,0,2.277,.266,1.224)
  const rib=[[-1.284,1.013],[-1.359,1.208],[-1.302,1.521],[-1.24,1.742],[.981,1.742],
    [1.046,1.452],[1.076,1.266],[1.022,1.009],[-1.284,1.013]]
  for(const x of [-1.239,.961])b.box(black,f,x,2.025,0,.062,.609,1.196)
  for(const s of sides){
    const end=-.134+s*1.09
    b.box(red,f,end-s*.276,1.379,0,.423,.226,1.187)
    b.box(0x7d4230,f,end-s*.123,1.691,0,.116,.671,1.179)
    b.box(yellow,f,end,1.591,0,.132,.893,1.243)
    for(let i=-1;i<=1;i++)trim.wood.box(0x95513a,f,end-s*.194,1.896,i*.371,.071,.316,.349)
    const n=s*.621
    // The outward swell of each quarter turns in towards the roof.
    for(let i=1;i<rib.length;i++){
      const [x,y]=rib[i-1],[a,h]=rib[i]
      b.tri(yellow,p(-.131,1.31,n),p(x,y,n),p(a,h,n))
      rod(trim.wood,black,p(x,y,n),p(a,h,n),.034,5)
      if(i!==4&&s===1)b.quad(black,p(x,y,-n),p(a,h,-n),p(a,h,n),p(x,y,n))
    }
    const face=along(f.point(0,n),f.point(s,n))
    for(const x of [-1.23,-.378,.378,.948])b.box(black,f,x,2.021,n,.076,.639,.109)
    const panes=body.get('crownGlass')
    for(const [l,r] of [[-1.222,-.371],[-.371,.371],[.371,.948]]){
      panes.quad(0xaaa597,p(l,1.742,n),p(l,2.292,n),p(r,2.292,n),p(r,1.742,n),1,1)
    }
    b.box(black,f,-.14,2.297,n,2.35,.124,.121)
    b.box(black,f,-.14,1.732,n,2.37,.059,.093)
    trim.wood.box(gold,f,-.14,1.729,n+s*.049,2.347,.011,.014)
    trim.wood.box(yellow,f,-.14,2.282,n+s*.062,2.345,.019,.016)
    for(const x of [-.407,.411])trim.wood.box(gold,f,x,1.368,n+s*.018,.012,.648,.017)
    raised(trim.wood,black,face,0,1.389,.003,.757,.713,.049,.027)
    raised(trim.wood,red,face,0,1.389,.054,.629,.584,.017,.016)
    const q=(x:number,y:number)=>face.pos(x,y,.085)
    ring(metal,gold,face,.038,1.389,.088,.093,.014,0,12)
    rod(metal,gold,q(-.117,1.462),q(.193,1.501),.014)
    metal.quad(gold,q(-.183,1.369),q(-.202,1.542),q(-.111,1.485),q(-.103,1.438))
    rod(metal,gold,q(.28,1.611),face.pos(.278,1.611,.153),.016)
    rod(metal,gold,face.pos(.278,1.611,.153),face.pos(.193,1.611,.153),.019)
    for(const i of sides){
      const x=.269*i
      rod(metal,iron,p(x,.977,n),p(x,.356,.967*s),.021)
    }
    for(let i=0;i<2;i++)trim.wood.box(black,f,0,.378+.281*i,s*(.933-i*.14),.654,.045,.217)
    put('lantern',.908,1.909,s*.733,.163*s,.634)
    metal.box(iron,f,.913,1.893,s*.664,.082,.041,.271)
  }
  // Cambered leather roof, luggage straps, box seat and footboard.
  const roof=(x:number,i:number)=>p(x,2.464-.114*(i/4)**2,i*.184)
  for(let i=-4;i<4;i++)b.quad(black,roof(-1.413,i),roof(1.116,i),roof(1.116,i+1),roof(-1.413,i+1))
  b.box(black,f,-.144,2.361,0,2.346,.112,1.298)
  for(const x of [-1.259,.973])for(let i=-4;i<4;i++)b.tri(black,roof(x,i),roof(x,i+1),p(x,2.292,0))
  put('case',-.474,2.462,.038,.087,1.079)
  put('bundle',.269,2.451,.037,.119,.738)
  for(const x of [-.821,-.14]){
    rod(trim.wood,black,p(x,2.841,-.202),p(x,2.841,.257),.021,5)
    for(const s of sides)rod(trim.wood,black,p(x,2.832,.024+.23*s),p(x,2.323,.689*s),.019,5)
  }
  b.box(red,f,1.339,1.292,0,.494,.582,1.276)
  b.box(black,f,1.324,1.643,0,.557,.131,1.341)
  b.box(black,f,1.072,1.758,0,.092,.218,1.293)
  b.box(black,f,1.648,1.117,0,.363,.073,1.338)
  for(const s of sides)rod(metal,iron,p(1.596,1.138,s*.603),p(1.81,1.503,s*.621),.026)
  beam(b,black,p(1.805,1.491,-.656),p(1.805,1.491,.656),.06,.213)
  const rack=along(f.point(-1.451,0),f.point(-1.451,1))
  put('chest',-1.613,1.033,.016,0,.944)
  b.box(black,f,-1.553,.993,0,.761,.079,1.296)
  for(const x of [-.463,.463])trim.wood.box(black,rack,x,1.242,.418,.043,.449,.041)
}
