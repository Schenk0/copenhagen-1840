import type {Group} from 'three'
import {barrow} from '../carts'
import {amager} from '../christiansvold/site'
import {promenade} from '../company'
import {errands} from '../errands'
import {turn} from '../faelled/site'
import {along,Batch,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {shifted,sides,Work} from '../mason'
import {dimensions,dress} from '../models'
import {rod} from '../moulding'
import {Lettering} from '../nyhavn/lettering'
import {rectangle,stand} from '../placement'
import {propertyLines} from '../properties'
import {lettering} from '../shop'
import {blade} from '../shopSigns'
import {shoe} from '../skomager/shoes'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {schyth} from './house'
import {portgadeSite,span,street} from './plan'

const oak=0x875638,iron=0x393129,brass=0xc49143
const bearing=(f:Frame)=>Math.atan2(f.dz,f.dx)
function frontage(lot:number,i=0){
  const [,p]=propertyLines.find(([k])=>k==='Christianshavns Kvarter:'+lot)!
  return along(p[i],p[(i+1)%p.length])
}

// Cut the three shades from different cloths on a single animated mesh.
function row(){
  const body=new Work(),trim=new Work(),work={body,trim}
  const text=new Lettering(work),devices=new Batch()
  const cloth=new MarketCloth({
    0:{field:0xf2dfa8,trim:0x8c4232,braid:7,depth:2.174,drop:.221,fall:.629,tilt:-.049,sag:.098,side:1},
    1:{field:0xdebf8c,trim:0x4e6a71,braid:5,depth:1.518,drop:.183,fall:.331,tilt:-.111,sag:.07},
    2:{field:0xe4d9b8,trim:0x485d51,braid:6,depth:1.932,drop:.163,fall:.542,tilt:-.064,sag:.088,side:-1}
  })
  const awning=(f:Frame,x:number,h:number,w:number,id:number)=>
    cloth.awning(body.wood,trim.iron,shifted(f,x,0),.026,w,h,id)
  return {...work,text,devices,cloth,awning}
}
type Row=ReturnType<typeof row>

// A gilded balance in silhouette and a cavalry boot made on the
// shoemaker's last. Each hangs from a forged stay normal to the street.
function bracket(b:Work,f:Frame,x:number,h:number,end:number){
  const p=(n:number,v:number)=>f.pos(x,h+v,n)
  b.iron.box(iron,f,x,h-.14,.061,.137,.77,.13)
  rod(b.iron,iron,p(0,0),p(end,0),.036)
  rod(b.iron,iron,p(.083,-.498),p(.901,0),.024)
  const curl=(a:number)=>{
    const t=a*5.814,r=.312-a*.239
    return p(end-.421+r*Math.sin(t),.312-r*Math.cos(t))
  }
  for(let i=0;i<16;i++)rod(b.iron,iron,curl(i/16),curl((i+1)/16),.017,5)
  rod(b.iron,brass,p(end-.062,0),p(end+.041,0),.062,9)
}
function scales(b:Work,f:Frame){
  const x=8.677,p=(n:number,y:number)=>f.pos(x,y,n)
  bracket(b,f,x,4.163,2.073)
  rod(b.iron,brass,p(1.117,4.149),p(1.117,3.407),.043)
  rod(b.iron,brass,p(.49,3.815),p(1.744,3.729),.037)
  for(const s of sides){
    const n=1.117+s*.586,h=3.193-.043*s
    const centre=f.point(x,n)
    b.iron.post(brass,centre,h-.104,h,.085,.276,14)
    b.iron.post(0xe2b25f,centre,h,h+.039,.286,.286,14)
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3
      rod(b.iron,brass,f.pos(x+.262*Math.sin(a),h+.034,n+.262*Math.cos(a)),p(n,h+.582),.012,4)
    }
  }
}

function grocer(w:Row){
  const {trim,awning,text,cloth}=w,f=street,bay=span/9
  schyth(w)
  text.board('N. E. B. SCHYTH  ·  URTEKRÆMMER',f,2*bay,3.366,bay*3.621,.382,true)
  awning(f,2*bay,3.076,4*bay-.523,0)
  scales(trim,f)
  const put=dress(f)
  stand(f)('cask',.871,.581,.631,.887)
  put('candles',.836,.781,.552,-.132,1.169)
  stand(f)('case',6.572,.493,-.067)
  put('oranges',6.581,.351,.509,-.147)
  onDuty(f.point(2.189,.872),f.point(2.816,.011),7,'browse')
  onDuty(f.point(4.041,.748),f.point(4.973,1.363),3,'tend')
  onDuty(f.point(5.076,1.402),f.point(4.061,.639),10,'talk')
  const delivery=turn(f,9.318,.99,-.047)
  barrow(delivery.point(0,0),bearing(delivery),'cargo')
  cloth.throw(delivery,-.48,1.421,-.138,.719,.574,0)
  onDuty(f.point(7.622,1.148),delivery.point(-.967,0),17,'stoop')
  onDuty(f.point(13.089,.998),f.point(14.371,.761),5,'talk')
  onDuty(f.point(14.216,.709),f.point(12.611,1.193),8,'watch')
  groundContact(f.point(bay*2,.4),bearing(f),bay*4,1.074,.44)
}

