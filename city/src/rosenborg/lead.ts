import type {Frame,P,V} from '../geometry'
import {along} from '../geometry'
import {archFace,type Work} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {front} from './site'

export const copper=0x5c6e66,tin=0x716b64,oxide=0x404a44,brass=0xd49b44
export type Castle={body:Work; detail:Work; relief:Work}
export const facet=(f:Frame,r:number,i:number,count=8)=>{
  const a=i*Math.PI*2/count
  const p=f.point(Math.sin(a)*r,Math.cos(a)*r)
  return along(p,f.point(Math.sin(a)*r+Math.cos(a),Math.cos(a)*r-Math.sin(a)))
}

// Straight ribs on square, chamfered and octagonal lights. The section
// gives the rise, half breadth and length of the flat part of the hip.
const cut=Math.SQRT2-1
export function folded({body,detail}:Castle,f:Frame,tone:number,section:V[],rib=.034){
  const ring=([h,r,u]:V)=>[[-u,-r],[u,-r],[r,-u],[r,u],[u,r],[-u,r],[-r,u],[-r,-u]].map(([x,n])=>f.pos(x,h,n))
  const b=body.get('sheet')
  let lift=0
  for(let i=1;i<section.length;i++){
    const [yb,rb]=section[i-1],[yt,rt]=section[i]
    const bottom=ring(section[i-1]),top=ring(section[i])
    const offset=lift+Math.hypot(rt-rb,yt-yb)
    for(let j=0;j<8;j++){
      const k=(j+1)%8
      const a=bottom[j],d=top[j],e=top[k],g=bottom[k]
      const w=Math.hypot(g[0]-a[0],g[2]-a[2]),t=Math.hypot(e[0]-d[0],e[2]-d[2])
      if(w>0)b.tri(tone,a,d,g,[-w*.5,lift],[-t*.5,offset],[w*.5,lift])
      if(t>0)b.tri(tone,d,e,g,[-t*.5,offset],[t*.5,offset],[w*.5,lift])
      if(yt-yb>.12 && rib && w>.006)rod(detail.iron,oxide,a,d,rib)
    }
    lift=offset
  }
}
function lantern(w:Castle,f:Frame,base:number,crown:number,r:number){
  const {body,detail}=w
  const slab=body.get('sheet')
  const h=crown-base,run=r*cut
  const rise=Math.min(.74*run,h*.296)
  const spring=crown-rise-.176*r
  const opening=.665*run
  turnings(slab,oxide,f,0,0,[[base-.11*r,r*1.14],[base,r*1.184],[base+.15*r,r*1.109]],8,Math.PI/8)
  for(let i=0;i<8;i++){
    const g=facet(f,r,i), arch=archFace(g,0,spring,opening,rise)
    const p=g.pos
    // Light passes right through the arcs. Give the ribs an inner return.
    for(let k=0;k<8;k++){
      const a=k*Math.PI/8,b=(k+1)*Math.PI/8
      for(const depth of [0,-.116*r]){
        const v=arch(a,0,depth),u=arch(b,0,depth)
        body.iron.quad(copper,v,u,[u[0],crown,u[2]],[v[0],crown,v[2]])
      }
      body.iron.quad(oxide,arch(a,0,0),arch(a,0,-.116*r),arch(b,0,-.116*r),arch(b,0,0))
      rod(detail.iron,tin,arch(a,.021*r,.014),arch(b,.021*r,.014),.018*r,5)
    }
    for(const s of [-1,1]){
      const x=s*(run+opening)/2
      body.iron.box(oxide,g,x,base+h/2,-.055*r,run-opening+.011,h,.112*r)
      rod(detail.iron,copper,p(x,base,.012),p(x,crown-.144*r,.012),.044*r,7)
      for(const y of [base+.13*r,spring])detail.iron.box(tin,g,x,y,.01,.198*r,.063*r,.16*r)
    }
    detail.iron.box(copper,g,0,crown-.076*r,.058,run*2,.074*r,.164*r)
  }
}

function vane({body,detail}:Castle,f:Frame,y:number,h:number){
  const center=f.point(0,0)
  body.iron.post(oxide,center,y-.17,y+h,.057,.024,8)
  for(const [a,r]of [[0,.216],[.12,.132],[.671,.176],[.913,.094],[1,.052]]){
    sphere(body.iron,a===.671?brass:oxide,f,0,y+a*h,0,r,9)
  }
  const split=y+h*.824
  for(const side of [-1,1]){
    detail.iron.tri(brass,f.pos(0,split,0),f.pos(0,split+side*.366,0),f.pos(1.581,split+side*.289,0))
  }
  const lo=y+.132*h,hi=y+.635*h
  for(const s of [-1,1]){
    for(let i=0;i<11;i++){
      const at=(k:number)=>f.pos(.264*s*Math.sin(k*Math.PI/11)**3,lo+(hi-lo)*k/11,0)
      rod(detail.iron,oxide,at(i),at(i+1),.027,5)
    }
    rod(body.iron,brass,f.pos(-.426,y+.44*h,0),f.pos(.426,y+.44*h,0),.043,5)
  }
}

export function roofs(w:Castle){
  const crown=front(0,-8.417)
  const lead=(f:Frame,c:number,levels:P[])=>folded(w,f,c,levels.map(([h,r])=>[h,r,r*cut]))
  lead(crown,copper,[[30.591,3.239],[30.743,3.516],[30.937,3.516],[31.081,3.436],[32.658,2.526],[33.19,2.303]])
  lantern(w,crown,33.151,36.157,2.183)
  lead(crown,copper,[[36.127,2.214],[36.268,2.416],[36.406,2.375],[37.495,1.708],[37.788,1.699]])
  lantern(w,crown,37.776,40.18,1.519)
  lead(crown,copper,[[40.12,1.67],[40.38,1.855],[40.67,1.578],[41.365,1.027],[41.685,1.036]])
  lantern(w,crown,41.654,43.53,.929)
  lead(crown,copper,[[43.47,.954],[43.589,1.14],[43.811,1.11],[45.46,.032]])
  vane(w,crown,45.46,6.53)
  for(const s of [-1,1]){
    const f=front(s*12.934,6.494)
    folded(w,f,copper,[
      [21.971,3.142,3.142],[22.159,3.473,3.473],[22.274,3.47,3.47],[22.407,3.29,3.29],
      [22.828,2.921,2.921],[23.337,2.702,2.702],[24.154,2.508,2.508],[24.792,2.275,2.193],
      [25.235,2.067,1.569],[25.631,1.745,.886],[25.747,1.634,.68]])
    lantern(w,f,25.732,28.434,1.597)
    lead(f,copper,[[28.39,1.706],[28.51,1.81],[28.682,1.736],[29.825,.936]])
    lantern(w,f,29.806,31.638,.846)
    lead(f,copper,[[31.61,.886],[31.78,.983],[33.654,.052]])
    vane(w,f,33.647,5.864)
  }
  const small=front(0,9.432)
  lead(small,0x59645f,[[15.678,2.373],[15.973,2.579],[16.119,2.509],[16.376,2.314],
    [16.929,2.166],[17.676,2.009],[18.26,1.724],[18.782,1.193],[19.249,.633],[19.54,.399],
    [19.977,.261],[20.943,.116],[21.378,.031]])
}
