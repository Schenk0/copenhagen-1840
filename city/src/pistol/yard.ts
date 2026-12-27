import {resident} from '../crowd'
import {along,dist,random,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle,stand} from '../placement'
import {prop} from '../world'
import {axis,pt,washEdge} from './plan'

const {sin,cos,PI}=Math
const oak=0x775437,tar=0x4c392b,reed=0xae8658
const x=4.108,n=9.758,scale=1.414
const washer=pt(x+.078,n+1.058),child=pt(2.773,9.382)

export function atWash(){
  const target=pt(x,n)
  resident(washer,Math.atan2(-axis.dz,axis.dx),8,'brew')
  resident(child,Math.atan2(target[0]-child[0],target[1]-child[1]),19,'watch')
}

function shed(work:Work){
  const [a,b]=washEdge,f=along(b,a),w=dist(a,b)
  const p=f.pos,wood=work.wood,rng=random(28738)
  const planks=[0x67503c,0x966841,0x855b3c,0x6a4834,0x785435]
  wood.box(tar,f,w/2,1.306,-.066,w,2.658,.089)
  for(let i=0;i<17;i++){
    const u=w*(i+.5)/17
    wood.box(planks[Math.floor(5*rng())],f,u,1.297+.019*rng(),-.006,w/17-.004,2.597,.062)
    for(const h of [.462,2.07])rod(work.iron,0x39372d,p(u,h,.025),p(u,h,.036),.013,5)
  }
  for(const u of [.012,w-.012]){
    wood.box(oak,f,u,1.344,.072,.164,2.739,.19)
    rod(wood,oak,p(u,1.997,.059),p(u,2.467,.678),.066,4)
  }
  for(const h of [.254,1.797,2.583])wood.box(tar,f,w/2,h,.053,w,.131,.066)
  wood.box(oak,f,w/2,2.394,.773,w+.132,.139,.106)
  for(let j=0;j<14;j++){
    const u=(w+.12)*j/14-.06,v=u+(w+.12)/14
    wood.quad(planks[j%5],p(u,2.72,-.12),p(u,2.443,.891),p(v,2.443,.891),p(v,2.72,-.12))
    rod(wood,tar,p(u,2.732,-.12),p(u,2.45,.891),.021,4)
  }
  const standAt=stand(f),put=dress(f)
  standAt('broom',.481,.222,-.035)
  standAt('case',1.696,.393,-.052,1.136)
  put('rugs',1.618,.397,.38,-.022,1.134,0,0,0xe6dbbb)
  put('bundle',1.687,.545,.41,.154,.698)
  standAt('pail',2.315,.787,.617)
  put('sorrel',.153,.005,.288,.46,.913)
}

function tub(work:Work,cloth:Textiles){
  const h=.373*scale,r=.346*scale,p=axis.pos
  stand(axis)('washTub',x,n,PI/2,scale)
  // The paddle reaches down between the folded shirt and the two ears.
  const water=work.get('water'),foam=work.get('chips'),rng=random(18400610)
  const edge=(t:number)=>p(x+r*cos(t),h,n+r*sin(t))
  const uv=(t:number):P=>[.5+.68*cos(t),.51+.132*sin(t)]
  for(let i=0;i<24;i++){
    const a=PI*i/12,b=a+PI/12
    water.tri(0x7b8173,p(x,h,n),edge(a),edge(b),[.5,.51],uv(a),uv(b))
    const d=r*(.723+.157*rng()),size=.014+.029*rng()
    foam.post(i%3?0xb7bcb1:0xd9d3be,pt(x+d*cos(a),n+d*sin(a)),h-.005,h+.015,size,.74*size,5)
  }
  const folds=[[.183,h-.03],[.33,h+.024],[.451,.611],[.551,.617],[.605,.462],[.629,.257]]
  cloth.patch(0xe4ddca,16,5,[.347,.67],(u,v)=>{
    const [d,y]=folds[Math.round(v*5)],wave=sin(21*u+v*1.173)
    const a=.733*(u-.5)+.086*v
    return p(x+sin(a)*d,y+.019*wave,n-(d+.019*wave)*cos(a))
  },1)
}

function bench(work:Work){
  const wood=work.wood
  const p=axis.pos,u=5.325,v=9.134
  prop(rectangle(axis,u,v,.542,1.437))
  for(const s of sides){
    wood.box(oak,axis,u+s*.13,.433,v,.255,.079,1.428)
    for(const t of sides)wood.box(tar,axis,u+s*.186,.214,v+t*.557,.086,.446,.113)
    wood.box(oak,axis,u,.241,v+s*.557,.447,.116,.077)
  }
  wood.box(oak,axis,u,.207,v,.073,.099,1.21)
  const put=dress(axis)
  put('wicker',u,.476,v+.317,1.481,1.104)
  put('rugs',u,.543,v+.317,1.526,.874,0,0,0xb7bdba)
  wood.box(reed,axis,u,.559,v-.369,.399,.169,.18)
  for(const t of sides)rod(wood,0x86603a,p(u-.19,.647,v-.369+t*.083),p(u+.19,.647,v-.369+t*.083),.018,4)
  work.stone.box(0xd9c38b,axis,u+.023,.687,v-.371,.175,.081,.128)
  stand(axis)('waterPail',5.273,7.982,.52,1.089)
  put('sorrel',5.766,.006,8.35,.17,.982)
  put('sorrel',5.644,.006,9.652,.96,.611)
}

export function yard(work:Work,cloth:Textiles){
  shed(work)
  tub(work,cloth)
  bench(work)
}
