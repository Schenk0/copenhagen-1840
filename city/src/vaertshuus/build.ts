import type {Group} from 'three'
import poster from '../../assets/kongens/juni.webp'
import {resident} from '../crowd'
import {Batch} from '../geometry'
import {Work,sides} from '../mason'
import {dimensions,dress} from '../models'
import {raised,rod} from '../moulding'
import {print,printMesh} from '../prints'
import {vaertshuus} from '../shopfront'
import {turnings} from '../trinity/carving'
import {bar,table,hearth} from './plan'
import {cabinet,opposite,side,tavernRoom} from './room'
import {clayPipe,plate,tankard} from './vessels'

const {f,pt,floor,depth}=vaertshuus
const put=dress(f)
const oak=0xa57346,brass=0xe6b057,iron=0x443832
const face=Math.atan2(f.dz,-f.dx)

function windowTable(b:Work){
  const {top:y,n,seat}=table
  tankard(b,3.221,y,-1.621,-2.636)
  tankard(b,1.103,y,-2.034,.857,.87)
  clayPipe(b)
  plate(b,1.979,y,-1.804,.199)
  put('rye',1.979,y+.016,-1.804,.613,.862)
  put('knife',2.336,y,-1.872,1.328)
  put('pitcher',2.789,y,-1.563,.284,1.128)
  put('board',1.487,y,-1.711,.235,.948)
  put('cheese',1.416,y+.039,-1.691,.043,.727)
  // The seated market pose reaches forward with the empty hand.
  resident(pt(1.471,n-seat),face-.291,4,'sell',floor)
  resident(pt(2.407,n+seat),face+Math.PI-.304,15,'sell',floor)

  // A second copy of this morning's theatre bill by the window.
  const sheet=new Batch(),x=1.799,h=floor+1.765
  raised(b.wood,0x70462c,side,x,h,.008,.764,1.099,.054,.021)
  print(sheet,side,x,h,.073,.642,.963,[0,0,1,1],.461,0xfdeac3)
  printMesh(b,sheet,poster)
  for(const s of sides)b.iron.box(brass,side,x+s*.274,h+.443,.088,.016,.016,.016)
}

function byTheDoor(b:Work){
  const hang=dress(opposite)
  const u=depth-1.685,y=floor+1.885
  b.wood.box(0x754529,opposite,u,y,.048,1.713,.135,.074)
  for(let i=-3;i<=3;i++){
    const x=u+i*.235
    rod(b.wood,oak,opposite.pos(x,y-.013,.066),opposite.pos(x,y+.051,.232),.017,8)
    if(i===2)hang('oilskin',x,y+.039-dimensions.oilskin[1],.199)
    if(i===-2)hang('shawl',x,y+.052-dimensions.shawl[1],.16,-.034,1,0,0,0x95afb2)
  }
  hang('standur',depth-3.171,floor,.265)
  hang('sconce',depth-4.439,floor+1.716,.125)
  hang('sconce',depth-5.377,floor+1.716,.125)
}

function kettle(b:Work){
  const {x}=hearth,{iron:metal}=b
  const p=side.pos,copper=0xc67b39,y=floor+.393,n=.595
  // The pot hangs above a cold hearth, with split kindling at the side.
  turnings(metal,copper,side,x,n,[[y,0],[y,.156],[y+.044,.201],[y+.151,.239],
    [y+.292,.211],[y+.325,.244],[y+.348,.244],[y+.348,.229],[y+.304,.201],[y+.164,.23]],18)
  b.get('honed').post(0x352c20,side.point(x,n),y+.126,y+.197,.201,.223,16)
  const bail=(i:number)=>p(x+.222*Math.cos(i*Math.PI/12),y+.288+.302*Math.sin(i*Math.PI/12),n)
  for(let i=0;i<12;i++)rod(metal,iron,bail(i),bail(i+1),.01)
  rod(metal,iron,p(x,y+.572,n),p(x,floor+1.48,n),.014)
  for(const s of sides)rod(metal,brass,p(x+s*.186,y+.294,n),p(x+s*.244,y+.294,n),.026)
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
    const u=x-.651+.119*i+.064*j,h=floor+.151+.095*j
    rod(b.wood,i%2?oak:0x684128,p(u,h,.291),p(u+.019,h,.776),.067,6)
    b.wood.quad(0xd0a66c,p(u-.027,h-.05,.778),p(u-.027,h+.049,.778),
      p(u+.066,h+.049,.778),p(u+.066,h-.05,.778))
  }
  const mantel=dress(side)
  mantel('pitcher',x-.778,floor+1.857,.93,Math.PI/2,.785)
  mantel('candles',x-.435,floor+1.857,.937,.439,.82)
  mantel('bowl',x+.621,floor+1.857,.929,.373,.724)
  put('pail',.71,floor,-7.244,.335)
  put('cask',.715,floor,-7.944,.127,.887)
  put('broom',.586,floor,-6.811,-1.616,1,-.143)
}

function dresser(b:Work){
  const {top:h}=cabinet
  for(const x of [3.234,3.953]){
    const y=h+.534,z=-7.946,tap=y-.14
    put('cask',x,y,z,0,.688,Math.PI/2)
    rod(b.iron,brass,f.pos(x,tap,z-.055),f.pos(x,tap,z+.119),.022,8)
    rod(b.iron,brass,f.pos(x,tap+.013,z+.11),f.pos(x,tap-.073,z+.116),.014,8)
    rod(b.iron,brass,f.pos(x,tap,z+.068),f.pos(x,tap+.093,z+.068),.012,8)
    rod(b.iron,brass,f.pos(x-.059,tap+.091,z+.068),f.pos(x+.059,tap+.091,z+.068),.013,8)
  }
  for(const [i,x] of [4.614,4.817,5.104,5.375,5.582,5.76].entries()){
    put('flagon',x,h+.931,-8.179,i*.769,.964+(i%3)*.06)
    if(i===2)put('saucers',x,h+.432,-8.243)
    else put('flagon',x,h+.432,-8.281,i*.472,.759+(i%2)*.261)
  }
  put('ewer',4.641,h,-8.191,.335,1.201)
  put('bowl',5.166,h,-8.197,.366,1.034)
  put('decanter',5.647,h,-8.134,.379,.916)
  put('basket',3.423,h+1.558,-8.297,-.093,.754)
  put('ewer',4.386,h+1.558,-8.246,-.249,1.164)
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
  byTheDoor(fittings)
  kettle(fittings)
  dresser(fittings)
  accounts(fittings)
  fittings.finish(group,'Krus og Kander',vaertshuus.centre,25)
}
