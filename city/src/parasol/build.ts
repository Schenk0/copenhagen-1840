import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import naples from '../../assets/nyhavn/KMS3363.jpg'
import {resident} from '../crowd'
import {along,Batch} from '../geometry'
import {Work} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {pictureFrame,print,printMesh} from '../prints'
import {desk,fittings} from './furniture'
import {house,number,trade} from './house'
import {axis,centre,floor,front,point,room,street,width} from './plan'
import {byTheWindow} from './window'

function smith(parent:Group){
  const signs=new Work()
  const map=paint(768,128,g=>{
    g.fillStyle='#20362f'
    g.fillRect(0,0,768,128)
    g.lineWidth=3
    g.fillStyle=g.strokeStyle='#efd390'
    g.strokeRect(7,7,533,114)
    g.strokeRect(558,7,203,114)
    g.textBaseline='middle'
    g.textAlign='center'
    g.font='bold 77px Georgia, serif'
    g.fillText('KLEINSMED',273,69,492)
    g.font='bold 98px Georgia, serif'
    g.fillText('101',662,71,178)
  })
  const b=new Batch()
  print(b,street,trade.x,trade.y,.12,trade.w-.036,trade.h-.034,[0,0,.714,1])
  print(b,street,number.x,number.y,.106,.318,.218,[.719,0,1,1])
  b.mesh(signs.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.677}),false)
  const show=dress(street)
  show('keySign',width*.5,floor-.14,.131)
  show('sorrel',width*.773,.004,.094,-.126,.641)
  signs.finish(parent,'Kleinsmed',front(2,0),37)
}

function musicCorner(work:Work){
  const f=along(point(0,room.back),point(1,room.back))
  const x=1.463,y=floor+1.794,w=1.143,h=w*.616
  const mount=pictureFrame(work,f,x,y,0,w,h,.064)
  const picture=new Batch()
  print(picture,f,x,y,mount,w,h)
  printMesh(work,picture,naples)
  for(const s of [-1,1]){
    rod(work.iron,0x714b25,f.pos(x+s*.517,y+h*.5+.011,.024),f.pos(x,y+h*.5+.283,.013),.004,4)
  }
  const put=dress(axis)
  put('books',.916,floor+.871,-5.539,.121,.867)
  put('stool',1.479,floor,-4.732,.064)
  put('empireChair',.833,floor,-3.034,-1.654,.991)
}

function residentAtWork(){
  const put=dress(axis)
  const {x,y,d}=desk
  put('ledger',x,y,-d,0,1.114)
  put('inkstand',x+.473,y,-d-.081,Math.PI)
  put('stationery',x-.477,y,-d,-.072)
  put('decanter',5.942,floor+.792,-3.597,-.223,.918)
  put('coffeeCup',5.717,floor+.792,-3.743,.831)
  resident(point(x,d+.515),Math.atan2(axis.dz,-axis.dx),24,'write',floor)
}

export function buildParasol(parent:Group){
  house(parent)
  smith(parent)
  const work=new Work()
  byTheWindow(work)
  fittings(work)
  musicCorner(work)
  residentAtWork()
  work.finish(parent,'Ved Torvevinduet',centre,18)
}
