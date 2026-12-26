import * as T from 'three'
import {Activity} from '../exercits/activity'
import {box} from '../gammelholm/layout'
import {dist,frame,random,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {Fowl} from '../nytorv/fowl'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {fly,sight} from '../randen/fixtures'
import {beam} from '../timbers'
import {angle,green,linen,oak,red,tar} from '../udenfor/rural'
import {bundles,skiff} from '../udenfor/strand'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {geese,marsh,net,survey,tarps} from './site'

const {sin,cos,PI}=Math

// Wind and water have frayed the edge of the marsh. A few deep patches
// of rushes break the straight line between the embankment and the moat.
export function sedge(w:YardWork,f:Frame,start:number,end:number,scallop:number,seed:number){
  const r=random(seed),b=w.body.get('chips')
  for(let i=0;i<end-start;i++){
    const u=start+i+r(),broad=.51+.5*sin(u*.657)
    if(r()>.582+broad*.37)continue
    for(let j=0;j<7;j++){
      const n=(j/7-.47)*(.76+scallop*broad)+r()*.36
      const x=u+1.971*r()
      const y=n<0?-.099:waterline-.214
      const height=(.421+r()*.869)*(n<0?1:1.277)
      for(let k=0;k<4;k++){
        const a=r()*PI*2,tall=height*(.73+r()*.38),swing=tall*(.216+r()*.473)
        const point=(v:number,s:number)=>f.pos(x+swing*v*v*cos(a)+s*sin(a),y+v*tall,n+swing*v*v*sin(a)-s*cos(a))
        const c=k%3?0x75823c:0xa39453
        const base=point(0,-.045),q=point(.59,-.024),p=point(.59,.024)
        b.tri(0x515e37,base,point(0,.045),p)
        b.tri(c,base,p,q)
        b.tri(c,q,p,point(1,0))
      }
      if(height<1.126||r()<.471)continue
      const stalk=f.point(x,n)
      b.post(0x969152,stalk,y,y+height,.017,.007,4)
      b.post(0x754527,stalk,y+height*.811,y+height,.026,.018,5)
    }
  }
}

export function measuring(w:YardWork){
  const f=survey,p=f.pos,b=w.body.wood
  fly(w,f,0,0,6.835,4.418,0xcfbfa1)
  tally(f)
  const put=stand(f)
  put('case',-2.218,.964,.21)
  put('cask',-2.173,-.228)
  put('stool',1.967,-1.132)
  put('barrelBasket',2.477,.873)
  const scope=at(marsh,2.351,.931,-.912)
  sight(w,scope)
  onDuty(scope.point(-.841,.06),scope.point(.349,.14),2,'watch')
  onDuty(scope.point(.78,-1.386),scope.point(-.917,-.021),5,'draw')
  const line=at(marsh,5.47,-2.588,.098)
  for(const u of [-12.29,-7.183,2.914,8.48]){
    const q=line.point(u,0)
    b.post(tar,q,-.118,1.482,.042,.034,6)
    for(let i=0;i<6;i++)b.post(i%2?red:linen,q,.569+i*.135,.703+i*.135,.045,.045,6)
    prop(box(line,u,0,.117,.117))
  }
  onDuty(line.point(7.633,-.184),line.point(8.48,0),3,'tend')
  onDuty(line.point(7.092,1.283),line.point(7.518,-.221),4,'talk')
  for(let i=-1;i<=1;i++)rod(b,i?red:linen,p(-2.844+i*.138,.039,-1.393),p(-3.431+i*.078,3.376,-2.261),.033)
  sedge(w,at(marsh,0,15.796),-19,13,3.64,308)
}

export function nests(w:YardWork){
  const f=geese
  sedge(w,f,-19,-7,4.07,109)
  sedge(w,f,5,18,3.81,413)
  const flock=new Fowl()
  for(let i=0;i<6;i++)flock.place('goose',f,-3.762+cos(i*2.7)*1.357,.034,-1.632+sin(i*2)*.98,
    2.98+i*.432,i%2?.831:1.031,i%3?0xffead9:0xb8a79a)
  flock.mesh(w.trim.group)
  onDuty(f.point(-6.744,-1.988),f.point(-4.113,-1.52),19,'watch')
  onDuty(f.point(-7.281,-3.012),f.point(-6.114,-1.369),11,'talk')
  stand(f)('hamper',-7.997,-2.968)
  const g=at(f,10.48,-2.313,-.131)
  bundles(w,g,.61,-.06,5)
  onDuty(g.point(-.681,.072),g.point(.721,.112),3,'stoop')
}

// Each bird swims around a different ellipse, making a tighter turn at
// the rush bed before gliding out again. The wake follows its heading.
export function swimming(parent:T.Group){
  const group=new Activity('Gæs langs Forgraven')
  group.position.set(geese.x,waterline,geese.z)
  group.rotation.y=-angle(geese)
  parent.add(group)
  const flock=new Fowl(),f=frame([0,0],1,0)
  const count=7
  for(let i=0;i<count;i++)flock.place('goose',f,0,0,0,PI,1,i%3?0xfff9ec:0xa59575)
  flock.mesh(group)
  const birds=group.children.filter((q):q is T.InstancedMesh=>q instanceof T.InstancedMesh)
  for(const b of birds)b.frustumCulled=false
  const pose=new T.Object3D(),centre=geese.point(0,4)
  const wake=new T.InstancedMesh(new T.RingGeometry(.936,1,24,1,.465,PI-.93),
    new T.MeshBasicMaterial({color:0xe4ddca,transparent:true,opacity:.264,side:T.DoubleSide,depthWrite:false}),count*2)
  wake.frustumCulled=false
  group.add(wake)
  let last=-1
  return (time:number,p:P)=>{
    const d=dist(centre,p)
    group.visible=d<106
    if(!group.visible||d>40&&time-last<.103)return
    last=time
    for(let j=0;j<count;j++){
      const a=.063*time+.191*j+.06*sin(time*.27+j*7.83)
      const u=6.32+1.361*sin(j*4),n=2.135+1.193*sin(j*2.172)
      const x=-1.928+u*sin(a),z=-5.068+n*cos(a),heading=Math.atan2(u*cos(a),-n*sin(a))
      pose.position.set(x,-.211+.016*sin(3.2*time+j),z)
      pose.rotation.set(.03*sin(5.14*time+j),heading,.042*cos(3.1*time+j),'YXZ')
      pose.scale.setScalar(j%3===0?1.074:.89+.046*(j%3))
      pose.updateMatrix()
      for(const b of birds)b.setMatrixAt(j,pose.matrix)
      for(let k=0;k<2;k++){
        const t=(time*.592+.5*k+j*.231)%1
        pose.position.set(x-.112*sin(heading),.02,z-.112*cos(heading))
        pose.rotation.set(-PI/2,heading,0,'YXZ')
        pose.scale.set(.264+t*.397,.377+.719*t,1)
        pose.updateMatrix()
        wake.setMatrixAt(j*2+k,pose.matrix)
      }
    }
    wake.instanceMatrix.needsUpdate=true
    for(const b of birds)b.instanceMatrix.needsUpdate=true
  }
}

export function sorting(w:YardWork){
  const f=tarps,p=f.pos,place=stand(f)
  const cloth=new MarketCloth()
  for(const s of sides){
    const u=6.811*s
    w.body.wood.post(oak,f.point(u,0),-.116,3.537,.103,.071)
    prop(box(f,u,0,.167,.167))
    beam(w.body.wood,tar,p(u-1.071*s,.021,-1.281),p(u,2.813,0),.087,.137)
    prop(box(f,u-.621*s,-.621,.954,1.211))
    for(let j=0;j<3;j++){
      const x=u*(j+1)/4
      place('tub',x,-1.239,-.74*j)
      if(j!==1)dress(f)('eel',x,.422,-1.219,.36*j)
    }
  }
  const span=13.622
  const joint=(v:number)=>3.281-.633*sin(v*PI)
  for(let j=0;j<20;j++){
    const point=(t:number)=>p((t-.5)*span,joint(t),0)
    rod(w.body.wood,tar,point(j/20),point((j+1)/20),.028,5)
  }
  for(const [x,wide,tone] of [[.013,.231,red],[.263,.411,0xc0ad80],[.696,.189,green],[.901,.096,0xa27b56]]){
    cloth.patch(Math.ceil(88*wide),14,wide*span,{field:tone,trim:0x594634,braid:1},(u,v)=>{
      const t=x+wide*u,fold=sin(21*u)*.059*v
      return {p:p((t-.5)*span+.14*sin(16*v)*v,joint(t)-1.672*v-.083*sin(12*u)*v,
        fold+.334*sin(PI*v)*(.771+.157*cos(7*u))+.167*v),slack:.946*v,
        grain:[u*wide*span,v*2.842],hem:.716}
    })
  }
  cloth.mesh(w.body.group)
  onDuty(f.point(-4.231,1.036),f.point(-4.477,-.266),7,'tend')
  onDuty(f.point(-2.768,1.294),f.point(-4.231,1.036),1,'talk')
  onDuty(f.point(2.917,.718),f.point(3.282,-.376),3,'stoop')
  prop(box(f,0,0,12.827,.114))
}

export function fishermen(w:YardWork){
  const f=net,put=stand(f)
  for(const s of sides){
    sedge(w,f,s===1?10:-28,s===1?26:-18,4,91+s)
    const x=s*5.269
    put('barrelBasket',x,-2.812)
    put('cask',x+.937*s,-2.71)
    put('case',x+.646*s,-1.486,.065)
    dress(f)('eel',x+.576*s,.372,-1.495,.337)
    onDuty(f.point(x+1.836*s,-1.37),f.point(x+.646*s,-1.486),s>0?4:1,'tend')
  }
  onDuty(f.point(-6.301,-.597),f.point(-6.717,-1.612),9,'talk')
  put('hawser',3.391,-1.061,.12)
  put('tub',-3.661,-2.311)
  const n=1.881
  w.body.wood.post(tar,f.point(7,n),-2.281,.476,.152,.113,8)
  rod(w.trim.wood,oak,f.pos(7,.41,n),f.pos(6.649,waterline+.488,6.834),.019)
}

export function anchored(parent:T.Group){
  const craft=skiff(1),q=at(net,10.412,7.838,.226)
  const centre=q.point(0,0)
  craft.name='Paa Forgraven'
  craft.userData.moving=true
  parent.add(craft)
  return (time:number,p:P)=>{
    craft.visible=dist(centre,p)<207
    if(!craft.visible)return
    craft.position.set(q.x,waterline+.026*sin(time*1.217),q.z)
    craft.rotation.set(.043*sin(time*1.265),-angle(q)+.027*sin(.672*time),.018*sin(time*1.893),'YXZ')
  }
}
