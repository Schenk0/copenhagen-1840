import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {barrow} from '../carts'
import {type Frame,random} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {workman} from './crew'
import {benchTools,block,blue,brass,hands,hemp,iron,light,line,localGroup,mooring,oak,pine,red,tar,yaw} from './kit'
import {cable,canal,reel} from './site'

const {PI,sin,cos}=Math
const wheelHeight=1.477,pin=.166
const drum=component(b=>{
  const p=unit.pos
  rod(b,tar,p(0,0,-1.426),p(0,0,1.533),.142,14)
  rod(b,hemp,p(0,0,-.839),p(0,0,.839),.861,28)
  for(const s of sides){
    const n=s*.884
    ring(b,oak,unit,0,0,n,1.287,.118,0,28)
    ring(b,iron,unit,0,0,n,1.394,.031,0,28)
    rod(b,oak,p(0,0,n-.098),p(0,0,n+.098),.323,12)
    for(let i=0;i<12;i++){
      const a=i*PI/6
      const u=1.285*cos(a),y=1.285*sin(a)
      beam(b,i%2?pine:light,p(0,0,n),p(u,y,n),.089,.117)
      if(i%3===0)rod(b,red,p(u,y,n),p(u,y,1.111*s),.051,7)
    }
  }
  for(let i=0;i<17;i++)ring(b,i%2?0xa58055:0x9a7046,unit,0,0,(i-8)*.098,.878,.053,0,26)
  rod(b,iron,p(0,0,-1.385),p(pin,0,-1.385),.051)
  rod(b,pine,p(pin,0,-1.359),p(pin,0,-2.131),.039,8)
  rod(b,brass,p(pin,0,-2.16),p(pin,0,-2.095),.051,9)
},timber)

export function bobbin(w:YardWork,f=reel){
  const p=f.pos,b=w.body.wood
  for(const s of sides){
    const n=1.194*s
    b.box(tar,f,0,.122,n,3.588,.263,.341)
    b.box(oak,f,0,.837,n,.347,1.52,.265)
    for(const d of sides)beam(b,oak,p(d*1.372,.227,n),p(0,1.318,n),.237,.164)
    w.trim.iron.box(iron,f,0,1.601,n,.411,.109,.281)
  }
  groundContact(f.point(0,0),yaw(f),4.193,3.719,.519)
  const out=11.48
  for(const u of [4.227,8.118,out]){
    b.box(tar,f,u,.091,0,.171,.172,.94)
    b.box(oak,f,u,.39,0,.148,.64,.164)
    rod(b,pine,p(u,.619,-.344),p(u,.619,.354),.093,8)
    for(const s of sides)rod(b,iron,p(u,.619,.247*s),p(u,.825,.247*s),.033)
  }
  block(f,6.894,0,9.392,.667,.283)
  line(w.trim.wood,hemp,p(0,wheelHeight-.853,0),p(4.217,.749,0),.059,.071)
  for(const [x,y]of [[4.216,8.118],[8.118,out]])line(b,hemp,p(x,.749,0),p(y,.749,0),.059,.079)
  line(b,hemp,p(out,.747,0),p(out+1.336,.239,.417),.059,.142)
  const {set,man}=hands(f)
  set('hawser',out+1.621,.276,.082,1.443)
  man(out+.131,-.782,out,0,3,'stoop')
  man(4.346,.857,4.217,.123)
  const root=localGroup(w.trim.group,f)
  const wheel=drum(root,0,wheelHeight)
  const turn=workman(root,3,3,-.438,0,1.771,PI/2)
  const source=f.point(-.438,-1.771)
  return (time:number,dt:number,d:number)=>{
    // Wind and slacken a short sample length to test its lay.
    const phase=time*.833+.428*sin(.641*time)
    const a=2.88*sin(phase)
    wheel.rotation.z=a
    turn(time+1.391,d,.873+.019*sin(a),.214+.079*cos(a),wheelHeight+pin*sin(a),.438+pin*cos(a))
    if(d<15&&(phase+1.57)%PI<Math.min(.15,.83*dt))tradeCue(time,source,'pulley',.136,.915+.063*cos(phase),13)
  }
}

