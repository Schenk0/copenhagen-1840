import * as T from 'three'
import {barrow} from '../carts'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {Batch,dist,frame,random,type P,type V} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {footingPose} from '../posture'
import {timber} from '../siding'
import {beam} from '../timbers'
import {angle,iron,linen,oak,pine,red,tar} from '../udenfor/rural'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {spades as f} from './site'

const {sin,cos}=Math
const trench=-1.372,left=-1.391

export function ditch(w:YardWork){
  const r=random(17383),p=f.pos
  const rim=(i:number,s:number,t:number):V=>{
    const u=i*.624
    const base=trench+.088*sin(i*.671)
    const n=base+s*(.34+.311*t+.046*sin(i))
    const y=.039+(.271+.049*sin(3.43*i))*sin(t*3.14159)
    return p(u,y,n)
  }
  for(let i=-19;i<19;i++){
    const a=0x5c4d30,b=0x6e663d
    w.body.get('water').quad(0x88744d,rim(i,-1,0),rim(i+1,-1,0),rim(i+1,1,0),rim(i,1,0))
    for(const s of sides){
      w.body.stone.quad(i%3?a:b,rim(i,s,0),rim(i+1,s,0),rim(i+1,s,.523),rim(i,s,.523))
      w.body.stone.quad(i%3?b:a,rim(i,s,.523),rim(i+1,s,.523),rim(i+1,s,1),rim(i,s,1))
    }
    const width=.27+r()*.29,h=.172+.321*r()
    const c=f.point(i*.621,trench-1.339-.247*r())
    w.body.stone.post(i%2?0x513924:0x73513a,c,-.07,h,width+.141,width*.417,7)
    for(let j=0;j<4;j++)w.trim.stone.post(0x5d432e,f.point(i*.62+r()*.431,trench-2.147-.214*r()),
      .012,.092+r()*.111,.161,.063,5)
  }
  for(const s of sides){
    const u=4.983+s*7.774
    for(const x of [u,u+s*1.822]){
      const q=f.point(x,trench+1.137)
      w.body.wood.post(oak,q,.011,1.576,.04,.031,6)
      w.body.wood.post(s===1?red:linen,q,1.237,1.529,.041,.039,6)
    }
  }
  prop(box(f,-4.579,trench-.758,14.938,2.617))
  prop(box(f,8.826,trench-.758,6.033,2.617))
  for(let i=-3;i<=3;i++)w.body.wood.box(i%2?oak:pine,f,4.337+.269*i,.064,trench-.682,.265,.09,3.126)
  contact(f,0,trench-.387,24.132,2.461)
  const bar=at(f,-6.322,1.267,.237)
  barrow(bar.point(0,0),angle(bar),'empty')
  for(let j=0;j<18;j++)w.trim.stone.post(0x63442f,bar.point((r()-.5)*1.346,(r()-.5)*.81),.729,.826+.237*r(),.254,.111,5)
  onDuty(f.point(-7.988,1.371),f.point(-6.557,1.749),4,'watch')
  onDuty(f.point(-5.783,-4.147),f.point(-6.211,-3.127),1,'stoop')
  onDuty(f.point(-3.928,-4.558),f.point(-5.481,-4.334),3,'talk')
  const x=7.657
  const place=stand(f)
  place('waterPail',x,.934)
  place('case',x+.629,.886,.173)
  onDuty(f.point(x-1.214,.671),f.point(x,.713),9,'tend')
  onDuty(f.point(x-1.922,-.217),f.point(x-1.25,.618),1,'watch')
  for(let i=0;i<3;i++){
    const v=f.point(2.638+i*.218,-3.389)
    w.body.wood.post(i%2?pine:oak,v,.198,1.907,.044,.031)
    w.body.iron.post(iron,v,.091,.578,.123,.082,6)
  }
}

function shovel(parent:T.Group){
  const b=new Batch(),plain=frame([0,0],1,0),p=plain.pos
  rod(b,pine,p(0,0,0),p(0,-1.055,0),.027)
  rod(b,tar,p(-.151,0,0),p(.151,0,0),.035,7)
  beam(b,iron,p(0,-1.257,0),p(0,-.967,0),.281,.061)
  rod(b,iron,p(0,-.842,0),p(0,-1.147,0),.041)
  const blade=b.mesh(parent,timber)!
  blade.layers.enable(1)
  return blade
}

// The worker plants his feet, weighs on the handle and levers back a
// short bite. Both grips are measured on the same moving shaft.
export function cutting(parent:T.Group){
  const group=new Activity('En grøft paa Fælleden')
  group.position.set(...f.pos(left,.03,trench+1.186))
  group.rotation.y=-angle(f)
  parent.add(group)
  const {actor,detail,pose}=dressed(4,1)
  group.add(actor)
  under(actor,0,.036,.99,1.134)
  const tool=shovel(group)
  const grip=reaching(pose),plant=footingPose(pose)
  const palm=new T.Vector3(),axis=new T.Vector3()
  const centre=f.point(left,trench)
  const ease=T.MathUtils.smoothstep
  let last=-1
  return (time:number,p:P)=>{
    const d=dist(centre,p)
    group.visible=d<95
    if(!group.visible||d>44&&time-last<.12)return
    last=time
    const t=time%5.426
    const press=ease(t,.47,1.112)-ease(t,1.579,2.399)
    const lean=ease(t,1.107,1.914)-ease(t,3.639,4.932)
    const flick=ease(t,1.814,2.778)-ease(t,3.113,4.631)
    const a=.092+.473*lean+.436*flick
    const top=1.414-.271*press-.356*lean+.072*sin(time*.975)
    const x=-.086+.376*flick,z=.474-.406*lean
    tool.rotation.x=-a
    tool.position.set(x,top,z)
    detail(d)
    pose.pelvis.bone.position.y=.892-.139*press-.118*lean
    pose.spine.bone.rotation.set(.111+.422*press+.191*lean,.453*flick,-.067)
    pose.chest.bone.rotation.set(.112,.182*flick,.046*sin(time*4.273))
    pose.head.bone.rotation.set(.291-.143*press,.134*cos(time*1.477),0)
    for(const [i,{s}] of pose.sides.entries()){
      const v=s>0?.359:.037
      plant(i,s*.201,.086,.173*s,0,.122*s,1)
      grip(i,palm.set(x+.038*s,top-v*cos(a),z+v*sin(a)),axis.set(0,cos(a),-sin(a)))
    }
  }
}
