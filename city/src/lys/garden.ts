import type {Group} from 'three'
import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import {random} from '../geometry'
import {Work,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {beds,field,length,opening,reel} from './plan'

const oak=0x765034,ash=0x997458,walnut=0x563e2a,green=0x525b47
const {pos:p}=field

function boundary(w:Work){
  const {x,half}=opening
  for(const [a,b] of [[0,x-half],[x+half,length]]){
    const u=(a+b)*.5
    w.stone.box(0x786852,field,u,.138,-.148,b-a,.374,.337)
    w.get('straw').box(0xba9e74,field,u,.547,-.145,b-a,.538,.296)
    for(const s of sides){
      const edge=p(a,.793,s*.225-.149)
      w.roof.quad(0x985032,edge,p(a,.922,-.149),p(b,.922,-.149),p(b,.793,s*.225-.149),(b-a)*.487,.125)
    }
    const count=Math.ceil((b-a)/2.581)
    for(let i=0;i<=count;i++){
      const v=a+.183+(b-a-.366)*i/count
      w.get('straw').box(0xd0b88e,field,v,.538,-.146,.382,1.118,.385)
      w.stone.box(0xa58e74,field,v,1.126,-.146,.439,.061,.434)
      w.stone.box(0xb9a584,field,v,1.173,-.146,.369,.045,.367)
    }
  }
  // The gates fold back flat against the inside of the garden wall.
  for(const s of sides){
    const u=x+s*(half+.713)
    for(let i=-5;i<=5;i++){
      const v=u+s*.123*i
      w.wood.box(green,field,v,.557,-.369,.086,.951,.046)
      w.wood.post(green,field.point(v,-.369),1.021,1.114,.049,.004,4)
    }
    for(const y of [.271,.877])w.wood.box(green,field,u,y,-.411,1.406,.113,.044)
    beam(w.wood,green,p(u-.61*s,.289,-.411),p(u+.61*s,.882,-.411),.045,.082,.004)
  }
}

function bedsAndVines(w:Work){
  const r=random(293)
  for(const [i,[a,b,c,d]] of beds.entries()){
    const x=(a+b)*.5,n=-(c+d)*.5
    w.stone.box(0x573f2e,field,x,.064,n,b-a,.178,d-c)
    for(const s of sides){
      w.wood.box(oak,field,x+s*((b-a)*.5-.017),.107,n,.043,.221,d-c)
      w.wood.box(ash,field,x,.111,n+s*((d-c)*.5-.023),b-a,.229,.052)
    }
    const colour=[0xc9d7ad,0xacc58a,0xb0c3ad][i]
    const rows=Math.floor((b-a)/.614),cols=Math.floor((d-c)/.567)
    for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
      if(r()<.054)continue
      const u=a+(b-a)*(j+.5)/rows+.064*r()
      const v=-c-(d-c)*(k+.5)/cols+.065*r()
      const h=.342+.123*r()
      leafy(w,field,u,v,.151,.647+.135*r(),h,colour)
      if(!i&&j===rows-1){
        const top=h+.076+.42*r()
        rod(w.wood,0x7d8545,p(u,.211,v),p(u+.025,top,v),.006,4)
        rose(w,field,u+.025,v,top,.061,k%3?0xeeebce:0xaf5c4d)
      }
    }
    if(i===2)continue
    // Crossing hazel rods cast a broken shadow over the lower rows.
    const u=i?x:a+.826
    for(let j=0;j<=7;j++){
      const v=-c-.235-(d-c-.472)*j/7
      for(const s of sides){
        rod(w.wood,ash,p(u+s*.551,.15,v),p(u-s*.098,2.184+r()*.13,v+.071),.021,5)
        for(let l=0;l<3;l++){
          const y=.441+l*.502
          const t=u+s*(.463-l*.149)
          leafy(w,field,t,v,y,.739,.854,0xb5c284)
          if(!i&&r()<.632)rose(w,field,t+.215*s,v,y+.491,.079,0xf2dfa8)
        }
      }
    }
    for(const h of [.867,1.464,2.004])for(const s of sides){
      const t=u+s*(2.038-h)*.287
      rod(w.wood,h>2?oak:ash,p(t,h,-c-.103),p(t,h,-d+.115),h>2?.027:.012,5)
    }
  }
  finishDomestic(w)
}

function workbench(w:Work){
  const y=.751
  for(const s of sides){
    for(const t of sides){
      w.wood.box(oak,reel,s*.433,y*.5,.575+t*.166,.077,y,.081)
    }
    w.wood.box(walnut,reel,0,.626,.575+s*.166,.934,.145,.05)
    w.wood.box(oak,reel,s*.437,.187,.575,.059,.074,.39)
    beam(w.wood,ash,reel.pos(-.546,y-.029,.574+s*.129),reel.pos(.546,y-.029,.574+s*.129),.256,.058,.005)
  }
  rod(w.wood,walnut,reel.pos(-.447,.223,.585),reel.pos(.447,.223,.585),.044,6)
  // The axle rests on the post furthest from the woman.
  w.wood.box(walnut,reel,.149,.992,.749,.092,.492,.093)
  rod(w.iron,0x413b32,reel.pos(.149,1.169,.391),reel.pos(.149,1.169,.811),.032,8)
  const pin=reel.point(-.391,.561)
  w.wood.post(walnut,pin,y,y+.264,.019,.016,8)
  w.wood.post(oak,pin,y,y+.032,.107,.094,10)
  w.get('whitewash').post(0xf6e6c6,pin,y+.032,y+.207,.076,.061,12)
  w.wood.post(ash,pin,y+.207,y+.232,.086,.082,10)
  const put=dress(reel)
  put('basket',.289,.016,.591,.399,.916)
}

export function garden(parent:Group){
  const w=new Work()
  boundary(w)
  bedsAndVines(w)
  workbench(w)
  w.finish(parent,'Hjørnet ved Sophiegaden',field.point(7.451,-5.431),82)
}
