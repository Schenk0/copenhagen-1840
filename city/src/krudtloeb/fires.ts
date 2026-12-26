import * as T from 'three'
import {Batch,random,type Frame} from '../geometry'
import {contact,iron,oak,tar} from '../gammelholm/timber'
import {onDuty} from '../holmen/yard/exterior'
import {Fieldstone} from '../kongens/fieldstone'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {heat,kiln,pitchYards,stoneWall} from './site'

const coke=0x2d2623,pitch=0x211c1a,rust=0x784329
const sin=Math.sin

function hearth(w:YardWork,f:Frame,x:number,v:number,length:number){
  const {body,trim}=w
  const p=f.pos
  contact(f,x,v,length+1.41,1.94)
  body.stone.box(0x44332a,f,x,.089,v,length+.238,.139,.956)
  for(const s of sides){
    body.get('red').box(0x633626,f,x,.17,v+s*.541,length+.346,.31,.215)
    for(let i=0;i<5;i++){
      const u=x-length*.43+i*length*.208
      rod(trim.wood,i%2?coke:tar,p(u-.19,.28,v+s*.153),p(u+.385,.26,v-s*.363),.095)
    }
  }
  const fire=new Batch(),r=random(93764)
  for(let i=0;i<length*18;i++){
    const u=x+(r()-.5)*length,n=v+r()*.754-.377
    const scale=.062+r()*.096
    const h=.242+.129*r()
    const c=r()<.124?0xffd34d:r()<.426?0xec6d29:0x9e2f09
    if(r()<.428)trim.stone.post(coke,f.point(u,n),.144,h,scale,.76*scale,5)
    else fire.post(c,f.point(u,n),.128,h,scale,.62*scale,5)
  }
  const glow=new T.MeshStandardMaterial({emissive:0xbe3404,vertexColors:true,roughness:.822})
  fire.mesh(trim.group,glow,false)
  return (t:number)=>{
    if(trim.group.visible)glow.emissiveIntensity=1.289+.273*sin(t*9.254)+.134*sin(t*16.168)
  }
}

function caldron(w:YardWork){
  const {body,trim}=w,f=kiln,p=f.pos
  const x=-.713,n=-.431
  for(const s of sides){
    body.iron.box(iron,f,x+s*.387,.411,n,.078,.099,1.364)
    beam(body.iron,iron,p(x+s*.971,.334,n+.477),p(x+s*.764,1.527,n+.477),.069,.069)
    beam(body.iron,iron,p(x+s*.971,.334,n-.477),p(x+s*.764,1.527,n+.477),.054,.054)
    body.iron.box(iron,f,x+s*.603,.882,n,.374,.119,.135)
  }
  rod(body.iron,rust,p(x-.937,1.506,n+.477),p(x+.937,1.506,n+.477),.048)
  turnings(body.iron,0x483a31,f,x,n,[[.375,.224],[.498,.441],[.723,.532],[.882,.536],
    [.922,.507],[.957,.558],[.996,.555],[1.013,.526],[.951,.473],[.857,.475]],22)
  body.iron.post(pitch,f.point(x,n),.721,.919,.492,.492,24)
  for(let i=0;i<15;i++){
    const u=x+.527*Math.cos(i*.41888),v=n+.527*Math.sin(i*.41888)
    sphere(trim.iron,iron,f,u,.84,v,.038,5)
  }
  for(const s of sides)ring(trim.iron,rust,f,x+s*.631,.873,n,.143,.024)
  const set=stand(f)
  for(const [j,l] of [1.731,2.833,3.985].entries()){
    set('cask',l,-4.43,.124*j,1.148)
    set('cask',l,-3.47,.374*j,.971)
  }
  set('waterPail',-2.214,.468)
  set('tub',1.734,-.862)
  set('pail',1.228,-.013)
  set('washTub',2.639,3.51,.114)
  const x0=-3.438
  for(let i=0;i<12;i++){
    const u=x0+i%4*.235,y=.248+Math.floor(i/4)*.231
    rod(body.wood,oak,p(u,y,2.773),p(u+.067,y+.061,4.984),.128)
  }
  set('roundwood',-2.372,-3.856,0,.679)
  const put=dress(f)
  put('broom',3.261,.12,4.552,.418)
  onDuty(f.point(x,n-.921),f.point(x,n),3,'brew')
  onDuty(f.point(2.626,2.625),f.point(2.726,3.479),4,'stoop')
  onDuty(f.point(-3.623,1.722),f.point(x,n),5,'watch')
  onDuty(f.point(4.052,-2.678),f.point(3.77,-3.51),1,'tend')
  return hearth(w,f,x,n,1.877)
}

function bending(w:YardWork){
  const {body,trim}=w,f=heat,p=f.pos
  for(const x of [-3.554,-.643,3.554]){
    for(const s of sides){
      beam(body.iron,iron,p(x,.036,.823*s),p(x,.933,.553*s),.114,.114)
      body.iron.post(rust,f.point(x,s*.555),.929,1.112,.053,.041)
    }
    body.iron.box(iron,f,x,.907,0,.11,.099,1.364)
  }
  for(const s of sides){
    const c=s===1?0x965c2e:0xb4804b
    for(let i=0;i<10;i++){
      const a=i/5-1,b=a+.2
      beam(body.wood,c,p(a*4.548,1.033-.103*(1-a*a),s*.229),p(b*4.548,1.033-.103*(1-b*b),s*.229),.364,.086)
    }
  }
  for(const s of sides){
    const x=s*2.824
    body.wood.box(tar,f,x,.283,-3.824,.218,.534,1.869)
    for(let j=0;j<3;j++){
      const u=x+j*.27-.27
      rod(trim.iron,iron,p(u,.057,-3.416),p(u+.371,1.523,-4.675),.039,6)
    }
  }
  for(let i=0;i<8;i++){
    const y=.578+.094*i
    body.wood.box(i%2?0xa57443:0x986237,f,i*.103,y,-3.654,7.411,.082,.721)
  }
  const set=stand(f)
  set('tub',2.947,3.752)
  set('waterPail',-3.74,2.586)
  set('stool',1.738,3.438)
  set('pail',1.1,4.198)
  dress(f)('axe',-1.773,1.334,-3.696,-.342)
  onDuty(f.point(-3.113,-1.103),f.point(-3,0),1,'tend')
  onDuty(f.point(2.893,1.028),f.point(2.76,.12),3,'tend')
  onDuty(f.point(3.873,2.814),f.point(2.89,3.746),4,'watch')
  return hearth(w,f,0,0,6.638)
}

export function pitchWorks(w:YardWork){
  const stone=new Fieldstone(),r=random(1425)
  for(const f of pitchYards){
    for(const [x,u,n,v] of stoneWall){
      const a=(x+u)/2,b=(n+v)/2
      const l=u-x,d=v-n
      w.body.stone.box(0x53463c,f,a,.423,b,l-.163,.818,d-.126)
      contact(f,a,b,l+.335,d+.335)
      const width=Math.max(l,d),count=Math.round(width/.626)
      for(let j=0;j<count;j++){
        const step=(j+.5)*width/count
        const u0=l>d?x+step:a,n0=l>d?b:n+step
        stone.add(f,u0,.297,n0,.413+.067*r(),false)
        stone.add(f,u0-.091,.774,n0,.366+.061*r(),false)
      }
    }
  }
  stone.finish(w.trim.group)
  const [stonework]=w.trim.group.children.slice(-1)
  stonework.name='Brandsteder · kampestensgærder'
  const pot=caldron(w),bed=bending(w)
  return (t:number)=>{pot(t);bed(t+.419)}
}
