import type {Group} from 'three'
import {hearthLight} from '../embers'
import {box,turn} from '../faelled/site'
import {cottage} from '../faelled/village'
import {flax,floor,iron,oak,pile,rail,split,stand,tar,Yard} from '../faelled/yard'
import {contact} from '../gammelholm/timber'
import {Batch,random,type Frame} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {buildWing,type Exterior} from '../wing'
import {overheadGate,prop} from '../world'
import {fodderYard} from './waysideHay'
import {waysideHomes,waysideYards} from './waysidePlan'

// A high open gable with a full-size wheel fixed above the entrance.
// The open bays on either side give a sightline through the workshop.
function smithy(w:Yard){
  const {f,w:width,d}=waysideYards[1]
  const {body,trim}=w,b=body.wood,y=floor(f),p=f.pos
  const eave=y+3.066,ridge=eave+2.199,half=width/2,end=d/2
  const blue=0x30444a
  for(const s of sides){
    const x=half*s,n=end*s
    const l=-(end+.409),r=-l
    body.roof.quad(0x814231,p(x*1.11,eave,l),p(0,ridge,l),p(0,ridge,r),p(x*1.11,eave,r),3.29,2.104)
    b.box(tar,f,x*1.11,eave-.066,0,.118,.218,r*2)
    b.box(oak,f,x,eave-.092,0,.228,.234,r*2)
    for(const z of [-end,0,end]){
      b.box(tar,f,x,y+1.489,z,.224,3.187,.216)
      body.stone.box(0x8e7962,f,x,y+.126,z,.316,.447,.295)
      beam(b,tar,p(x,eave-1.153,z),p(x*.724,eave-.217,z),.164,.168,0)
      if(z>0)prop(box(f,x,z,.245,.238))
    }
    b.box(blue,f,0,eave-.189,n,half*2+.246,.269,.234)
    b.tri(blue,p(0,ridge,n),p(half*1.087,eave-.111,n),p(-half*1.087,eave-.111,n))
    for(const t of sides){
      beam(b,tar,p(t*half*1.115,eave-.093,s*r),p(0,ridge-.081,s*r),.145,.187)
      beam(trim.wood,flax,p(t*half*1.115,eave-.015,s*(r+.069)),p(0,ridge,s*(r+.069)),.041,.073,0)
      beam(b,oak,p(t*half*.981,eave-.117,n+s*.058),p(0,ridge-.098,n+s*.058),.141,.163,0)
    }
    for(let i=1;i<13;i++){
      const u=x*i/13,h=(ridge-eave)*(1-i/13)
      trim.wood.box(blue,f,u,eave+h*.5,end+.012,.021,h,.036)
    }
    b.box(oak,f,x,y+.531,-end/2,.132,1.215,end)
    prop(box(f,x,-end/2,.231,end+.19))
  }
  rod(b,0x844631,p(0,ridge,-end-.452),p(0,ridge,end+.452),.119,8)
  b.box(tar,f,0,eave-.254,0,2*half,.249,.234)
  b.box(0x644733,f,0,y+1.443,-end,half*2,3.093,.138)
  for(let i=-1;i<=1;i++)b.box(oak,f,i*1.64,y+1.488,-end+.052,.133,3.121,.142)
  prop(box(f,0,-end,2*half+.178,.231))
  overheadGate(box(f,0,0,2*half,2*end),eave-.413)
  const h=eave+.767
  ring(b,0xd7ae6a,f,0,h,end+.167,.716,.058,0,24)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/6,x=.694*Math.cos(a),r=.694*Math.sin(a)
    rod(b,0xe6ca8c,p(x,h+r,end+.163),p(-x,h-r,end+.163),.03,7)
  }
  rod(b,0xbf8847,p(0,h,end),p(0,h,end+.304),.137,10)
}

function hearth({body,trim}:Yard,f:Frame){
  const brick=body.get('red'),y=floor(f)
  const coal=new Batch(),next=random(98)
  brick.box(0x7d4631,f,0,y+.397,0,1.559,1.018,1.421)
  body.stone.box(0x543d2f,f,0,y+.916,0,1.696,.162,1.522)
  // The clinker is cold on the outside, glowing down in the bed.
  const chips=Array.from({length:17},(_,i)=>Array.from({length:13},(_,j)=>{
    const u=(i-8)*.076,n=(j-6)*.059,r=Math.hypot(u,n*1.292)
    const h=y+1.148-r*.291+next()*.055
    return {p:f.pos(u+next()*.028,h,n+next()*.024),r}
  }))
  for(let i=0;i<16;i++)for(let j=0;j<12;j++){
    const a=chips[i],b=chips[i+1],r=a[j].r
    const c=r>.447||next()<r*.943?0x393126:r<.216?0xdd7029:0x92351a
    coal.quad(c,a[j].p,b[j].p,b[j+1].p,a[j+1].p)
  }
  coal.mesh(trim.group,hearthLight(f.pos(0,y+1.218,0),.51))
  for(const s of sides){
    brick.box(0x794634,f,s*.682,y+1.411,-.337,.275,.869,.781)
    body.iron.box(iron,f,0,y+1.833,.794*s,1.852,.116,.094)
    rod(trim.iron,iron,f.pos(.346*s,y+1.063,.23),f.pos(.43*s,y+1.007,.891),.018)
    rod(trim.wood,oak,f.pos(.43*s,y+1.007,.891),f.pos(.46*s,y+.987,1.161),.033)
    const lip=(u:number,n:number)=>f.pos(.918*u,y+1.867,n*.827)
    const neck=(u:number,n:number)=>f.pos(.371*u,y+2.854,n*.341)
    body.iron.quad(0x483a31,lip(-1,s),neck(-1,s),neck(1,s),lip(1,s))
    body.iron.quad(0x47372b,lip(s,-1),neck(s,-1),neck(s,1),lip(s,1))
  }
  brick.box(0x984f35,f,0,y+4.732,0,.773,3.793,.723)
  for(const h of [2.841,6.113,6.582])brick.box(0x954630,f,0,y+h,0,.919,.134,.853)
  body.stone.box(0x75604e,f,0,y+6.721,0,.967,.142,.933)
  body.iron.box(0x231e1a,f,0,y+6.793,0,.572,.038,.544)
  prop(box(f,0,0,1.668,1.521))
  contact(f,0,0,2.112,2.177)
}

