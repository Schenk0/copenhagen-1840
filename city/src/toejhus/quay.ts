import {rod} from '../moulding'
import {rectangle} from '../placement'
import {prop} from '../world'
import type {YardWork} from '../wing'
import {depth,reach,run,walk,width} from './jetty'
import {line,signs} from './site'

const tar=0x5c4331,iron=0x433629,oak=0x825c40,rope=0xb09567
export function landing({body,trim}:YardWork){
  const planks=body.wood
  const head=.824+run
  const span=reach-head
  planks.box(tar,walk,.412,-.037,0,.824,.218,width*2)
  for(let i=0;i<5;i++){
    const u=.824+run*(i+.5)/5
    planks.box(oak,walk,u,.072+(depth-.072)*(i+.5)/5-.134,0,run/5-.004,.268,width*2)
  }
  for(let i=0;i<42;i++)
    planks.box([oak,0x806049,0x77583e][i%3],walk,head+(i+.5)*span/42,depth-.068,0,span/42-.003,.136,2*width)
  for(const s of signs){
    const n=s*(width-.116)
    planks.box(tar,walk,head+span/2,depth-.223,n,span,.307,.236)
    rod(planks,tar,walk.pos(.144,.978,n),walk.pos(head+.445,.187,n),.085,6)
    for(const x of [.323,head+.377,6.158,9.638,reach-.211]){
      const top=x<1?1.012:x<head+.721?.271:-.307
      const p=walk.point(x,n)
      planks.post(tar,p,-1.79,top,.157,.129,9)
      body.iron.post(iron,p,top-.134,top-.058,.14,.141,9)
    }
  }
  const f=line(46.307,-1.188,46.469,10),p=f.pos
  prop(rectangle(f,0,0,1.52,2.214))
  body.stone.box(0x95836b,f,0,.247,0,1.531,.536,2.034)
  planks.post(tar,f.point(0,0),.505,8.337,.383,.216,8)
  for(const y of [.644,1.534,3.718,7.497,8.226]){
    const r=.413-.019*y
    body.iron.post(iron,f.point(0,0),y-.098,y+.106,r,r,8)
  }
  for(const s of signs){
    const z=.342*s
    rod(planks,oak,p(-.569,2.165,z),p(5.262,6.617,z),.181,5)
    rod(planks,tar,p(.168,7.675,z),p(5.147,6.664,z),.128,5)
    rod(planks,oak,p(2.611,4.538,z),p(2.183,7.159,z),.123,5)
    rod(trim.iron,iron,p(4.171,5.882,z),p(1.047,7.473,z),.041,6)
  }
  for(const [x,y,r] of [[5.038,6.692,.342],[0,2.809,.33],[0,7.788,.181]]){
    rod(planks,oak,p(x,y,-.566),p(x,y,.566),r,16)
    rod(body.iron,iron,p(x,y,-.644),p(x,y,.644),r*.37,8)
  }
  for(const z of [-.582,.582]){
    const at=(a:number,r:number)=>p(Math.cos(a)*r,2.809+Math.sin(a)*r,z)
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      rod(trim.wood,oak,at(a,1.133),at(a+Math.PI/12,1.133),.087,6)
      if(i%3===0)rod(planks,oak,at(a,.023),at(a,1.384),.057,6)
    }
  }
  rod(trim.wood,rope,p(.299,2.88,.191),p(.299,7.976,.191),.046,6)
  rod(trim.wood,rope,p(.299,7.976,.191),p(5.297,6.936,.191),.046,6)
  for(const t of signs)rod(trim.wood,rope,p(5.067+t*.254,6.792,0),p(5.235+t*.152,3.139,0),.037,5)
  rod(body.iron,iron,p(5.235,3.139,-.161),p(5.235,3.139,.161),.207,10)
  const hook=(a:number)=>p(5.418+.172*Math.sin(a),2.707+.172*Math.cos(a),0)
  rod(trim.iron,iron,p(5.235,3.139,0),hook(-Math.PI/2),.034,5)
  for(let i=0;i<15;i++)rod(trim.iron,iron,hook(-(5+i)*Math.PI/10),hook(-(6+i)*Math.PI/10),.033,5)
}
