import * as T from 'three'
import {postMill} from '../defence/post'
import {blades} from '../defence/sails'
import {deck} from '../defence/topography'
import {dist,random,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {prop} from '../world'
import {mill,wind} from './plan'
import {at,barkShed,box,millHouse,turn,woodlot} from './site'
import {cottage} from './village'
import {dray,floor,oak,pile,rail,split,stand,tar,Yard} from './yard'

const bast=0xa58357,sap=0xd6ac6f,cord=0x9b7751
const {cos,sin,PI}=Math

// Short curled strips look quite different from sawn boards. The inside
// faces of a newly cut strip are a much paler colour than the outside.
function stripping(w:Yard,f:Frame,y:number,l:number,seed:number){
  const r=random(seed*71+26)
  for(let k=0;k<6;k++){
    const n=(k%3-1)*.119+.026*r(),h=y+.031+Math.floor(k/3)*.116
    const a=PI*.5*r(),reach=l*(.918+r()*.109)
    const p=(j:number,t:number,rad:number)=>{
      const b=j*.611+a
      return f.pos(reach*(t-.5),h+cos(b)*rad+.029*sin(k*2+t*5),n+sin(b)*rad)
    }
    for(let i=0;i<6;i++){
      w.trim.wood.quad(k%2?0x644d34:0x705238,p(i,0,.089),p(i+1,0,.089),p(i+1,1,.087),p(i,1,.087),.16,l)
      w.trim.wood.quad(bast,p(i,1,.071),p(i+1,1,.071),p(i+1,0,.07),p(i,0,.07))
    }
  }
  for(const s of sides){
    const x=s*l*.321
    const curve=(a:number)=>f.pos(x,y+.08+.153*sin(a),.206*cos(a))
    for(let j=0;j<10;j++)rod(w.trim.wood,cord,curve(j*PI/5),curve((j+1)*PI/5),.016,4)
  }
}

function drying(w:Yard){
  const f=barkShed
  const h=floor(f)+3.217
  for(const s of sides){
    const x=s*6.428
    for(const n of [-2.336,2.284]){
      const foot=floor(f,x,n)
      w.body.wood.box(oak,f,x,(foot+h)*.5,n,.199,h-foot+.136,.205)
      prop(box(f,x,n,.198,.204))
      beam(w.body.wood,oak,f.pos(x,h-.921,n),f.pos(x-.824*s,h,n),.174,.134)
    }
    for(const n of [-2.4,2.404])beam(w.body.wood,oak,f.pos(x,h,n),f.pos(x,h+1.414,0),.142,.189)
    for(let i=0;i<14;i++){
      const n=s*(i*.207)
      const y=h+1.558-i*.099
      beam(w.body.wood,i%3?tar:0x544235,f.pos(-6.981,y,n),f.pos(6.981,y,n),.276,.053,0)
    }
  }
  for(const n of [-2.342,2.284])w.body.wood.box(oak,f,0,h-.051,n,13.553,.219,.217)
  for(let j=0;j<51;j++){
    const x=(j-25)*.253
    const y=floor(f,x,-2.36)-.197
    w.body.wood.box([0x70503a,0x6a472c,0x62402a][j%3],f,x,(h+y)*.5,-2.342,.244,h-y,.061)
  }
  for(const s of sides){
    const g=turn(f,s*3.59,-1.274)
    const y=floor(g)+.712
    w.body.wood.box(oak,g,0,y,0,4.582,.116,1.207)
    prop(box(g,0,0,4.544,1.184))
    for(const x of [-2.061,0,2.061])for(const n of [-.557,.557]){
      w.body.wood.post(split,g.point(x,n),floor(g,x,n)-.046,y+1.147,.086,.057,7)
    }
    for(let j=0;j<5;j++)for(let i=0;i<3;i++){
      const x=-1.689+(i+j%2*.29)*1.307
      const t=y+.16+j*.176
      rod(w.body.wood,j%3?0x62472e:0x715638,g.pos(x,t,-.437),g.pos(x,t,.472),.17,7)
    }
    stripping(w,turn(g,0,0,.33),y+1.084,1.926,13+s)
  }
  pile(f,'washTub',.26,-1.63)
  pile(f,'sack',.973,-1.351)
  stand(f,.383,-.64,1.343,-1.81,5,'stoop')
  stand(f,-3.681,-.048,-3,-1.317,4,'tend')
  pile(f,'basket',-4.237,.366)
  pile(f,'nested',-6.731,-.11)
}

// One side of a trunk retains its rough skin. The peeled part continues
// on the same axis all the way to the cut end.
function trunks(w:Yard,f:Frame,rows:number){
  const h=floor(f)
  for(const s of sides)rod(w.body.wood,tar,f.pos(1.862*s,h+.081,-1.144),f.pos(1.862*s,h+.081,1.144),.106)
  prop(box(f,0,0,5.951,2.082))
  const rand=random(8022+rows)
  for(let k=0;k<rows;k++)for(let j=0;j<5-k;j++){
    const lo=-2.937+rand()*.464,hi=2.91-rand()*.336
    const d=.178+rand()*.034
    const y=h+.371+.341*k,n=(j-2+k*.5)*.394
    const split=-1.388+3.983*rand()
    const c=j%3?0x543b28:0x604932
    rod(w.body.wood,k===rows-1?sap:c,f.pos(lo,y,n),f.pos(split,y,n),d-.01,11)
    rod(w.body.wood,c,f.pos(split,y,n),f.pos(hi,y,n),d,11)
    rod(w.trim.wood,bast,f.pos(hi,y,n),f.pos(hi+.012,y,n),d*.879,11)
    rod(w.trim.wood,bast,f.pos(lo,y,n),f.pos(lo-.012,y,n),d*.832,11)
  }
}

export function timber(parent:T.Group){
  const f=woodlot,w=new Yard()
  const g=turn(f,1.14,-.357,-.153)
  const y=floor(g)+.935
  for(const s of sides){
    for(const t of sides){
      const x=s*1.448
      beam(w.body.wood,oak,g.pos(x,floor(g,x,t*.55),t*.55),g.pos(x,y+.241,-t*.309),.133,.118)
    }
  }
  prop(box(g,0,0,5.92,1.041))
  for(const [x,u,c] of [[-2.962,1.239,sap],[1.24,2.853,0x4c3728]]){
    rod(w.body.wood,c,g.pos(x,y,0),g.pos(u,y,0),.216,13)
  }
  const put=dress(g)
  put('axe',-.623,y+.205,0,.359)
  for(let j=0;j<5;j++){
    const x=.744-j*.48
    rod(w.trim.wood,0x795335,g.pos(x,y+.146,-.119),g.pos(x-.651,y+.138,-.307),.047)
  }
  stand(g,.673,-.816,.913,0,3,'tend')
  stand(g,-1.678,.812,-1,0,5,'tend')
  stand(g,-2.364,1.451,-1.4,.916,23,'watch')
  trunks(w,turn(f,2.976,-6.483,-.083),4)
  trunks(w,turn(f,-6.479,-4.433,1.247),3)
  trunks(w,turn(f,7.468,-2.229,-1.223),2)
  dray(w,turn(f,6.742,6.024,.491),'timber')
  stand(f,5.142,6.718,6.64,6,5,'stoop')
  pile(f,'tub',4.428,6.123)
  pile(f,'case',-2.914,-3.012)
  stand(f,-4.03,-3,-2.36,-2,2,'talk')
  for(let i=0;i<6;i++){
    const q=turn(f,-3.391+i*.279,-5.922+i*.428,.471)
    stripping(w,q,floor(q)+.063,1.676,119+i)
  }
  w.finish(parent,'Barkladen',f)
}

function summer(w:Yard){
  const f=millHouse.f
  cottage(w,millHouse,11)
  const put=dress(f)
  for(const s of sides){
    rail(w,f.point(s*9.87,-7),f.point(s*10.048,8.337))
    rail(w,f.point(s*10.048,8.337),f.point(s*2.36,8.515))
    rail(w,f.point(s*12.98,-8.715),f.point(s*12.98,-24))
    for(let i=0;i<7;i++){
      const x=s*(2.426+i*.813),n=4.327
      const y=floor(f,x,n)
      put('plantpot',x,y,n,i*.434,.793)
      put(i%2?'daisies':'posy',x,y+.208,n,.913*i,1.38)
    }
  }
  const y=pile(f,'table',5.429,6.334,.117)+.801
  put('roseTray',5.21,y,6.346,0,.777)
  put('posy',5.791,y,6.357)
  pile(f,'stool',5.132,5.571)
  stand(f,5.132,5.571,5.419,6.212,15,'flowers')
  stand(f,4.928,7.188,5.434,5.117,7,'talk')
  stand(f,3.682,7.687,5.515,5.761,19,'greet')
  stand(f,-3.737,6.132,-1.37,8.22,10)
  pile(f,'waterPail',-4.987,5.745)
  const y1=floor(f,2,-13),y2=floor(f,-9,-13)
  for(const [x,h] of [[2,y1],[-9,y2]]){
    w.body.wood.post(oak,f.point(x,-13),h,h+2.797,.086,.061)
    prop(box(f,x,-13,.181,.181))
  }
  const sag=(x:number)=>y2+(y1-y2)*(x+9)/11+2.671-.013*(2-x)*(x+9)
  for(let j=0;j<22;j++){
    const x=-9+j*.5
    rod(w.trim.wood,cord,f.pos(x,sag(x),-13),f.pos(x+.5,sag(x+.5),-13),.016,4)
  }
  for(let i=0;i<6;i++)put(i%3?'sheet':'towel',-7.976+1.648*i,sag(-7.976+1.648*i),-13,0,1.066)
  pile(f,'washTub',-6.416,-11.387)
  stand(f,-5.684,-11.167,-6.136,-11.424,8,'stoop')
}

export function barkMill(parent:T.Group){
  const w=new Yard()
  const h=floor(wind)-deck
  w.raise(h,()=>postMill(w,mill,3))
  const group=new T.Group()
  group.position.y=h
  group.userData.moving=true
  parent.add(group)
  const rotate=blades(group,mill,3)
  drying(w)
  const f=wind
  for(const s of sides)for(const d of [0,1]){
    const x=d?s*2.61:0,n=d?0:s*2.61
    w.body.stone.box(0x736356,f,x,floor(f)-.13,n,.77,.32,.721)
  }
  dray(w,turn(f,-7.128,3.526,1.891),'bark')
  stand(f,-5.392,3.483,-8,2.883,2,'talk')
  stand(f,-5.179,2.392,-5.621,3.874,9)
  const put=dress(f)
  pile(f,'cask',-2.883,-4.421)
  pile(f,'sack',-3.819,-4.439)
  stand(f,-3.196,-5.328,-3.387,-4,4,'stoop')
  stand(f,3.844,-4.792,1.338,-5.78,5)
  const t=pile(f,'table',-4.386,11.771,.04)+.802
  stripping(w,turn(f,-4.386,11.773),t+.084,1.407,19)
  stand(f,-4.366,12.531,-4.31,11.78,3,'tend')
  pile(f,'tub',-5.556,11.942)
  put('broom',-8.518,floor(f,-8.518,10.159),10.159,.172,1.015)
  for(let j=0;j<3;j++){
    const x=-9.34+j*.834
    const y=pile(f,'cask',x,9.857,-.78*j)
    put('sack',x,y+.859,9.857,.74*j,.716)
  }
  stand(f,-9.376,10.716,-8,9.73,2,'watch')
  stand(f,-10.416,10.311,-9,10.987,7,'talk')
  rail(w,at(244,35),at(255,22))
  rail(w,at(278,37),at(283,58))
  w.finish(parent,'Barkmøllen',f,712,162)
  const gardens=new Yard()
  summer(gardens)
  gardens.finish(parent,'Møllehaven',millHouse.f,415,133)
  const p=f.point(0,0)
  return (time:number,eye:P)=>{
    group.visible=dist(p,eye)<712
    if(group.visible)rotate(time)
  }
}
