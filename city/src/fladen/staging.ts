import {barrow} from '../carts'
import {resident} from '../crowd'
import {random} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {at} from '../orlog/site'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {benchTools,block,boards,hands,hemp,iron,light,line,mooring,oak,pine,tar,yaw} from './kit'
import {height,plankHeight,reach,run,slip,stage,steps,width} from './site'

const {PI,sin}=Math

function scaffold(w:YardWork){
  const f=stage,p=f.pos,b=w.body.wood
  const post=width,stop=reach-run,length=stop-run
  const step=run/steps
  const rng=random(261)
  const stations=[0,run/3,run*2/3,run,...Array.from({length:5},(_,i)=>run+(i+1)*length/5),reach-run*2/3,reach-run/3,reach]
  for(const s of sides){
    const v=s*post
    b.box(tar,f,reach/2,.116,v,reach,.229,.241)
    b.box(oak,f,reach/2,height-.27,v,length,.319,.257)
    for(const dir of sides){
      const x=dir<0?0:reach,u=dir<0?run:stop
      for(const n of [v,.332*s]){
        beam(b,tar,p(x,-.073,n),p(u,height-.139,n),.192,.214)
      }
    }
    for(const [j,x]of stations.entries()){
      const y=plankHeight(x)
      b.box(oak,f,x,.5*y+.543,v,.184,y+1.131,.186)
      w.trim.iron.box(iron,f,x,y+.056,v,.193,.089,.2)
      if(!j)continue
      const u=stations[j-1],z=plankHeight(u)
      beam(b,pine,p(u,z+1.051,v),p(x,y+1.051,v),.091,.103)
      beam(b,tar,p(u,z+.114,v),p(x,y+.114,v),.091,.196)
      line(w.trim.wood,hemp,p(u,z+.58,v),p(x,y+.58,v),.026,.08)
      if(j===1||j===stations.length-1)continue
      beam(b,pine,p(u,.216,v),p(x,y-.371,v),.128,.137)
      if(x>run&&x<=stop)beam(b,oak,p(u,z-.371,v+.043*s),p(x,.216,v+.043*s),.159,.158)
    }
    for(const n of [-1.483,1.483])groundContact(f.point(reach/2,n),yaw(f),reach+.42,.684,.422)
  }
  for(const x of stations.slice(1,-1)){
    const y=plankHeight(x)
    b.box(tar,f,x,y-.292,0,.172,.181,3.456)
    if(x>=run&&x<=stop){
      beam(b,oak,p(x,.22,-width),p(x,y-.259,width),.186,.153)
      beam(b,oak,p(x+.19,.22,width),p(x+.19,y-.259,-width),.186,.153)
    }
  }
  // With the top tread level with the deck, the top step is station 0.
  for(let i=0;i<steps;i++){
    const u=(i+.5)*step,h=(i+1)*height/steps
    for(const x of [u,reach-u]){
      b.box(rng()<.45?light:pine,f,x,h-.049,0,step+.009,.098,2*post)
      b.box(oak,f,x+(u===x?-.47:.47)*step,h-.14,0,.037,.136,2*post)
    }
  }
  for(let i=0;i<15;i++){
    const n=(i-7)*.199
    for(let j=0;j<3;j++)b.box(rng()<.52?pine:0x986c42,f,run+length*(j+.5)/3,height-.059,n,length/3-.013,.117,.197)
  }

  // A tarpaulin screens the slow work below the platform. Only one
  // side is covered so the structure remains open from the harbour.
  const cloth=new MarketCloth()
  for(let j=0;j<3;j++){
    const u=run+j*length*.2,len=length*.2
    cloth.patch(16,12,len,{field:j===1?0x9e5940:0xc2a376,trim:0x6e5434,braid:0},(t,v)=>({
      p:p(u+t*len,height-.405-v*(2.217+.382*j+.127*sin(PI*t)),width+.191+.136*sin(PI*t)*sin(2.49*v)+v*.057*sin(t*16.709)),
      grain:[t*len,v*2.412],slack:1.074*v,hem:2.331*(1-v)
    }))
  }
  cloth.mesh(w.body.group)
  const {put}=hands(f)
  put('cask',21.979,height,1.122,0,.834)
  put('hawser',9.753,height,1.116,.102,.744)
  put('case',16.714,height,1.101,.16)
  put('axe',16.715,height+.356,1.101,.086)
  for(const [x,n,w,d]of [[21.979,1.122,.618,.629],[9.753,1.116,.919,.623],[16.714,1.101,.824,.421]])
    block(f,x,n,w,d,.18)
  resident(f.point(18.921,-.976),Math.atan2(-f.dz,f.dx),3,'watch',height)
  resident(f.point(20.106,-.861),Math.atan2(-f.dx,-f.dz),5,'talk',height)
  resident(f.point(15.981,.886),Math.atan2(f.dx,f.dz),3,'tend',height)
}

