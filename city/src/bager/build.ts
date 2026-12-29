import {fittings} from './walls'
import {bench} from './knead'
import type {Group} from 'three'
import {Work} from '../mason'
import {dress} from '../models'
import {resident} from '../crowd'
import {random} from '../geometry'
import {rod} from '../moulding'
import {faber} from '../shopfront'
import {turnings} from '../trinity/carving'
import {bread,finishBread} from './bread'
import {counter,rack,windowShelf} from './plan'
import {bakeryRoom,displayHeight,shelves} from './shop'

const {f,pt,floor}=faber
const put=dress(f)
const oak=0xb78452,walnut=0x613e28

function fillShelves(work:Work){
  const rng=random(24712)
  let seed=762
  const loaf=(kind:Parameters<typeof bread>[2],u:number,y:number,n:number,size=1,angle=0)=>
    bread(work,f,kind,u,y,n,seed++,angle+(rng()-.5)*.212,size*(.972+rng()*.046))
  // Suspend each kringle by the crossing of its two loops. One rail
  // is seen against daylight, the other against the painted cupboard.
  function rail(u:number,y:number,n:number,spacing:number){
    const brass=0xe0ab51
    const width=spacing+.223
    rod(work.iron,brass,f.pos(u-width,y,n),f.pos(u+width,y,n),.011,8)
    for(const i of [-1,0,1]){
      const x=u+spacing*i,size=i?1.83:2.314
      const centre=y-.244+.066*i*i
      const peg=f.pos(x,centre+.007*size,n+.011*size)
      rod(work.iron,brass,f.pos(x,y,n),peg,.007)
      rod(work.iron,brass,peg,f.pos(x,centre+.007*size,n+.064),.008)
      bread(work,f,'hanging',x,centre,n,seed++,.084*i,size)
    }
  }
  const [first,second]=windowShelf
  const sill=displayHeight,upper=sill+.442
  rail(first,2.737,-.087,.411)
  for(const s of [-1,1]){
    const x=first+s*.629
    rod(work.iron,0x765034,f.pos(x,2.737,-.087),f.pos(x+s*.069,2.737,-.17),.014)
    work.wood.box(walnut,f,second+s*.658,(sill+upper)/2,-.311,.056,upper-sill,.066)
  }
  loaf('round',first-.391,sill,.077,1.103,.421)
  loaf('round',first-.123,sill,.089,.924,-.349)
  loaf('wheat',first+.276,sill,.107,1.031,.127)
  loaf('wheat',first+.251,sill,-.053,1.122,-.136)
  loaf('rye',first-.273,sill,-.233,1.204)
  loaf('sifted',first+.279,sill,-.269,1.096)
  for(const i of [-1,0,1]){
    const u=second+i*.419
    loaf('rye',u,sill,.085,.91,.066*i)
    loaf('sifted',u,sill,-.214,1.062,i*.195)
    loaf(i===-1?'sifted':'round',u,upper,.091,i?.914:1.168,.372*i)
  }
  loaf('wheat',second-.266,upper,-.189,1.194)
  loaf('wheat',second+.287,upper,-.231,1.145,.24)

  const {low,middle,high,top:upperShelf}=shelves
  const back=rack.front-.139
  rail(6.066,upperShelf-.107,back,.45)
  for(const x of [5.401,6.731])
    rod(work.iron,0x705238,f.pos(x,upperShelf-.107,back),f.pos(x,upperShelf-.033,back),.012)
  put('wicker',5.853,upperShelf,back,.06,.837)
  put('basket',6.435,upperShelf,back,-.066,.963)
  put('pitcher',7.243,upperShelf,back,.237,1.198)
  put('bowl',7.696,upperShelf,back,.03,.888)
  put('ewer',8.129,upperShelf,back,.32,1.129)
  loaf('wheat',5.766,middle,back,1.225,-.13)
  loaf('round',6.312,middle,back,1.039,.318)
  loaf('round',6.597,middle,back,.916,-.659)
  put('basket',5.712,low,back,.04,1.134)
  loaf('rye',6.324,low,back,1.193,.025)
  // The rye cools in pairs. A second tier rests across their shoulders.
  for(const [u,size] of [[7.223,.971],[7.704,1.111],[8.216,1.083]]){
    loaf('rye',u,low,back,size)
  }
  loaf('rye',7.498,low+.126,back,.991)
  loaf('rye',7.979,low+.133,back,.932)
  for(const [u,angle] of [[7.118,1.25],[7.336,1.334],[7.547,1.417]]){
    loaf('sifted',u,middle,back,.919,angle)
  }
  loaf('wheat',8.123,middle,back,1.238,-.131)
  loaf('round',7.179,high,back,1.214,.437)
  loaf('round',7.502,high,back,1.076,-.217)
  put('wicker',8.112,high,back,.017,.922)

  // A board of bread on its way from the bakehouse.
  put('board',3.971,low,back-.168,.283,1.647)
  loaf('sifted',3.821,low+.067,back-.194,1.072,.421)
  loaf('round',4.153,low+.067,back-.127,1.029,-.241)

  const {n,top}=counter
  put('balance',4.759,top,n-.004,-.043,.949)
  loaf('roll',5.043,top+.085,n+.024,1.329,.387)
  const pan=top+.105
  turnings(work.iron,0xd1a357,f,4.478,n+.048,[
    [pan,.038],[pan+.004,.042],[pan+.051,.036],[pan+.059,.014],
    [pan+.071,.013],[pan+.074,.019],[pan+.082,.017],[pan+.084,0]],12)
  put('ledger',3.785,top,n,-.328,.97)
  put('ink',3.466,top,n-.201,.131,.931)
  loaf('kringle',4.167,top,n+.214,1.732,-.482)
  put('board',5.784,top,n,-.219,1.709)
  bread(work,f,'half',5.851,top+.071,n-.014,833,-.342,1.106)
  bread(work,f,'slice',5.693,top+.071,n+.043,833,-.446,1.106)
  put('knife',5.662,top,n+.296,-.192,1.469)
  loaf('round',6.535,top+.007,n+.07,1.213,.311)
  loaf('sifted',6.911,top+.007,n-.137,1.065)
  loaf('kringle',6.858,top+.007,n+.163,1.47,.412)
  loaf('roll',7.056,top+.007,n+.096,1.267,-.137)
  put('basket',7.648,top,n,-.237,1.391)
  for(let i=0;i<6;i++)loaf('roll',7.648+.151*Math.cos(i*1.047),top+.099,n+.107*Math.sin(i*1.047),1.196,i*.762)
  for(let i=0;i<3;i++)loaf('roll',7.648+.079*Math.cos(i*2.094),top+.167,n+.071*Math.sin(i*2.094),1.184,i+.293)
  loaf('wheat',8.293,top,n+.129,1.238,.197)
  loaf('wheat',8.263,top,n-.109,1.127,-.288)

  for(let j=0;j<2;j++)for(let i=0;i<3;i++)
    loaf('dough',6.652+.257*i,floor+bench.table+.005,-7.433-.209*j,.973,-.086)
  finishBread(work)
}

