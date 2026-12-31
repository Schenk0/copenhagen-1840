import type {Group} from 'three'
import {barrow} from '../carts'
import {merchandise,shadeCounters} from '../display'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import {Batch,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth,marketCovers} from '../marketCloth'
import {roof} from '../marketRoof'
import {ox,stallSigns} from '../marketSigns'
import {backDoor,boardsAt,counterFront,plankMaterial} from '../marketWood'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {stand as seat} from '../produce'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {hearseHouse} from './hukken'
import {anna,booth,vand} from './plan'
import {stoneStores} from './stores'

const angle=(f:Frame)=>Math.atan2(f.dz,f.dx)
function butcher(parent:Group){
  const shop=new Work(),wood=shop.wood,iron=shop.iron
  const boards=new Batch(),cloth=new MarketCloth(marketCovers),shadows=new Batch()
  const {pos,point}=booth,end=1.971,n=1.246,h=2.315,id=25,paint=boardsAt(id)
  for(const s of sides){
    const x=s*end
    boards.quad(paint,pos(x,0,-n),pos(x,h,-n),pos(x,h,n),pos(x,0,n),n,h/2)
    for(const z of [-n,n])wood.box(0x613528,booth,x,h*.5,z,.128,h,.14)
    for(const y of [.232,1.492,h-.108])wood.box(0x523124,booth,x,y,0,.136,.092,2*n+.094)
    wood.box(0x764030,booth,0,.082,s*n,end*2,.177,.16)
    wood.box(0x482d21,booth,0,h-.066,s*n,end*2,.144,.16)
  }
  boards.quad(paint,pos(-end,0,-n),pos(-end,h,-n),pos(end,h,-n),pos(end,0,-n),end,h/2)
  backDoor(boards,wood,iron,booth,id,n,h)
  counterFront(boards,wood,iron,booth,id,end,n)
  wood.box(0x8e613b,booth,0,.866,n,end*2,.083,.582)
  for(const y of [1.01,1.59])wood.box(0x543a2c,booth,0,y,.19-n,end*2-.074,y>1.5?.052:.065,.349)
  roof(booth,boards,wood,id,end,n,h,.829,true,0x684930,paint)
  const sign=stallSigns(),x=end+.015
  sign.graphic([pos(x,h+.078,-.76),pos(x,h+.641,-.76),pos(x,h+.641,.76),pos(x,h+.078,.76)],ox)
  sign.mesh(shop.group)
  merchandise(iron,shadows,booth,'butcher',n,id,end,h)
  cloth.awning(wood,iron,booth,n,2*end,h,id)
  cloth.mesh(shop.group)
  shadeCounters(shop.group,shadows)
  boards.mesh(shop.group,plankMaterial())
  groundContact(point(0,0),angle(booth),4.252,3.126,.83)
  onDuty(point(-.031,.638),point(.492,2.088),8,'tend')
  onDuty(point(.492,2.088),point(-.031,.638),17,'talk')
  onDuty(point(-.687,2.29),point(-.75,1.2),4,'browse')
  stand(booth)('basket',-1.446,1.953,.119)
  shop.finish(parent,'Madam Svendsens slagterbod',point(0,0),172)
}

// A woman on a low trestle, a waist-high stand and two baskets on the stones.
function baskets(f:Frame,id:14|15|16,customer:number){
  const {sit,person,display,item}=seat(f.point(0,0),Math.PI-angle(f))
  sit(id)
  display(id===16?'greens':id===14?'radishes':'asparagus',-.07,.977,.182,1.056,true)
  display(id===15?'roots':'roekurv',.748,.639,-.178,1.041)
  display(id===14?'potatoes':'greens',-.783,.756,.431,.896)
  item('radisebundt',-.504,.133,.691)
  item('wicker',.623,-.143,.632,.846)
  person(.253,2.054,customer,Math.PI+.177)
  groundContact(f.point(0,.492),angle(f),2.394,1.653,.433)
}

function summerTable(parent:Group,f:Frame){
  const w=new Work(),cloth=new MarketCloth(marketCovers)
  const put=dress(f),set=stand(f)
  for(const s of sides){
    set('table',s*.571,0)
    w.wood.box(0x725238,f,s*1.231,1.14,-.692,.071,2.28,.078)
    prop(rectangle(f,s*1.231,-.692,.107,.116))
    put('bowl',s*.778,.804,.168,-.09,1.104)
    for(let i=0;i<8;i++){
      const radius=i<6?.101:.044
      put(s>0?'apple':'lemon',s*.778+Math.cos(i*1.043)*radius,i<6?.856:.937,
        .168+Math.sin(i*1.043)*radius,.71*i,.964)
    }
    put('cabbage',s*.792,.805,-.149,s*.735,.992)
  }
  w.wood.box(0x5b4129,f,0,2.248,-.692,2.578,.069,.081)
  cloth.awning(w.wood,w.iron,f,-.726,2.482,2.277,123)
  cloth.throw(f,-.269,.803,.135,.939,.349,3)
  put('pilekurv',-.253,.815,-.017,.043,.95)
  put('leeks',.297,.81,.008,.376,.883)
  set('greens',1.51,.021,-.384)
  set('case',-1.682,-.236,-.138)
  put('roots',-1.682,.354,-.236,-.151,.948)
  onDuty(f.point(-.111,-.826),f.point(.284,.91),8,'tend')
  onDuty(f.point(.254,1.045),f.point(-.111,-.826),7,'talk')
  onDuty(f.point(-.786,1.164),f.point(-.633,.102),10,'browse')
  groundContact(f.point(0,0),angle(f),3.268,1.361,.529)
  cloth.mesh(w.group)
  w.finish(parent,'Vandkunsten · Frugt',f.point(0,0),124)
}

export function buildSmallMarkets(parent:Group){
  hearseHouse(parent)
  butcher(parent)
  stoneStores(parent)
  baskets(turn(anna,34.716,-26.317,3.112),15,9)
  baskets(turn(anna,38.191,-25.893,2.827),14,11)
  barrow(anna.point(31.664,-24.497),angle(anna)+2.978,'food')
  summerTable(parent,turn(vand,9.37,2.043,3.077))
  baskets(turn(vand,5.148,2.842,3.107),14,18)
  baskets(turn(vand,-5.941,-5.273,.163),16,11)
  baskets(turn(vand,-9.924,-5.486,-.124),15,4)
  barrow(vand.point(-12.724,-4.897),angle(vand)+3.264,'food')
  onDuty(vand.point(-14.721,-3.471),vand.point(-12.704,-5.016),1,'watch')
  marketCart(vand.point(2.339,8.234),angle(vand)+2.983,3,'greens')
  onDuty(vand.point(3.79,7.19),vand.point(2.411,8.21),3,'stoop')
}
