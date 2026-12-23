import {type Frame,type P} from '../geometry'
import {type Chapel,gable,grey} from '../latin/craft'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {fold,mould,outline,pointed} from '../trinity/carving'
import {at,axis,back,eave,end,front,inside,rear,ridge,side,tau,vestry,wing} from './site'
import {base,cornice,drip,face,granite,lead,light,ochre,olive,plinth,sandstone} from './lights'

function blind(w:Chapel,f:Frame,u:number,half:number){
  const {body,trim}=w
  const above=15.956,k=.313
  for(const s of sides){
    const x=u+s*half,h=above-k
    body.get('straw').box(ochre,f,x+s*.271,(h+3.683)*.5,.052,.552,h-3.676,.127)
    body.get('straw').box(ochre,f,x+s*.104,h+k*.512,.051,.886,k*1.017,.132)
    trim.stone.box(base,f,x,h-.074,.058,.027,.163,.144)
  }
  body.get('straw').box(ochre,f,u,above+.149,.049,2*half+1.106,.312,.128)
}
function cellar(w:Chapel,f:Frame,x:number,door=false){
  const {body,trim,fine}=w
  const a=door?1.235:1.074,h=door?2.492:1.664,turn=door?.279:.234,y=door?.254:.638
  const arch=pointed(f,x,h,a,turn),path:P[]=[[.277,-.022],[.273,.106],[.205,.162],[.086,.164],[.031,.127],[0,.041]]
  mould(body.stone,drip,arch,path)
  for(const s of sides)fold(body.stone,drip,f,x+s*a,y,h,path.map(([v,n])=>[v*s,n]))
  body.wood.box(olive,f,x,(h+y)*.5,.038,a*2,h-y,.053)
  for(let i=0;i<16;i++)body.wood.tri(olive,f.pos(x,h,.058),arch(i/8-1,0,.058),arch((i+1)/8-1,0,.058))
  trim.stone.box(sandstone,f,x,h+turn+.093,.133,.261,.304,.15)
  if(door){
    for(const s of sides){
      const u=x+s*a*.497
      for(const v of [y+.121,1.296,h-.045])trim.wood.box(olive,f,u,v,.111,a-.171,.115,.121)
      for(const v of [x+s*.083,x+s*(a-.087)])trim.wood.box(olive,f,v,(h+y)*.5,.114,.147,h-y,.119)
      for(const v of [y+.379,h-.161])fine.iron.box(lead,f,x+s*(a-.218),v,.167,.454,.07,.033)
    }
    body.stone.box(granite,f,x,y*.5,.237,2*a+.558,y,.713)
    body.stone.box(grey,f,x,y*.25,.744,2*a+.959,y*.496,.437)
  }else{
    for(let i=-6;i<=6;i++){
      const offset=i*a/7,high=h+turn*Math.sqrt(1-(i/7)**2)
      trim.iron.box(lead,f,x+offset,(high+y)*.5,.123,.032,high-y,.046)
    }
    for(const s of sides)trim.iron.box(lead,f,x,h-.506+s*.261,.14,a*2,.039,.037)
    body.stone.box(base,f,x,y-.044,.093,2*a+.629,.102,.198)
  }
}
function gableEnd(w:Chapel,s:number){
  const g=side(s*end,0,0,-s),d=end-inside,projection=.426
  const h=4.041,x=7.351
  for(const sign of sides){
    const a=sign<0?-front:h,b=sign<0?-h:front
    light(w,g,a,b,{u:x*sign,depth:d},-.129)
    blind(w,g,x*sign,2.351)
    plinth(w,g,a,b)
    cellar(w,g,x*sign)
    cornice(w,g,a,b)
  }
  const f=side(s*(end+projection),0,0,-s)
  light(w,f,-h,h,{u:0,depth:d+projection},-.124)
  blind(w,f,0,2.631)
  plinth(w,f,-h,h)
  cellar(w,f,0,true)
  cornice(w,f,-h,h)
  gable(w.body,f,0,eave,.629,h+.426,2.631,face,1.526)
  for(const sign of sides)w.body.stone.box(sandstone,f,sign*(h-.051),9.015,-.284,.158,17.464,.898)
  const p=f.pos
  outline(w.trim.stone,base,f,0,18.963,.773,.647,.589,.063,21)
  for(let i=0;i<20;i++){
    const a=tau*i/20
    const at=(d:number)=>p(Math.cos(a)*d,18.963+Math.sin(a)*d*.899,.726)
    rod(w.trim.stone,face,at(.253),at(.587),.044)
  }
}
function rearWall(w:Chapel){
  const f=side(0,-front,-1,0),d=front-back
  for(const s of sides){
    for(const [a,b,x] of [[vestry,8.678,6.263],[8.678,end,11.241]]){
      light(w,f,s<0?-b:a,s<0?-a:b,{u:s*x,depth:d},-.124)
      cellar(w,f,s*x)
      blind(w,f,s*x,1.913)
    }
    cellar(w,f,s*15.643,true)
    blind(w,f,s*15.643,1.183)
    plinth(w,f,s<0?-end:vestry,s<0?-vestry:end)
    cornice(w,f,s<0?-end:vestry,s<0?-vestry:end)
    const v=side(s*vestry,-front,0,-s),a=s>0?0:front-rear,b=s>0?rear-front:0
    w.body.get('straw').box(ochre,v,(a+b)*.5,eave*.5,-.731,b-a,eave,1.461)
    plinth(w,v,a,b)
    cornice(w,v,a,b)
  }
  const g=side(0,-rear,-1,0)
  light(w,g,-vestry,vestry,{u:0,depth:1.472,dark:true},-.124)
  blind(w,g,0,3.54)
  cellar(w,g,0)
  plinth(w,g,-vestry,vestry)
  cornice(w,g,-vestry,vestry)
  w.body.get('straw').box(ochre,g,0,10.971,.023,2.179,3.129,.822)
  course(w.trim.stone,face,g,-1.233,1.233,12.541,[[-.117,.411],[0,.546],[.072,.553],[.132,.141]])
}
export function shell(w:Chapel){
  const f=side(0,front,1,0),d=front-back
  for(const s of sides){
    const a=s<0?-end:wing,b=s<0?-wing:end
    light(w,f,a,b,{u:s*14.534,depth:d},-.145)
    blind(w,f,s*14.534,2.376)
    plinth(w,f,a,b)
    cellar(w,f,s*14.534)
    cornice(w,f,a,b)
    gableEnd(w,s)
  }
  rearWall(w)
}
function hip(w:Chapel,n:number,x:number,d:number,y:number,cut:number){
  const {body}=w,color=0x484441,h=eave+.076
  const ridgePoint=(s:number)=>at(s*cut,y,n)
  for(const s of sides){
    const a=at(-x,h,n+s*d),b=at(x,h,n+s*d)
    const length=Math.hypot(y-h,d)
    body.roof.tri(color,a,ridgePoint(-1),ridgePoint(1),[0,0],[(x-cut)*.384,.451*length],[(x+cut)*.384,.451*length])
    body.roof.tri(color,a,ridgePoint(1),b,[0,0],[(x+cut)*.384,.451*length],[x*.768,0])
    body.roof.tri(color,at(s*x,h,n-d),ridgePoint(s),at(s*x,h,n+d),[0,0],[d*.384,length*.451],[d*.768,0])
    for(const t of sides)rod(body.iron,lead,at(s*x,h,n+t*d),ridgePoint(s),.114,7)
  }
  if(cut>0)rod(body.iron,lead,ridgePoint(-1),ridgePoint(1),.152,8)
}
export function rooftops(w:Chapel){
  hip(w,0,end+.852,front+.859,ridge,8.034)
  hip(w,-front,vestry+.866,rear-front+.836,24.382,.181)
  w.body.get('straw').box(ochre,axis,0,23.721,-front,.981,4.983,.836)
  w.body.stone.box(base,axis,0,26.137,-front,1.158,.183,1.004)
  for(const s of sides)w.trim.iron.post(lead,axis.point(.245*s,-front),26.202,26.914,.143,.122,10)
}
