import type {Group} from 'three'
import {barrow} from '../carts'
import {resident} from '../crowd'
import {random} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {pitched} from '../pitched'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {beam,ring} from '../timbers'
import {groundContact,runoff} from '../traffic'
import {granite,lead} from './lights'
import {axis,pt,route,side} from './site'
import {boards,pulley} from './stores'

const a=21.28,b=35.093,n=51.754,rear=46.222
const f=side(a,n,1,0),len=b-a,depth=n-rear,step=len/6
const high=3.665,pine=0x6a4831,brown=0x533c2a,stain=0x604431,pale=0xd2b088
const colour=0x9c5e40

function straw(w:Chapel,x:number,rng:()=>number){
  const at=f.pos
  for(let i=0;i<122;i++){
    const t=rng()*6.28,n=(rng()+rng())*.76-.37
    const u=x+(rng()-.5)*step*1.14,k=.093+.194*rng()
    const dx=Math.cos(t)*k,dn=Math.sin(t)*k,h=.019+rng()*.024
    w.fine.wood.quad([0xb99052,0xc3a668,0x927547][i%3],
      at(u,h,n),at(u+.016,h+.004,n),at(u+dx+.017,h+.014,n+dn),at(u+dx,h+.016,n+dn))
  }
}

function stalls(w:Chapel,parent:Group){
  const {body,trim}=w
  const p=f.pos,at=f.point,rng=random(1839)
  for(let i=0;i<=6;i++){
    const x=i*step
    body.wood.box(stain,f,x,1.836,0,.187,3.669,.207)
    body.stone.box(granite,f,x,.226,.036,.311,.444,.338)
    body.wood.box(brown,f,x,1.358,-2.709,.112,2.638,5.454)
    body.wood.box(brown,f,x,3.251,-2.704,.146,.204,5.461)
    trim.iron.box(iron,f,x,1.486,.123,.131,.217,.061)
    ring(trim.iron,lead,f,x,1.363,.171,.089,.017)
    if(i===6)break
    const u=x+step*.5
    body.get('straw').box(pale,f,u,3.199,-.073,step-.161,1.016,.246)
    body.wood.box(pine,f,u,2.668,.04,step,.202,.171)
    const closed=i===0||i===4
    boards(w,f,u,.067,.039,(step-.206)*.5,.882,stain,i%2?1:-1)
    if(closed)boards(w,f,u,.067,.96,(step-.206)*.5,1.598,stain,i%2?-1:1)
    else{
      for(const s of sides)beam(trim.wood,pine,p(u+s*.989,2.023,.022),p(u+s*.471,2.589,.022),.106,.108)
      if(i===2){
        for(let j=0;j<7;j++)trim.iron.box(iron,f,u+(j-3)*.267,1.797,.052,.034,1.648,.036)
        const put=dress(f)
        put('sack',u+.183,.066,-1.022,.991,1.431)
        put('sack',u-.229,.043,-.773,-.733,1.611)
      }else{
        const q=at(u,-1.204),target=at(u+(rng()-.5)*.514,-.173)
        stableHorse(parent,q,.027,Math.atan2(q[1]-target[1],target[0]-q[0]),[0,2,1,3,1,0][i])
        groundContact(q,Math.atan2(f.dz,f.dx),1.043,2.891,.814)
      }
    }
    straw(w,u,rng)
  }
  wall(body.get('render'),0xb59574,side(b,rear,-1,0),0,len,0,high)
  for(const s of sides)wall(body.get('straw'),0xcca777,side(s>0?b:a,n,0,-s),s>0?0:-depth,s>0?depth:0,0,high)
  body.wood.box(brown,f,len*.5,3.055,-2.872,len,.143,5.016)
  body.wood.box(brown,f,len*.5,3.609,.036,len+.228,.203,.241)
  pitched(body,[pt(a,n),pt(b,n),pt(b,rear),pt(a,rear)],high,2.617,colour,.117)
  const x=len*.5,y=5.263
  body.wood.box(pine,f,x,4.464,-.119,2.198,1.692,.215)
  boards(w,f,x,.011,3.78,.753,1.429,0x77583e,1)
  body.wood.tri(pine,p(x-1.11,y,.033),p(x,y+.984,.033),p(x+1.11,y,.033))
  for(const s of sides){
    body.wood.tri(brown,p(x+s*1.107,3.643,.016),p(x+s*1.107,y,.016),p(x+s*1.107,y,-2.068))
    body.roof.quad(colour,p(x+s*1.227,y,.193),p(x,y+.988,.193),p(x,y+.988,-2.927),p(x+s*1.227,y,-2.927),.842,1.712)
  }
  pulley(w,f,x,y+.336,1.177,3.052)
}
function yardShed(w:Chapel){
  const {body,trim}=w
  const lo=58.218,hi=70.836,width=hi-lo,v=31.762,depth=35.092-v
  const f=side(v,lo,0,1),p=f.pos
  const y=3.074,e=4.727
  body.wood.box(0x392b24,f,width*.5,1.417,-.074,width,3.143,.136)
  const step=width/6
  for(let i=0;i<6;i++)boards(w,f,step*(i+.5),-.026,.069,step*.5-.027,2.797,i%2?brown:0x624b3a,i%2?-1:1)
  for(let j=0;j<=6;j+=2){
    const u=step*j
    body.wood.box(stain,f,u,1.559,.033,.162,3.151,.171)
    body.stone.box(granite,f,u,.176,.041,.271,.344,.281)
    if(j!==0&&j!==6)ring(trim.iron,iron,f,u,1.271,.162,.101,.02)
  }
  body.wood.box(pine,f,width*.5,2.954,.003,width,.179,.251)
  body.roof.quad(colour,p(-.167,y,.256),p(-.167,e,-depth),p(width+.167,e,-depth),p(width+.167,y,.256),1.964,6.617)
  for(const x of [0,width]){
    body.wood.quad(brown,p(x,0,0),p(x,y,0),p(x,e,-depth),p(x,0,-depth))
    beam(trim.wood,pine,p(x,y,.228),p(x,e,-depth),.109,.147)
  }
  const pl=side(34.934,n,0,1),span=84.714-n
  body.get('straw').box(0xb19370,pl,span*.5,1.419,0,span,2.892,.323)
  for(let j=0;j<=8;j++){
    const x=j*span/8
    body.get('straw').box(0xbd965b,pl,x,1.451,.041,.394,2.916,.469)
    body.stone.box(0xb39c7c,pl,x,2.892,.041,.487,.103,.598)
  }
  for(const s of sides)body.roof.quad(colour,pl.pos(0,2.926,s*.247),pl.pos(0,3.111,0),pl.pos(span,3.111,0),pl.pos(span,2.926,s*.247),.206,16.113)
  body.wood.box(brown,f,width*.5,3.583,-depth,width,2.193,.143)
}
export function stables(w:Chapel,parent:Group){
  stalls(w,parent)
  yardShed(w)
  const set=stand(f),put=dress(f)
  set('waterPail',3.851,1.078,-.197)
  set('tub',9.106,1.559,.341,1.174)
  put('pail',9.781,.011,1.703,.371)
  const groom=f.point(2.829,1.258),mare=f.point(3.55,-.111)
  resident(groom,Math.atan2(mare[0]-groom[0],mare[1]-groom[1]),4,'tend')
  const cargo=stand(axis)
  cargo('ladder',33.799,56.014,-1.628,.823)
  cargo('cask',32.771,57.144,.137)
  cargo('case',32.023,56.742,.142,.893)
  cargo('case',33.869,73.731,-1.072)
  cargo('sack',33.657,74.428,.709)
  barrow(pt(29.834,64.622),Math.atan2(-axis.dx,axis.dz)-.159,'cargo')
  const porter=pt(28.244,62.738),overseer=pt(28.527,61.468)
  resident(porter,Math.atan2(overseer[0]-porter[0],overseer[1]-porter[1]),3,'talk')
  resident(overseer,Math.atan2(porter[0]-overseer[0],porter[1]-overseer[1]),2,'watch')
  runoff(route([30.41,52.213],[29.901,54.679],[28.813,55.741],[28.554,58.126]))
  runoff(route([34.013,79.787],[32.82,82.697],[26.117,83.779],[23.762,83.568]))
}
