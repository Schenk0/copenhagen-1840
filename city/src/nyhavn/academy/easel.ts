import * as T from 'three'
import {Batch,frame,type P} from '../../geometry'
import {onDuty} from '../../holmen/yard/exterior'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import {rectangle} from '../../placement'
import {texture} from '../../surfaces'
import {beam} from '../../timbers'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import study from '../../../assets/nyhavn/KKSgb4622.jpg'
import yard from '../../../assets/nyhavn/KMS7442.jpg'
import {picturePlane} from './painter'

export function easel(work:YardWork,p:P,facing:P,inside=false){
  const angle=Math.atan2(facing[0]-p[0],facing[1]-p[1])
  const f=frame(p,Math.cos(angle),-Math.sin(angle))
  const {body,trim}=work
  const pine=0x9a6232,oak=0x5d371b
  const u=-.057,lo=1.043,hi=1.655,w=inside?.643:.524
  const point=(x:number,y:number,d=0)=>f.pos(u+x,y,-picturePlane(y)-d)
  beam(body.wood,oak,point(0,1.674,.071),point(0,.01,.657),.057,.069)
  beam(body.wood,pine,point(0,.576,.071),point(0,1.946,.071),.076,.044)
  for(const s of sides){
    beam(body.wood,pine,point(s*.324,.01,.057),point(s*.058,1.8,.063),.056,.067)
    rod(trim.iron,0x504134,point(s*.211,.506,.052),point(0,.506,.462),.004,4)
    rod(trim.iron,0x715432,point(s*.184,1.001,-.07),point(s*.184,1.001,.076),.014)
  }
  beam(body.wood,oak,point(-.274,.641,.037),point(.274,.641,.037),.087,.072)
  beam(body.wood,pine,point(-.405,lo-.033,.007),point(.405,lo-.033,.007),.112,.067)
  beam(body.wood,oak,point(-.123,hi+.019,.026),point(.123,hi+.019,.026),.089,.041)
  const picture=new Batch()
  const l=w*-.5,r=w*.5
  picture.quad(0xfffcf4,point(r,lo),point(r,hi),point(l,hi),point(l,lo))
  picture.mesh(body.group,new T.MeshStandardMaterial({map:texture(inside?yard:study,true),roughness:.814,
    vertexColors:true,side:T.DoubleSide}),false)
  body.wood.quad(oak,point(r,lo,.022),point(r,hi,.022),point(l,hi,.022),point(l,lo,.022))
  for(const x of [l,r])beam(trim.wood,pine,point(x,lo,.012),point(x,hi,.012),.013,.027,.001)
  for(const y of [lo,hi])beam(trim.wood,pine,point(l,y,.013),point(r,y,.013),.028,.011,.001)
  prop(rectangle(f,u,-.724,.711,.603))
  groundContact(f.point(u,-.641),-angle,.838,.617,.526)
  onDuty(p,facing,inside?3:5,'paint')
  return f
}