function anvil({body,trim}:Yard,f:Frame){
  // Match the hot shoe's centre and striking height in school/shoeing.
  const y=floor(f,.645),p=f.point(0,0)
  body.wood.post(0x71442b,p,y-.023,y+.563,.289,.234,13)
  for(const h of [.129,.435])trim.iron.post(iron,p,y+h,y+h+.049,.294-h*.086,.288-h*.086,13)
  body.iron.box(0x50443b,f,0,y+.579,0,.342,.085,.418)
  body.iron.box(iron,f,0,y+.687,0,.153,.213,.264)
  body.iron.box(0x584c41,f,0,y+.762,0,.189,.089,.434)
  trim.iron.box(0x918474,f,0,y+.807,0,.191,.016,.438)
  rod(trim.iron,iron,f.pos(0,y+.767,.197),f.pos(0,y+.767,.388),.037)
  prop(box(f,0,0,.522,.619))
  contact(f,0,0,.934,.893)
  stand(f,.645,0,0,0,1,'forge')
}

function wheelwright(w:Yard){
  const h=waysideHomes[1],{f,d}=h
  const base=floor(f)
  const front:Exterior={family:'render',colour:0xe1cf9d,wood:0x364b51,sash:0xf1e3c2,
    bays:5,rows:[[.85,2.51]],door:[2],shutter:[0,4]}
  const end={...front,bays:2,door:[],shutter:[]}
  w.raise(base,()=>buildWing(w,h,{front,back:{...front,door:[1],shutter:[]},end,otherEnd:end,
    roof:{high:3.37,rise:3.24,tile:0x95442b,hip:.241,dormers:[3.92,9.28],stacks:[.182,.816]}},9841))
  w.body.stone.box(0x7d6851,f,0,base-.249,0,h.w+.074,.726,d+.067)
  w.body.stone.box(0x92816d,f,0,base+.051,d/2+.243,1.894,.242,.618)
  const shop=waysideYards[1].f
  smithy(w)
  hearth(w,turn(shop,-1.558,-1.661))
  anvil(w,turn(shop,-.301,2.817,-.29))
  pile(shop,'tub',-1.726,2.183)
  const bench=turn(shop,1.793,-1.976)
  const y=pile(bench,'table',0,0)+.799
  dress(bench)('saw',.073,y,.122,.103)
  dress(bench)('axe',-.114,y,-.132,-.066)
  stand(bench,.34,1.187,.301,0,3,'tend')
  // Wheel stock stands in the low rack. A smaller pair hangs on
  // the cottage at eye level, readable on the approach from town.
  const stock=turn(f,-17.834,3.17,.368),level=floor(stock)
  for(const s of sides)w.body.wood.box(oak,stock,0,level+.198,s*.233,3.821,.163,.096)
  for(let i=0;i<3;i++){
    const u=(i-1)*1.237
    const k=1-i*.069
    dress(stock)('hindwheel',u,floor(stock,u)+.636*k,0,.019*i,k,.063*(i-1),i*.617)
    for(const s of sides)w.body.wood.post(oak,stock.point(u,s*.228),level-.063,level+.536,.051)
  }
  prop(box(stock,0,0,3.786,.558))
  contact(stock,0,0,4.52,.887)
  const put=dress(f)
  for(const u of [-4,3.923]){
    w.body.wood.box(split,f,u,base+2.915,d/2+.217,.099,.106,.671)
    put('forewheel',u,base+2.468,d/2+.379,0,.921)
  }
  rail(w,f.point(-19.977,-3.464),f.point(-19.977,4.181),'boards')
  rail(w,f.point(-19.977,-3.464),f.point(-15.657,-3.464),'boards')
  pile(f,'lumber',-17.862,-1.261,-1.516,.828)
  stand(f,-16.652,4.694,-16.357,3.647,5,'watch')
  stand(f,-15.689,4.688,-16.447,4.64,4,'talk')
  rail(w,f.point(8.842,-3.369),f.point(8.842,5.379))
  pile(f,'roundwood',7.756,.856,1.599,.928)
}

export function buildWayside(parent:Group){
  const [hay,shop]=waysideHomes
  const a=new Yard(),b=new Yard()
  cottage(a,hay,15)
  fodderYard(a,parent,hay.f)
  wheelwright(b)
  a.finish(parent,hay.name,hay.f)
  b.finish(parent,shop.name,shop.f)
}
