import {type Frame,dist,along,random} from '../geometry'
import {type YardWork} from '../wing'
import {pt,path,face,rect} from '../frelsers/site'
import {onDuty} from '../holmen/yard/exterior'
import {barrow} from '../carts'
import {groundContact} from '../traffic'
import {beam,ring} from '../timbers'
import {sides} from '../mason'
import {dress,dimensions} from '../models'
import {marketCart} from '../farm'
import {stand} from '../placement'
import {prop} from '../world'
import {errands} from '../errands'
import {at,outline} from './site'

const tar=0x49372b,wood=0x73543c,iron=0x453e39
const west=face(-50.56,320.36,-51.81,405.38)
const east=face(-4.65,412.75,-3.7,321.46)
const head=face(-3.7,321.46,-50.56,320.36)
type Tie=(quay:Frame,u:number,rig:'skiff'|'tender'|'laid'|'ketch'|'brig'|'lighter'|'coaster',length:number,
  ink:number,setting?:{angle?:number,reverse?:boolean,gap?:number})=>void

export function companyBerths(tie:Tie){
  tie(west,20.31,'brig',19.74,0,{angle:-.019})
  tie(west,40.061,'tender',7.449,1)
  tie(west,56.513,'skiff',6.932,3,{reverse:true,angle:.061})
  tie(east,44.304,'lighter',13.442,5,{angle:.021})
  tie(east,62.712,'ketch',14.015,7,{angle:-.012,reverse:true})
  tie(east,76.291,'skiff',6.537,4)
  tie(head,18.632,'tender',6.53,7,{angle:.053,reverse:true})
  tie(head,30.284,'lighter',11.123,2)
  const point=face(-24.216,403.09,-51.81,405.38)
  tie(point,3.98,'skiff',5.746,2,{angle:-.036})
}

function palisade({body,trim}:YardWork,f:Frame,length:number){
  const count=Math.ceil(length/.164),boards=body.wood,at=f.pos
  const p=Math.ceil(length/2.471)
  for(let i=0;i<=p;i++){
    const u=i*length/p
    boards.box(tar,f,u,.962,0,.147,1.976,.147)
    boards.box(wood,f,u,1.987,0,.177,.084,.173)
  }
  for(const y of [.317,1.559])boards.box(tar,f,length/2,y,0,length,.157,.087)
  for(let i=0;i<count;i++){
    const u=length*(i+.5)/count,w=.386*length/count,h=1.795+.024*Math.cos(i)
    const c=i%4?wood:0x684933
    boards.box(c,f,u,.931,.074,w*2,h-.044,.052)
    boards.tri(c,at(u-w,h,.101),at(u,h+.144,.101),at(u+w,h,.101))
    for(const y of [.317,1.559])trim.iron.box(iron,f,u,y,.103,.028,.031,.009)
  }
  prop(rect(f,0,length,-.08,.117))
}

// The barrier runs between the two heads of the basin, low enough to
// see the opposite bank above it. A small boat is tied up inside.
function boom(w:YardWork){
  const a=pt(-24.18,406.519),b=pt(-4.21,405.819)
  const f=along(a,b),len=dist(a,b),p=f.pos
  const {body,trim}=w
  const wall=body.wood
  for(const s of sides){
    const u=s===-1?-.532:len+.626
    const h=s===-1?2.116:3.244
    wall.box(tar,f,u,(h-1.719)*.5,0,.398,h+1.719,.411)
    for(const y of [h-.22,h-.453,.27])body.iron.box(iron,f,u,y,.011,.429,.083,.446)
    beam(wall,wood,p(u,.129,.153),p(u+s*.126,h*.721,.071),.167,.174)
    beam(wall,tar,p(u-s*.05,-.08,-.204),p(u+s*2.983,-.022,-.207),.137,.256)
    ring(trim.iron,iron,f,u,.413,-.247,.15,.018,.051,12)
    prop(rect(f,u-.226,u+.225,-.267,.221))
    groundContact(f.point(u,0),0,.511,.5,.79)
  }
  for(let i=0;i<5;i++){
    const at=i*len/5,to=(i+1)*len/5
    beam(wall,0x826042,p(at,-.981,0),p(to,-.981,0),.161,.161)
    body.iron.box(iron,f,to,-.98,0,.172,.182,.183)
  }
  palisade(w,face(-24.969,405.933,-31.237,406.307),6.342)
  palisade(w,face(-31.237,406.307,-35.035,412.889),7.601)
  palisade(w,face(-35.035,412.889,-44.647,413.247),9.632)
  const steps=face(-24.21,403.1,-51.81,405.38)
  for(const s of sides)beam(wall,wood,steps.pos(8.81+s*.372,.248,.041),steps.pos(8.81+s*.372,-1.619,-.719),.108,.109)
  for(let j=0;j<6;j++){
    const y=.082-j*.296,z=-.041-j*.12
    beam(wall,wood,steps.pos(8.381,y,z),steps.pos(9.24,y,z),.106,.084)
  }
  const lamp=dress(f)
  lamp('hawser',len+1.092,.014,-1.224,.461,1.27)
  for(const [x,n,x2,n2,id]of [[-30.684,405.214,-28.887,405.052,2],[-29.288,405.056,-31,405,5],[-3.762,406.729,-18,390,4]])
    onDuty(pt(x,n),pt(x2,n2),id,id===4?'watch':'talk')
}

