import {Group,MathUtils} from 'three'
import {promenade} from '../company'
import {recruit} from '../exercits/kit'
import {dist,frame,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {axis,outline,pt} from '../rosenborg/site'
import {sentryBox} from '../sentry'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {bower} from './site'

const {PI,sin,cos}=Math
const {smoothstep}=MathUtils
const oak=0x745139,pitch=0x443329,flax=0xc6ac83,green=0x34483b,gold=0xcc9846,steel=0x45413c

function arms(w:YardWork,f:Frame){
  const {body,trim}=w
  const p=f.pos
  for(let i=0;i<5;i++){
    const a=PI*.4*i+.073
    const at=(y:number,k=0)=>p((.436-.371*y+k)*cos(a),y,(.436-.371*y+k)*sin(a))
    beam(body.wood,0x563323,at(.027),at(.46),.107,.083)
    beam(body.wood,0x723e27,at(.38),at(1.31),.057,.042)
    rod(body.iron,steel,at(.562,.022),at(1.439,.022),.025)
    rod(trim.iron,0x9a9585,at(1.398,.053),at(1.856,.038),.017,4)
    for(const y of [.04,.913,1.303])rod(trim.iron,gold,at(y-.021),at(y+.021),y>.5?.037:.064)
    sphere(trim.iron,steel,f,.284*cos(a),.512,.284*sin(a),.032)
  }
  prop(rectangle(f,0,0,.853,.859))
}

function colour(w:YardWork,f:Frame){
  const cloth=new MarketCloth(),p=f.pos
  w.body.wood.post(0x7d3521,f.point(0,0),0,3.994,.067,.041)
  w.body.iron.post(gold,f.point(0,0),3.857,4.264,.085,.007)
  for(const s of sides)beam(w.body.wood,oak,p(.534*s,0,.119),p(0,.944,0),.079,.088)
  sphere(w.trim.iron,gold,f,0,3.961,0,.091)
  for(const [a,b]of [[0,.619],[.619,.821],[.821,1.44]]){
    for(const [c,d]of [[0,.619],[.619,.821],[.821,1.44]]){
      const dye=a===.619||c===.619?0xede1ca:0x9e2c2a
      cloth.patch(6,5,b-a,{field:dye,trim:dye,braid:0},(u,v)=>{
        const x=a+(b-a)*u,y=c+(d-c)*v
        return {p:p(.053+x,3.727-y-.128*x,.074*x*sin(3.43*x+y*.91)),
          grain:[x,y],slack:.242*x,hem:1.44-y}
      })
    }
  }
  for(const s of sides){
    const q=.98+.081*s
    rod(w.trim.wood,gold,p(.041,3.832,0),p(.169,3.826-q,.128*s),.021)
    w.trim.iron.post(gold,f.point(.167,.13*s),3.669-q,3.838-q,.057,.024)
  }
  cloth.mesh(w.body.group)
  prop(rectangle(f,0,0,.869,.317))
}

function drum(w:YardWork,f:Frame){
  const {body,trim}=w
  turnings(body.wood,0x9b3d25,f,0,0,[[.031,.252],[.472,.256],[.472,0]],16)
  for(const y of [.056,.454])body.iron.post(gold,f.point(0,0),y-.022,y+.022,.273,.27,20)
  body.wood.post(0xdfc79e,f.point(0,0),.458,.472,.239,.238,20)
  const point=(i:number)=>f.pos(.266*cos(i*PI/8),i%2?.427:.076,.266*sin(i*PI/8))
  for(let i=0;i<16;i++)rod(trim.wood,flax,point(i),point(i+1),.012,4)
  for(const s of sides)rod(trim.wood,pitch,f.pos(.173,.491,.073*s),f.pos(-.202,.491,.033*s),.014)
  prop(rectangle(f,0,0,.559,.547))
}

function quarter(w:YardWork){
  const place=(x:number,n:number)=>frame(pt(x,n),axis.dx,axis.dz)
  colour(w,place(-37.219,-45.212))
  sentryBox(w.body,pt(-38.157,-44.277),Math.atan2(-axis.dz,axis.dx))
  onDuty(pt(-38.414,-45.91),pt(-35,-51.573),12,'sentry')
  onDuty(pt(-34.171,-46.811),pt(-32.217,-47.964),13,'talk')
  onDuty(pt(-32.217,-47.964),pt(-34.171,-46.811),12,'watch')
  drum(w,place(-28.957,-46.742))
  arms(w,place(-28.592,-45.622))
  arms(w,place(-26.843,-45.945))
  const set=stand(axis)
  set('chest',-30.01,-45.213,-1.423)
  set('case',-30.744,-45.973,.217)
  set('pail',-29.892,-46.237,.151)
  onDuty(pt(-30.107,-46.972),pt(-29.123,-46.831),12,'stoop')
  onDuty(pt(-28.061,-47.849),pt(-29.127,-46.811),13,'talk')
  for(const x of [-44.81,-46.761,-48.632])arms(w,place(x,-134.824))
  onDuty(pt(-45.442,-133.721),pt(-45.419,-134.811),12,'tend')
  onDuty(pt(-46.631,-132.781),pt(-45.442,-133.721),12,'watch')
  set('chest',-48.687,-133.834,-1.381)
}

// A detachment crossing the drill ground, halting to present arms and
// turning in place. The six men share a cadence and their rank intervals.
const anchor=pt(-11,-68),stride=.691,count=60,hold=13.167,duration=count*.607+hold
let inspect:((pos:P,clock:number,dt:number)=>void)|undefined
function relief(parent:Group){
  const group=new Group()
  group.name='Afløsningen ved Rosenborg'
  group.visible=false
  group.userData.moving=true
  parent.add(group)
  let party:ReturnType<typeof recruit>[]|undefined
  let previous=-1
  const base=Math.atan2(axis.dx,axis.dz)
  inspect=(pos,clock,dt)=>{
    const distance=dist(anchor,pos)
    group.visible=distance<98
    if(!group.visible){previous=-1;return}
    const elapsed=previous<0?dt:clock-previous
    if(distance>46&&elapsed<(distance>71?.123:.061))return
    previous=clock
    if(!party){
      party=Array.from({length:6},(_,i)=>recruit(i+23,true))
      for(const m of party)group.add(m.root)
    }
    const half=clock%duration
    const sign=clock%(duration*2)<duration?1:-1
    const turn=smoothstep(half,hold-2.382,hold-.375)
    const pacing=(1-smoothstep(half,duration-.394,duration))*smoothstep(half,hold,hold+.394)
    const progress=Math.max(0,half-hold)/(duration-hold)
    const centre=-11+(progress-.5)*count*stride*sign
    const angle=base+(sign<0?PI:0)+(turn-1)*PI
    for(const [i,soldier]of party.entries()){
      const rank=i%2,displace=(Math.floor(i/2)-1)*1.58
      const p=pt(centre+(rank-.5)*1.663,-68+displace)
      const range=dist(p,pos)
      const arm=half-.037*i
      const present=smoothstep(arm,1.722,3.212)*(1-smoothstep(arm,7.23,9.441))
      const here=soldier.root
      // Step aside only for a visitor standing directly in this file.
      const offset=(p[0]-pos[0])*axis.dz-(p[1]-pos[1])*axis.dx
      const avoid=(offset<0?-1:1)*Math.max(0,.703-Math.abs(offset))*(1-smoothstep(range,.324,1.294))
      here.position.set(p[0]+axis.dz*avoid,.012,p[1]-axis.dx*avoid)
      here.rotation.y=angle
      soldier.update(clock,(1+progress*count/2-i*.006)%1,2*stride,pacing,sin(turn*PI),present,present,range)
    }
  }
}

function arbour(w:YardWork,f:Frame){
  const {body,trim}=w,p=f.pos
  for(const x of [-2.841,0,2.841]){
    for(const s of sides){
      const n=s*1.419
      body.wood.box(green,f,x,1.136,n,.136,2.251,.14)
      body.stone.box(0xb9ab93,f,x,.264,n,.238,.52,.249)
      beam(body.wood,green,p(x,1.762,n),p(x>0?x-.51:x+.51,2.189,n),.091,.081)
    }
  }
  for(let j=0;j<=13;j++){
    const x=(j/13-.5)*6.092
    for(let i=0;i<8;i++){
      const end=(t:number)=>p(x,2.174+.957*sin(t*PI/8),1.526*cos(t*PI/8))
      rod(j%3?trim.wood:body.wood,green,end(i),end(i+1),.046,5)
    }
  }
  for(let j=0;j<7;j++){
    const y=2.18+.953*sin(PI*j/6),n=1.521*cos(j*PI/6)
    body.wood.box(green,f,0,y,n,6.34,.067,.072)
  }
  for(const y of [.327,1.999])body.wood.box(green,f,0,y,-1.435,5.722,.084,.085)
  for(let i=0;i<11;i++){
    const x=i*.49-2.455
    for(const s of sides)rod(trim.wood,green,p(x+s*.337,.364,-1.44),p(x-s*.337,1.992,-1.438),.026,4)
  }
  for(const x of [-1.368,1.368]){
    for(const s of sides){
      const u=x+s*.864
      body.wood.box(oak,f,u,.208,-.861,.109,.423,.513)
      body.wood.box(green,f,x,.454,-.916+.121*s,2.311,.092,.225)
      beam(body.wood,green,p(u,.437,-1.114),p(u,1.065,-1.288),.096,.092)
    }
    body.wood.box(green,f,x,.902,-1.248,2.411,.262,.064)
    prop(rectangle(f,x,-.969,2.318,.509))
  }
  prop(rectangle(f,0,-1.43,5.813,.218))
  for(const x of [-2.841,0,2.841])prop(rectangle(f,x,1.42,.183,.243))
}

function rest(w:YardWork){
  const f=bower
  arbour(w,f)
  const set=stand(f)
  for(const s of sides)set('plantpot',s*3.564,1.213,.1*s,1.527)
  set('stool',1.129,2.377,-.141)
  set('chest',1.973,2.262,.157,.793)
  dress(f)('board',2.018,.372,2.413,.612)
  onDuty(f.point(1.129,2.377),pt(-6,-72),2,'draw')
  onDuty(f.point(1.142,3.706),f.point(1.132,2.412),7,'watch')
  onDuty(f.point(-1.591,.126),f.point(-1.872,1.443),10,'talk')
  onDuty(f.point(-2.083,1.267),f.point(-1.741,.38),5,'watch')
  onDuty(pt(57.192,-115.191),pt(10,-104),19,'watch')
  onDuty(pt(58.173,-115.847),pt(56.647,-115.054),5,'talk')
  promenade(outline([80.383,-113.217],[78.972,-125.292],[76.434,-141.174],[81.405,-165.215],
    [81.942,-172.013],[79.587,-172.264],[76.173,-157.233],[74.992,-143.877],[76.294,-129.277],
    [79.219,-111.342],[80.241,-109.271]),127,[
    {at:11,clothes:[2,7]},{at:47,clothes:[8]},{at:91,clothes:[11,19]}])
}

export function exercises(parent:Group){
  project(parent,'Fodgardens Afløsning',pt(-33,-73),quarter,204)
  project(parent,'Løvhytte ved Exercérpladsen',pt(85,-137),rest,173)
  relief(parent)
}
export function march(pos:P,clock:number,dt:number){inspect?.(pos,clock,dt)}
