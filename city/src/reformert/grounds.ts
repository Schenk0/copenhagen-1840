import {CanvasTexture} from 'three'
import {turf} from '../christians/planting'
import {along,Batch,dist,random,type P} from '../geometry'
import type {Workshop} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {granite,iron} from './lights'
import {graves} from './plots'
import {axis,buildings,crossing,eastWay,jordanWay,local,mainWay,plot,pt,reformertTrees,route,sideWay,street,well} from './site'

const lanes:[number,P[]][]=[
  [1.315,mainWay],[.913,crossing.slice(1)],[.816,sideWay],[.559,jordanWay],[.81,eastWay],
  [.583,route([2.22,-19.66],[4.692,-17.534],[8.621,-14.718],[13.463,-11.192])],
  [.674,route([4.692,-17.534],[9.836,-17.35],[16.29,-16.68],[27.77,-17.617],[29.33,-15.86])],
  [.531,route([30.526,-36.878],[34.14,-37.72],[36.524,-40.87])],
  [.507,route([29.33,-15.86],[33.051,-13.682],[35.77,-9.084],[36.12,-6.76])],
  [.409,route([.23,-36.132],[-1.906,-37.951],[-4.445,-38.024])],
]

// The shared turf material reads foot-wear, dryness and contact shadow
// from the three channels. Use positive depth for the texture's v axis.
function field(){
  const p=document.createElement('canvas'),s=9
  p.width=104*s
  p.height=72*s
  const g=p.getContext('2d')!
  g.scale(s,s)
  g.translate(30,22)
  g.scale(1,-1)
  g.lineCap='round'
  g.lineJoin='round'
  g.globalCompositeOperation='lighter'
  const trace=([a,...rest]:P[])=>{
    g.beginPath()
    g.moveTo(...local(a))
    for(const v of rest)g.lineTo(...local(v))
  }
  g.strokeStyle='#200400'
  for(const [w,path] of lanes){
    trace(path)
    for(let i=0;i<8;i++){
      g.lineWidth=2*w+.73-i*.163
      g.stroke()
    }
  }
  for(const wall of buildings){
    trace(wall)
    g.closePath()
    for(const [i,tone] of ['#00121a','#001b25','#002046'].entries()){
      g.strokeStyle=tone
      g.lineWidth=.85-i*.316
      g.stroke()
    }
  }
  for(const {at,scale} of reformertTrees){
    const [x,n]=local(at),r=scale*3.479
    const c=g.createRadialGradient(x,n,.129,x,n,r)
    c.addColorStop(0,'#00cbfd')
    c.addColorStop(.21,'#00a768')
    c.addColorStop(1,'#000000')
    g.fillStyle=c
    g.fillRect(x-r,n-r,r*2,r*2)
  }
  g.fillStyle='#061320'
  for(const {x,n,w,d} of graves)for(let i=0;i<6;i++){
    const r=i*.096
    g.fillRect(x-(w+r)*.5,n-(d+r)*.5,w+r,d+r)
  }
  const m=new CanvasTexture(p)
  m.flipY=false
  return m
}

function paving(w:Workshop){
  const a=pt(18,0),b=axis.point(0,8.678)
  const f=along(a,b),l=dist(a,b),span=1.135,y=.047
  w.body.get('graniteSetts').quad(0xc9bdab,f.pos(0,y,span),f.pos(0,y,-span),
    f.pos(l,y,-span),f.pos(l,y,span),l*.34,span*.679)
  const blocks=Math.round(l/.897),du=l/blocks
  for(const s of sides)for(let i=0;i<blocks;i++){
    const c=[0x998e7e,0x928272,0x887d70,0xa09284][(i+(s+1))%4]
    w.trim.stone.box(c,f,du*(i+.5),.041,s*(span+.086),du-.013,.038,.171)
  }
}

