import * as T from 'three'
import view from '../../research/views/1749-Ulfeldts.jpg'
import {Batch,frame} from './geometry'
import {Work} from './mason'
import {rod} from './moulding'
import {pictureFrame,print,printMesh} from './prints'
import {metal,timber} from './siding'

// The dealer has a small copy. The viewer shows the complete museum
// photograph with its original mount and credit.
export function framedView(root:T.Group){
  const b=new Work(),face=frame([0,0],-1,0),sheet=new Batch()
  const w=.434,h=.312
  const gilt=pictureFrame(b,face,0,0,-.013,w,h,.036)
  print(sheet,face,0,0,gilt,w,h,[.052,.08,.946,.928])
  printMesh(b,sheet,view).userData.actor=true
  b.wood.box(0x58402b,face,0,0,-.017,.497,.376,.008)
  for(const s of [-1,1]){
    for(const x of [-.141,.089]){
      b.iron.box(0x4c3a27,face,x,.169*s,-.021,.009,.031,.002)
    }
    rod(b.iron,0x765633,face.pos(s*.194,.058,-.023),face.pos(0,.122,-.031),.002,6)
    b.iron.box(0x735033,face,s*.194,.058,-.023,.014,.017,.007)
  }
  b.wood.mesh(b.group,timber)!.layers.enable(1)
  b.iron.mesh(b.group,metal)!.layers.enable(1)
  root.add(b.group)
  return b.group
}
