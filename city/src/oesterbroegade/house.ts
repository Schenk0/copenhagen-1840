import type {Group} from 'three'
import {along} from '../geometry'
import {sides,Work} from '../mason'
import {pierced} from '../palace/masonry'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {front,innFront} from './fronts'
import {alley,centre,inn,worker} from './plan'
import {showroom} from './showroom'
import {castRoom,workshop} from './workshop'

function tavern({body,trim}:YardWork){
  const oak=0x875536,lead=0x52483d,ochre=0xc6a06b,f=alley
  const p=body.get('whitewash')
  p.box(ochre,f,2.214,1.739,-2.62,3.717,3.213,.145)
  p.box(0xdac6a0,f,2.191,3.334,-1.426,3.791,.142,2.31)
  p.box(ochre,f,.398,1.738,-1.452,.138,3.331,2.321)
  p.box(ochre,f,3.967,1.738,-1.452,.157,3.331,2.321)
  const reverse=along(f.point(4.012,-.31),f.point(0,-.31))
  pierced(p,reverse,3.904,0xe3c78d,3.331,[1.124,3.019].map(x=>({x:4.012-x,y:.849,h:1.812,w:1.264})),.21)
  body.wood.box(0x5d4332,f,2.16,.228,-1.449,3.481,.078,2.351)
  body.wood.box(oak,f,2.187,.676,-.643,3.426,.819,.51)
  for(const z of [.348,1.067])trim.wood.box(lead,f,2.187,z,-.661,3.462,.061,.551)
  for(const y of [1.01,1.553,2.162]){
    body.wood.box(oak,f,2.758,y,-2.341,2.187,.079,.399)
    for(let i=0;i<6;i++){
      const x=1.873+i*.349,h=.243+.127*Math.sin(x*11)
      turnings(trim.iron,i%2?0x395a41:0x735127,f,x,-2.298,
        [[y,.081],[y+h*.612,.082],[y+h*.77,.031],[y+h,.025],[y+h+.012,0]],8)
    }
  }
  for(const x of [1.152,2.721,3.293]){
    turnings(trim.get('whitewash'),x<3?0xa66637:0xebd2a4,f,x,-.581,
      [[1.098,.089],[1.172,.106],[1.318,.086],[1.371,.077],[1.377,.053],[1.269,.043],[1.244,0]],10)
    for(const s of sides)trim.iron.post(lead,f.point(x,-.581),1.227+s*.077,1.239+s*.077,.105,.105,9)
  }
}

export function house(parent:Group){
  const craft=()=>({body:new Work(),trim:new Work()})
  const main=craft(),inner=craft()
  front(main)
  showroom(inner)
  main.body.finish(parent,'Østergade No. 13',centre,226)
  main.trim.finish(parent,'Ved Porten',centre,54)
  inner.body.finish(parent,'Madame Antonetti',centre,48)
  inner.trim.finish(parent,'Harting og Antonetti',centre,29)

  const side=craft(),little=craft()
  innFront(side)
  workshop(side)
  tavern(little)
  castRoom(little)
  side.body.finish(parent,'Lille Kongensgade No. 67',inn,201)
  side.trim.finish(parent,'Værtshuusets Gaard',inn,63)
  little.body.finish(parent,'Gipsværkstedet',worker,53)
  little.trim.finish(parent,'Kobberkedlen',worker,38)
}
