import * as T from 'three'
import {Batch,type Frame,type V} from '../../geometry'
import {shifted,sides} from '../../mason'
import {rod} from '../../moulding'
import type {Textiles} from '../../nyhavn/lodging/textiles'
import {texture} from '../../surfaces'
import type {YardWork} from '../../wing'
import projection from '../../../assets/kongens/projection.webp'
import {floor,instrument,school} from './site'

const walnut=0x5b3020,cherry=0x834c2e,mahogany=0x864128,dark=0x38211b
const brass=0xd4a757,old=0x916123,burnished=0xfadca1,iron=0x292620
const axis=shifted(school,instrument.x+.301,-instrument.d)
const level=1.736

// A close-up of the school apparatus shows a sliding wooden box with a
// brass tube and a rotating lens cover. It takes a full 21.66 × 16.24 cm plate.
function box({body,trim}:YardWork,g=axis,lens=level){
  const p=g.pos
  body.wood.box(walnut,g,0,lens-.133,-.193,.364,.033,.462)
  body.wood.box(mahogany,g,0,lens,-.107,.327,.256,.238)
  body.wood.box(cherry,g,0,lens,-.289,.298,.215,.223)
  for(const s of sides){
    body.wood.box(cherry,g,s*.156,lens,-.099,.028,.257,.244)
    body.wood.box(walnut,g,s*.166,lens-.113,-.188,.016,.027,.449)
    body.wood.box(cherry,g,0,lens+s*.119,-.107,.358,.023,.245)
    trim.iron.box(brass,g,s*.154,lens-.108,-.315,.012,.013,.177)
    trim.iron.box(old,g,s*.163,lens-.104,-.313,.028,.033,.04)
    rod(trim.iron,brass,p(.151*s,lens-.099,-.316),p(.186*s,lens-.099,-.316),.007,10)
    rod(trim.iron,old,p(.183*s,lens-.099,-.316),p(.19*s,lens-.099,-.316),.013,10)
    for(const n of [.008,-.104,-.212]){
      rod(trim.iron,old,p(s*.156,lens+.127,n),p(s*.156,lens+.132,n),.003,7)
      rod(trim.iron,brass,p(s*.156,lens-.106,n),p(s*.156,lens-.101,n),.003,7)
    }
  }
  for(const [a,b,r,c] of [[.009,.021,.068,old],[.02,.024,.066,brass],[.023,.124,.046,brass],
    [.03,.037,.049,old],[.108,.111,.048,old],[.117,.138,.052,brass],[.138,.14,.051,burnished],
    [.14,.142,.042,old],[.142,.143,.031,iron],[.143,.144,.022,0x243035]]){
    rod(trim.iron,c,p(0,lens,a),p(0,lens,b),r,25)
  }
  function cap(c:number,x:number,y:number,n:number,r:number){
    const edge=(j:number):V=>p(x+r*Math.cos(j*Math.PI/12),y+r*Math.sin(j*Math.PI/12),n)
    for(let i=0;i<24;i++)trim.iron.tri(c,p(x,y,n),edge(i),edge(i+1))
  }
  for(const [z,r,c] of [[.024,.066,brass],[.14,.051,burnished],[.142,.042,old],[.143,.031,iron],[.144,.022,0x243035]])cap(c,0,lens,z,r)
  cap(brass,.067,lens-.049,.153,.039)
  const b=trim.iron
  rod(b,old,p(.049,lens,.135),p(.049,lens,.164),.006,9)
  rod(b,brass,p(.049,lens,.152),p(.066,lens-.064,.154),.008,9)
  rod(b,brass,p(.067,lens-.049,.148),p(.067,lens-.049,.153),.039,20)
  rod(b,burnished,p(0,lens+.017,.144),p(0,lens+.018,.146),.004,7)
  for(let i=0;i<8;i++){
    const a=i*Math.PI*.25,x=.059*Math.cos(a),y=lens+.059*Math.sin(a)
    rod(b,burnished,p(x,y,.021),p(x,y,.026),.003,8)
  }
}