function shoemaker({body,trim,awning,text}:Row){
  const f=frontage(394,1),put=dress(f)
  // The coach wheels swing near the upstream wall. Keep the whole bench
  // downstream of that turn and hang the boot above the clear lane.
  bracket(trim,f,3.79,4.014,1.611)
  shoe(trim,f,3.79,2.776,1.214,'boot',{scale:3.13,colour:0xb27534})
  for(const s of sides)rod(trim.iron,brass,f.pos(3.79,4.017,.976),f.pos(3.79+s*.165,3.892,.976),.019)
  text.board('J. KRUSE  ·  SKOMAGER',f,6.677,3.855,4.077,.414,true)
  awning(f,6.677,3.439,4.712,1)
  put('table',6.984,.001,.542,.008,[1.539,.876,.957])
  prop(rectangle(f,6.984,.542,1.731,.654))
  const y=dimensions.table[1]*.876
  for(const s of [-1,1] as const)shoe(trim,f,7.435+.111*s,y,.454,'boot',{side:s,turn:-.588,colour:0x8b4828})
  shoe(trim,f,6.872,y,.656,'unfinished',{turn:1.336})
  shoe(trim,f,6.566,y,.47,'last',{turn:1.204})
  put('knife',6.433,y,.742,.335)
  put('stool',5.511,.002,.782,.318,.962)
  onDuty(f.point(5.511,.782),f.point(6.197,1.369),4,'cobble')
  onDuty(f.point(6.553,1.761),f.point(5.54,.795),6,'browse')
  const rack=8.641
  for(const s of sides)body.wood.box(oak,f,rack+s*.563,.856,.467,.078,1.71,.077)
  for(let j=0;j<3;j++){
    const y=.382+j*.486
    body.wood.box(oak,f,rack,y-.026,.258,1.157,.054,.496)
    for(let k=0;k<4;k++)shoe(trim,f,rack+(k-1.5)*.251,y,.263,j===1?'boot':'shoe',
      {side:k%2?1:-1,turn:-.332+.271*Math.sin(k*7.8+j),colour:k<2?0x753922:0x302a20})
  }
  prop(rectangle(f,rack,.283,1.207,.504))
  groundContact(f.point(7.31,.831),bearing(f),4.347,1.733,.611)
}

function tavern({trim,text,devices}:Row){
  const f=frontage(393,1),put=dress(f),set=stand(f)
  blade(trim.wood,devices,f,1.982,3.327,'jug',0x773126)
  text.board('VÆRTSHUUS',f,5.714,3.629,3.192,.469)
  for(const [x,n,k] of [[1.197,.534,.979],[2.073,.544,.979],[1.606,1.341,.979],[8.143,.615,.902]]){
    set('cask',x,n,0,k)
  }
  put('cask',1.646,.855,.845,-.41,.822)
  put('pitcher',8.144,.789,.601,.159,1.141)
  onDuty(f.point(2.789,1.309),f.point(1.784,.932),5,'stoop')
  put('table',5.514,0,1.441,0,[1.986,.986,1.106])
  prop(rectangle(f,5.514,1.441,2.254,.766))
  for(const s of sides)put('stool',5.523+.52*s,0,1.441+.892*s,.118)
  onDuty(f.point(5.003,.549),f.point(5.512,1.873),4,'sip')
  onDuty(f.point(6.043,2.333),f.point(5.578,.63),15,'listen')
  put('pitcher',5.503,.789,1.311,.36)
  put('rye',5.975,.789,1.335,.338)
  put('board',4.894,.789,1.342,.414)
  put('cheese',4.957,.831,1.38,.092,.828)
  put('knife',4.768,.789,1.511,.428)
  onDuty(f.point(7.266,1.601),f.point(6.084,2.099),9,'tend')
  groundContact(f.point(5.514,1.336),bearing(f),3.25,2.335,.611)
}

