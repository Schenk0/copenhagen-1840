import type {Group} from 'three'
import {resident} from '../crowd'
import map from '../../assets/kongens/1839.webp'
import {Batch} from '../geometry'
import {print,printMesh} from '../prints'
import {Work,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {wahl} from '../shopfront'
import {buildBindery,finishingRack} from './bench'
import {calfskin,shelvesOfBooks} from './bindings'
import {displays} from './paper'
import {counter,reading} from './plan'
import {bookRoom,left} from './room'

const {f,pt,floor}=wahl
const put=dress(f)
const face=Math.atan2(f.dz,-f.dx)

function librarySteps({wood,iron}:Work){
  const at=(s:number,h:number)=>f.pos(10.301+s*.252,floor+h,-6.973-h*.357)
  for(const s of sides){
    rod(wood,0xb87e43,at(s,0),at(s,2.911),.036,8)
    rod(iron,0x71412d,at(s,0),at(s,.113),.041,8)
  }
  for(let i=0;i<9;i++){
    const h=.231+i*.293
    wood.box(0xc69158,f,10.301,floor+h,-6.973-h*.357,.572,.037,.103)
  }
}

function planOfCopenhagen(body:Work){
  const chart=new Batch(),w=1.664,h=w*1538/1864
  const x=2.124,y=floor+2.149
  print(chart,left,x,y,.059,w,h,[.031,.029,.97,.971],.568,0xeee7d3)
  printMesh(body,chart,map)
  for(const s of sides){
    const t=y+h*.5*s
    rod(body.wood,0x583524,left.pos(x-w*.5-.071,t,.064),left.pos(x+w*.5+.071,t,.064),.023,10)
    rod(body.iron,0x695744,left.pos(x+s*.676,y+h*.5+.01,.06),left.pos(x,y+h*.5+.326,.036),.005)
  }
}

function customers(){
  const {y,n}=counter
  put('ledger',6.414,y,n-.063,0,1.114)
  put('inkstand',6.889,y,n-.147,Math.PI)
  put('bell',5.786,y,n+.213)
  put('books',7.482,y,n+.114,-.328,.882)
  put('calf',8.974,y,n-.042,.117)
  put('stool',5.226,floor,-7.062,-.46)
  put('volumes',2.99,floor,-7.963,.277)
  put('books',3.04,floor,-7.695,-.206,.982)
  put('stationery',5.913,y,n-.131,-.24,.971)
  put('inkstand',9.021,reading.y,-2.262,.261)
  put('quill',9.069,reading.y+.064,-2.249,2.821,1,0,-.491)
  put('stool',11.272,floor,-1.543,-.412)
  resident(pt(6.414,n-.578),face,4,'bookkeeper',floor)
  resident(pt(7.502,n+.833),face+Math.PI-.513,7,'talk',floor)
  resident(pt(11.124,-2.198),face+1.228,11,'browse',floor)
}

export function buildBookshop(parent:Group){
  bookRoom(parent)
  const stock=new Work(),backs=new Batch()
  shelvesOfBooks(stock,backs)
  displays(stock,backs)
  finishingRack(stock,backs)
  backs.mesh(stock.group,calfskin())
  librarySteps(stock)
  planOfCopenhagen(stock)
  customers()
  stock.finish(parent,'Bøger og Hefter',wahl.centre,28)
  return buildBindery(parent)
}