// Wedges and temporary shores lie on the two dry strips alongside the
// existing inclined runners. There is still room to reach the water.
function shores(w:YardWork){
  const f=slip,p=f.pos,b=w.body.wood
  for(const x of [13.131,22.199,31.539]){
    b.box(tar,f,x,.12,6.137,4.629,.222,.869)
    for(let j=0;j<8;j++){
      const u=x+(j-3.5)*.527
      const h=.418+.043*(j%3)
      for(const s of sides){
        const n=6.136+s*.334
        b.tri(pine,p(u-.187,.227,n),p(u+.187,.227,n),p(u+.187,h,n))
      }
      beam(w.trim.wood,j%2?light:oak,p(u-.19,.236,6.136),p(u+.183,h-.012,6.136),.697,.057)
    }
    block(f,x,6.137,4.659,.883)
  }
}

export function builders(w:YardWork){
  scaffold(w)
  shores(w)
  const f=slip,{set,put,man,carry}=hands(f)
  mooring(w,f,1.262,8.514)
  set('hawser',2.716,9.194,.12)
  set('hawser',5.911,10.143,.641,1.423)
  set('cask',7.349,10.49)
  set('stand',8.122,10.395)
  set('case',15.046,12.34,-.076)
  set('deals',17.516,13.528,.251,.938)
  benchTools(w,at(f,12.261,11.419,-.144),3)
  set('ladder',25.272,10.301)
  barrow(f.point(29.311,10.631),yaw(f)-.063,'cargo')
  man(30.531,8.237,30.284,10.573,4,'watch')
  man(16.63,7.138,14.51,6.482,3,'stoop')
  man(2.061,5.953,2.073,1.897,4,'talk')
  man(7.178,6.132,11.341,6.412,3,'watch')
  boards(w,at(f,36.891,11.467,-.085),8.119,1.261,4)
  put('axe',13.549,.539,6.029,.291)
  set('pail',34.741,6.863)
  set('waterPail',35.628,6.973)
  set('cask',42.773,6.529)
  set('roundwood',40.191,6.726)
  carry([[5.071,7.934],[13.112,9.359],[23.649,9.09],[33.729,9.134],[39.96,9.059],
    [37.516,8.348],[30.91,7.348],[22.761,7.579],[11.463,8.067]],
    [3,4,3,5],.971,[0,2])

  mooring(w,f,44.067,29.921)
  set('hawser',44.088,28.119,.221,1.248)
  benchTools(w,at(f,49.547,30.127),2)
  boards(w,at(f,58.516,23.041),10.741,1.823,5)
  set('lumber',55.449,26.017)
  set('case',55.541,27.127)
  man(54.498,27.364,55.25,26.022,4,'watch')
  man(53.402,27.491,54.742,27.341,3,'talk')
  man(44.543,22.637,43.271,22.524,12,'sentry')
}
