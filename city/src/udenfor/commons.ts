import {barrow} from '../carts'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {Batch,random,type Frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {hay as loadHay} from '../porte/hay'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {aisle,angle,green,iron,linen,oak,pine,rails,straw,tar,thatch} from './rural'
import {dairy,flats,fold,hay,loft,milk,pond,well} from './site'
import {bundles} from './strand'
import {trough} from './water'

const {PI,sin,cos}=Math

function rick({body,trim}:YardWork,f:Frame,x:number,n:number,k:number){
  const b=new Batch(),r=random(1773+Math.floor(113*k+x*51))
  const p=f.pos
  contact(f,x,n,k*3.638,k*3.143)
  prop(box(f,x,n,2.63*k,2.329*k))
  const profile=[[1.27,.011],[1.381,.343],[1.452,1.175],[1.279,1.593],[.771,2.281],[.23,2.818],[.047,2.929]]
  const vertex=(i:number,j:number):V=>{
    const a=PI*i/10
    const [d,h]=profile[j]
    const len=k*d*(.98+.051*cos(4*a+j*.231)+.039*sin(11*a))
    return p(x+len*sin(a),.024+h*k*(1+.022*sin(5*a)),n+.831*len*cos(a))
  }
  for(let i=0;i<20;i++)for(let j=0;j<profile.length-1;j++){
    const a=vertex(i,j),z=vertex(i,j+1)
    b.quad(j>2?0xf9df97:0xeac88b,a,z,vertex(i+1,j+1),vertex(i+1,j),.296,.447)
    for(let d=0;d<3;d++){
      const u=r()*.399
      const x=a[0]+u,z=a[2]+r()*.407
      trim.get('chips').tri(0xc9a058,[x,a[1],z],[x+.024,a[1]+.053,z+.03],[x+.065,a[1]-.165,z-.158])
    }
    if(i%5===0)rod(trim.wood,tar,a,z,.017)
  }
  body.wood.post(oak,f.point(x,n),0,3.257*k,.06,.044)
  b.mesh(body.group,straw)
}

function swath(w:YardWork,f:Frame,x:number,n:number,l:number){
  const b=new Batch(),p=f.pos
  const at=(i:number,j:number)=>{
    const u=i/12
    return p(x+l*(u-.5),.041+.187*(1-j*j)*sin(PI*u)**.411,n+.567*j+.286*sin(u*4.137+x))
  }
  for(let i=0;i<12;i++)for(const s of sides)b.quad(0xdac27d,at(i,s),at(i,0),at(i+1,0),at(i+1,s),.529,.437)
  b.mesh(w.body.group,straw)
}

function forks(w:YardWork,f:Frame,x:number,n:number){
  const p=f.pos
  rod(w.body.wood,pine,p(x,.074,n),p(x+.667,2.06,n-.436),.032)
  for(const s of [-1,0,1])rod(w.trim.wood,pine,p(x+s*.146,.07,n-.088),p(x+.121,.439,n-.084),.022)
}

export function field(w:YardWork){
  const f=hay,p=f.pos
  for(const [x,n,k] of [[-9.2,6.122,1.106],[-13.241,7.764,.878],[-12.401,3.237,1.211],[-6.998,9.813,.713]])
    rick(w,f,x,n,k)
  for(let j=0;j<6;j++)swath(w,f,-4.527+.431*j,-3.984-j*1.711,19.548+.943*cos(j))
  const cart=at(f,3.877,4.049,-.292)
  marketCart(cart.point(0,0),angle(cart),1,'bundles')
  loadHay(w,cart,1763)
  forks(w,f,.896,6.109)
  onDuty(f.point(1.228,5.614),f.point(2.83,4.621),4,'tend')
  onDuty(f.point(-6.851,6.131),f.point(-8.991,6.386),1,'haul')
  onDuty(f.point(1.762,-3.221),f.point(1.136,-3.861),7,'stoop')
  onDuty(f.point(-.726,-3.763),f.point(1.462,-3.154),3,'talk')
  for(const s of sides){
    const x=-2.686+s*1.892
    w.body.wood.post(tar,f.point(x,8.34),0,1.76,.062)
    forks(w,f,x-.476,8.863)
  }
  rod(w.body.wood,oak,p(-4.711,1.398,8.34),p(-.621,1.393,8.34),.074)
  prop(box(f,-2.61,8.417,4.121,.419))
}

function hurdle(w:YardWork,f:Frame,length:number){
  const p=f.pos,div=Math.ceil(length/.487)
  const point=(i:number,j:number)=>p(length*(i/div-.5),.146+.062*j+.024*sin(i*1.441),(i+j)%2?.066:-.066)
  for(let i=0;i<=div;i++){
    const x=length*(i/div-.5)
    w.body.wood.post(i%3?oak:tar,f.point(x,0),0,1.31+.161*sin(i),.047,.031,5)
    if(i===div)continue
    for(let j=0;j<17;j++){
      const a=point(i,j),b=point(i+1,j)
      const batch=j%3===0?w.body.wood:w.trim.wood
      rod(batch,j%3?0xa57743:0x896038,a,b,.032,4)
    }
  }
  contact(f,0,0,length,.681)
  prop(box(f,0,0,length,.168))
}

export function hurdles(w:YardWork){
  const f=flats
  hurdle(w,at(f,-8.311,2.374,-.183),8.884)
  hurdle(w,at(f,-12.638,-2.947,1.579),10.232)
  hurdle(w,at(f,3.761,5.059,.109),6.143)
  const rack=at(f,5.177,-6.141)
  thatch(w,rack,3.845,2.229,2.328,1.744)
  for(const s of sides){
    for(const t of sides){
      const x=s*3.377,n=t*1.944
      w.body.wood.post(tar,rack.point(x,n),0,2.324,.114,.091)
      prop(box(rack,x,n,.239,.226))
    }
    w.body.wood.box(oak,rack,0,2.184,s*1.944,7.369,.167,.182)
  }
  contact(rack,0,0,7.687,4.423)
  bundles(w,rack,-2.917,-1.013,11)
  const p=f.pos,standHere=stand(f)
  for(let i=0;i<21;i++){
    const x=-1.882+i*.114
    rod(w.body.wood,i%3?pine:oak,p(x,.043,1.174),p(x+.871,.531,4.618),.038,5)
  }
  prop(box(f,-.252,2.857,3.004,3.533))
  standHere('tub',1.973,1.717)
  standHere('case',-5.189,1.323)
  onDuty(f.point(-4.597,3.862),f.point(-4.713,2.39),4,'tend')
  onDuty(f.point(-2.526,3.135),f.point(-1.718,3.21),7,'stoop')
  onDuty(rack.point(1.138,.254),rack.point(1.04,-.961),3,'tend')
  onDuty(rack.point(2.297,.539),rack.point(1.142,.347),4,'watch')
  barrow(f.point(-8.747,-5.514),angle(f),'empty')
}

function churn({body,trim}:YardWork,f:Frame,x:number,n:number){
  turnings(body.wood,oak,f,x,n,[[.024,.293],[.913,.233],[.934,.194],[.939,0]],14)
  for(const y of [.123,.726,.878]){
    const radius=.291-.057*y
    trim.iron.post(iron,f.point(x,n),y,y+.044,radius+.009,radius+.006,14)
  }
  body.wood.post(pine,f.point(x,n),.925,1.411,.033,.031)
  prop(box(f,x,n,.54,.544))
}

// Draining cheeses on trestles, a press with a weighted lever and the
// visitor's passage through the centre of the summer byre.
export function dairyHouse(w:YardWork){
  const {body,trim}=w,f=milk.f,p=f.pos
  const put=dress(f),set=stand(f)
  aisle(w,milk,'milk')
  put('table',-4.535,.058,0,0,[2.256,1,1.319])
  put('tableLinen',-4.535,.86,0,0,[1.46,1,1.116])
  prop(box(f,-4.535,0,2.713,1.018))
  for(let i=0;i<6;i++)put('cheese',-5.294+.681*(i%3),.896,i<3?-.236:.227,.639*i,1.417)
  for(const x of [3.481,5.974]){
    body.wood.box(tar,f,x,1.286,-1.194,.211,2.556,.229)
    beam(body.wood,oak,p(x,.039,-2.034),p(x,1.272,-1.19),.151,.132)
  }
  body.wood.box(oak,f,4.823,.757,-1.194,3.171,.149,.834)
  beam(body.wood,oak,p(6.411,1.438,-1.19),p(2.221,1.079,-1.194),.184,.219)
  for(const x of [4.043,4.725,5.415]){
    put('cheese',x,.849,-1.17,.264,1.57)
    body.wood.post(pine,f.point(x,-1.18),1.032,1.246,.258,.242)
  }
  rod(trim.iron,iron,p(2.468,1.082,-1.18),p(2.468,.527,-1.18),.026)
  body.stone.box(0x75695c,f,2.468,.416,-1.18,.412,.311,.487)
  prop(box(f,4.362,-1.268,4.211,1.242))
  for(const x of [3.481,4.642,5.981])churn(w,f,x,1.75)
  for(const x of [-4.089,-2.714])set('waterPail',x,1.967)
  onDuty(f.point(-4.814,.876),f.point(-4.81,.221),9,'tend')
  onDuty(f.point(-3.535,-1.319),f.point(-3.58,-.38),11,'talk')
  onDuty(f.point(3.627,.645),f.point(3.514,1.719),7,'tend')
  onDuty(f.point(5.244,-.073),f.point(4.85,-1.167),3,'watch')
  rails(w,at(dairy,11.882,2.051,PI/2),11.453)
  rails(w,at(dairy,-11.867,1.772,PI/2),11.537)
  trough(w,at(dairy,7.047,5.689))
  set('tub',-5.651,4.691)
  set('cask',-4.714,4.976)
  onDuty(f.point(-5.177,5.697),f.point(-5.486,4.714),6,'stoop')
  const wagon=at(dairy,-9.443,-2.74,PI/2)
  marketCart(wagon.point(0,0),angle(wagon),3,'tubs')
  onDuty(wagon.point(.546,-1.416),wagon.point(.594,-.842),4,'tend')
}

export function strawYard(w:YardWork){
  for(const [x,n,k] of [[-10.681,4.612,1.334],[-13.793,8.323,1.173],[4.617,5.981,.962],[8.46,4.34,1.661]])
    rick(w,loft,x,n,k)
  const f=at(loft,5.671,-4.212,.516)
  marketCart(f.point(0,0),angle(f),2,'bundles')
  loadHay(w,f,911)
  onDuty(f.point(-.981,1.379),f.point(-.847,.637),1,'tend')
  onDuty(f.point(-1.119,2.197),f.point(-.946,1.497),4,'watch')
  rails(w,at(loft,-9.771,-7.741),8.412)
  for(let i=-1;i<=1;i++)swath(w,loft,4.317,-7.683+i*1.49,11.211)
}

export function common(w:YardWork){
  const f=fold,p=f.pos
  hurdle(w,at(f,-6.727,4.624),7.207)
  hurdle(w,at(f,-10.318,1.041,PI/2),7.211)
  for(const x of [-9.246,-5.074]){
    w.body.wood.post(tar,f.point(x,.993),0,2.24,.088)
    prop(box(f,x,.993,.219,.219))
  }
  rod(w.body.wood,oak,p(-9.516,2.111,.993),p(-4.722,2.111,.993),.061)
  const cloth=new MarketCloth()
  cloth.patch(16,9,4.63,{field:linen,trim:green,braid:0},(u,v)=>({
    p:p(-9.481+4.63*u,2.139-1.071*v-.177*sin(v*PI),.976+3.611*v),
    grain:[u*4.63,v*3.875],slack:.513*sin(u*PI)*sin(v*PI),hem:(1-v)*3.831
  }))
  cloth.mesh(w.body.group)
  const place=stand(f)
  place('stool',-7.718,2.384)
  place('waterPail',-6.49,2.313)
  place('tub',-5.861,3.177)
  onDuty(f.point(-6.128,1.407),f.point(-6.451,2.224),3,'stoop')
  onDuty(f.point(-4.561,1.983),f.point(-5.914,1.33),19,'watch')
  rick(w,f,7.446,-4.482,.927)
}

export function outerGate(w:YardWork){
  const f=pond
  rails(w,at(f,2.244,5.311),9.361)
  trough(w,at(f,3.167,3.816))
  barrow(f.point(1.216,-4.63),angle(f),'cargo')
  onDuty(f.point(1.411,-3.344),f.point(1.253,-4.736),1,'tend')
  onDuty(f.point(2.782,-2.394),f.point(1.461,-3.522),4,'talk')
  rick(w,f,-5.473,3.739,.967)
}

export function cattle(w:YardWork){
  const brush=stand(well)
  brush('case',7.831,-3.341,.236)
  brush('cask',8.636,-3.643)
  rails(w,at(well,-8.421,-.024,PI/2),8.473)
}
