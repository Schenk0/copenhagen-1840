import {type Frame,along,frame} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {course,rod,raised} from '../moulding'
import type {YardWork} from '../wing'
import {groin} from '../ridebane/vaults'
import {hang} from '../archway'
import {dress} from '../models'
import {overheadGate} from '../world'
import {portal} from './westPlan'

const spring=2.613,rx=portal.span*.5,rise=1.317
const cream=0xcabc9e,stucco=0xe3d7c3,slab=0x9e846e
const oak=0x443930
export const lintel=4.273

export function entry(work:YardWork,f:Frame,edge:number,road:boolean){
  const {body,trim}=work
  const head=archFace(f,0,spring,rx,rise)
  const b=body.stone
  for(const s of sides){
    const x=(rx+edge)*.5*s
    b.box(slab,f,x,lintel*.5,.014,edge-rx,lintel+.012,.223)
    b.box(0x877668,f,x,.111,.063,edge-rx+.014,.239,.242)
    trim.stone.box(cream,f,s*1.537,.162,.126,.118,.328,.119)
    trim.stone.box(cream,f,s*1.579,spring-.112,.122,.236,.127,.106)
    if(!road)continue
    for(const y of [2.364,3.519]){
      const u=s*2.176
      const r=trim.iron
      r.box(0x302a27,f,u,y,.146,.11,.364,.049)
      rod(r,0x443a34,f.pos(u,y,.176),f.pos(u,y,.262),.059,8)
      for(const q of sides){
        r.box(0x473b34,f,u+.056*q,y+.041,.215,.025,.167,.189)
      }
      rod(r,0x65564b,f.pos(u-.074,y+.024,.298),f.pos(u+.074,y+.024,.298),.097,10)
    }
  }
  for(let i=0;i<32;i++){
    const a=i*Math.PI/32,e=a+Math.PI/32
    const l=head(a,0,.117),r=head(e,0,.117)
    b.quad(slab,l,[l[0],lintel,l[2]],[r[0],lintel,r[2]],r)
    b.quad(0x816958,l,r,head(e,0,-.116),head(a,0,-.116))
  }
  arch(b,0x9e816b,head,0,.237,.104,.091,15)
  bead(trim.stone,0x80634d,head,.042,.192,.019)
  bead(trim.stone,0xd3ab8b,head,.23,.17,.036)
}

function wicket(work:YardWork,f:Frame){
  const {body,trim}=work
  const at=archFace(f,0,1.936,.517,.384)
  wall(body.wood,oak,f,-.517,.517,.004,1.947,.009)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/16,b=a+Math.PI/16
    body.wood.tri(oak,f.pos(0,1.927,.01),at(a,0,.009),at(b,0,.009))
  }
  arch(body.stone,cream,at,0,.085,0,.073,11,1)
  for(const s of sides)body.stone.box(cream,f,s*.56,.961,.017,.089,1.954,.123)
  for(let i=-4;i<=4;i++){
    const x=i*.108,h=1.923+Math.sqrt(1-(x/.517)**2)*.357
    trim.wood.box(0x524334,f,x,h/2,.017,.105,h,.028)
  }
  for(const y of [.374,1.623]){
    trim.iron.box(0x362c26,f,.141,y,.036,.751,.049,.043)
    rod(trim.iron,oak,f.pos(.478,y-.063,.047),f.pos(.478,y+.044,.047),.041)
  }
  dress(f)('latch',-.335,.962,.037)
}

export function throughTower(work:YardWork){
  const {body,trim}=work
  const {axis:f,d}=portal
  const depth=d/2
  // Two groins on a common spring, with one arched doorway on each side.
  for(const s of sides){
    groin(work,f,0,s*depth*.5,spring,rise,rx,depth*.5)
    const a=f.point(s*rx,-s*depth),b=f.point(s*rx,s*depth)
    const face=along(a,b)
    wall(body.get('whitewash'),stucco,face,0,d,.012,lintel)
    body.stone.box(0x877565,face,depth,.197,.025,d,.372,.062)
    const center=depth+s*1.224
    wicket(work,frame(face.point(center,.018),face.dx,face.dz))
    const {pos}=face
    for(const u of [.128,depth,d-.128]){
      body.stone.box(cream,face,u,1.262,.025,.219,2.565,.091)
      for(const y of [.363,2.476])course(trim.stone,cream,face,u-.167,u+.167,y,[
        [-.077,.01],[-.077,.073],[-.03,.099],[.024,.12],[.024,.157],[.123,.157],[.123,.004]])
    }
    const x=depth-s*1.472
    const hanger=dress(face)
    hanger('lantern',x,2.01,.167,.467,.873)
    rod(trim.iron,0x4f4130,pos(x,2.457,.197),pos(x,2.557,.046),.022)
    raised(trim.stone,slab,face,center,.049,.007,1.166,.098,.233,.021)
  }
  const ring=archFace(f,0,spring,rx,rise)
  for(const q of [-1,0,1]){
    bead(body.stone,cream,ring,-.047,q*(depth-.084),.078)
    bead(trim.stone,0xe2ceb1,ring,-.063,q*(depth-.084)-.021,.067)
  }
  const face=frame(f.point(0,depth),f.dx,f.dz)
  hang(trim,face,0,portal.span,spring-.117,.168,1.553,0x3e382f)
  overheadGate([f.point(-rx,-depth-.266),f.point(rx,-depth-.266),f.point(rx,depth+.289),f.point(-rx,depth+.289)],spring)
}
