import * as T from 'three'
import {Activity} from '../exercits/activity'
import {box,turn} from '../faelled/site'
import {cottage} from '../faelled/village'
import {dray,flax,floor,iron,oak,pile,rail,split,stand,tar,tether,Yard} from '../faelled/yard'
import {Batch,dist,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {picturePlane} from '../nyhavn/academy/painter'
import {Fowl} from '../nytorv/fowl'
import {texture} from '../surfaces'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {wagon} from '../wain'
import {overheadGate,prop} from '../world'
import painting from './KMS844.jpg'
import {embankment} from './embankment'
import {carriageGate,pickets} from './gaard'
import {lakeHouses} from './lodge'
import {countrySeat,neighbour} from './rosenfront'
import {b,bank,others,picture,pump,r,retreat,road} from './site'

function artist(w:Yard){
  const f=picture,h=floor(f)
  const pt=(x:number,y:number,n=0)=>f.pos(x-.057,h+y,-picturePlane(y)-n)
  const a=.447,lo=1.052,hi=lo+a*2*2886/4391
  const panel=new Batch()
  panel.quad(0xffffff,pt(a,lo),pt(a,hi),pt(-a,hi),pt(-a,lo))
  const map=texture(painting,true)
  panel.mesh(w.trim.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.846,
    emissiveMap:map,emissive:0xffe6d9,emissiveIntensity:.119}),false)
  w.trim.wood.quad(tar,pt(a,lo,.019),pt(a,hi,.019),pt(-a,hi,.019),pt(-a,lo,.019))
  for(const s of sides){
    beam(w.body.wood,oak,pt(.293*s,-.021,.067),pt(.073*s,1.764,.065),.044,.049)
    beam(w.trim.wood,split,pt(a*s,lo,.01),pt(a*s,hi,.01),.017,.026)
  }
  for(const [u,y] of [[.497,lo-.019],[.39,.58],[.122,hi+.021]])
    beam(w.body.wood,oak,pt(-u,y,.009),pt(u,y,.009),.083,.044)
  beam(w.body.wood,oak,pt(0,1.769,.069),pt(0,-.019,.765),.045,.066)
  prop(box(f,-.052,-.79,.673,.711))
  stand(f,0,0,0,-1,5,'paint')
  pile(f,'chest',-.963,-.414,.373,.743)
  pile(f,'pail',-1.446,-.64,1,.781)
  stand(f,-1.682,.286,-.053,-.575,19)
  stand(f,-2.186,.891,-.053,-.575,11,'talk')
}

function cistern(w:Yard){
  const put=dress(pump),h=floor(pump)
  const angle=.371,c=Math.cos(angle),s=Math.sin(angle)
  put('pump',0,h,0)
  // The wash stops at the dark hoops of the existing bored timber
  // stock. The small white plate in Købke's view appears to read 8.
  for(const [a,b,r0,r1] of [[.362,.864,.176,.172],[1.214,2.833,.166,.158],[2.901,3.122,.158,.157]])
    w.body.wood.post(0xb18a57,pump.point(0,0),h+a,h+b,r0,r1,24)
  const plate=turn(pump,0,0,.549)
  w.trim.wood.box(0xebe4ce,plate,0,h+2.996,.16,.156,.187,.016)
  for(const sign of sides){
    const point=(i:number)=>plate.pos(.022*Math.cos(i*Math.PI/6),h+2.994+.031*(sign+Math.sin(i*Math.PI/6)),.171)
    for(let i=0;i<12;i++)rod(w.trim.iron,iron,point(i),point(i+1),.005,4)
  }
  put('leverBeam',0,h+3.554,-.17,0,1,angle)
  put('pumpRod',0,h+3.554-.047*c-.438*s,-.17+.047*s-.438*c)
  put('piston',0,h+3.554+.026*c+.17*s,-.17+.17*c-.026*s)
  prop(box(pump,0,-.181,.374,.913))
  pile(pump,'waterPail',-.592,-.006,.311)
  pile(pump,'pail',.716,-.18,.911)
  stand(pump,1.324,.16,.385,0,8,'stoop')
  stand(pump,1.546,1.341,.922,.068,7,'talk')
}

