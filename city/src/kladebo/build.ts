import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {along,Batch,dist} from '../geometry'
import {legend,sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import {Textiles} from '../nyhavn/lodging/textiles'
import morning from '../strandvej/KMS844.jpg'
import {texture} from '../surfaces'
import {turnings} from '../trinity/carving'
import {farewell} from './farewell'
import {house} from './house'
import {a,axis,cart,centre,e,floor,gate,point,quist,room,yard} from './plan'

function signs(parent:Group){
  const w=new Work(),neighbour=along(e,a)
  legend(w,axis,12.126,3.575,.134,5.854,.497,['TVERMOES’S  GAARD'])
  legend(w,axis,gate.x,4.228,.293,1.115,.273,['No. 126'])
  legend(w,neighbour,dist(e,a)*5.5/7,3.092,.161,1.127,.263,['No. 127'])
  const x=gate.x-2.174
  rod(w.iron,0x423e35,axis.pos(x,3.244,0),axis.pos(x,3.233,.912),.024)
  rod(w.iron,0x423e35,axis.pos(x,2.658,0),axis.pos(x,3.238,.757),.017)
  rod(w.iron,0x423e35,axis.pos(x,3.24,.86),axis.pos(x,3.061,.86),.014)
  dress(axis)('lantern',x,2.475,.862,-.234,1.116)
  w.finish(parent,'Rosengaarden',centre,68)
  const corner=new Work()
  legend(corner,quist.rosen,1.087,3.824,.092,1.712,.289,['ROSENGAARDEN'])
  legend(corner,quist.fiol,quist.len-1.228,3.824,.092,1.939,.289,['ST. FIOLSTRÆDE'])
  corner.finish(parent,'Store Fiolstræde',quist.centreBay,53)
}

function picture(w:Work){
  const f=along(point(room.l,4.794),point(room.l,5.794))
  const p=(u:number,v:number)=>f.pos(u,1.832+v,.053)
  const print=new Batch()
  print.quad(0xffeed9,p(.42,-.276),p(.42,.276),p(-.42,.276),p(-.42,-.276))
  print.mesh(w.group,new MeshStandardMaterial({
    map:texture(morning,true),roughness:.791,side:DoubleSide,vertexColors:true
  }),false)
  w.wood.box(0x57321e,f,0,1.832,.024,.98,.69,.048)
  for(const s of sides){
    w.wood.box(0x95623c,f,s*.453,1.832,.063,.071,.69,.052)
    w.wood.box(0x95623c,f,0,1.832+s*.309,.063,.835,.068,.052)
    rod(w.iron,brass,f.pos(s*.419,1.554,.086),f.pos(s*.419,2.11,.086),.009,6)
    rod(w.iron,brass,f.pos(.429,1.832+s*.276,.086),f.pos(-.429,1.832+s*.276,.086),.009,6)
  }
}

function coffee(parent:Group){
  const put=dress(axis),t=.834
  put('empireChair',11.428,floor,-1.842,-.267)
  put('empireChair',12.825,floor,-1.746,.486)
  put('coffeeCup',11.78,t,-1.369,.262)
  put('coffeeCup',12.338,t,-1.39,-.706)
  put('saucers',11.968,t,-.89,-.167,.839)
  put('stationery',11.332,t-.006,-1.185,.472)
  put('bowl',11.318,.923,-5.914,-.431,1.487)
  put('ewer',10.821,.923,-5.995,-1.032,1.494)
  put('candles',11.714,.923,-5.947,.472)
  put('chest',14.98,floor,-.853,Math.PI*.5)
  put('case',14.939,floor+.46,-.845,.039,.94)
  put('bundle',14.293,floor,-1.074,.108,.918)
  const w=new Work(),pot=along(point(12.637,.903),point(13.45,1.275))
  picture(w)
  const metal=0x9c5c37,ebony=0x34251e
  turnings(w.iron,metal,pot,0,0,[[.825,.077],[.847,.092],[.943,.088],[1.054,.058],[1.081,.067],[1.11,.066],[1.145,.021]],17)
  w.wood.post(ebony,pot.point(0,0),1.142,1.176,.012,.02)
  const p=pot.pos
  rod(w.iron,brass,p(.044,.873,0),p(.126,.976,0),.021,9)
  rod(w.iron,brass,p(.126,.976,0),p(.151,1.074,0),.016,9)
  rod(w.iron,brass,p(.151,1.074,0),p(.187,1.093,0),.014,9)
  rod(w.iron,brass,p(-.049,1.074,0),p(-.138,1.088,0),.01)
  rod(w.iron,brass,p(-.072,.933,0),p(-.124,.935,0),.01)
  rod(w.wood,ebony,p(-.124,.929,0),p(-.138,1.101,0),.017,9)
  for(const s of sides){
    const x=10.063+s*.073,z=4.613+s*.026
    const f=along(point(x,z),point(x+.944,z+.109*s))
    w.wood.box(0x48342b,f,0,floor+.01,0,.112,.021,.274)
    w.wood.box(0x6a4838,f,0,floor+.041,-.06,.118,.053,.164)
    w.wood.box(0xbf7a40,f,0,floor+.067,-.017,.117,.012,.021)
  }
  w.finish(parent,'Morgenkaffe',centre,31)
}

function cushions(parent:Group){
  const w=new Work(),cloth=new Textiles()
  cloth.cushion(0xead7b0,cart,-.136,1.594,.393,.753,.174,.47,.031,1)
  cloth.cushion(0x3e5a56,cart,.386,1.524,.13,.442,.167,.629,-.247)
  cloth.finish(w.group)
  w.finish(parent,'Mellem Sækkene',yard,42)
}

export function buildKladebo(parent:Group){
  house(parent)
  signs(parent)
  coffee(parent)
  cushions(parent)
  return farewell(parent)
}
