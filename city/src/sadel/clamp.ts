import {along,type Batch,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {beech,brass,buckle,chestnut,oak,strap,walnut} from './leather'
import {floor,stool} from './plan'

export const seam={y:.86,z:.377}
export const thread=0xffe6a9

// The two bowed wooden jaws close under pressure from the knees. Both
// faces of the strap must remain accessible to the needles above them.
export function clamp(work:Work,hide:Batch){
  const {wood,iron}=work
  const p=(u:number,h:number,z:number)=>stool.pos(u,floor+h,-z)
  turnings(wood,oak,stool,0,.014,[[floor+.369,0],[floor+.369,.201],[floor+.38,.226],
    [floor+.408,.226],[floor+.422,.207],[floor+.414,0]],16)
  for(const s of sides){
    for(const k of sides){
      beam(wood,walnut,p(.176*s,.009,.166*k),p(.122*s,.389,.118*k),.052,.052,.006)
    }
    wood.box(oak,stool,.157*s,floor+.158,0,.039,.037,.315)
  }
  wood.box(walnut,stool,0,floor+.155,0,.347,.036,.035)
  beam(wood,beech,p(0,.014,.683),p(0,.355,.534),.046,.085,.006)
  for(const s of sides){
    const jaw:V[]=[[.017,.312,.557],[.043,.426,.505],[.058,.539,.461],
      [.053,.668,.416],[.033,.771,.387],[.014,.821,.377]]
    const at=([u,h,z]:V,a:number,b:number)=>p((u+a*.011)*s,h+.012*b,z+b*.056)
    for(let i=1;i<jaw.length;i++){
      const a=jaw[i-1],b=jaw[i]
      for(const k of sides){
        wood.quad(beech,at(a,k,1),at(a,k,-1),at(b,k,-1),at(b,k,1))
        wood.quad(oak,at(a,1,k),at(a,-1,k),at(b,-1,k),at(b,1,k))
      }
    }
    const tip=jaw[jaw.length-1]
    wood.quad(walnut,at(tip,-1,-1),at(tip,1,-1),at(tip,1,1),at(tip,-1,1))
  }
  rod(iron,brass,p(-.047,.344,.541),p(.047,.344,.541),.014,8)
  const f=along(stool.point(0,0),stool.point(0,-1))
  const y=floor+seam.y
  strap(hide,chestnut,f,[[.207,y-.024,-.002],[.285,y-.019,-.002],[.489,y-.019,-.002],
    [.572,y-.033,-.003],[.624,y-.094,-.004],[.64,y-.197,-.002],[.638,y-.413,.018]],.076)
  for(const s of sides){
    buckle(iron,f,.64,y-.339,.007+s*.011,.091,.057,s)
    for(let i=1;i<=9;i++){
      const z=seam.z+.012*i
      rod(hide,thread,p(.004*s,seam.y-.002,z),p(.004*s,seam.y+.001,z+.008),.0017,4)
    }
  }
}