export function countryHouse(parent:T.Group){
  const w=new Yard()
  embankment(w)
  countrySeat(w)
  neighbour(w)
  carriageGate(w)
  artist(w)
  cistern(w)
  lakeHouses(w)
  for(const [i,id] of [[1,7],[2,5],[3,2],[4,14],[6,0],[7,6]])cottage(w,others[i],id)
  pickets(w,-32.82,-13.107)
  pickets(w,21.991,38.33)
  rail(w,r(-1.417,-27),r(22,-27))
  rail(w,r(24,-25),r(24,-11))
  rail(w,r(-62.85,-23.32),r(-60.25,-34.271))
  rail(w,r(-26,-31.25),r(-49,-31.232))
  for(const u of [-9.79,-7.46])tether(parent,road,u,-22.178,-1.473,u< -8?2:5)
  stand(road,-7.066,-20.214,-7.577,-21.456,3,'tend')
  pile(road,'waterPail',-6.431,-20.96)
  stand(road,-2.61,-6.221,-4.526,-6.032,2,'talk')
  stand(road,-4.216,-6.136,-2.616,-6.361,11)
  stand(road,-4.686,-5.386,-2.539,-6.313,17,'greet')
  dray(w,turn(road,29.13,-5.72,-.043),'field')
  stand(road,28.468,-4.114,28,-5.86,4,'tend')
  stand(road,25.852,-5.327,28.427,-5.772,1)
  stand(road,5.221,9.544,16,13,19)
  others.forEach(({f:face},j)=>{
    if(![1,3,5].includes(j))return
    // At the lake put the pitcher on the garden side of the cottage.
    // The street side is the footpath between the two lines of traffic.
    const f=j===5?turn(face,-.724,0,Math.PI):face
    const put=dress(f)
    const y=pile(f,'table',2.45,5.536)+.793
    put(j===1?'posy':j===3?'greens':'pitcher',2.444,y,5.514,.931)
    put(j===3?'bowl':'flagon',1.96,y,5.587)
    pile(f,'basket',3.636,5.683)
    stand(f,2.144,4.656,2.212,6.032,[0,8,0,7,0,4][j],'tend')
    stand(f,2.969,6.475,2.213,4.943,j===3?5:10,'talk')
  })
  dray(w,turn(road,-41.657,-22.042,.742),'timber')
  stand(road,-43.274,-21.573,-41,-22,4,'stoop')
  pile(road,'nested',-44.101,-22.949)
  w.finish(parent,'Rosendal og Østerbro',road,511,198)
  const resting=new Activity('En Vogn ved Rosendal')
  const cart=wagon(1836,2,'greens')
  resting.add(cart.root)
  parent.add(resting)
  const f=turn(road,18.18,-5.922,Math.PI-.047),at=f.point(0,0)
  cart.root.position.set(f.x,floor(f),f.z)
  cart.root.rotation.y=-Math.atan2(f.dz,f.dx)
  prop(box(f,0,0,2.799,1.906))
  prop(box(f,3.027,0,3.15,.975))
  return (time:number,dt:number,p:P)=>{
    const range=dist(p,at)
    resting.visible=range<103
    if(!resting.visible)return
    const look=range<7?(p[0]-f.x)*f.dz-(p[1]-f.z)*f.dx:0
    cart.update(time,dt,range,0,0,0,look)
  }
}

function seat(w:Yard,f:Frame){
  const y=floor(f)
  w.body.wood.box(0x59705c,f,0,y+.444,0,2.783,.109,.532)
  const white=0xe6ddbd
  for(const side of sides){
    const x=side*1.113
    for(const n of [-.208,.208])w.body.wood.box(white,f,x,y+.193,n,.109,.571,.096)
    beam(w.body.wood,white,f.pos(x,y+.406,-.211),f.pos(x,y+1.118,-.406),.123,.111)
  }
  for(let j=0;j<3;j++)w.body.wood.box(white,f,0,y+.674+j*.171,-.278-j*.044,2.775,.143,.06)
  prop(box(f,0,-.041,2.788,.578))
}

