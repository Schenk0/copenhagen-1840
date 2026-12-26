import {Group} from 'three'
import {frame,type Frame} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {MarketCloth} from '../marketCloth'
import {rod} from '../moulding'
import {Docks,beam,ring} from '../timbers'
import {stages} from './stages'
import {sphere} from '../trinity/carving'

const tar=0x433425,ash=0xb08b59,lead=0x333333,rope=0xb59867
const ochre=0xc59343,green=0x245455,cream=0xe3c996

function sign(d:Docks,f:Frame){
  const b=d.pine,p=f.pos
  b.post(ash,f.point(1.379,-.45),-1.6,6.31,.153,.083,12)
  b.post(tar,f.point(1.379,-.45),-1.72,.38,.285,.228)
  sphere(d.iron,ochre,f,1.379,6.345,-.45,.117)
  b.box(tar,f,2.095,3.21,-.45,1.823,.117,.133)
  beam(b,tar,p(1.379,3.81,-.45),p(2.435,3.21,-.45),.08,.08)
  for(const u of [1.672,2.673]){
    rod(d.iron,lead,p(u,3.202,-.45),p(u,2.798,-.45),.026,6)
    ring(d.iron,lead,f,u,2.914,-.45,.067,.017,0)
  }
  b.box(green,f,2.173,2.578,-.45,1.405,.575,.094)
  for(const y of [2.335,2.828])b.box(ochre,f,2.173,y,-.45,1.381,.031,.107)
  lettering(b,cream,f,2.173,2.471,-.388,'FÆRGE',.21,1.234)
  const back=frame(f.point(2.173,-.45),-f.dx,-f.dz)
  lettering(b,cream,back,0,2.471,.062,'FÆRGE',.21,1.234)
  const wind=frame(f.point(1.379,-.45),.924,-.382)
  const banner=new MarketCloth()
  for(const [j,c] of [green,cream,ochre].entries()){
    banner.patch(18,3,2.334,{field:c,trim:c,braid:0},(u,v)=>{
      const h=(j+v)/3
      return {p:wind.pos(.097+u*2.334,6.134-.811*h*(1-u)-.718*u,.173*u*Math.sin(13*u+.96*h)),
        slack:1.961*u,grain:[2.334*u,h],hem:.71}
    })
  }
  const both=new Group()
  banner.mesh(both)
  for(const s of [-1,1])rod(b,rope,p(1.379,6.14,-.442),p(1.38+s*.178,.371,-.441),.017,5)
  return both
}

export function landings(parent:Group){
  for(const {f,place,existing} of stages){
    const d=new Docks(),b=d.pine,p=f.pos
    const g=sign(d,f)
    g.name='Baadebro · '+place
    g.userData.fixedWorld=true
    parent.add(g)
    if(existing){d.finish(g);continue}
    for(const s of [-1,1]){
      const x=s*1.058
      beam(b,tar,p(x,-.11,.22),p(x,-.86,-1.71),.199,.181)
      b.box(tar,f,x,-.853,-2.14,.213,.171,1.277)
      for(const z of [-2.552,-1.621,-.186]){
        const v=z< -1.7?-.288:z< -1?.346:1.086
        b.post(tar,f.point(x,z),-1.871,v,.204,.188,9)
        b.post(ochre,f.point(x,z),v-.177,v-.061,.198,.197,9)
        for(let i=0;i<3;i++)ring(b,rope,f,x,v-.215-i*.049,z,.109,.024,Math.PI*.5,12)
      }
      beam(b,ash,p(x,.927,-.128),p(x,.191,-1.67),.081,.099)
      const u=1.42*s
      b.post(tar,f.point(u,-2.497),-1.878,-.134,.292,.249,10)
      ring(d.iron,lead,f,u,-.417,-2.497,.143,.029,Math.PI*.5,12)
    }
    for(let i=0;i<11;i++){
      const y=.046-Math.min(i,5)*.148
      b.box([0x93724b,0x806444,0x87694c][i%3],f,0,y-.055,-.27*i,2.319,.113,.265)
      for(const u of [-.912,.912])d.iron.post(lead,f.point(u,-.27*i),y+.001,y+.007,.018,.02,6)
    }
    d.finish(g)
  }
}