function wellhead({body,trim,fine}:Workshop){
  const [u,n]=local(well),f=shifted(street,u,n),p=f.pos
  turnings(body.get('red'),0x985849,f,0,0,[[0,.643],[.762,.643],[.762,.466],[0,.466]],12)
  turnings(body.stone,granite,f,0,0,[[.719,.631],[.759,.705],[.871,.705],[.912,.674],[.912,.429],[.73,.429]],12)
  body.iron.post(0x28251e,well,.04,.058,.486,.486,12)
  for(const s of sides){
    body.wood.box(0x654730,f,s*.561,1.327,0,.131,1.878,.16)
    trim.iron.box(iron,f,s*.561,2.081,0,.154,.193,.181)
  }
  rod(body.wood,0x876441,p(-.672,2.078,0),p(.669,2.078,0),.126,12)
  for(let i=0;i<9;i++){
    const a=-.167+.031*i
    rod(fine.wood,0x9c7d56,p(a,2.078,0),p(a+.028,2.078,0),.144,10)
  }
  rod(trim.wood,0x887243,p(.083,2.078,.119),p(.083,.103,.119),.017)
  rod(trim.iron,iron,p(-.659,2.078,0),p(-.702,1.761,.161),.038)
  rod(trim.wood,0x755a41,p(-.703,1.761,.161),p(-.943,1.761,.161),.048)
  dress(f)('pail',-.151,.032,1.021,-.745)
}

function planting(w:Workshop){
  const {plant,row,finish}=shrubs(w.trim,street,1689)
  for(const [x,n,u,v,h] of [
    [-.14,-1.099,13.162,-.739,.515],[22.076,-.891,30.626,-.832,.594],
    [-2.149,-4.975,-4.93,-16.859,.71],[-6.371,-23.156,-8.493,-33.121,.722],
    [-9.052,-35.484,-9.496,-40.443,1.018],[-8.932,-41.41,1.277,-41.69,.872],
    [4.585,-42.091,13.49,-42.534,.682],[20.593,-42.578,26.843,-43.174,.755],
    [30.218,-42.8,34.697,-43.093,.924],[38.123,-42.47,38.04,-33.157,.995],
    [38.733,-14.021,38.427,-7.981,.911],[31.863,-1.882,32.175,-4.155,.651],
  ])row(x,n,u,v,h,.706+h*.67)

  const b=w.fine.get('chips'),rnd=random(1835),p=street.pos
  function tuft(x:number,n:number,flowers=false){
    for(let j=0;j<13;j++){
      const a=2.4*j,t=rnd()*.192,h=.084+.184*rnd(),dx=Math.sin(a),dz=Math.cos(a)
      const u=x+t*dx,v=n+t*dz,r=.008+rnd()*.009
      const c=rnd()<.598?0x708343:0x95944e
      const tip=p(u+dx*h*.403,h,v+dz*h*.403)
      b.tri(c,p(u-r*dz,.022,v+r*dx),p(u+r*dz,.022,v-r*dx),tip)
      if(!flowers||j%3)continue
      const petal=(a:number,l:number)=>p(u+dx*h*.403+l*Math.sin(a),h+.009,v+dz*h*.403+l*Math.cos(a))
      for(let k=0;k<5;k++)b.tri(j%2?0xf9eac5:0xe9b74a,tip,petal(k*1.257-.48,.031),petal(k*1.257+.48,.028))
    }
  }
  for(const {x,n,w:width,d,kind} of graves){
    for(const s of sides)tuft(x+s*(width*.5+.131),n+d*(rnd()-.5),rnd()<.343)
    if(rnd()<.348)plant(x+width*.414,n-d*.417,.169+.192*rnd(),.326+.327*rnd())
    if(kind==='jordan'){
      plant(x-.479,n-.313,.294,.48)
      for(let i=0;i<3;i++)tuft(x-.54,n+.187+.23*i,true)
    }
  }
  for(const {at} of reformertTrees){
    const [x,n]=local(at)
    for(let i=0;i<7;i++)tuft(x+.621*Math.cos(i),n+.597*Math.sin(i),i===2)
  }
  finish()
}

export function grounds(w:Workshop){
  const land=new Batch()
  land.surface(0xffffff,plot,()=>.032,p=>{
    const [x,n]=local(p)
    return [x,-n]
  })
  const garden=land.mesh(w.body.group,turf(field()),false)
  if(garden)garden.name='Reformert Kirke · kirkegaardsstier'
  paving(w)
  planting(w)
  wellhead(w)
}