function screen({body,trim}:YardWork,g=axis,lens=level,focus=true){
  const p=g.pos,n=-.416
  const w=.1083,h=.0812
  body.wood.box(dark,g,0,lens,n+.014,.311,.237,.026)
  for(const s of sides){
    trim.wood.box(cherry,g,s*(w+.021),lens,n-.008,.042,h*2+.064,.02)
    trim.wood.box(cherry,g,0,lens+s*(h+.016),n-.008,w*2,.031,.02)
    trim.iron.box(brass,g,s*(w+.002),lens,n-.008,.004,h*2,.011)
    trim.iron.box(brass,g,0,lens+s*(h+.002),n-.008,w*2,.004,.011)
    trim.iron.box(old,g,s*(w+.014),lens,n-.021,.017,.007,.006)
  }
  if(!focus)return
  // Focus on the ground glass before a silver plate goes in. A darkened
  // upside-down view of the game scene, rendered from the lens position.
  const b=new Batch()
  b.quad(0xffffff,p(w,lens+h,n),p(w,lens-h,n),p(-w,lens-h,n),p(-w,lens+h,n))
  const glass=texture(projection,true)
  const material=new T.MeshStandardMaterial({map:glass,emissiveMap:glass,emissive:0x867c65,roughness:.659,side:T.DoubleSide})
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      vec2 ray=vMapUv-.5;
      float corner=1.-1.16*dot(ray,ray);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      totalEmissiveRadiance*=corner*(.931+.124*grain);
    `)
  }
  b.mesh(body.group,material,false)
}

// Portable variant, with the dark slide fitted instead of ground glass.
// Tilt the wooden box about the lens before adding its level support.
export function fieldCamera(work:YardWork,g:Frame,height:number,rise:number){
  const {body,trim}=work
  box(work,g,height)
  screen(work,g,height,false)
  trim.wood.box(walnut,g,0,height,-.427,.213,.162,.015)
  trim.iron.box(brass,g,0,height+.083,-.441,.062,.015,.013)
  const c=Math.cos(rise),s=Math.sin(rise)
  for(const batch of [body.wood,trim.wood,trim.iron]){
    const v=batch.xyz
    for(let i=0;i<v.length;i+=3){
      const n=(v[i]-g.x)*g.dz-(v[i+2]-g.z)*g.dx-.144,y=v[i+1]-height
      const delta=n*(c-1)-y*s
      v[i]+=delta*g.dz
      v[i+1]=height+y*c+n*s
      v[i+2]-=delta*g.dx
    }
  }
}

export function apparatus(work:YardWork,cloth:Textiles){
  box(work)
  screen(work)
  const g=axis,p=g.pos,{body,trim}=work
  const lens=level,top=lens-.152
  body.wood.box(cherry,g,0,top-.026,-.231,.518,.052,.717)
  body.wood.box(dark,g,0,top-.065,-.231,.484,.033,.686)
  for(const s of sides){
    for(const t of sides){
      const x=s*.212,n=-.236+t*.298
      const pt=g.point(x,n)
      body.wood.post(walnut,pt,floor+.022,top-.209,.024,.037,13)
      trim.iron.post(brass,pt,floor+.01,floor+.067,.027,.024,13)
      trim.wood.post(cherry,pt,top-.292,top-.229,.039,.037,13)
      body.wood.box(walnut,g,x,top-.142,n,.067,.185,.067)
    }
    body.wood.box(walnut,g,s*.209,top-.138,-.236,.034,.141,.557)
    body.wood.box(walnut,g,0,top-.138,-.236+s*.298,.419,.142,.036)
    body.wood.box(cherry,g,s*.212,floor+.316,-.236,.032,.056,.596)
  }
  body.wood.box(walnut,g,0,floor+.316,-.235,.433,.051,.041)
  // A loose dark cloth shades the image from the light of the open window.
  cloth.patch(0x342526,51,31,[.518,.521],(u,v)=>{
    const r=2*u-1,t=Math.abs(r),a=Math.min(1,t/.56),hang=Math.max(0,(t-.56)/.44)
    const fold=18*r-.8*v+Math.sin(7*v+3*r)
    const x=Math.sign(r)*(a*.179+.013*hang+.007*Math.cos(fold)*hang)
    const y=lens+.142+.005*Math.cos(fold)*(1-.3*a)-hang*(r<0?.29:.12)-.017*v
    return p(x,y,-.089-.319*v+.008*Math.sin(fold))
  },0,.062)
}
