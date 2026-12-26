import type {Group} from 'three'
import {gun} from '../exercise/camp'
import {box} from '../gammelholm/layout'
import {iron,oak,pine,tar} from '../gammelholm/timber'
import {random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {brass,fly,footing,guard,marker,sight} from './fixtures'
import {bank,braces,field,ground,oil,parade} from './site'

const {PI,sin,cos}=Math

export function inspection(w:YardWork,parent:Group){
  const f=parade
  marker(w,f,12.427,-5.368,7.629,true)
  guard(parent,f,-12.131,-5.811,.351)
  for(const [i,x] of [-8.438,-2.841,2.694,8.382].entries()){
    const g=footing(f,x,-6.037,-1.621+i*.103)
    gun(w,g,i)
    prop(box(g,-.717,0,3.719,1.968))
    onDuty(g.point(-1.718,1.471),g.point(-.111,.256),12+i%2,'tend')
    if(i===1)continue
    for(const j of [0,1]){
      const x=-1.426+j*1.175
      onDuty(g.point(x,-1.417),g.point(x+1.903,-1.871),12+i%2,'sentry')
    }
    stand(g)('case',-2.813,1.414,.12)
  }
  onDuty(f.point(-4.413,2.72),f.point(-4.696,3.637),13,'talk')
  onDuty(f.point(-4.755,3.807),f.point(-4.437,2.764),2,'draw')
  onDuty(f.point(4.72,-1.871),f.point(2.683,-5.717),13,'watch')
}

// Willow alternates in front of and behind the stakes. An odd number
// of uprights lets each turn of the weave cross the previous one.
function gabion({body,trim}:YardWork,f:Frame,x:number,n:number,tall=1.293){
  const g=footing(f,x,n),p=g.pos
  const rows=Math.floor(tall/.056)
  const point=(i:number,j:number,z:number)=>{
    const a=2*PI*i/11,rung=j+i/11
    const radius=.552+((i+j)%2?.041:-.037)+.011*sin(3*a+rung)
    return p(radius*sin(a),.037+.055*rung+.027*sin(3*a)+z,radius*cos(a))
  }
  for(let i=0;i<11;i++){
    const a=2*PI*i/11
    rod(body.wood,tar,p(.541*sin(a),-.094,.541*cos(a)),p(.563*sin(a),tall+.154+.114*sin(i*4.178),.563*cos(a)),.03,5)
    for(let j=0;j<rows;j++){
      const c=[0xb68b53,0x966638,0x80552e,0x9b713a][j%4]
      body.wood.quad(c,point(i,j,0),point(i,j,.052),point(i+1,j,.052),point(i+1,j,0),.532,.078)
    }
    rod(trim.wood,pine,point(i,rows,0),point(i+1,rows,0),.043,5)
  }
  prop(box(f,x,n,1.087,1.083))
}

export function builders(w:YardWork){
  const r=random(1836)
  const f=field
  for(let j=0;j<2;j++)for(let i=0;i<5-j;i++)gabion(w,f,1.571+i*1.419,-.144-j*1.469)
  gabion(w,f,-.481,.071,.731)
  onDuty(f.point(-1.378,-.186),f.point(-.491,.028),1,'stoop')
  onDuty(f.point(.334,-1.169),f.point(-.672,-.32),4,'talk')
  for(let i=0;i<4;i++){
    const g=footing(f,-4.271,-.279-i*.68)
    for(let j=0;j<12;j++){
      const v=.38+r()*.713,n=(r()-.5)*.394
      rod(w.body.wood,j%3?pine:oak,g.pos(-1.9-r()*.419,.073+v*.193,n),g.pos(2.103+r()*.214,.084+v*.188,n+.107*r()),.049,4)
    }
  }
  prop(box(f,-4.271,-1.267,4.528,2.637))
  stand(footing(f))('tub',-2.343,1.247)
  onDuty(f.point(-3.416,.673),f.point(-3.622,-.416),3,'stoop')
  onDuty(f.point(5.636,-2.821),f.point(6.921,-2.693),12,'sentry')
  onDuty(f.point(6.944,-2.973),f.point(5.691,-2.732),13,'watch')
}

export function sighting(w:YardWork){
  const g=bank
  for(let j=0;j<4;j++)gabion(w,g,-4.439+j*1.443,1.459+.197*j)
  sight(w,at(g,3.113,.961,-.331))
  onDuty(g.point(3.047,.232),g.point(3.29,1.217),13,'watch')
  onDuty(g.point(-2.141,.968),g.point(-2.213,1.832),4,'tend')
  onDuty(g.point(-1.096,.387),g.point(-1.906,.873),1,'talk')
}

export function guardWorks(w:YardWork){
  const h=braces
  for(let j=0;j<3;j++)gabion(w,h,-2.331+j*1.45,-1.36)
  const place=stand(footing(h))
  place('stool',1.731,.986)
  place('case',2.583,.524)
  onDuty(h.point(1.788,-.325),h.point(2.445,.641),3,'stoop')
  onDuty(h.point(.427,.217),h.point(1.774,-.331),4,'talk')
}

// A timber screw, pressing box, small receiving pail and seed sacks.
// The surviving references identify a mill but give no drawing of its press.
export function pressing(w:YardWork){
  const f=oil,{body,trim}=w
  const g=footing(f,-.871,-.833),p=g.pos
  fly(w,f,-1.616,-1.082,8.431,5.231,0xc58a60)
  for(const s of sides){
    const x=s*1.237
    body.wood.box(tar,g,x,1.178,0,.269,2.396,.339)
    beam(body.wood,oak,p(x,.122,-.983),p(x,1.579,0),.164,.164)
    body.wood.box(tar,g,x,.124,-.219,.296,.233,1.706)
    body.wood.box(pine,g,0,.896,.484*s,2.716,.347,.129)
    for(let i=-1;i<=1;i++)trim.iron.box(iron,g,i*1.179,.851,s*.553,.063,.479,.054)
  }
  body.wood.box(oak,g,0,.633,0,3.367,.211,1.034)
  body.wood.box(tar,g,0,2.018,0,3.063,.412,.53)
  body.wood.box(pine,g,0,1.074,0,1.773,.291,.713)
  rod(body.wood,oak,p(0,1.197,0),p(0,2.538,0),.153,14)
  for(let i=0;i<73;i++){
    const point=(j:number)=>p(.17*cos(j*.663),1.221+.012*j,.17*sin(j*.663))
    rod(trim.iron,iron,point(i),point(i+1),.029,4)
  }
  rod(body.wood,pine,p(-1.912,1.481,-.497),p(2.109,1.481,.548),.048)
  rod(trim.iron,brass,p(.342,.853,.411),p(.342,.704,.783),.041)
  turnings(trim.iron,brass,g,.342,.783,[[.018,.137],[.399,.224],[.42,.202],[.123,.133]],12)
  prop(box(f,-.871,-.903,3.108,1.568))
  onDuty(g.point(2.017,1.021),g.point(1.878,.484),3,'tend')
  onDuty(g.point(-.024,1.351),g.point(.329,.737),1,'stoop')
  const set=stand(footing(f)),put=dress(footing(f))
  for(let i=0;i<3;i++){
    set('cask',-4.631,-2.41+i*.887)
    set('sack',-3.738,-2.491+.861*i,.193*i)
    put('sack',-3.761,.469,-2.354+.797*i,.419)
  }
  set('tub',-3.172,1.158)
  set('tub',-4.081,1.186)
  onDuty(f.point(-4.239,2.032),f.point(-3.903,1.117),7,'stoop')
  const q=at(f,6.17,-2.872,.23)
  tally(footing(q))
  for(let j=0;j<4;j++)stand(footing(f,6.133+.856*j,-.027))('cask',0,0)
  onDuty(f.point(8.012,1.234),f.point(8.146,.146),4,'tend')
  onDuty(f.point(9.177,1.411),f.point(8.146,1.117),13,'talk')
  const y=ground(q.point(0,0))
  w.trim.wood.post(oak,q.point(1.541,0),y-.1,y+1.855,.074)
}
