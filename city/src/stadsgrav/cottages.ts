import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {along,random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {box} from '../kastellet/plan'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {plantings} from '../nordervold/plants'
import {pitched} from '../pitched'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {ash,block,boundary,cargo,iron,oak,seat,tar} from './kit'
import {gable,ground,keeper} from './site'

const claret=0x84392a,cream=0xe6d6ad,leaf=0x435f4a
function cottage(w:YardWork,f:Frame,house:boolean){
  const {body,trim}=w
  const l=house?11.38:8.13,d=house?6.12:4.52
  const base=ground(f.point(0,0)),eave=base+(house?3.16:3.34)
  const span=house?2.16:1.757
  const p=box(f,0,0,l,d)
  const y=base+.234
  body.stone.box(0x716251,f,0,base-.077,0,l+.13,.699,d+.11)
  const panels=house?body.get('render'):body.wood
  const beamColour=house?0x563627:claret
  panels.box(house?0xd7b16b:0x77412e,f,0,(y+eave)/2,0,l,eave-y,d)
  pitched(body,p,eave,span,house?0xac5939:0x674f46,.295)
  if(house){
    const u=-2.77,h=eave+span
    body.get('straw').box(0xbca489,f,u,h-.061,-.53,.614,2.426,.628)
    for(const [a,width] of [[.952,.734],[1.106,.788],[1.176,.763]])
      body.stone.box(cream,f,u,h+a,-.53,width,.131,width+.017)
    body.stone.box(0x41332f,f,u,h+1.246,-.53,.431,.039,.41)
  }
  for(let j=0;j<4;j++){
    const a=along(p[j],p[(j+1)%4]),width=j%2?d:l,bays=j%2?3:house?7:5
    body.wood.box(beamColour,a,width/2,y+.06,.02,width,.153,.134)
    body.wood.box(tar,a,width/2,eave-.126,.059,width+.144,.207,.19)
    body.wood.box(house?cream:oak,a,width/2,eave-.015,.22,width+.41,.108,.223)
    for(let i=0;i<=bays;i++){
      const u=i*width/bays
      body.wood.box(beamColour,a,u,(y+eave)/2,0,.135,eave-y,.14)
      if(i===bays)break
      const x=u+width/bays/2
      const door=!j&&i===Math.floor(bays/2)
      if(!house){
        for(let k=1;k<7;k++)trim.wood.box(k%2?0x643624:0x723427,a,u+width*k/(bays*7),(y+eave)/2,.014,.042,eave-y,.019)
      }
      if(door){
        const c=house?leaf:0x49382e
        body.wood.box(tar,a,x,y+.998,.048,1.367,2.412,.123)
        body.wood.box(c,a,x,y+.953,.124,1.24,2.127,.084)
        for(const t of sides)for(const k of [.403,1.435])
          raised(trim.wood,house?0x526653:0x5d4132,a,x+t*.296,y+k,.18,.52,.888,.04,.031)
        trim.iron.post(0xb38648,a.point(x+.466,.214),y+.913,y+.999,.037,.044,8)
        body.stone.box(0x94826d,a,x,base+.061,.312,1.74,.19,.592)
        for(const t of sides)body.wood.box(cream,a,x+t*.643,y+1.019,.133,.085,2.308,.094)
        body.wood.box(cream,a,x,y+2.146,.146,1.446,.091,.111)
        if(!house)for(const t of sides){
          const u=x+t*.921
          const v=a.pos(u,base,2.404),q=a.pos(u,eave,.153)
          rod(body.wood,tar,v,a.pos(u,eave-.236,2.404),.094,7)
          beam(body.wood,oak,q,a.pos(u,eave-.233,2.631),.116,.134)
          beam(trim.wood,ash,a.pos(u,eave-1.026,2.404),a.pos(u,eave-.149,1.626),.085,.087)
          block(a,u,2.404,.184,.198)
        }
        if(!house)body.wood.quad(0x704431,a.pos(x-1.27,eave,.14),a.pos(x+1.27,eave,.14),a.pos(x+1.27,eave-.236,2.739),a.pos(x-1.27,eave-.236,2.739))
        continue
      }
      if((j%2&&i!==1)||!house&&i%2===0){
        beam(trim.wood,beamColour,a.pos(u+.049,y+.08,.047),a.pos(u+width/bays-.061,y+1.799,.047),.093,.127)
        continue
      }
      const top=y+2.179,bottom=y+.832
      body.wood.box(tar,a,x,(top+bottom)/2,.051,1.046,top-bottom+.122,.114)
      glass(body.panes,0xd1d2c8,924+j*128+i,a.pos(x-.451,bottom,.114),a.pos(x-.451,top,.114),a.pos(x+.451,top,.114),a.pos(x+.451,bottom,.114))
      for(const k of [-1,0,1])body.wood.box(cream,a,x+k*.46,(top+bottom)/2,.125,k?.076:.054,top-bottom+.062,.077)
      for(const k of [0,1,2,3])body.wood.box(cream,a,x,bottom+(top-bottom)*k/3,.126,.953,k%3?.031:.078,.061)
      if(house&&j!==2&&i%2===0)for(const t of sides){
        body.wood.box(leaf,a,x+t*.732,(top+bottom)/2,.122,.423,top-bottom+.067,.06)
        for(const h of [bottom+.185,top-.212])trim.wood.box(0x60735b,a,x+t*.732,h,.161,.432,.076,.044)
      }
      trim.wood.box(cream,a,x,bottom-.091,.13,1.123,.067,.312)
    }
  }
}

function apiary(w:YardWork,f:Frame){
  const {body,trim}=w,put=dress(f)
  for(const s of sides){
    boundary(w,f,-15.5,s<0?-25.6:3.31,7.357,.882,true)
    boundary(w,f,8.26,s<0?-25.6:3.31,5.74,.882,true)
  }
  boundary(w,along(f.point(-15.5,-25.6),f.point(-15.5,3)) ,0,0,28.91,.891)
  boundary(w,along(f.point(14,-25.6),f.point(14,3)),0,0,28.91,.89)
  for(const u of [-12.66,11.31]){
    const y=ground(f.point(u,-.277))
    const width=4.37
    for(const t of sides){
      const x=u+t*width/2
      body.wood.box(tar,f,x,y+.89,-.42,.131,2.37,.132)
      body.wood.box(oak,f,x,y+.232,.304,.116,.733,.115)
      beam(body.wood,oak,f.pos(x,y+2.061,-.592),f.pos(x,y+1.751,.66),.143,.096)
    }
    body.wood.box(ash,f,u,y+.482,0,width+.177,.136,1.014)
    body.wood.quad(0x714530,f.pos(u-2.484,y+2.16,-.71),f.pos(u+2.484,y+2.16,-.71),
      f.pos(u+2.484,y+1.764,.888),f.pos(u-2.484,y+1.764,.888),2.41,1.12)
    block(f,u,0,width,1.024)
    for(let j=0;j<5;j++){
      const x=u+(j-2)*.803
      const h=y+.551,c=j%2?0xc1944e:0xb68b53
      turnings(body.wood,c,f,x,0,[[h,.304],[h+.481,.298],[h+.663,.231],[h+.764,.119],[h+.799,.004]],10)
      for(let k=0;k<11;k++)ring(trim.wood,0x956630,f,x,h+.037+.066*k,0,.304-.035*Math.max(0,k-7),.018,Math.PI/2,10)
      trim.wood.box(tar,f,x,h+.073,.303,.121,.037,.028)
    }
  }
  cargo(f,'barrelBasket',-9.17,.71,.12)
  cargo(f,'sack',-9.38,1.438,.22)
  onDuty(f.point(-10.839,1.213),f.point(-10.84,0),3,'tend')
  const h=seat(w,f,3.966,3.841)
  put('pitcher',3.24,h,3.836)
  put('basket',3.968,h,3.841)
  cargo(f,'pail',2.314,3.735)
  put('broom',-1.186,.097,3.362,-.21,.97,-.141)
  onDuty(f.point(3.507,4.561),f.point(3.94,3.951),7,'tend')
  onDuty(f.point(6.833,2.145),f.point(4.222,4.136),19,'watch')
  barrow(f.point(-4.313,4.252),-.393,'food')
  cargo(f,'cask',-6.623,1.934,.1)
  cargo(f,'case',-6.614,2.982)
  const herbs=plantings(body.group)
  for(const s of sides)for(let k=0;k<9;k++){
    const x=s*(9.6+.34*Math.sin(1.383*k)),n=-4.17-k*2.35
    for(const t of sides){
      const u=x+t*1.18
      herbs.plant(f,u,ground(f.point(u,n)),n,1.281,1.06,k%4===0)
    }
  }
  herbs.finish()
  promenade([f.point(-8.842,8.088),f.point(-5.41,10.36),f.point(4.47,7.526),f.point(9.31,5.667),f.point(4.33,6.18),f.point(-4.37,8.662)],36,[{at:4,clothes:[5],pause:[19,5]}])
}

export function farm(parent:Group){
  project(parent,'Farimagsveien · Bistader',keeper.point(0,0),w=>{
    cottage(w,keeper,true)
    apiary(w,keeper)
  },314)
  project(parent,'Vandmesterens Oplag',gable.point(0,0),w=>{
    const f=gable
    cottage(w,f,false)
    const {body,trim}=w,put=dress(f)
    const h=ground(f.point(0,0))
    body.wood.box(leaf,f,0,h+2.724,2.417,2.65,.422,.147)
    lettering(trim.iron,cream,f,0,h+2.634,2.496,'VANDVÆRK',.181,2.37)
    const r=random(183915)
    for(const s of sides){
      for(let j=0;j<3;j++){
        const u=s*(6.4+j*2.42),v=.3
        const base=ground(f.point(u,v))
        for(let row=0;row<3;row++)for(let m=0;m<4-row;m++){
          const x=u+(m-(3-row)/2)*.457
          const y=base+.232+row*.383
          const head=v+2.629+r()*.519
          rod(body.wood,oak,f.pos(x,y,v-3.126),f.pos(x,y,head),.222,10)
          const rim=(j:number,r:number,n=head)=>f.pos(x+r*Math.sin(j*Math.PI/5),y+r*Math.cos(j*Math.PI/5),n)
          for(let j=0;j<10;j++){
            body.wood.quad(ash,rim(j,.101),rim(j,.222),rim(j+1,.222),rim(j+1,.101))
            body.wood.quad(tar,rim(j,.101),rim(j+1,.101),rim(j+1,.101,head-.213),rim(j,.101,head-.213))
            body.wood.tri(0x291e15,rim(j,.101,head-.213),rim(j+1,.101,head-.213),rim(j,0,head-.213))
            body.wood.tri(ash,rim(j,.222,v-3.126),rim(j+1,.222,v-3.126),rim(j,0,v-3.126))
          }
          rod(trim.iron,iron,f.pos(x,y,head-.295),f.pos(x,y,head-.214),.23,9)
        }
        block(f,u,v,1.87,6.019)
      }
      boundary(w,f,s<0?-17:1,-6.156,15.763)
      boundary(w,along(f.point(16.76*s,-6.156),f.point(16.76*s,8)),0,0,12.516)
    }
    const t=cargo(f,'table',2.704,4.344,0,1.116)
    put('saw',2.621,t,4.34,.414)
    put('axe',2.581,t,4.132,-.104)
    cargo(f,'case',1.53,4.118)
    cargo(f,'roundwood',-5.354,5.251,.182)
    cargo(f,'cask',-2.719,3.244)
    onDuty(f.point(2.793,3.517),f.point(2.642,4.533),8,'tend')
    onDuty(f.point(3.526,5.133),f.point(2.79,4.141),11,'talk')
    onDuty(f.point(-8.242,3.98),f.point(-8.329,2.53),3,'stoop')
  },282)
}
