import type {Frame} from './geometry'
import {onDuty} from './holmen/yard/exterior'
import {rod} from './moulding'
import {rectangle} from './placement'
import type {YardWork} from './wing'
import {prop} from './world'

// The working face meets the existing smith animation at 82 cm.
export function workingAnvil({body,trim}:YardWork,f:Frame,role:'forge'|'armourer'='forge'){
  const iron=0x594e42,oak=0x795b3f
  const a=f.point(0,0)
  body.wood.post(oak,a,.007,.596,.307,.243,11)
  for(const h of [.112,.417])trim.iron.post(iron,a,h,h+.047,.31-h*.095,.305-h*.095,11)
  body.iron.box(iron,f,0,.612,0,.322,.082,.468)
  body.iron.box(iron,f,0,.721,0,.138,.152,.338)
  body.iron.box(0x826d59,f,0,.789,0,.238,.076,.519)
  rod(trim.iron,iron,f.pos(0,.788,.199),f.pos(0,.788,.417),.044)
  prop(rectangle(f,0,.046,.612,.704))
  onDuty(f.point(.654,0),a,1,role)
}
