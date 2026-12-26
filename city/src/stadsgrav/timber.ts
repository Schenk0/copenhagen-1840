import {Group,MathUtils} from 'three'
import {Batch,frame,random,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {metal,timber as wood} from '../siding'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {ash,bark,block,cargo,iron,oak,rack,tar} from './kit'
import {ditch,ground,timber} from './site'

const {PI,cos,sin}=Math
function drum(w:YardWork,f:Frame,x:number,y:number,n:number,r:number){
  const at=f.pos
  const p=(a:number,l:number)=>at(x+l*sin(a),y+l*cos(a),n)
  for(let i=0;i<8;i++)rod(w.body.wood,oak,p(i*PI/4,.061),p(i*PI/4,r),.039,6)
  ring(w.body.wood,tar,f,x,y,n,r,.071,0,20)
  ring(w.trim.iron,iron,f,x,y,n,r+.067,.017,0,20)
  rod(w.body.wood,bark,at(x,y,n-.136),at(x,y,n+.136),.146,10)
}

// A falling weight between two guides, with the fall rope taken over
// the head sheave. The return is slow and the last part of the drop
// accelerates into the cap on the pile.
function driver(w:YardWork,parent:Group,f:Frame){
  const {body,trim}=w
  const p=f.pos
  const base=ground(f.point(0,0)),top=base+5.88
  const g=(u:number,n:number)=>ground(f.point(u,n))
  const r=random(183141)
  for(const s of sides){
    body.wood.box(tar,f,0,base+.061,.619*s,3.966,.279,.298)
    body.wood.box(bark,f,.444*s,base+.109,0,.241,.287,4.728)
    body.wood.box(oak,f,.379*s,(top+base)/2,0,.179,top-base+.436,.213)
    beam(body.wood,oak,p(1.788*s,g(1.79*s,0)+.124,0),p(.389*s,top-1.071,.019),.157,.159)
    for(const t of sides){
      beam(body.wood,bark,p(.448*s,g(.448*s,t*2)+.184,t*2.114),p(.423*s,top-.577,t*.027),.147,.167)
      body.wood.box(ash,f,.34*s,(top+base)/2,t*.149,.131,top-base+.369,.069)
      body.iron.box(iron,f,0,top-.178,t*.222,1.298,.162,.072)
      trim.iron.box(iron,f,s*1.738,base+.082,t*.609,.164,.293,.342)
    }
    block(f,.429*s,0,.234,4.711)
    block(f,0,.609*s,3.914,.279)
  }
  block(f,0,0,1.131,1.124)
  body.wood.box(ash,f,0,top+.142,0,1.259,.241,.677)
  body.wood.post(bark,f.point(0,0),base-.08,base+1.343,.201,.178,10)
  body.iron.post(iron,f.point(0,0),base+1.201,base+1.399,.196,.196,10)
  drum(w,f,0,top-.328,-.273,.322)
  const winch=base+.967
  for(const t of sides){
    const n=-.443+.553*t
    body.wood.box(oak,f,3.475,base+.613,n,.18,1.239,.172)
    beam(body.wood,bark,p(2.831,base,n),p(3.488,base+.856,n),.128,.128)
    beam(body.wood,bark,p(4.119,base,n),p(3.489,base+.864,n),.128,.128)
  }
  rod(body.wood,bark,p(3.475,winch,-1.45),p(3.475,winch,.367),.209,10)
  for(let i=0;i<23;i++)ring(trim.wood,ash,f,3.475,winch,-.825+i*.036,.216,.018,0,11)
  drum(w,f,3.475,winch,-1.203,.779)
  rod(body.wood,ash,p(.266,top-.169,-.271),p(3.677,winch+.12,-.275),.027,6)
  block(f,3.485,-.581,1.712,1.526)
  for(let j=0;j<20;j++){
    const u=j<10?-9.227+j*.376:4.85+(j-10)*.385,n=2.224+.088*cos(j*3.59)
    const b=g(u,n),h=b+.573+.24*r()
    body.wood.post(j%2?bark:oak,f.point(u,n),b-.21,h,.196,.171,8)
    body.wood.post(ash,f.point(u,n),h-.059,h+.009,.17,.158,8)
  }
  block(f,-7.521,2.218,3.753,.362)
  block(f,6.574,2.219,3.848,.374)
  for(const u of [-6.976,7.218]){
    const b=g(u,2.222)+.425
    body.wood.box(tar,f,u,b,2.042,4.223,.166,.117)
    for(let i=-6;i<=6;i++)trim.iron.box(iron,f,u+i*.312,b,1.973,.038,.041,.046)
  }
  cargo(f,'roundwood',-4.414,-1.003,.264)
  cargo(f,'hawser',5.742,-1.484,.509)
  onDuty(f.point(3.228,-1.898),f.point(3.529,-1.204),3,'ram')
  onDuty(f.point(-2.763,.954),f.point(.09,.18),8,'watch')
  onDuty(f.point(-6.793,1.439),f.point(-7.431,2.211),3,'stoop')
  onDuty(f.point(6.964,.829),f.point(6.393,2.213),11,'talk')

  const machine=new Group(),ram=new Group()
  const timberRam=new Batch(),straps=new Batch(),line=new Batch()
  const local=frame([0,0],1,0)
  timberRam.box(tar,local,0,.518,0,.516,1.036,.414)
  for(const h of [.059,.253,.878,1.016])straps.box(iron,local,0,h,0,.556,.091,.457)
  ring(straps,iron,local,0,1.1,0,.118,.027)
  timberRam.mesh(ram,wood)
  straps.mesh(ram,metal)
  rod(line,ash,[0,0,0],[0,1,0],.025,6)
  const cable=line.mesh(machine,wood)!
  cable.position.set(...p(-.118,base+1.389,0))
  ram.rotation.y=-Math.atan2(f.dz,f.dx)
  machine.add(ram)
  machine.name='Stadsgraven · rambuk'
  parent.add(machine)
  return (time:number,[x,z]:P)=>{
    if(!(machine.visible=(x-f.x)**2+(z-f.z)**2<190*190))return
    const t=(time+.96)%5.956
    const s=MathUtils.smoothstep(t,.64,4.753)-Math.min(1,Math.max(0,(t-4.984)/.737))**2
    const y=base+1.399+s*2.568
    ram.position.set(...p(0,y,0))
    cable.position.y=y+1.078
    cable.scale.y=top-y-1.38
  }
}

// A long auger in line with a log on trestles. Keep the handle inside
// the two operators, not out across the lakeside path.
function bore(w:YardWork,parent:Group,f:Frame){
  const {body,trim}=w
  const y=1.054,p=f.pos,put=dress(f)
  for(const n of [-.365,.365])body.wood.box(oak,f,0,.517,n,9.443,.199,.139)
  for(const x of [-4.282,-.938,1.81,4.223]){
    for(const s of sides)beam(body.wood,tar,p(x,-.067,.499*s),p(x,.99,-.036*s),.153,.146)
    body.wood.box(ash,f,x,.673,0,.171,.187,1.168)
    trim.iron.box(iron,f,x,.863,0,.139,.084,.664)
    if(x>0)body.wood.box(bark,f,x,.89,0,.151,.278,.434)
  }
  block(f,0,0,9.451,1.06)
  rod(body.wood,bark,p(-4.911,y,0),p(.601,y,0),.269,11)
  for(const x of [-4.318,-.928,.46])rod(body.iron,iron,p(x-.046,y,0),p(x+.046,y,0),.281,11)
  const circle=(a:number,r:number)=>p(.61,y+r*cos(a),r*sin(a))
  const butt=(a:number,r:number)=>p(-4.911,y+r*cos(a),r*sin(a))
  for(let j=0;j<11;j++){
    const a=2*j*PI/11,b=2*(j+1)*PI/11
    body.wood.quad(ash,butt(a,.209),butt(a,.269),butt(b,.269),butt(b,.209))
    body.wood.tri(0xaf8450,butt(a,.209),butt(b,.209),p(-4.911,y-.028,.026))
    body.wood.quad(ash,circle(a,.082),circle(a,.269),circle(b,.269),circle(b,.082))
    body.wood.quad(tar,circle(a,.082),circle(b,.082),p(.28,y+.082*cos(b),.082*sin(b)),p(.28,y+.082*cos(a),.082*sin(a)))
  }
  rod(body.iron,iron,p(.212,y,0),p(5.419,y,0),.036,8)
  const shaft=new Group(),spokes=new Batch(),ironwork=new Batch()
  rod(spokes,oak,[0,-.726,0],[0,.726,0],.062)
  for(const s of sides){
    rod(ironwork,iron,[0,.64*s,0],[0,.71*s,0],.069)
    rod(spokes,ash,[-.214,.703*s,0],[.214,.703*s,0],.043)
  }
  rod(ironwork,iron,[-.094,0,0],[.097,0,0],.123,9)
  spokes.mesh(shaft,wood)
  ironwork.mesh(shaft,metal)
  shaft.position.set(...p(5.07,y,0))
  shaft.rotation.order='YXZ'
  shaft.rotation.y=-Math.atan2(f.dz,f.dx)
  shaft.name='Vandvæsenet · rørbor'
  parent.add(shaft)
  block(f,5.062,0,.651,1.256)
  rack(w,f,-3.531,4.409,7.412,2.742,true)
  cargo(f,'roundwood',-4.887,4.39,.012,1.09)
  cargo(f,'roundwood',-1.638,4.478,.026,.566)
  for(const x of [.713,2.986,5.57]){
    const n=4.997+.27*sin(x)
    body.wood.post(tar,f.point(x,n),-.11,1.547,.174,.144,8)
    body.wood.post(ash,f.point(x,n),1.532,1.573,.144,.146,8)
    ring(trim.iron,iron,f,x,1.409,n,.157,.021,Math.PI/2)
    block(f,x,n,.318,.316)
  }
  for(const n of [-.46,-.08,.32]){
    const a=p(-8.14,.043,n+1.972),b=p(-6.925,2.611,n+2.34)
    rod(body.wood,oak,a,b,.124,7)
  }
  const h=cargo(f,'table',-3.374,-1.558,.104)
  put('saw',-3.564,h,-1.603,.213)
  put('axe',-3.169,h,-1.443,-.282)
  cargo(f,'case',-2.214,-1.529,.176)
  cargo(f,'sack',-1.183,-1.537,.93)
  cargo(f,'hawser',-3.236,2.231,-.217)
  onDuty(f.point(-3.319,-2.431),f.point(-3.176,-1.52),11,'tend')
  onDuty(f.point(5.037,-1.071),f.point(5.153,-.099),3,'ram')
  onDuty(f.point(5.121,1.058),f.point(5.176,.214),8,'haul')
  onDuty(f.point(.594,-.921),f.point(.728,0),3,'stoop')
  onDuty(f.point(3.268,-2.532),f.point(5.072,.314),13,'watch')
  return (time:number,[x,z]:P)=>{
    if(!(shaft.visible=(x-f.x)**2+(z-f.z)**2<110*110))return
    shaft.rotation.x=.692*sin(time*2.27)+.14*sin(time*4.54)
  }
}

export function carpenters(parent:Group){
  const machines:((time:number,p:P)=>void)[]=[]
  project(parent,'Stadsgraven · pælearbejde',ditch.point(0,0),w=>machines.push(driver(w,parent,ditch)),232)
  project(parent,'Sortedam · vandmesterens folk',timber.point(0,0),w=>machines.push(bore(w,parent,timber)),237)
  return (time:number,p:P)=>{for(const update of machines)update(time,p)}
}
