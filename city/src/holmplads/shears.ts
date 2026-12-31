import {block,hands,hemp,iron,line,oak,pine,tar,truss,yaw} from '../fladen/kit'
import {tackle,winch} from '../fladen/tackle'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {point} from './site'

export const derrick=point(84.296,70.277,1.179)

// Two crossed spars, not a second masonry crane. Haul a long oak
// knee from the timber beds and leave clear room for its ends to lift.
export function shears(w:YardWork){
  const f=derrick,p=f.pos,b=w.body.wood,top=7.538,head=top-.536
  const {set,man,put}=hands(f)
  for(const s of sides){
    const n=s*3.527
    b.box(tar,f,0,.117,n,2.117,.236,.643)
    rod(b,s>0?oak:pine,p(s*.177,.173,n),p(s*.177,8.729,-s*.471),.19,11)
    rod(b,tar,p(s*.177,8.276,-s*.252),p(s*.177,8.75,-s*.477),.197,11)
    for(const y of [.339,.56,7.634,8.337]){
      const v=n-s*(y-.173)*.467
      rod(w.trim.iron,iron,p(s*.177,y,v),p(s*.177,y+.079,v-.037*s),.206,10)
    }
    block(f,0,n,2.093,.611)
    // The guys pass clear of the timber and descend onto sunken anchors.
    const u=s*7.72
    for(const d of sides){
      const x=u+d*.37
      b.post(tar,f.point(x,n*.457),-.031,.892,.177,.153,8)
      ring(w.trim.wood,hemp,f,x,.496,n*.457,.196,.035,Math.PI/2,10)
    }
    b.box(oak,f,u,.723,n*.457,1.321,.192,.191)
    line(b,hemp,p(.179*s,top+.354,-.094*s),p(u,.575,n*.457),.043,.052)
    block(f,u,n*.457,1.119,.339)
    block(f,u*.797,n*.38,2.153,.289,.264)
    truss(w,f,s*2.793,1.769,.793)
    w.trim.wood.box(tar,f,s*2.793,.833,0,.208,.088,.719)
  }
  for(const x of [-.201,.201]){
    b.box(iron,f,x,7.414,0,.087,.646,.396)
    for(let i=0;i<6;i++)ring(w.trim.wood,hemp,f,x,7.397+.074*i,0,.259,.041,Math.PI/2,14)
  }
  for(const y of [7.624,7.699,7.771,7.848,7.921])ring(b,hemp,f,0,y,0,.401,.047,Math.PI/2,15)
  block(f,0,0,11.52,1.117,.368)
  groundContact(f.point(0,0),yaw(f),10.442,2.51,.449)
  const drive=at(f,-1.416,-5.75,-.379)
  const turn=winch(w,drive),raise=tackle(w,f,head,true)
  line(b,hemp,p(-.102,head,-.165),drive.pos(0,1.213,-.021),.032,.053)
  block(drive,0,0,2.809,1.529)
  for(const s of sides)hands(drive).man(s*1.117,-1.201,s*1.134,0,s>0?3:4)
  set('hawser',1.117,-4.301,.182)
  set('cask',2.224,-4.38)
  put('pail',2.187,.893,-4.379,.213)
  man(2.07,1.781,2.696,.232,3,'watch')
  man(3.21,1.74,2.129,1.619,5,'talk')
  man(-1.715,-1.271,-1.024,-.103,4)
  return (time:number,dt:number,d:number)=>turn(raise(time,dt,d))
}
