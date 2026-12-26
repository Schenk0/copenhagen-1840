import * as T from 'three'
import {barrow} from '../carts'
import {east} from '../christiansvold/site'
import {outing} from '../defence/outings'
import {promenade} from '../company'
import {Batch,random} from '../geometry'
import {pt} from '../frelsers/site'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand,rectangle} from '../placement'
import {texture} from '../surfaces'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import thatch from '../../assets/defence/thatch.webp'
import reed from '../../assets/defence/thatch-n.webp'
import {peas,rig,stacks} from './site'

const {sin,cos,PI}=Math

function fodder({body,trim}:YardWork){
  const straw=new Batch()
  const r=random(673384)
  for(const [j,f] of stacks.entries()){
    const k=.761+r()*.463
    const at=(i:number,h:number,w:number)=>{
      const a=i*PI/12
      const d=(1+.025*sin(3*a+j)+.044*sin(7*a+j+h))*w
      return f.pos(cos(a)*d+.27*h*sin(j)/4,h*k+.083*d*sin(a*5+h+j),sin(a)*d*.874)
    }
    const rings=[[-.157,1.763],[.254,1.905],[1.235,2.079],[1.564,2.184],
      [1.587,1.951],[2.21,1.632],[3.25,.931],[3.778,.385],[3.894,0]]
    body.wood.post(0x80552d,f.point(0,0),0,4.413*k,.119,.078)
    for(let i=0;i<24;i++)for(let m=1;m<rings.length;m++){
      const [a,b]=rings[m-1],[c,d]=rings[m]
      const l=at(i,a,b),u=at(i,c,d),p=at(i+1,c,d),q=at(i+1,a,b)
      const w=i/8,t=m<4?0xd4b68c:m===4?0xc19464:0xffe6a3
      straw.tri(t,l,u,p,[w,a*.38],[w,c*.38],[w+.125,c*.38])
      if(d)straw.tri(t,l,p,q,[w,a*.38],[w+.125,c*.38],[w+.125,a*.38])
      if(m===4||m===2){
        const d=at(i+.548,a-.226*r(),b+.127*r())
        straw.tri(0xe6bf77,l,q,d,[w,a*.38],[w+.125,a*.38],[w+.064,a*.38-.082])
      }
    }
    for(const s of sides)rod(trim.wood,0x927057,f.pos(-1.72*s,2.23*k,0),f.pos(.32*s,4.214*k,0),.044)
    groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),4,3.54,.858)
  }
  straw.mesh(body.group,new T.MeshStandardMaterial({map:texture(thatch,true),normalMap:texture(reed),
    vertexColors:true,roughness:.946,side:T.DoubleSide}))
}

export function gardens(w:YardWork){
  fodder(w)
  const {body,trim}=w
  for(const [i,f] of peas.entries()){
    const p=f.pos
    const h=2.257+.306*sin(i)
    for(let j=0;j<=6;j++){
      const x=j*1.777
      for(const s of sides)rod(body.wood,0x8e6940,p(x,.028,s*.571),p(x+.123*sin(j*4),h+.16*cos(j),-s*.1),.027,5)
      if(j%2)continue
      trim.wood.post(0xa48655,f.point(x,.021),h-.333,h-.205,.077)
    }
    for(const y of [.646,h-.284]){
      rod(body.wood,0x947342,p(-.285,y,.466-y*.23),p(10.937,y,.466-y*.23),.038)
    }
    prop(rectangle(f,5.344,0,10.864,.911))
  }

  for(const f of [rig(227,-13.8),rig(246,-9.6),rig(145,32,-1.55),rig(54,-143,.174)]){
    const p=f.pos
    for(let j=0;j<4;j++){
      const x=j*1.954
      body.wood.box(0x847058,f,x,.223,0,1.952,.409,1.427)
      body.wood.box(0x917455,f,x,.576,-.681,1.952,.357,.076)
      body.get('crownGlass').quad(0x718980,p(x-.976,.416,.711),p(x-.976,.779,-.711),
        p(x+.976,.779,-.711),p(x+.976,.416,.711))
      for(let m=-2;m<=2;m++){
        const d=x+m*.481
        rod(trim.wood,0xb6a687,p(d,.43,.728),p(d,.792,-.721),m%2?.014:.023,5)
      }
    }
    prop(rectangle(f,2.928,0,7.833,1.434))
  }
  for(const f of [rig(221,-22),rig(307,-222),rig(147,24),rig(317,-248.2),rig(71,-141)]){
    const put=stand(f),lay=dress(f)
    put('tub',0,0,.118)
    put('pail',.755,-.249,.191)
    put('case',-2,.154,.03)
    lay('greens',-2,.354,.169,.17)
    lay('broom',-1.071,.041,.448,0,1,0,-.394)
    onDuty(f.point(-.337,.918),f.point(.421,-.698),4,'stoop')
  }
  for(const f of [rig(318.17,-227.68,-.659),rig(228,-172.27,.041),rig(236,-1.215,.146),rig(59,-183,.661)]){
    const p=f.point(0,0)
    barrow(p,Math.atan2(f.dz,f.dx),'food')
    onDuty(f.point(-1.729,.358),p,3,'tend')
    onDuty(f.point(-2.127,1.527),f.point(-1.729,.358),11,'talk')
  }
  onDuty(pt(232,71.998),pt(230,81),19,'watch')
  onDuty(pt(231.284,72.463),pt(232,71.998),9,'talk')
  onDuty(pt(78,-133),pt(79,-128),5,'haul')
  onDuty(pt(310,-235),pt(312,-230),24)
  onDuty(pt(324,-261),pt(314,-250),12,'sentry')
  const crest=(s:number,n:number)=>pt(...east.stroll(s,n))
  onDuty(crest(299,-2.16),pt(171,-162),10,'watch')
  onDuty(crest(300.241,-2.283),crest(299,-2.16),2,'talk')
  onDuty(crest(461,2.65),pt(264,-165),12,'sentry')
  promenade(outing(283,584,east.stroll,pt),517,[
    {at:37,clothes:[4]},{at:68,clothes:[8,2]},{at:179,clothes:[12]},
    {at:286,clothes:[11,19]},{at:339,clothes:[23]},{at:475,clothes:[13,9]},
    {at:519,clothes:[24]}
  ])
}
