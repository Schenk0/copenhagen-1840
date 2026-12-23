import * as T from 'three'
import {Batch,type Frame,type V} from '../../geometry'
import {paint} from '../../materials'
import {rod} from '../../moulding'
import {texture} from '../../surfaces'
import type {YardWork} from '../../wing'
import naples from '../../../assets/nyhavn/KMS3363.jpg'
import wreck from '../../../assets/nyhavn/KMS216.jpg'
import fame from '../../../assets/nyhavn/KKS16149.jpg'
import {brass,side} from './joinery'
import {floor,room} from './site'

const gilt=0xc89953,dark=0x5c3421,ground=0xffebce

function print(work:YardWork,f:Frame,asset:string,h:number,w:number,ratio:number,scale:number){
  const {body,trim}=work
  const p=(u:number,v:number,z:number)=>f.pos(u,floor+h+v,z)
  const picture=new Batch()
  const a=w*.5,b=w*ratio*.5
  const band=scale*.051
  body.wood.box(dark,f,0,floor+h,.038,w+band*2,2*(b+band),.062)
  picture.quad(0xfffcf4,p(a,-b,.071),p(a,b,.071),p(-a,b,.071),p(-a,-b,.071))
  picture.mesh(body.group,new T.MeshStandardMaterial({map:texture(asset,true),roughness:.718,
    vertexColors:true,side:T.DoubleSide}),false)
  function rim(u:number,v:number,n:number,t:number,c:number){
    const l=a+u*band,r=a+v*band,k=b+u*band,m=b+v*band
    const inside=[[l,k],[-l,k],[-l,-k],[l,-k]]
    const outside=[[r,m],[-r,m],[-r,-m],[r,-m]]
    for(let i=0;i<4;i++){
      const j=(i+1)%4,[x,y]=inside[i],[q,z]=outside[i],[e,g]=inside[j],[o,s]=outside[j]
      trim.iron.quad(c,p(x,y,.069+n*band),p(q,z,.069+t*band),p(o,s,.069+t*band),p(e,g,.069+n*band))
    }
  }
  rim(-.017,.084,.013,.343,gilt)
  rim(.084,.209,.343,.332,0xecc78c)
  rim(.209,.347,.332,.143,0x714124)
  rim(.347,.777,.143,.582,scale<.5?dark:0x986237)
  rim(.777,.939,.582,.418,gilt)
  rim(.939,1,.418,.003,dark)
}

// The title leaf is set from the first issue. The presence
// of a copy in this particular household is an interpretation.
export function tales(work:YardWork,y:number){
  const f=side(3.802,.931,4.217,.846)
  const g=paint(450,694,c=>{
    c.fillStyle='#efe1bc'
    c.fillRect(0,0,450,694)
    c.fillStyle='#2e231d'
    c.textAlign='center'
    const line=(t:string,v:number,size:number,width=382)=>{
      c.font=size+'px Maguntia, serif'
      c.fillText(t,224,v,width)
    }
    line('Eventyr,',93,53)
    line('fortalte for Børn',206,38)
    line('af',275,17)
    line('H. C. Andersen.',341,27)
    c.fillRect(201,381,47,1.3)
    line('Første Hefte.',431,21)
    c.fillRect(41,493,369,2.1)
    line('Kjøbenhavn.',543,23)
    line('Forlagt af Universitets-Boghandler C. A. Reitzel.',580,17)
    line('1835.',627,21)
  },8)
  const leaf=new Batch()
  const p=(u:number,v:number):V=>{
    const j=u*.134
    return f.pos(j,y+.025-.009*Math.exp(-32*j)+.004*Math.sin(u*Math.PI),v)
  }
  work.trim.wood.box(0x5f3723,f,0,y+.004,0,.285,.008,.221)
  work.trim.wood.box(ground,f,0,y+.011,0,.274,.007,.213)
  for(let i=0;i<12;i++){
    const u=i/12,v=(i+1)/12
    const a=p(u,-.104),b=p(u,.104),c=p(v,.104),d=p(v,-.104)
    leaf.tri(0xfdf9ec,a,b,c,[u,0],[u,1],[v,1])
    leaf.tri(0xfdf9ec,a,c,d,[u,0],[v,1],[v,0])
    work.trim.wood.quad(0xe6d2a7,a,[a[0],y+.014,a[2]],[d[0],y+.014,d[2]],d)
  }
  leaf.mesh(work.trim.group,new T.MeshStandardMaterial({map:g,roughness:.887,side:T.DoubleSide,vertexColors:true}),false)
}

function mirror({body,trim}:YardWork){
  const f=side(room.right,4.332,room.right,3.664)
  const y=floor+1.634
  const w=.287,h=.426
  const edge=(i:number,r:number,n:number):V=>{
    const a=Math.PI*i/22
    return f.pos((w+r)*Math.cos(a),y+(h+r)*Math.sin(a),n)
  }
  const b=new Batch()
  for(let i=0;i<44;i++){
    b.tri(0xf6e6c6,f.pos(0,y,.064),edge(i,0,.064),edge(i+1,0,.064))
    body.wood.quad(dark,edge(i,-.006,.062),edge(i+1,-.006,.062),edge(i+1,.069,.083),edge(i,.069,.083))
    body.wood.quad(dark,edge(i,.069,.017),edge(i+1,.069,.017),edge(i+1,.069,.083),edge(i,.069,.083))
    for(const [r,t] of [[.005,.014],[.056,.009]]){
      rod(trim.iron,brass,edge(i,r,.079),edge(i+1,r,.079),t,6)
    }
  }
  const silver=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
  silver.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 direction=reflect(normalize(streetPoint-cameraPosition),streetNormal);
      vec3 silver=reflectedStreet(streetPoint+streetNormal*.057,direction,.253);
      outgoingLight=outgoingLight*.306+silver*vec3(.454,.534,.498);
      #include <opaque_fragment>
    `)
  }
  b.mesh(body.group,silver,false)
  for(const [x,v,a] of [[-.148,-.33,.17],[.084,-.389,.29],[.179,-.279,-.472],[-.215,-.194,-.45],[.243,-.103,.14]]){
    const card=(u:number,z:number,n:number)=>f.pos(x+u*Math.cos(a)-z*Math.sin(a),y+v+z*Math.cos(a)+u*Math.sin(a),n)
    trim.wood.quad(0xf1dfb8,card(-.059,-.036,.096),card(-.059,.036,.096),card(.059,.036,.096),card(.059,-.036,.096))
    rod(trim.wood,dark,card(-.034,.005,.098),card(.034,.005,.098),.001,4)
    rod(trim.wood,dark,card(-.019,-.009,.098),card(.019,-.009,.098),.0008,4)
  }
}

export function pictures(work:YardWork){
  const salon=side(.356,2.733,.356,3.263)
  print(work,salon,naples,2.312,.988,.616,1.048)
  print(work,salon,fame,1.579,.638,829/1024,.714)
  const door=side(room.right-.186,8.739,room.right-.251,8.123)
  print(work,door,wreck,1.513,.486,860/1024,.434)
  mirror(work)
}