export function waterside(parent:T.Group){
  const w=new Yard()
  retreat.forEach((h,i)=>cottage(w,h,[7,9,11,14][i]))
  for(const [u,v] of [[-58,-13],[-24,-12],[-3,-11],[13,-13],[-86,-13]])seat(w,turn(bank,u,v))
  for(const u of [-25.132,-5.816,1.093,13.314]){
    const h=floor(bank,u,-1.712)
    w.body.wood.post(oak,b(u,-1.712),h-.132,h+1.048,.163,.143)
    w.trim.iron.post(iron,b(u,-1.712),h+.77,h+.839,.161)
    prop(box(bank,u,-1.712,.289,.294))
  }
  // An uncluttered sight line over the water through the open summer bower.
  const summer=turn(bank,5.882,-13.751,-.079)
  const h=floor(summer)
  for(const side of sides){
    for(const n of [-1.857,1.857]){
      const u=side*3.512
      w.body.wood.post(flax,summer.point(u,n),floor(summer,u,n)-.07,h+2.881,.127,.089)
      sphere(w.body.wood,flax,summer,u,h+2.953,n,.117)
      prop(box(summer,u,n,.244,.234))
      beam(w.body.wood,flax,summer.pos(u,h+2.067,n),summer.pos(u-.774*side,h+2.711,n),.088,.091)
    }
    w.body.wood.box(flax,summer,0,h+2.729,side*1.857,7.515,.211,.157)
  }
  for(let i=-6;i<=6;i++)w.body.wood.box(0x54715a,summer,i*.596,h+2.866,0,.116,.169,4.39)
  for(let i=0;i<6;i++)for(let j=0;j<=1;j++){
    const c=j?0x4d635a:flax
    w.cloth.patch(3,9,.624,{field:c,trim:0xc2a66d,braid:2},(u,v)=>({
      p:summer.pos(-3.584+(2*i+j+u)*.597,h+2.944-.13*Math.sin(Math.PI*u)-.3*Math.max(0,10*v-9),v*4.631-2.214),
      grain:[u*.597,v*4.61],slack:.129+.314*v,hem:.354
    }))
  }
  overheadGate(box(summer,0,0,7.378,4.113),h+2.617)
  seat(w,turn(summer,0,-1.132))
  stand(summer,1.579,.611,-2.97,16,11,'watch')
  stand(summer,2.618,.342,1.734,.679,3,'talk')
  const flock=new Fowl()
  for(let j=0;j<10;j++){
    const x=-2.094+j*.677,n=-3.305+Math.sin(j*2.15)*1.233
    flock.place('goose',bank,x,floor(bank,x,n),n,Math.PI+j*.596,1.15+j*.033,j%3?0xfffbef:0xbcb2a3)
  }
  flock.mesh(w.trim.group)
  stand(bank,-1.776,-5.264,-1.051,-1.355,19,'greet')
  stand(bank,-2.413,-5.049,-1.596,-3.39,7,'stoop')
  pile(bank,'basket',-3.1,-4.694,.33)
  stand(bank,1.623,-.842,1.579,8,17)
  rail(w,b(-34,-20),b(-24,-20),'boards')
  rail(w,b(-7,-23),b(-7,-36))
  rail(w,b(-101,-21),b(-132,-21))
  dray(w,turn(bank,-108.53,-26.134,.281),'pails')
  pile(bank,'tub',-110.835,-25.091)
  stand(bank,-111.744,-25.013,-109.113,-25.017,9,'stoop')
  stand(bank,-110.632,-26.101,-111.42,-25.322,10,'talk')
  w.finish(parent,'Ved Sortedams Sø',bank,391,168)
}
