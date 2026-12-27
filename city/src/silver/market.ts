import type {Group} from 'three'
import {resident} from '../crowd'
import {fieldCamera} from '../kongens/study/camera'
import {Work,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {groundContact} from '../traffic'
import {glass,market,rise} from './sites'

const chestnut=0x6a391e,ebony=0x30231d,brass=0xbc8a44,oak=0x946241
export function marketCamera(parent:Group){
  const body=new Work(),trim=new Work(),cloth=new Textiles()
  const a=shifted(glass,0,-.144),p=a.pos
  const lens=market.lens[1]
  fieldCamera({body,trim},a,lens,rise)
  const {wood}=body,{iron}=trim
  const table=lens-.223
  // Shim the forward end for a view up to the dormers.
  wood.box(chestnut,a,0,table-.022,-.206,.447,.044,.568)
  for(const s of sides){
    wood.box(ebony,a,s*.127,table+.034,-.01,.058,.068,.119)
    wood.box(chestnut,a,s*.127,table+.011,-.371,.058,.022,.081)
    iron.box(brass,a,s*.174,table+.018,-.015,.026,.067,.028)
    wood.box(ebony,a,s*.158,table-.079,-.205,.044,.069,.483)
  }
  for(const [x,n] of [[-.397,-.546],[.397,-.546],[.027,.239]]){
    const u=x*.34,z=(n+.218)*.343-.218
    for(const s of sides){
      const offset=s*.047
      rod(wood,oak,p(x+.19*offset,.031,n),p(u+offset,table-.053,z),.021,8)
      rod(iron,brass,p(u+offset,table-.057,z),p(u+offset,table-.137,z),.025,8)
    }
    const tip=a.point(x,n)
    iron.post(ebony,tip,0,.061,.012,.033,9)
    groundContact(tip,.43,.144,.158,.716)
  }
  // The travelling box is down on the stones, clear of the quick-release legs.
  const cx=1.171,cn=-.376
  wood.box(chestnut,a,cx,.202,cn,.688,.391,.49)
  wood.box(ebony,a,cx,.31,cn,.69,.012,.492)
  for(const s of sides){
    const x=cx+s*.231
    for(const y of [.042,.364])iron.box(brass,a,cx+s*.319,y,cn,.055,.038,.502)
    iron.box(ebony,a,x,.205,cn,.027,.41,.5)
    iron.box(brass,a,x,.229,cn-.256,.04,.05,.009)
    iron.box(brass,a,cx+s*.046,.412,cn,.018,.033,.036)
  }
  rod(trim.wood,ebony,p(cx-.055,.428,cn),p(cx+.055,.428,cn),.014,9)
  groundContact(a.point(cx,cn),Math.atan2(a.dz,a.dx),.928,.668,.732)
  // Cloth hanging from the back shades the glass. Leave the dark slide visible.
  cloth.patch(0x291e23,27,19,[.813,.626],(u,v)=>{
    const r=2*u-1,t=Math.abs(r),hang=Math.max(0,(t-.448)/.552)
    const n=-.019-.463*v-.029*hang
    const fold=Math.sin(23*r+2.7*v)
    return p(Math.sign(r)*(Math.min(t/.448,1)*.19+(.032+.027*fold)*hang),
      lens+.148+n*Math.sin(rise)+.011*fold-.436*hang*(1+.118*fold)-.016*v,n)
  },0,.043)
  cloth.finish(body.group)
  const where=a.point(.835,-1.163),target=a.point(0,-.27)
  resident(where,Math.atan2(target[0]-where[0],target[1]-where[1]),4,'watch')
  body.finish(parent,'Cameraet',market.station,54)
  trim.finish(parent,'Cameraet · beslag',market.station,28)
}
