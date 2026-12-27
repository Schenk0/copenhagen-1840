import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {along,Batch,dist,random} from '../geometry'
import {sides,Work} from '../mason'
import {paint} from '../materials'
import {print} from '../prints'
import {house} from './house'
import {inside} from './inside'
import {axis,centre,continuation,entry,lane,point} from './plan'

// From the Østergade gutter through the vault and on to the next
// stretch of Peder Madsens Gang. Leave both sides available to feet.
function drain(work:Work){
  const rng=random(7139)
  const path=[point(lane.x+.112,-1.236),...continuation]
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],f=along(a,b),w=dist(a,b)
    work.get('water').quad(0xffffff,f.pos(0,.015,-.1),f.pos(0,.015,.1),
      f.pos(w,.015,.1),f.pos(w,.015,-.1),w,.995)
    for(const s of sides){
      let u=0
      while(u<w){
        const v=w-u<1.098?w:u+.426+rng()*.496
        const c=[0x756951,0x635e52,0x93806a,0x807467][Math.floor(rng()*4)]
        work.stone.box(c,f,(u+v)*.5,.011,.133*s,v-u-.008,.044+rng()*.009,.075)
        u=v
      }
    }
  }
}

export function buildSvane(parent:Group){
  house(parent)
  const exterior=new Work()
  drain(exterior)
  const map=paint(1024,256,g=>{
    g.fillStyle='#153229'
    g.fillRect(0,0,1024,256)
    g.lineWidth=4
    g.fillStyle=g.strokeStyle='#eed398'
    g.textAlign='center'
    g.textBaseline='middle'
    g.strokeRect(7,7,806,150)
    g.strokeRect(833,8,183,149)
    g.font='110px Maguntia, Georgia, serif'
    g.fillText('Svane-Apotheket',410,88,745)
    g.font='bold 128px Georgia, serif'
    g.fillText('71',925,92,155)
  })
  const sheet=new Batch()
  print(sheet,axis,entry.x,3.772,.314,3.085,.341,[0,0,.802,.641])
  print(sheet,axis,4.742,1.701,.098,.313,.241,[.805,0,1,.641])
  sheet.mesh(exterior.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.718}),false)
  exterior.finish(parent,'Svane-Apotheket 71',centre,61)
  const contents=new Work()
  inside(contents)
  contents.finish(parent,'Ved Recepturen',centre,24)
}
