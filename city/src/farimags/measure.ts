import type {Group} from 'three'
import {turn} from '../faelled/site'
import {Yard,floor,stand} from '../faelled/yard'
import {onDuty} from '../holmen/yard/exterior'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {mount} from '../rider'
import type {P} from '../geometry'
import {bed,gabion} from '../patrouille/parapet'
import {sentryBox} from '../sentry'
import {ash,block,cargo,iron,oak,tar} from '../stadsgrav/kit'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {footing} from '../world'
import {chain as f,crest} from './site'

const {PI,cos,sin}=Math
const brass=0xb88a46,blue=0x323d44,red=0x99392a

function flag(w:Yard,x:number,n:number,i:number){
  const y=floor(f,x,n)
  const p=(u:number,h:number,v=0)=>f.pos(x+u,y+h,n+v)
  for(let j=0;j<7;j++)rod(w.body.wood,j%2?red:0xe6d7b4,p(0,j*.366-.032),p(0,(j+1)*.366),.033)
  block(f,x,n,.093,.092)
  const c=i%2?red:blue
  w.cloth.patch(9,4,.876,{field:c,trim:0xdbc69e,braid:2},(u,v)=>{
    const t=u*(1-.5*v)
    return {p:p(.853*t,2.471-.544*v-.066*t,.054*t*sin(9*t)),grain:[u*.864,v*.529],slack:t*1.173,hem:v*.54}
  })
}

function transit(w:Yard,x:number,n:number,table:boolean){
  const z=floor(f,x,n),h=table?1.056:1.291
  const p=(u:number,y:number,v:number)=>f.pos(x+u,z+y,n+v)
  for(let i=0;i<3;i++){
    const u=.512*cos(i*2*PI/3),v=.512*sin(i*2*PI/3)
    const b=floor(f,x+u,n+v)-z
    rod(w.body.wood,oak,p(u,b-.014,v),p(u*.154,h-.061,v*.154),.037,6)
    rod(w.trim.iron,brass,p(u*.232,h-.176,v*.232),p(u*.11,h-.04,v*.11),.044)
  }
  block(f,x,n,.882,.874)
  w.body.iron.post(brass,f.point(x,n),z+h-.116,z+h,.167,.176,12)
  if(table){
    w.body.wood.box(oak,f,x,z+h+.033,n,1.061,.062,.741)
    w.trim.wood.box(0xe9d7a9,f,x,z+h+.068,n,.922,.013,.644)
    for(let i=0;i<5;i++){
      const u=i*.142-.234
      rod(w.trim.wood,tar,p(u-.041,h+.079,-.221),p(u+.093,h+.079,.177),.004,4)
      rod(w.trim.wood,blue,p(u-.053,h+.078,.198),p(u+.132,h+.078,.196),.006,4)
    }
    beam(w.trim.wood,ash,p(-.442,h+.096,-.131),p(.312,h+.096,-.216),.024,.048)
    w.trim.iron.post(brass,f.point(x+.292,n+.087),z+h+.077,z+h+.106,.086,.084,12)
    return
  }
  ring(w.trim.iron,iron,f,x,z+h,n,.163,.017,PI/2,18)
  for(let j=0;j<24;j++){
    const a=PI*j/12
    rod(w.trim.iron,iron,p(.131*cos(a),h+.002,.131*sin(a)),p(.16*cos(a),h+.002,.16*sin(a)),.004)
  }
  for(const s of sides){
    rod(w.trim.iron,brass,p(0,h,s*.067),p(0,h+.183,s*.067),.019)
    rod(w.trim.iron,brass,p(0,h+.183,s*.042),p(0,h+.183,s*.086),.021)
  }
  for(const [a,b,k,tone] of [[-.381,-.243,.025,iron],[-.273,.246,.04,brass],[.234,.463,.051,brass],[.461,.478,.059,iron]]){
    rod(w.body.iron,tone,p(a,h+.184,0),p(b,h+.184,0),k,10)
  }
  sphere(w.trim.iron,blue,f,x+.469,z+h+.184,n,.044)
}

// The flags are visible well before the small chain links and sight.
export function measuring(parent:Group){
  const w=new Yard()
  for(let j=-2;j<=2;j++){
    if(!j)continue
    flag(w,j*9.144,-1.176,j)
  }
  transit(w,-3.517,-1.176,false)
  transit(w,3.126,1.811,true)
  const links=136
  const p=(i:number)=>{
    const x=(i/links-.5)*36.576,n=-1.173+.107*sin(PI*i*6/links)
    return f.pos(x,floor(f,x,n)+.024,n)
  }
  for(let j=0;j<links;j++){
    rod(w.trim.iron,j%5?iron:brass,p(j),p(j+1),.012,4)
    if(j%2)continue
    const [x,y,z]=p(j)
    w.trim.iron.post(iron,[x,z],y-.021,y+.021,.033,.031,6)
  }
  cargo(f,'case',4.133,.118,.24)
  cargo(f,'chest',5.164,.314,-.16)
  cargo(f,'stool',1.731,2.319,-.361)
  stand(f,-4.379,-1.133,-2.841,-1.183,2,'watch')
  stand(f,-3.277,-2.819,-3.117,-1.263,12,'wait')
  stand(f,3.124,.959,3.117,2.282,2,'write')
  stand(f,4.181,2.37,3.217,1.828,13,'talk')
  stand(f,8.719,-.612,9.117,-1.163,3,'stoop')
  stand(f,-8.468,-1.856,-8.973,-1.177,8,'tend')
  const rider=mount(22,4)
  const g=turn(f,4.412,-5.142,2.839)
  rider.root.userData.moving=true
  rider.root.position.set(g.x,floor(g),g.z)
  rider.root.rotation.y=-Math.atan2(g.dz,g.dx)
  parent.add(rider.root)
  block(g,0,0,2.476,.798)
  stand(f,2.496,-3.986,3.636,-4.88,12,'sentry')
  w.finish(parent,'Landmaalerne',f,211,85)
  return (time:number,[u,v]:P)=>{
    const range=Math.hypot(u-g.x,v-g.z)
    if(!(rider.root.visible=range<115))return
    rider.update(time,0,0,range,.114,.338*sin(.728*time))
  }
}

export function artillery(parent:Group){
  const w=new Yard()
  const f=turn(crest,0,2.314)
  bed(w,f,-4.463,true)
  bed(w,f,7.218,false)
  for(const s of sides)for(let i=0;i<2;i++){
    const x=7.21+s*(2.413+.946*i),n=6.461
    const at=f.point(x,n)
    gabion(w,f,x,footing(at)-.057,n,i+3)
    block(f,x,n,.833,.863)
  }
  const b=new Work(),at=crest.point(-8.233,-1.573)
  const to=crest.point(1.141,-1.755)
  sentryBox(b,at,Math.atan2(to[0]-at[0],to[1]-at[1]))
  b.finish(parent,'Voldskildvagt ved Vestervold',at,194)
  b.group.position.y=footing(at)-.093
  b.group.updateMatrix()
  onDuty(crest.point(-7.117,-1.256),to,12,'sentry')
  onDuty(crest.point(7.127,3.771),crest.point(6.141,7.411),13,'watch')
  w.finish(parent,'Over Glaciet mod Søerne',crest,253,104)
}