function freight(f:Frame,u:number,v:number,pile:number,seed:number){
  const rand=random(seed),put=stand(f),more=dress(f)
  for(let i=0;i<pile;i++){
    const x=u+Math.floor(i/2)*1.167+.061*rand(),n=v+(i%2)*1.162+.093*rand()
    if(i===1||i%5===4){
      put('cask',x,n,rand()*3,1.06+rand()*.291)
    }else{
      const k=1.16+.124*rand(),yaw=rand()*.182-.091
      put('case',x,n,yaw,k)
      const levels=1+Math.floor(rand()*3)
      for(let j=1;j<=levels;j++)more('case',x+.046*rand(),j*dimensions.case[1]*k,n+.044*rand(),yaw+j*.03,k)
    }
  }
}

export function cargo(w:YardWork){
  boom(w)
  freight(east,8.366,2.434,8,513)
  freight(east,31.29,1.591,16,566)
  freight(east,62.714,15.284,10,625)
  freight(east,77.446,14.861,6,716)
  freight(head,9.844,1.836,11,811)
  freight(head,29.921,2.011,9,888)
  freight(west,16.527,2.11,9,934)
  freight(west,42.888,1.945,10,91)
  freight(west,73.151,1.982,7,441)
  stand(east)('hawser',25.631,1.42,.537,1.132)
  stand(west)('hawser',24.326,1.741,-.623,.982)
  const s=face(-6,317,12,317),yaw=Math.atan2(s.dz,s.dx)
  marketCart(at(9.114,13.512),yaw+.143,2,'bundles')
  marketCart(east.point(51.562,14.607),yaw+1.671,0,'tubs')
  barrow(west.point(28.508,6.657),yaw+.467,'cargo')
  barrow(east.point(33.621,13.739),yaw-.213,'empty')
  for(const [a,b,x,n,id]of [[9.819,356.427,10.664,356.103,4],[10.732,356.054,9.896,356.505,3],
    [6.821,361.88,-1,366,5],[.31,376.39,-3.64,376.78,4],[-14.28,310.241,-11,310,1],
    [-65.111,318.131,-63.28,311,5],[-53.887,337.929,-51.731,338.441,3]])
    onDuty(pt(a,b),pt(x,n),id,a>9?'talk':'watch')
  onDuty(at(2.842,1.932),at(0,7),11,'sentry')
  onDuty(at(-2.961,-2.945),at(0,-16),4,'watch')
  errands(outline([-.811,-6.9],[-.639,3.27],[-1.42,14.723],[-8,18],[-17,16.43],[-16,14],[-7.44,14.31],
    [-1,11.227],[.836,6.11],[.81,-2.389],[2.87,-7.933],[.47,-9.173]),[1,8,3],.871)
  errands(path([4.29,323.57],[5.35,344.6],[5.26,363.7],[5.149,379.01],[5.998,392.702],
    [3.62,395.82],[3.27,384.21],[1.827,366.78],[1.633,348.6],[2.119,323.905]),[5,3,4,8,3,11],.945,[0,3])
  errands(path([-63,319],[-65,345],[-62,374],[-63,396],[-65.3,389],[-66,361],[-67,335],[-68,322]),
    [4,5,11,1],1.091,[1])
}