export function coils(w:YardWork,f:Frame,count:number){
  const rng=random(Math.abs(Math.round(f.x*233+f.z*137)))
  const b=w.body.wood,p=f.pos,len=count*1.163+.481
  const shade=0x5b4633
  for(const u of [-1,0,1]){
    const x=(len-.227)*u/2
    b.box(oak,f,x,.109,0,.214,.221,1.014)
    b.box(tar,f,x,1.551,0,.184,3.181,.212)
    beam(b,pine,p(x,.161,.356),p(x,.888,0),.141,.135)
    if(u)beam(b,tar,p(x,1.729,0),p(x-u,2.966,0),.138,.118)
  }
  b.box(red,f,0,3.012,0,len+.364,.141,.373)
  b.box(oak,f,0,2.232,.026,len,.213,.162)
  for(let i=0;i<count;i++){
    const u=(i-(count-1)/2)*1.163,n=.095
    const radius=.372+rng()*.108,drop=.427+rng()*.532
    const dye=rng()<.5?hemp:shade
    rod(b,light,p(u,2.332,-.39),p(u,2.182,.23),.051,7)
    for(let j=0;j<3;j++){
      const r=radius-j*.056,d=-n-j*.079
      const q=(a:number)=>p(u+r*cos(a),2.262-radius-drop*.5+(r+drop*.5)*sin(a),d+.041*cos(a*3.165))
      for(let k=0;k<16;k++)rod(w.trim.wood,dye,q(k*PI/8),q((k+1)*PI/8),.049,5)
    }
    for(const s of sides){
      const x=u+s*(radius-.047)
      w.trim.wood.box(0xb59871,f,x,2.279-radius-drop*.5,-.177,.23,.114,.341)
    }
  }
  block(f,0,0,len,.932)
}

function casks(w:YardWork,f:Frame,x:number,v:number,count:number){
  const {set,put}=hands(f)
  for(let i=0;i<count;i++){
    const u=x+i*.89
    set('cask',u,v,i*.612)
    if(i===1||i%4===0)put('hawser',u,.886,v,.086,.836)
    else if(i%3===0)put('cask',u,.882,v,.761,.833)
  }
  if(count>4)w.trim.wood.box(tar,f,x+1.329,.037,v-.469,3.521,.097,.097)
}

// The documented ferry from the foot of the ropewalk to the dock
// is suggested by the waiting party. The edge stays open on both sides.
function landing(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  for(const u of [-3.59,3.59])mooring(w,f,u,0)
  block(f,0,.027,4.411,.063,.133)
  for(let i=0;i<12;i++)b.box(i%3?oak:pine,f,(i-5.5)*.381,.046,0,.377,.072,1.378)
  for(const s of sides){
    b.box(tar,f,s*2.308,.143,-.045,.158,.246,1.482)
    b.box(blue,f,s*2.308,1.38,.359,.127,2.812,.153)
    b.box(light,f,s*2.308,2.351,.362,.137,.222,.16)
  }
  line(w.trim.wood,hemp,p(-2.307,2.63,.357),p(2.307,2.726,.357),.018,.217)
  const {man,set}=hands(f)
  set('chest',-1.847,1.445,-.138)
  set('case',-2.732,1.384,.081)
  man(-1.139,1.279,-.389,.022,2,'watch')
  man(-.063,1.103,.517,.011,4,'watch')
  man(1.13,1.693,.024,.955,3,'talk')
}

export function harbourEnd(w:YardWork){
  const f=cable,{set,man,carry}=hands(f)
  const g=(u:number,v:number,a=0)=>at(f,u,v,a)
  const run=bobbin(w)
  landing(w,g(14.51,-.092))
  mooring(w,f,2.101,.353)
  mooring(w,f,33.458,.401)
  coils(w,g(6.521,17.177),5)
  casks(w,f,-.718,12.137,2)
  set('case',-.751,13.104)
  set('hawser',6.866,6.907,.239,1.613)
  set('tub',4.989,8.101)
  set('lumber',8.496,1.211)
  casks(w,f,23.124,2.264,7)
  casks(w,f,23.977,1.328,4)
  barrow(f.point(26.349,9.764),yaw(f)+.184,'cargo')
  man(26.858,8.017,26.641,9.382,3,'watch')
  man(24.626,4.083,25.64,4.122,5,'talk')
  man(25.638,4.161,24.626,4.083,4,'watch')
  benchTools(w,g(32.494,8.029),3)
  mooring(w,f,39.896,.343)
  coils(w,g(19.218,24.606),7)
  casks(w,f,26.337,24.581,4)
  set('stand',29.938,24.429)
  set('bundle',31.272,24.365,.143)
  set('case',31.79,24.744)
  set('pail',32.286,24.014)
  carry([[4.323,4.416],[4.302,9.732],[3.173,14.303],[2.014,18.336],
    [5.111,20.631],[13.199,17.067],[19.211,14.31],[24.154,11.491],[23.262,7.349],
    [18.041,6.543],[10.824,5.249]], [5,3,4,3,7],1.037,[1])
  return run
}