function workroom(work:Work){
  const {wood}=work
  const top=floor+bench.table
  wood.box(oak,f,6.239,top-.041,-7.664,4.817,.082,.942)
  for(const x of [3.927,6.456,8.52])for(const n of [-7.293,-8.015]){
    wood.box(walnut,f,x,floor+.391,n,.129,.842,.133)
  }
  wood.box(walnut,f,6.239,top-.117,-7.24,4.793,.113,.083)
  put('sack',.41,floor,-3.62,.34,1.267)
  put('bundle',.482,floor,-3.094,.623,1.046)
  put('sack',.413,floor,-2.681,.215,1.03)
  put('stool',.518,floor,-2.093,.326)
  put('pail',.645,floor,-6.69,.176)
  put('pot',3.091,floor,-6.703,.553)
  put('sack',4.299,floor,-7.527,.043,1.262)
  put('basket',7.682,top,-7.483,.223,1.241)
  put('ewer',8.14,top,-7.811,.071)
  put('bowl',5.02,top,-7.624,-.214,1.748)
  put('board',bench.u,top,bench.n-bench.depth,0,1.881)
  put('pitcher',4.299,top,-7.448,.691,1.327)
  put('broom',8.627,floor,-5.911,.42,1.024,-.181,.072)
  put('sack',8.356,floor,-6.214,.424,.924)
  put('sack',8.492,floor,-6.711,-.846,1.34)
  put('tub',8.332,floor,-5.55,.032)
  put('broom',8.694,floor,-1.23,1.58,1.031,.137)
  put('stool',8.535,floor,-2.429,-.643)
  put('wicker',8.534,floor+.439,-2.427,.059,.91)
}

export function buildBakery(group:Group){
  bakeryRoom(group)
  const goods=new Work()
  workroom(goods)
  fittings(goods)
  fillShelves(goods)
  goods.finish(group,'Friskbagt brød',faber.centre,28)
  const face=Math.atan2(f.dz,-f.dx)
  resident(pt(5.346,-4.034),face-.153,6,'talk',floor)
  resident(pt(6.883,-2.313),face+3.353,11,'browse',floor)
  resident(pt(bench.u,bench.n),face+Math.PI,1,'knead',floor)
}