function provisions({body,trim,devices,text,awning}:Row){
  const f=frontage(379,3),put=dress(f)
  blade(trim.wood,devices,f,9.917,3.695,'wheat',0x284737)
  text.board('M. CHRISTENSEN  ·  HØKER',f,6.023,4.07,5.066,.537,true)
  awning(f,6.023,3.598,6.382,2)
  put('table',6.415,0,.664,0,[2.679,1.013,1.061])
  prop(rectangle(f,6.415,.666,3.07,.766))
  body.wood.box(oak,f,6.46,2.34,.653,2.934,.065,.063)
  for(const s of sides)rod(trim.iron,iron,f.pos(6.46+1.317*s,2.318,.653),f.pos(6.46+1.317*s,3.437,.534),.018)
  for(let i=0;i<6;i++)put(i%2?'gammon':'links',5.318+.455*i,i%2?1.772:1.664,.658,.921*i)
  for(const [k,item] of (['cheese','rye','bacon','balance','block'] as const).entries()){
    put(item,5.29+k*.571,.811,.686,k*.071)
  }
  put('knife',7.54,1.026,.653,1.177)
  onDuty(f.point(4.285,.627),f.point(5.06,1.722),2,'tend')
  onDuty(f.point(5.257,1.674),f.point(4.351,.771),11,'talk')
  onDuty(f.point(7.367,1.751),f.point(7.156,.681),17,'browse')
  const delivery=turn(f,1.223,1.368,.131)
  barrow(delivery.point(0,0),bearing(delivery),'food')
}

function neighbours({body,trim,text,cloth}:Row){
  const f=frontage(391)
  text.board('N. NIELSEN  ·  BARBEER',f,4.229,3.843,3.12,.371,true)
  bracket(trim,f,2.789,3.593,1.297)
  dress(f)('bowl',2.789,3.283,.839,0,1.518,0,Math.PI*.5,0xf0b95c)
  rod(trim.iron,brass,f.pos(2.789,3.513,.839),f.pos(2.789,3.596,.839),.015)
  onDuty(f.point(4.228,1.056),f.point(3.171,1.382),1,'talk')
  onDuty(f.point(3.171,1.382),f.point(4.049,1.02),24,'watch')

  // Out beyond Prinsensgade, two rolls of cloth and strips airing on a
  // dyer's rail make a landmark for the walk back from the square.
  const g=frontage(384)
  text.board('FARVER',g,3.101,3.884,2.327,.426)
  body.wood.box(oak,g,3.212,3.176,.514,5.48,.076,.073)
  for(const x of [.621,5.803])rod(trim.iron,iron,g.pos(x,3.378,.012),g.pos(x,3.163,.517),.034)
  for(let j=0;j<5;j++)cloth.hanging(g,.987+j*1.117,3.157,.512,.981,1.693+.221*Math.cos(j*2.7),j)
  const cart=turn(g,4.811,1.531,Math.PI+.021)
  barrow(cart.point(0,0),bearing(cart),'cloth')
  onDuty(g.point(6.557,1.437),cart.point(-.676,.113),3,'stoop')
}

function footTraffic(){
  // Leave the coach turn just inside the arch to the team. The first
  // circuit follows the shop side of the road and crosses at Amagergade.
  const line=(...points:P[])=>points.map(q=>amager.point(...q))
  promenade(line([-7.232,-61.759],[-6.812,-70.47],[-6.471,-79.118],[-6.958,-94.62],
    [-6.4,-107.35],[-4.314,-108.94],[-1.12,-106.14],[-1.146,-92.12],
    [-2.129,-81.65],[-2.028,-68.421],[-2.273,-62.51],[-4.685,-60.576]),88,[
    {at:3.32,clothes:[3,9]},{at:19.61,clothes:[19]},{at:23.88,clothes:[17]},
    {at:41.79,clothes:[10]},{at:56.73,clothes:[5,7]},{at:81.77,clothes:[6]}
  ])
  errands(line([-6.563,-112.86],[-6.579,-128.6],[-6.637,-148.13],[-6.134,-163.47],
    [-3.636,-176.72],[-.046,-173.77],[-.151,-147.05],[-.12,-123.481],[-.297,-113.731],[-3.223,-111.178]),
    [19,8,2,24,7,5,11,17,6,9,3],1.26,[2,7])
}

export function buildPortgade(parent:Group){
  const w=row()
  grocer(w)
  shoemaker(w)
  tavern(w)
  provisions(w)
  neighbours(w)
  footTraffic()
  w.text.finish()
  w.devices.mesh(w.trim.group,lettering,false)
  w.cloth.mesh(w.body.group)
  const {name,x,z}=portgadeSite
  w.body.finish(parent,name,[x,z],354)
  w.trim.finish(parent,'Store Torvegade · Haandværk',amager.point(-4,-101),148)
}
