import type {Group} from 'three'
import poster from '../../assets/kongens/juni.webp'
import wreck from '../../assets/nyhavn/KMS216.jpg'
import {resident} from '../crowd'
import {Batch} from '../geometry'
import {Work,sides} from '../mason'
import {dimensions,dress} from '../models'
import {raised,rod} from '../moulding'
import {print,printMesh} from '../prints'
import {vaertshuus} from '../shopfront'
import {sphere} from '../trinity/carving'
import {candleBrackets,dishes} from './dishes'
import {kettle} from './hearth'
import {linen} from './linen'
import {bar,table} from './plan'
import {cabinet,opposite,side,tavernRoom} from './room'
import {change,clayPipe,plate,tankard} from './vessels'

const {f,pt,floor,depth}=vaertshuus
const put=dress(f)
const oak=0xa57346,brass=0xe6b057,iron=0x443832
const face=Math.atan2(f.dz,-f.dx)

function windowTable(b:Work){
  const {top:y,n,seat}=table
  tankard(b,3.221,y,-1.621,-2.636)
  clayPipe(b,y)
  plate(b,1.997,y+.006,-1.809,.199)
  put('rye',1.997,y+.019,-1.809,.613,.862)
  put('knife',2.336,y+.007,-1.872,1.147)
  put('pitcher',2.789,y,-1.563,.284,1.128)
  put('board',1.487,y,-1.711,.235,.948)
  put('cheese',1.416,y+.039,-1.691,.043,.727)
  resident(pt(1.471,n-seat),face-.291,4,'sip',floor)
  resident(pt(2.407,n+seat),face+Math.PI-.304,15,'listen',floor)

  // A second copy of this morning's theatre bill by the window.
  const sheet=new Batch(),x=1.799,h=floor+1.765
  raised(b.wood,0x70462c,side,x,h,.008,.764,1.099,.054,.021)
  print(sheet,side,x,h,.073,.642,.963,[0,0,1,1],.461,0xfdeac3)
  printMesh(b,sheet,poster)
  for(const s of sides)b.iron.box(brass,side,x+s*.274,h+.443,.088,.016,.016,.016)
}

function seascape(b:Work){
  const u=depth-6.904,y=floor+1.828,w=1.149,h=w*860/1024,p=opposite.pos
  for(const s of sides)rod(b.iron,iron,p(u+s*.487,y+.436,.038),p(u,y+.727,.029),.005)
  sphere(b.iron,brass,opposite,u,y+.729,.028,.019)
  const sheet=new Batch()
  raised(b.wood,0x522f20,opposite,u,y,.009,w+.212,h+.212,.071,.016)
  raised(b.wood,0x875332,opposite,u,y,.08,w+.168,h+.168,.013,.011)
  raised(b.iron,0xd3a866,opposite,u,y,.09,w+.093,h+.093,.019,.012)
  raised(b.wood,0x3c2b21,opposite,u,y,.108,w+.036,h+.036,.013,.007)
  print(sheet,opposite,u,y,.124,w,h)
  printMesh(b,sheet,wreck)
}

function byTheDoor(b:Work){
  const hang=dress(opposite)
  const u=depth-1.685,y=floor+1.885
  b.wood.box(0x754529,opposite,u,y,.048,1.713,.135,.074)
  for(let i=-3;i<=3;i++){
    const x=u+i*.235
    rod(b.wood,oak,opposite.pos(x,y-.013,.066),opposite.pos(x,y+.051,.232),.017,8)
    // The oilskin's origin is at the loop, the shawl's at its lower hem.
    if(i===2)hang('oilskin',x,y-.016,.126,Math.PI,.92)
    if(i===-2)hang('shawl',x,y+.052-dimensions.shawl[1],.16,-.034,1,0,0,0x95afb2)
  }
  hang('standur',depth-3.171,floor,.265)
  candleBrackets(b)
  hang('sconce',depth-4.439,floor+1.716,.125)
  hang('sconce',depth-5.377,floor+1.716,.125)
  seascape(b)
}

function dresser(b:Work){
  const {top:h}=cabinet
  for(const x of [3.234,3.953]){
    const y=h+.534,z=-7.946,tap=y-.14
    put('cask',x,y,z,0,[.688,.625,.688],Math.PI/2)
    rod(b.iron,brass,f.pos(x,tap,z-.055),f.pos(x,tap,z+.119),.022,8)
    rod(b.iron,brass,f.pos(x,tap+.013,z+.11),f.pos(x,tap-.073,z+.116),.014,8)
    rod(b.iron,brass,f.pos(x,tap,z+.068),f.pos(x,tap+.093,z+.068),.012,8)
    rod(b.iron,brass,f.pos(x-.059,tap+.091,z+.068),f.pos(x+.059,tap+.091,z+.068),.013,8)
    for(const s of sides)sphere(b.iron,brass,f,x+s*.06,tap+.091,z+.068,.018)
  }
  dishes(b)
  put('saucers',3.895,h+.931,-8.316,-.395,1.065)
  put('ewer',4.175,h+.931,-8.26,.517,.947)
  const shelf=h+.432
  put('pitcher',4.653,shelf,-8.163,.215,1.263)
  put('ewer',4.968,shelf,-8.227,-.634,.933)
  put('saucers',5.235,shelf,-8.193,.25)
  put('coffeeCup',5.237,shelf+.077,-8.173,.312,1.116)
  for(const [x,z,k] of [[5.528,-8.285,.896],[5.665,-8.261,1.1],[5.787,-8.294,.915],[5.588,-8.146,.84]]){
    put('flagon',x,shelf,z,0,k)
  }
  put('ewer',4.641,h,-8.191,.335,1.201)
  put('bowl',5.166,h,-8.197,.366,1.034)
  put('decanter',5.647,h,-8.134,.379,.916)
  put('wicker',3.423,h+1.558,-8.297,-.093,.863)
  put('ewer',4.087,h+1.558,-8.246,-.249,1.164)
  put('pot',5.344,h+1.558,-8.286,-.056,.863)
}

function accounts(b:Work){
  // The hand and nib in ledger.ts use a fixed writing height and reach.
  const {top:y,n}=bar,x=3.817
  put('ledger',x,y,n-.063,0,1.114)
  put('inkstand',x+.473,y,n-.144,Math.PI)
  resident(pt(x,n-.578),face,1,'write',floor)
  put('bell',3.182,y,n+.24)
  put('flagon',3.061,y,n-.151,1.789,1.122)
  put('flagon',3.242,y,n-.204,1.934,.955)
  change(b,4.432,y,n+.174)
  tankard(b,4.798,y,n+.113,-.277,.959)
  put('ewer',5.195,y,n-.091,.745,1.184)
  plate(b,5.602,y,n+.133,.207)
  put('coffeeCup',5.566,y+.011,n+.127,-.177)
  const [a,z]=pt(5.193,-5.072),[c,d]=pt(x,n-.578)
  resident([a,z],Math.atan2(c-a,d-z),2,'talk',floor)
}

export function buildTavern(group:Group){
  tavernRoom(group)
  const fittings=new Work()
  windowTable(fittings)
  linen(fittings)
  byTheDoor(fittings)
  kettle(fittings)
  dresser(fittings)
  accounts(fittings)
  fittings.finish(group,'Krus og Kander',vaertshuus.centre,25)
}
