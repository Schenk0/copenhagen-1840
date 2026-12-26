import type {Group} from 'three'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {beam} from '../timbers'
import {angle,green,iron,linen,oak,pine,rails,red,tar} from '../udenfor/rural'
import {trough} from '../udenfor/water'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {shelter} from './canvas'
import {riders,saddle,school} from './site'

const {sin,cos,PI}=Math

export function circuit(w:YardWork){
  const f=school
  const fabric=new MarketCloth()
  for(let i=0;i<12;i++){
    const a=PI*i/6
    const u=27.361*cos(a),n=14.317*sin(a)
    const high=i%3?.87:3.413
    const q=f.point(u,n)
    w.body.wood.post(oak,q,0,high+.091,.058,.032,6)
    w.body.wood.post(i%2?red:linen,q,.524,.851,.062,.054,6)
    prop(box(f,u,n,.104,.104))
    if(i%3)continue
    fabric.patch(16,6,1.441,{field:i%2?0xa03221:0xe6ca8b,trim:red,braid:0},(s,t)=>({
      p:f.pos(u+1.443*s,high-.323*s-.671*t*(1-s),n+.127*sin(8*s+t*.841)*s),
      grain:[s*1.443,t*.676],slack:1.757*s,hem:.671
    }))
  }
  fabric.mesh(w.body.group)
  const g=at(f,-8.277,.817)
  onDuty(g.point(1.134,0),f.point(-11,-15),23,'watch')
  onDuty(g.point(0,.122),g.point(1.134,0),19,'talk')
}

export function observers(w:YardWork){
  const f=riders,b=w.body.wood
  shelter(w,f,5.721,2.966,4.111,2.786,linen,0x92704a)
  const set=stand(f)
  for(const s of sides){
    const x=3.149*s
    b.box(green,f,x,.453,-1.521,2.889,.113,.491)
    b.box(green,f,x,.758,-1.762,2.887,.213,.086)
    for(const t of sides)b.box(oak,f,x+t*1.011,.231,-1.544,.147,.48,.414)
    prop(box(f,x,-1.522,2.946,.497))
    contact(f,x,-1.522,3.124,.616)
  }
  set('hamper',-4.635,1.944)
  set('stool',1.45,-1.214,.172)
  set('case',-2.139,-.573)
  const people=[
    [-3.726,1.246,15],[-2.612,1.412,5],[-.194,.47,17],[.791,1.617,2],[4.613,1.479,19]
  ]
  for(const [x,n,id]of people)onDuty(f.point(x,n),school.point(-.347,0),id,'watch')
  onDuty(f.point(2.14,-.393),f.point(2.849,.748),16,'talk')
  onDuty(f.point(2.948,.733),f.point(2.138,-.414),5,'watch')
  rails(w,at(f,-9.641,3.413,.103),5.71)
  onDuty(f.point(-8.235,2.61),school.point(-28,-7.246),4,'watch')
}

export function grooms(w:YardWork,parent:Group){
  const f=saddle,p=f.pos,b=w.body.wood
  rails(w,at(f,3.972,-1.641),6.785)
  const first=at(f,-1.312,.477,.139),second=at(f,5.377,-3.527,2.878)
  stableHorse(parent,first.point(0,0),.028,-angle(first),2)
  stableHorse(parent,second.point(0,0),.028,-angle(second),6)
  onDuty(first.point(1.011,.842),first.point(1.251,.015),3,'tend')
  onDuty(first.point(1.476,-.861),first.point(1.198,.113),5,'talk')
  onDuty(second.point(.721,.831),second.point(.811,-.031),4,'tend')
  const block=at(first,-.443,1.179)
  for(let i=0;i<3;i++){
    const x=(i-1)*.349,h=.242*(i+1)
    b.box(green,block,x,h*.5,0,.341,h,.855)
    b.box(pine,block,x,h+.013,0,.373,.046,.915)
    for(const s of sides)w.trim.iron.box(iron,block,x,h*.5,s*.436,.061,h*.75,.013)
  }
  prop(box(block,0,0,1.173,.931))
  onDuty(first.point(-1.673,1.33),first.point(-.428,1.133),23,'watch')
  trough(w,at(f,-4.273,-2.62,.243))
  const place=stand(f)
  place('pail',-1.433,-2.643)
  place('tub',1.956,-.841)
  place('barrelBasket',7.393,-.133)
  dress(f)('sack',1.187,.04,-1.026,.061)
  const shade=new MarketCloth()
  for(const x of [3.346,6.712]){
    b.post(tar,f.point(x,1.168),-.18,1.831,.081,.064,7)
    for(const s of sides)beam(b,oak,p(x,.042,1.164+s*.484),p(x,1.16,1.168),.074,.133)
  }
  rod(b,pine,p(3.017,1.537,1.168),p(7.11,1.537,1.168),.078)
  prop(box(f,5.041,1.168,3.671,.832))
  for(let i=0;i<2;i++)for(const s of sides){
    shade.patch(9,8,1.291,{field:i?red:green,trim:linen,braid:1},(u,v)=>({
      p:p(3.597+1.478*i+1.291*u,1.62-.897*v,1.168+s*(.113+.073*v+.073*sin(21*u)*v)),
      grain:[1.291*u,.897*v],slack:.314*v,hem:.927
    }))
  }
  shade.mesh(w.body.group)
}
