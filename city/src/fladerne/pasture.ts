import * as T from 'three'
import {hens} from '../backyards/domesticMotion'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {Batch,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {hay} from '../porte/hay'
import {beam,ring} from '../timbers'
import {angle,green,iron,linen,oak,pine,straw,tar} from '../udenfor/rural'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {shelter} from './canvas'
import {camp,grass,sun} from './site'

const {sin,cos,PI}=Math

function kettle({body,trim}:YardWork){
  const f=camp,r=random(108),p=f.pos,embers=new Batch()
  const put=dress(f)
  for(let i=0;i<20;i++){
    const a=2*PI*i/20
    const radius=.627+r()*.041
    body.stone.post(i%2?0x65594d:0x9d8e74,f.point(radius*cos(a),radius*sin(a)),.009,.143+.11*r(),.155,.109,6)
  }
  for(let i=0;i<58;i++){
    const a=r()*PI*2,radius=.5*Math.sqrt(r())
    const b=i%5?trim.stone:embers
    b.post(b===embers?0xed5822:0x312922,f.point(radius*cos(a),radius*sin(a)),.031,.137+.076*r(),.119,.061,5)
  }
  embers.mesh(body.group,new T.MeshBasicMaterial({vertexColors:true}),false)
  for(let i=0;i<3;i++){
    const t=i*PI*2/3-.458
    rod(body.wood,tar,p(.911*cos(t),.037,.911*sin(t)),p(-.138*cos(t),2.097,-.138*sin(t)),.053,6)
  }
  for(let j=0;j<7;j++)ring(trim.iron,iron,f,0,1.023+j*.109,0,.071,.016,j%2*.986,8)
  for(const s of sides)rod(body.iron,iron,p(0,1.021,0),p(.299*s,.686,0),.018)
  put('pot',0,.422,0,0,1.139)
  put('potlid',-.928,.022,.256,-.11)
  contact(f,0,0,1.634,1.643)
  prop(box(f,0,0,1.534,1.547))
  onDuty(f.point(.354,1.206),f.point(.016,.271),3,'stoop')
}

export function meal(w:YardWork){
  const f=sun,put=dress(f),set=stand(f)
  const q=at(f,-5.621,-1.774,.239)
  shelter(w,q,3.519,2.526,3.309,.611,0xcca076,0xa37e56)
  kettle(w)
  put('table',-.637,.021,.372,.03,[2.173,1,1.46])
  put('tableLinen',-.637,.822,.372,.03,[1.343,1,1.085])
  prop(box(f,-.637,.372,2.539,1.129))
  put('rye',-1.42,.863,.427,.527,1.416)
  put('cheese',-.723,.862,.552,0,1.343)
  put('pitcher',-.237,.86,.237,.56,1.414)
  put('knife',-1.013,.869,.338,-.13)
  for(const u of [-1.593,-.41,.148])put('bowl',u,.889,.078,.073,.775)
  put('flagon',.329,.86,.551,.41,.81)
  set('waterPail',3.874,-.341)
  set('stool',-1.341,1.446)
  set('case',-5.411,-1.11,.272)
  set('barrelBasket',-6.377,-1.937)
  put('bundle',-5.437,.402,-1.121,.27)
  for(let j=0;j<3;j++)put('sack',-5.841+.687*j,.032,-2.973,.21*j)
  onDuty(f.point(-.826,-.668),f.point(-.812,.21),9,'tend')
  onDuty(f.point(-2.836,1.779),f.point(-1.972,2.341),7,'talk')
  onDuty(f.point(-1.816,2.409),f.point(-2.721,1.781),19,'watch')
  onDuty(f.point(.286,1.565),f.point(.19,.698),1,'talk')
  const wagon=at(f,6.639,-2.451,-.423)
  marketCart(wagon.point(0,0),angle(wagon),1,'wicker')
  onDuty(wagon.point(-1.716,.991),wagon.point(-.601,.377),4,'watch')
  hens(w.trim,f,5.156,2.17,10.378)
}

export function raking(w:YardWork){
  const f=grass,p=f.pos,b=w.body.wood,put=stand(f)
  const cart=at(f,.374,-1.488,-.19)
  marketCart(cart.point(0,0),angle(cart),4,'bundles')
  hay(w,cart,772)
  onDuty(cart.point(-1.06,1.273),cart.point(-.376,.528),1,'tend')
  onDuty(cart.point(1.307,1.816),cart.point(.17,1.071),3,'talk')
  const windrows=new Batch()
  for(let j=0;j<5;j++){
    const u=j*1.41-8.388,z=-2.671-.714*sin(j*2.15)
    const v=(i:number,n:number)=>{
      const t=i/8
      return p(u+.561*n+.174*sin(t*5.176+j*7.61),.043+.344*(n===0?1:0)*sin(PI*t)**.473,
        z+6.282*(t-.5))
    }
    for(let i=0;i<8;i++)for(const n of sides)
      windrows.quad(0xdac98b,v(i,n),v(i,0),v(i+1,0),v(i+1,n),.571,.422)
  }
  windrows.mesh(w.body.group,straw)
  for(let i=0;i<3;i++){
    const u=-8.617+.611*i
    rod(b,pine,p(u,.15,1.174),p(u+.828,1.994,-.124),.024)
    beam(b,tar,p(u-.467,.167,1.174),p(u+.467,.167,1.174),.076,.079)
    for(let d=-4;d<=4;d++)rod(w.trim.wood,oak,p(u+d*.102,.032,1.202),p(u+d*.102,.164,1.174),.017,4)
  }
  prop(box(f,-7.443,.468,2.844,1.396))
  onDuty(f.point(-5.641,1.226),f.point(-6.762,1.257),4,'stoop')
  put('barrelBasket',-2.441,1.211)
  for(const d of sides){
    rod(b,tar,p(6.871+d*.662,.014,.028),p(6.871+d*.511,1.796,.036),.068)
    prop(box(f,6.871+d*.662,.028,.141,.132))
  }
  rod(b,pine,p(5.581,1.371,.036),p(8.271,1.371,.028),.081)
  const cloth=dress(f)
  for(const i of [-1,0,1])cloth('towel',6.866+i*.761,1.489,.021,0,.886,0,0,i===0?green:linen)
}
