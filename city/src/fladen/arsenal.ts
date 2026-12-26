import {barrow} from '../carts'
import {marketCart} from '../farm'
import {type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {carriage} from '../orlog/christian'
import {at} from '../orlog/site'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {benchTools,block,hands,hemp,iron,line,mooring,oak,pine,red,tar,yaw} from './kit'
import {arsenal,gin} from './site'
import {tackle,winch} from './tackle'

const {PI}=Math

function liftingFrame(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos,top=6.471
  b.box(oak,f,0,top,0,5.966,.313,.429)
  for(const s of sides){
    const u=s*2.365
    b.box(tar,f,u,.21,0,.431,.356,4.32)
    for(const d of sides){
      beam(b,pine,p(u,.273,d*1.927),p(u,top+.513,-d*.145),.294,.282)
      beam(b,tar,p(u,top-1.773,d*.553),p(u*.373,top,.09*d),.178,.181)
      rod(w.trim.iron,iron,p(u-.19,1.091,d*1.691),p(u+.19,1.091,d*1.691),.067,8)
    }
    for(const y of [.943,3.126]){
      const len=(top+.06-y)*.681
      b.box(oak,f,u+.162*s,y,0,.156,.27,len)
    }
    for(const y of [5.934,6.016,6.1,6.181,6.254])
      ring(w.trim.wood,hemp,f,u,y,0,.349,.041,PI/2,14)
  }
  for(const x of [-.228,.228])b.box(iron,f,x,top-.133,0,.106,.611,.498)
  const head=top-.533
  line(b,hemp,p(-.164,head,.14),p(-2.772,6.209,.271),.033,.056)
  rod(b,hemp,p(-2.772,6.209,.271),p(-4.175,1.241,.106),.033)
  const drive=at(f,-4.174,0,PI/2)
  block(drive,0,0,2.833,1.687)
  const turn=winch(w,drive)
  const run=tackle(w,f,head,false)
  groundContact(f.point(0,0),yaw(f),5.697,3.682,.583)
  // Red cheeks and bolted trucks waiting below the suspended barrel.
  for(const s of sides){
    for(const x of [-.681,.686]){
      rod(b,tar,p(x,.269,.484*s),p(x,.269,.817*s),.277,12)
      rod(w.trim.iron,iron,p(x,.269,.804*s),p(x,.269,.874*s),.086,9)
      b.box(oak,f,x-.318*s,.069,s*.652,.181,.137,.251)
    }
    b.box(red,f,.034,.543,s*.446,1.985,.231,.167)
    b.box(0x9d4731,f,-.091,.764,s*.446,1.514,.221,.162)
    for(const u of [-.648,.563])w.trim.iron.box(iron,f,u,.619,s*.532,.061,.477,.047)
  }
  b.box(red,f,0,.468,0,1.772,.191,1.03)
  const {man,set}=hands(f)
  man(-5.455,1.107,-4.17,1.164)
  man(-5.514,-1.13,-4.17,-1.058,4)
  man(.861,-2.564,-.164,-.341,3,'watch')
  man(.218,2.842,.268,0,13,'watch')
  man(1.359,2.949,.412,2.652,5,'talk')
  set('hawser',-2.229,3.669,.241)
  set('waterPail',3.423,1.465)
  return (time:number,dt:number,d:number)=>turn(run(time,dt,d))
}

export function shot(w:YardWork,f:Frame,count:number){
  const spacing=.217
  for(const s of sides){
    w.body.wood.box(tar,f,0,.046,s*spacing*count*.5,spacing*count+.179,.103,.08)
    w.body.wood.box(oak,f,s*spacing*count*.5,.046,0,.083,.101,spacing*count)
  }
  for(let j=0;j<count;j++){
    const n=count-j
    for(let i=0;i<n;i++)for(let k=0;k<n;k++){
      if(j>0&&i!==0&&k!==0&&i<n-1&&k<n-1)continue
      const x=spacing*(i-.5*(n-1)),v=spacing*(k-.5*(n-1))
      sphere(w.trim.iron,(i+j+k)%3?iron:0x4f483e,f,x,.111+j*.153,v,.108,6)
    }
  }
  block(f,0,0,spacing*count+.187,spacing*count+.12)
}

export function guns(w:YardWork){
  const f=arsenal,g=(x:number,n:number,a=0)=>at(f,x,n,a)
  const {man,set,put,carry}=hands(f)
  const raise=liftingFrame(w,gin)
  for(const x of [1.507,14.89,31.185,55.419,71.625])mooring(w,f,x,-.667)
  for(const [x,n]of [[4.921,-19.488],[4.925,-24.648],[5.01,-29.741],[5.233,-35.633]]){
    const q=g(x,n,.023)
    carriage(w,q)
    block(q,.071,0,2.899,1.524)
    shot(w,g(x+2.882,n-.279),5)
  }
  for(const n of [-18.046,-31.49])mooring(w,g(-7.12,n,PI/2),0,0)
  tally(g(.472,-21.292,-1.791))
  set('case',.411,-23.211)
  set('case',.438,-23.849)
  put('case',.329,.353,-23.517,.209)
  barrow(f.point(-6.481,-23.793),yaw(f)+PI/2,'cargo')
  man(-5.316,-23.048,-5.631,-24.392)
  set('cask',-.365,-8.311)
  set('case',-1.189,-8.435)
  set('bundle',-1.961,-8.521)
  set('tub',4.964,-16.251)
  benchTools(w,g(11.301,-19.474,PI/2),2)
  shot(w,g(8.708,-14.116),5)
  shot(w,g(8.728,-12.583),4)
  shot(w,g(13.962,-10.841),4)
  shot(w,g(15.469,-10.818),5)
  set('cask',18.618,-11.074)
  set('case',19.576,-11.162)
  set('hawser',22.82,-2.006,.116)
  set('cask',23.962,-2.237)
  set('cask',24.869,-2.17)
  barrow(f.point(26.263,-10.479),yaw(f)+.098,'cargo')
  set('ladder',31.753,-11.689)
  man(25.798,-9.117,25.931,-10.019)
  marketCart(f.point(41.681,-8.697),yaw(f)+.146,1,'bundles')
  man(39.981,-8.154,40.873,-8.611,4,'watch')
  set('hawser',40.268,-10.455,.312)
  set('cask',39.048,-11.224)
  for(const x of [51.517,54.692,57.816]){
    const q=g(x,-9.792,-PI*.5)
    carriage(w,q)
    block(q,0,0,2.76,1.55)
  }
  set('case',61.886,-11.591)
  set('case',62.917,-11.521)
  man(52.338,-7.789,52.008,-9.278,12,'sentry')
  man(9.364,-8.132,7.143,-11.569,4,'watch')
  man(17.844,-9.571,16.414,-10.888,13,'sentry')
  carry([[-5.21,-33.114],[-3.843,-22.714],[-4.461,-11.821],[-2.618,-6.493],[7.518,-6.386],
    [13.233,-8.015],[20.276,-8.125],[26.633,-8.117],[34.872,-6.391],[37.268,-4.443],
    [25.396,-5.861],[9.246,-5.131],[-3.744,-3.872],[-5.662,-11.248],[-5.431,-20.131],[-4.302,-25.362]],
    [3,5,4,3,7,3,12],1.064,[1,5])
  carry([[33.181,-2.859],[47.396,-3.352],[61.122,-4.641],[76.729,-5.022],[74.363,-7.24],
    [61.272,-6.836],[49.347,-6.299],[37.79,-5.542]], [3,4,5,7],1.117,[0])
  return raise
}
