import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {Batch} from '../geometry'
import {Work} from '../mason'
import {paint} from '../materials'
import {print} from '../prints'
import {notice} from '../shop'
import {house} from './house'
import {axis,centre,entry,gate,key,width} from './plan'
import {stitching} from './stitch'
import {board,number} from './street'

function lettering(work:Work){
  const map=paint(2048,192,g=>{
    g.fillStyle='#203b36'
    g.fillRect(0,0,2048,192)
    const gold=g.createLinearGradient(0,28,0,166)
    gold.addColorStop(0,'#e1ac55')
    gold.addColorStop(.42,'#ffe5a0')
    gold.addColorStop(1,'#c38b37')
    g.fillStyle=g.strokeStyle=gold
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [x,w] of [[0,1760],[1760,288]]){
      g.lineWidth=5
      g.strokeRect(x+8,8,w-16,176)
      g.lineWidth=2
      g.strokeRect(x+17,17,w-34,158)
    }
    g.font='bold 118px Georgia, serif'
    g.fillText('P. C. DINESEN, SADELMAGER.',880,104,1669)
    g.font='bold 151px Georgia, serif'
    g.fillText('145',1904,107,225)
  },9)
  const sheet=new Batch()
  const cut=1760/2048
  print(sheet,axis,board.x,board.y,.114,board.w-.038,board.h-.038,[0,0,cut,1])
  print(sheet,axis,number.x,number.y,.114,number.w-.038,number.h-.038,[cut,0,1,1])
  sheet.mesh(work.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.707}),false)
}

export function buildSadel(parent:Group){
  house(parent)
  const work=new Work()
  work.drain(axis,width,entry.x,1452)
  for(let i=-4;i<=4;i++)work.wood.box(i%2?0x81694f:0x736047,axis,gate.x+i*.184,.083,1.391,.177,.042,.823)
  lettering(work)
  notice(work.group,key,work.wood,work.iron)
  work.finish(parent,'P. C. Dinesen, Sadelmager',centre,51)
  return stitching(parent)
}
