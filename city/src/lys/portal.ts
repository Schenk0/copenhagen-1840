import {DoubleSide,MeshStandardMaterial} from 'three'
import {leaf} from '../archway'
import {along,Batch,dist} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {frame,leaf as panel} from '../nyhavn/lodging/joinery'
import {print} from '../prints'
import type {YardWork} from '../wing'
import {face,gate,yard} from './plan'

const {x,w,head,rise}=gate
const left=x-w*.5,right=x+w*.5
const {point,pos:p}=face
const oak=0x5b412e,green=0x3e5548,stone=0xb6a485,chalk=0xd6c6ab
const iron=0x403b30
const at=archFace(face,x,head,w*.5,rise)

function tablet({body,trim}:YardWork){
  // Excerpt from the German dedication above the original gate.
  const map=paint(512,256,g=>{
    g.fillStyle='#bba98a'
    g.fillRect(0,0,512,256)
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [j,text] of ['Math. 18. v. 5.','Wer ein Kind aufnimmt in meinem Namen',
      'der nimmt mich auf','· · ·','in dem Jubeljahr','1760'].entries()){
      g.font=(j===5?'bold 56':j===1?'27':'29')+'px Georgia, serif'
      const y=[27,66,103,127,157,209][j]
      g.fillStyle='#e6d3ad'
      g.fillText(text,257,y+2,472)
      g.fillStyle='#48382a'
      g.fillText(text,256,y,472)
    }
  },10)
  const block=new Batch(),y=4.376
  raised(body.stone,stone,face,x,y,-.021,1.752,.865,.153,.042)
  print(block,face,x,y,.134,1.628,.746)
  block.mesh(trim.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.731}),false)
}

function archway(work:YardWork){
  const {body,trim}=work
  // Only the lunette is glazed. The lintel carries radial bars and
  // sandstone springers project on either side of the three leaves.
  const top=head+rise+.006
  const centre=p(x,head,-.166)
  for(let i=0;i<30;i++){
    const a=at(Math.PI*i/30,0,-.004),b=at(Math.PI*(i+1)/30,0,-.004)
    body.get('straw').quad(0xcab287,a,b,[b[0],top,b[2]],[a[0],top,a[2]])
    const u=at(Math.PI*i/30,0,-.166),v=at(Math.PI*(i+1)/30,0,-.166)
    body.get('crownGlass').tri(0x9ca49a,centre,u,v)
    body.stone.quad(stone,a,u,v,b)
    if(i>0&&i%3===0)rod(trim.wood,green,centre,u,.022,6)
  }
  arch(body.stone,stone,at,0,.148,-.016,.138,15)
  bead(trim.stone,chalk,at,.013,.121,.038)
  bead(body.wood,green,at,-.086,-.207,.083)
  bead(trim.wood,green,at,-.539,-.178,.038)
  raised(trim.stone,chalk,face,x,top+.054,.103,.202,.358,.112,.025)
  for(const s of sides){
    const u=x+s*(w*.5+.129)
    body.stone.box(stone,face,u,head*.5,.024,.254,head,.131)
    body.stone.box(0x8b7b68,face,u,.279,.089,.323,.571,.214)
    body.stone.box(chalk,face,u,head-.054,.061,.356,.226,.189)
    course(trim.stone,chalk,face,u-.217,u+.217,head,[[-.036,0],[-.016,.173],[.03,.236],[.108,.239],[.11,-.016]])
    const guard=point(u-s*.114,.187)
    trim.stone.post(0x8a7b6c,guard,-.017,.526,.172,.074,8)
    trim.stone.post(0x9b8b73,guard,.526,.568,.074,.025,8)
  }
  // The paired leaves swing back along the west jamb, with a wicket
  // suggested in the single leaf on the opposite side.
  for(const [u,z] of [[left+.107,.283],[right-.114,.288],[right-.134,1.144]]){
    const f=along(point(u,z),point(u+.019,z+1))
    leaf(trim,f,w/3-.013,head-.136,green,1)
    if(u<left+.16){
      raised(trim.wood,green,f,.424,1.012,.094,.681,1.871,.041,.019)
      trim.iron.box(iron,f,.682,1.043,.152,.117,.079,.047)
    }
  }
  tablet(work)
}

export function passage(work:YardWork){
  const {body,trim}=work
  const depth=dist(point(x,0),yard(x))
  const lime=body.get('whitewash')
  for(const s of sides){
    const u=x+s*w*.5,a=point(u,0),b=yard(u)
    const f=s<0?along(a,b):along(b,a),d=dist(a,b)
    wall(lime,0xd7cfb6,f,0,d,-.043,head+.034)
    body.stone.box(0x84806b,f,d*.5,.427,.019,d,.897,.07)
    trim.wood.box(0x657062,f,d*.5,.883,.03,d,.059,.096)
    trim.wood.box(oak,f,d*.5,.138,.049,d,.144,.085)
    for(const z of [2.41,6.173,9.808]){
      const x=s>0?d-z:z
      body.wood.box(oak,f,x,head*.5,.047,.174,head,.124)
      body.wood.box(oak,f,x,head-.264,.073,.249,.129,.179)
    }
    const jamb=s<0?4.186:3.531
    frame(work,f,jamb,.071,1.124,2.184,green)
    panel(work,along(f.point(jamb-.562,.071),f.point(jamb+.54,.071)),1.124,.069,2.183,green)
    body.stone.box(0xa89885,f,jamb,.028,.083,1.391,.095,.191)
    dress(f)('knocker',jamb,1.456,.117,0,.791)
    // The rear timber bears on two sandstone blocks.
    body.stone.box(stone,face,u+.073*s,head-.168,-depth+.006,.367,.209,.391)
  }
  const end=-depth-.074
  lime.quad(chalk,p(left,head,.015),p(left,head,end),p(right,head,end),p(right,head,.015),w,depth)
  body.get('graniteSetts').quad(0x9b8d78,p(left,.016,.045),p(left,.016,end),p(right,.016,end),p(right,.016,.045),depth*.47,w*.44)
  for(const z of [.137,2.41,6.173,9.808,depth-.028]){
    body.wood.box(oak,face,x,head-.072,-z,w+.267,.168,.294)
    trim.wood.box(0x987754,face,x,head-.147,-z,w+.213,.036,.331)
  }
  for(const u of [left+.191,right-.191]){
    body.stone.box(0x8f8070,face,u,.029,end*.5,.344,.046,depth+.045)
    for(let i=1;i<12;i++)trim.stone.box(0x585143,face,u,.052,end*i/12,.336,.006,.014)
  }
  dress(face)('oil',right+.764,2.494,.086,0,.816)
  archway(work)
}