function shade(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  const cloth=new MarketCloth()
  for(const x of [-4.071,4.071]){
    b.box(pine,f,x,1.441,1.043,.121,2.886,.112)
    beam(b,oak,p(x,1.981,1.043),p(x,2.524,-1.285),.099,.129)
    rod(b,pine,p(x,2.909,1.033),p(x,2.428,-1.619),.061,5)
    block(f,x,1.04,.181,.227)
  }
  b.box(oak,f,0,2.915,1.045,8.361,.144,.171)
  b.box(tar,f,0,2.41,-1.622,8.369,.086,.091)
  cloth.patch(30,11,8.481,{field:0xd9c699,trim:0x5f4c38,braid:2},(u,v)=>({
    p:p((u-.5)*8.481,2.975-v*.512-.156*sin(v*PI)-.064*sin(u*33)*sin(v*PI),1.134-v*2.823),
    grain:[u*8.481,v*2.823],slack:.256*sin(v*PI),hem:2.923*(1-v)
  }))
  cloth.mesh(w.body.group)
}

export function banegrav(w:YardWork){
  const f=canal,{set,man,put,carry}=hands(f)
  const g=(u:number,v:number,a=0)=>at(f,u,v,a)
  // Suspended pale and tarred hanks lead along the narrow bank. The
  // signs of repair on the opposite quay use the small-craft store.
  for(const [x,k]of [[-38.626,6],[-24.011,7],[.914,8],[21.448,6],[41.371,7]])coils(w,g(x,4.192),k)
  for(const x of [-48.991,-26.883,-6.79,11.12,35.944,52.533])mooring(w,f,x,x< -45?-.762:-1.012)
  for(const [x,y]of [[-49.328,3.887],[-31.784,4.261],[12.271,4.159],[31.467,4.331]])casks(w,f,x,y,4)
  benchTools(w,g(-9.612,4.216),2)
  benchTools(w,g(53.214,4.226),3)
  set('hawser',-2.86,2.693,.117,1.461)
  set('lumber',-16.367,4.056)
  set('pail',-12.623,4.1)
  set('tub',-6.652,4.243)
  set('cask',6.237,4.41)
  set('case',6.323,3.658)
  put('bundle',6.311,.35,3.71,-.182)
  set('washTub',18.684,3.078)
  set('pail',39.849,3.206)
  man(-4.178,2.884,-2.867,2.646,3,'stoop')
  man(4.573,2.877,4.396,4.148)
  man(5.489,2.736,4.611,2.868,4,'watch')
  man(42.776,2.936,42.791,3.882,3,'watch')
  barrow(f.point(27.588,3.974),yaw(f),'empty')
  carry([[-45.471,1.389],[-35.841,2.295],[-27.091,1.965],[-17.182,1.441],
    [-4.528,1.127],[15.039,2.011],[28.254,2.129],[43.549,1.856],[52.933,1.392],
    [52.417,.181],[44.319,.093],[30.917,.171],[13.015,.247],[-4.722,.014],[-22.173,.095],
    [-40.179,.191],[-45.21,.346]],[4,3,5,8,2,3,5],1.038,[1,5])

  for(const x of [-37.739,-18.231,-.403,15.434,32.62,48.368])mooring(w,f,x,-18.24)
  shade(w,g(5.816,-20.331,PI))
  benchTools(w,g(5.039,-20.437),2)
  set('stand',8.197,-21.002)
  set('cask',9.019,-21.032)
  casks(w,f,19.614,-21.213,5)
  set('lumber',28.289,-20.878)
  set('deals',34.289,-20.814)
  benchTools(w,g(41.173,-20.69),2)
  const rng=random(278)
  for(let j=0;j<9;j++){
    const x=-23.941+j*.631,h=1.971+rng()*.374
    rod(w.body.wood,pine,f.pos(x,.14,-22.511),f.pos(x,h,-23.842),.076,7)
    beam(w.trim.wood,light,f.pos(x,h,-23.842),f.pos(x,h+.891,-24.39),.162,.078)
  }
  block(f,-21.467,-23.394,5.671,1.761)
  man(-17.854,-23.947,-18.926,-23.835,3,'watch')
  man(-17.996,-22.823,-18.402,-23.493,5,'talk')
  barrow(f.point(-9.721,-22.239),yaw(f)+.238,'cargo')
  set('table',-12.611,-22.394)
  put('pitcher',-12.591,.811,-22.462)
  set('case',-13.753,-22.413)
  man(-12.761,-21.62,-12.583,-22.476)
  carry([[-17.613,-20.514],[-9.612,-19.893],[1.122,-19.141],[10.092,-19.214],
    [29.317,-19.171],[42.156,-19.297],[46.457,-20.81],[43.724,-19.69],
    [29.883,-19.805],[11.718,-19.741],[1.511,-19.043],[-15.225,-19.517]],
    [3,5,3,4,7],.974,[0,3])
}
