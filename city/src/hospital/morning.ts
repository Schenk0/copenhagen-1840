import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {axis,pt,route} from '../frederiksstad/site'
import {lines} from '../frederiksstad/workshops'
import {type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Chapel,brass} from '../latin/craft'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {easel} from '../nyhavn/academy/easel'
import {board} from '../nytorv/trade'
import {woodenPump} from '../nytorv/waterpost'
import type {Activity} from '../people'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {prop} from '../world'
import {finish} from './buildings'
import {turn} from './site'

const {PI,sin,cos}=Math
const flax=0xefe2c4,oak=0x865735,beech=0x995f37,coal=0x46382f,blue=0x364948,brown=0x543728
const bearing=Math.atan2(axis.dz,axis.dx)
const set=stand(axis),put=dress(axis)
const at=(x:number,n:number,u:number,v:number,id:number,job:Activity='watch')=>onDuty(pt(x,n),pt(u,v),id,job)
const local=(x:number,n:number,a=0)=>turn(axis,x,n,cos(a),sin(a))

function basket(w:Chapel,f:Frame){
  const p=f.pos
  for(const s of sides){
    const x=s*.511
    for(const t of sides){
      beam(w.body.wood,oak,p(x,.046,t*.317),p(x,.847,-t*.309),.069,.048)
    }
    beam(w.body.wood,oak,p(x,.749,-.341),p(x,.749,.341),.09,.063)
  }
  w.body.wood.box(0x91663e,f,0,.761,0,1.31,.064,.629)
  for(let j=0;j<20;j++){
    const a=PI*j/10,b=a+PI/10
    const arc=(t:number,i:number)=>p((.54+.014*i)*cos(t),.787+.039*i,(.213+.012*i)*sin(t))
    rod(w.trim.wood,beech,arc(a,0),arc(a,7),.015)
    for(let i=0;i<8;i++){
      w.body.wood.quad(i%2?0xb38349:0xce9b64,arc(a,i),arc(a,i+1),arc(b,i+1),arc(b,i))
      if(i===7)rod(w.trim.wood,oak,arc(a,i+1),arc(b,i+1),.023)
    }
  }
  for(const s of sides){
    const c=(i:number)=>p(.168*cos(PI*i/10),1.095+.175*sin(PI*i/10),s*.306)
    for(let i=0;i<10;i++)rod(w.trim.wood,beech,c(i),c(i+1),.024)
  }
  for(let i=0;i<3;i++)w.trim.get('whitewash').box(i%2?0xe5d1b3:0xf0ebd9,f,.018*i,1.011+.054*i,0,.871,.056,.432)
  prop(rectangle(f,0,0,1.289,.644))
}

function nursery(parent:Group){
  const w=new Chapel()
  basket(w,local(165.391,8.917,.017))
  set('hamper',166.33,9.023,-.313)
  at(164.724,8.22,165.342,8.959,9,'stoop')
  at(166.011,7.828,164.724,8.22,10,'talk')
  at(151.721,8.44,153.337,7.913,7,'talk')
  at(153.337,7.913,151.721,8.44,5)
  at(192.613,8.442,191.211,7.338,11)
  at(190.772,7.458,192.613,8.442,8,'talk')
  barrow(pt(173.466,7.603),bearing-.053,'cloth')
  at(172.491,6.422,173.466,7.603,4,'browse')
  marketCart(pt(182.939,30.527),bearing+1.516,1,'bundles')
  at(185.047,29.476,183.023,30.293,4,'tend')
  at(182.073,32.312,181.234,33.126,6,'talk')
  at(180.797,33.938,182.073,32.312,10)
  set('bundle',186.346,28.983,.49)
  set('wicker',179.118,31.476,.72)
  basket(w,local(164.721,29.415,-.22))
  set('chest',165.789,28.897,.132)
  at(164.756,28.628,164.721,29.415,6,'stoop')
  woodenPump(local(149.826,30.11),2)
  lines(w,159.269,41.132,3)
  lines(w,158.479,44.071,1)
  set('washTub',164.916,39.273)
  set('tub',165.81,39.164)
  at(164.513,39.945,164.916,39.273,9,'stoop')
  set('barrelBasket',190.263,44.584,.771)
  barrow(pt(182.797,45.181),bearing+PI,'cargo')
  set('cask',138.854,52.784)
  set('hamper',139.61,52.491,.63)
  set('broom',139.111,51.949,.25)
  set('stool',151.974,87.914)
  at(151.974,87.914,153.419,86.074,14,'flowers')
  put('daisies',152.398,.041,87.471,.361,.956)
  set('basket',152.621,87.817,.223)
  at(152.238,86.417,151.974,87.914,10,'talk')
  at(153.027,86.916,151.974,87.914,19)
  easel(w,pt(161.686,79.389),pt(163.834,97.628))
  at(167.232,82.488,167.68,81.4,6,'stoop')
  set('waterPail',168.013,82.764,.581)
  at(164.723,106.432,166.113,106.541,7,'talk')
  at(166.116,106.583,164.723,106.432,8)
  at(155.173,104.961,160.438,103.432,23,'draw')
  at(154.144,105.731,155.173,104.961,10,'watch')
  at(173.517,104.571,173.627,105.442,19,'browse')
  at(129.352,102.415,130.362,101.26,6,'stoop')
  promenade(route([154.342,24.719],[154.986,29.087],[154.466,43.671],[154.757,61.364],
    [156.426,74.916],[159.178,76.366],[159.886,72.114],[159.764,66.885],[157.277,62.346],
    [155.291,52.421],[155.357,43.31],[159.861,28.318],[159.943,23.227],[156.476,22.876]),111,[
      {at:3.58,clothes:[10],pause:[19.34,4.118]}, {at:42.66,clothes:[7],pause:[68.447,7.26]},
      {at:85.7,clothes:[8],pause:[98.54,8.861]}
    ])
  promenade(route([159.393,91.143],[159.891,99.861],[159.971,116.248],[162.301,122.056],
    [178.287,122.83],[188.813,121.637],[190.286,109.661],[189.611,98.364],
    [184.174,94.667],[169.617,90.315],[162.326,89.927]),107,[
      {at:12.61,clothes:[9],pause:[47.491,11.413]}, {at:45.282,clothes:[8,5]},
      {at:83.89,clothes:[6],pause:[17.615,8.941]}
    ])
  finish(w,parent,'Plejestiftelsen · dagligt arbejde',159,72)
}

function study(parent:Group){
  const w=new Chapel()
  at(158.538,177.738,159.535,178.571,23,'talk')
  at(159.789,178.776,158.538,177.738,24)
  at(157.664,178.526,158.538,177.738,2,'watch')
  at(168.614,176.185,167.611,176.383,5,'browse')
  at(171.268,177.023,168.614,176.185,7,'watch')
  set('chest',166.748,175.724,1.62)
  put('volumes',166.787,.471,175.677,.118)
  set('case',167.643,175.737,.121)
  put('books',167.692,.359,175.733,-.473)
  set('stool',171.429,176.281)
  at(171.422,176.281,164.719,177.28,24,'draw')
  set('hamper',193.82,175.786)
  at(192.541,177.281,193.774,176.96,9,'talk')
  at(193.774,176.96,192.541,177.281,10)
  set('deals',194.937,135.771,1.471)
  set('roundwood',192.542,134.76,1.53)
  at(191.181,135.881,192.542,134.763,4,'stoop')
  at(187.411,137.211,186.324,136.477,23,'talk')
  at(186.324,136.477,187.411,137.211,5)
  barrow(pt(184.926,159.878),bearing,'cargo')
  set('table',170.597,154.668)
  put('books',170.99,.801,154.586)
  put('ledger',170.512,.802,154.673,-1.013)
  set('stool',170.234,153.788)
  at(170.234,153.788,170.512,154.677,24,'draw')
  at(171.617,154.127,170.243,154.296,23,'talk')
  at(168.189,153.343,170.234,153.788,3,'watch')
  lines(w,127.328,159.212,2)
  set('washTub',129.326,157.484)
  set('pail',128.668,157.447)
  at(129.397,156.866,129.326,157.484,8,'stoop')
  promenade(route([145.521,161.529],[146.448,148.917],[153.384,142.832],[163.671,142.154],
    [172.448,142.285],[175.821,149.242],[175.551,162.971],[174.761,167.339],
    [174.363,160.226],[172.192,152.498],[167.693,145.996],[154.451,145.979],
    [148.311,151.256],[146.883,157.174]),112,[
      {at:26,clothes:[2,24],pause:[61.302,6.022]}, {at:73,clothes:[23]}
    ])
  finish(w,parent,'Academiets Gaard',162,153)
}

function shade(w:Chapel,g:Frame,width:number,d:number,cloth:MarketCloth,border:number){
  const p=g.pos
  const eaves=2.664,height=3.516
  for(const s of sides){
    const x=width*.5*s
    for(const n of [0,d]){
      const h=n===0?height:eaves
      w.body.wood.box(oak,g,x,h/2,n,.114,h,.113)
      w.body.stone.box(0x988369,g,x,.139,n,.247,.277,.253)
      w.trim.iron.box(coal,g,x,h-.312,n,.129,.072,.126)
      prop(rectangle(g,x,n,.205,.211))
    }
    beam(w.body.wood,beech,p(x,height-.063,0),p(x,eaves-.063,d),.132,.109)
    beam(w.body.wood,oak,p(x,eaves-.738,d),p(x-.646*s,eaves-.069,d),.091,.084)
  }
  for(const n of [0,d])w.body.wood.box(oak,g,0,(n?eaves:height)-.088,n,width+.204,.137,.134)
  cloth.patch(40,12,width,{field:flax,trim:border,braid:2},(u,v)=>{
    const y=height-v*(height-eaves)-.246*sin(v*PI)+.028*sin(66*u+v)
    return {p:p((width+.09)*(u-.5),y,d*v),grain:[u*width,v*d],slack:.06*sin(v*PI),hem:0}
  })
  cloth.patch(56,3,width,{field:flax,trim:border,braid:1},(u,v)=>{
    const drop=.216-.042*cos(u*PI*32)
    return {p:p((width+.09)*(u-.5),eaves+.023-v*drop,d+.017*cos(u*PI*43)),
      grain:[u*width,v*.246],slack:.297*v,hem:drop*(1-v)}
  })
}

function kitchen(parent:Group){
  const w=new Chapel()
  const cloth=new MarketCloth()
  const f=local(183.228,-42.186)
  shade(w,f,8.772,3.184,cloth,0x7d4237)
  const put=dress(f)
  for(const x of [-1.22,.093,1.419]){
    put('table',x,.006,2.489,0,[1.15,1.209,1.109])
  }
  prop(rectangle(f,.026,2.498,3.923,.821))
  for(let i=0;i<4;i++){
    const x=.748+i*.226
    for(let j=0;j<i+1;j++)put('bowl',x,.974+j*.046,2.61,0,.641)
  }
  put('ladle',-.698,.983,2.716,.511)
  put('pitcher',.051,.974,2.216)
  put('rye',.282,.974,2.692,.753)
  put('knife',.407,.975,2.475,-.43)
  const potX=-1.447
  turnings(w.body.iron,0xa65d3b,f,potX,2.488,[[.976,.219],[1.067,.318],[1.334,.331],[1.387,.347],[1.434,.334],[1.434,.286]],14)
  w.trim.get('chips').post(0x7e552e,f.point(potX,2.488),1.362,1.364,.293,.299,14)
  for(const s of sides)rod(w.trim.iron,brass,f.pos(potX+.327*s,1.224,2.317),f.pos(potX+.327*s,1.27,2.639),.017)
  board(w,turn(f,0,3.109,1,0),0,2.461,2.988,'SPISEKJØKKEN',blue,.394)
  at(182.228,-40.444,182.03,-39.539,9,'tend')
  at(184.461,-40.459,184.674,-39.71,6,'stoop')
  at(183.623,-38.765,183.417,-39.721,24,'browse')
  at(182.578,-38.33,183.387,-39.224,7)
  at(181.614,-38.12,182.578,-38.33,8,'talk')
  at(180.381,-37.677,181.614,-38.12,19)
  at(179.825,-37.411,181.338,-38.077,10,'talk')
  set('cask',186.558,-41.168)
  set('sack',186.467,-40.289)
  set('case',187.231,-40.793)
  set('basket',186.075,-40.816)
  marketCart(pt(198.882,-39.851),bearing+.19,3,'greens')
  set('sack',197.676,-38.452)
  at(198.782,-38.372,198.871,-39.812,4,'stoop')
  at(199.854,-38.191,198.782,-38.372,6,'talk')
  barrow(pt(171.358,-39.832),bearing-.579,'food')
  lines(w,175.043,-60.12,3)
  lines(w,182.712,-68.473,1)
  set('washTub',188.101,-66.121)
  at(188.018,-66.783,188.101,-66.121,9,'stoop')
  set('tub',188.956,-66.659,.831)
  woodenPump(local(159.161,-42.851),2)
  set('lumber',119.682,-63.863,1.23,.77)
  set('hawser',126.518,-57.845,.179,.618)
  at(122.664,-45.946,122.645,-46.847,6,'stoop')
  set('stool',128.093,-50.916)
  at(128.093,-50.916,122.645,-46.847,8,'draw')
  set('chest',202.393,-9.416,.125)
  set('case',203.444,-9.716)
  at(203.261,-8.897,203.434,-9.811,9,'stoop')
  at(201.413,-8.78,202.393,-9.416,3,'talk')
  at(200.033,-8.678,201.413,-8.78,10)
  at(166.713,-9.124,165.482,-8.447,7,'talk')
  at(165.482,-8.447,166.713,-9.124,2)
  barrow(pt(185.782,-8.374),bearing,'cloth')
  at(186.742,-7.16,185.782,-8.374,5,'browse')
  promenade(route([166.213,-26.045],[173.983,-28.687],[185.571,-29.477],[207.152,-29.13],
    [213.101,-34.541],[212.081,-45.473],[209.053,-48.424],[207.141,-45.732],
    [204.442,-36.449],[196.727,-33.112],[178.549,-34.337],[166.444,-34.041],
    [161.138,-31.522],[161.732,-28.986]),124,[
      {at:15.046,clothes:[9,7]},{at:37.28,clothes:[3],pause:[52.213,4.334]},
      {at:78.325,clothes:[5,6],pause:[102.482,3.771]},{at:98.679,clothes:[8]}
    ])
  cloth.mesh(w.body.group)
  finish(w,parent,'Almindelig Hospital · forplejning',180,-41)
}

function reading(parent:Group){
  const w=new Chapel()
  at(280.737,-9.008,282.031,-8.827,23,'talk')
  at(282.031,-8.827,280.737,-9.008,24)
  at(281.538,-7.634,280.737,-9.008,3)
  at(294.353,-9.834,292.119,-9.38,8,'talk')
  at(293.046,-9.257,294.353,-9.834,10)
  barrow(pt(274.513,-7.879),bearing,'cargo')
  set('chest',278.132,-8.337,1.67)
  put('volumes',278.159,.477,-8.436,.067)
  at(277.447,-7.626,278.132,-8.337,4,'stoop')
  set('table',265.398,-33.141)
  put('ledger',265.475,.805,-33.213,-.49)
  put('ink',265.738,.807,-32.977)
  set('stool',265.383,-33.941)
  at(265.383,-33.941,265.537,-32.212,24,'draw')
  set('chest',266.813,-33.491,.165)
  put('books',266.822,.477,-33.345,.234)
  set('case',267.646,-33.581,.556)
  at(266.327,-32.682,265.543,-33.18,7,'browse')
  lines(w,248.432,-66.132,2)
  set('basket',259.419,-65.774)
  set('tub',260.626,-65.562)
  at(260.447,-66.218,260.626,-65.562,9,'stoop')
  barrow(pt(265.573,-77.579),bearing-.711,'cloth')
  at(287.338,-71.225,284.134,-63.21,16,'flowers')
  at(286.215,-70.527,287.338,-71.225,10,'talk')
  set('daisies',287.164,-70.635)
  set('wicker',288.694,-70.615)
  set('cask',306.369,-57.246)
  set('hamper',306.173,-56.387)
  at(305.76,-56.76,306.369,-57.246,3,'stoop')
  promenade(route([270.68,-25.393],[270.113,-47.874],[271.172,-64.119],
    [280.346,-67.61],[284.948,-62.736],[284.057,-53.234],[281.39,-52.548],
    [278.617,-56.017],[269.442,-59.725],[270.401,-46.57],[269.991,-29.975]),117,[
      {at:4.381,clothes:[6],pause:[37.194,5.674]}, {at:39.229,clothes:[23,24]},
      {at:80.717,clothes:[7]}
    ])
  finish(w,parent,'Classens Gaard',268,-42)
}

function inn(parent:Group){
  const w=new Chapel()
  const cloth=new MarketCloth()
  const f=local(449.971,22.24)
  shade(w,f,9.708,6.319,cloth,0xa14232)
  board(w,turn(f,0,6.289,1,0),0,2.383,4.711,'TOLDBOD BØRSEN',brown,.517)
  const put=dress(f)
  for(const [i,[x,n]] of [[-2.773,2.144],[1.402,2.141],[-2.63,5.273],[2.774,5.265]].entries()){
    put('table',x,.008,n,0,[1.364,1.062,1.094])
    prop(rectangle(f,x,n,1.536,.807))
    put('tableLinen',x,.862,n)
    put('flagon',x-.439,.888,n-.078,.12)
    put(i%2?'rye':'biscuits',x-.139,.887,n+.176,.515,.831)
    put('coffeeCup',x+.425,.887,n+.141,.68)
    put('coffeeCup',x-.516,.887,n+.186,-.61)
    put('decanter',x+.351,.887,n-.154)
    put('saucers',x-.093,.887,n-.223)
    for(const s of sides){
      const u=x+.347*s,v=n+s*.906
      if(i===2&&s===1)continue
      put('empireChair',u,.008,v,s<0?-.09:PI+.203)
      prop(rectangle(f,u,v,.446,.483))
    }
  }
  at(448.812,26.171,448.963,24.487,3,'talk')
  at(449.363,25.098,448.812,26.171,10)
  at(451.41,26.942,452.747,27.447,9,'browse')
  at(448.941,29.621,449.998,29.164,7,'talk')
  at(449.998,29.164,448.941,29.621,5)
  set('cask',454.574,30.067)
  set('basket',455.311,30.143)
  set('tub',455.912,29.369)
  barrow(pt(446.073,41.132),bearing,'food')
  set('stool',453.813,8.427)
  at(453.813,8.427,454.15,7.484,16,'flowers')
  set('daisies',454.57,8.336)
  set('basket',452.931,8.343)
  at(454.581,7.531,453.813,8.427,10,'talk')
  at(466.442,8.415,465.443,7.988,23,'talk')
  at(465.443,7.988,466.442,8.415,2)
  set('chest',467.623,8.527,.327)
  set('bundle',468.342,8.263)
  const crate=stand(local(477.836,17.196))
  crate('case',0,0,-.344)
  at(478.494,17.761,477.836,17.196,4,'browse')
  cloth.mesh(w.body.group)
  finish(w,parent,'Gjæstgivergaarden',451,28)
}

function service(parent:Group){
  const w=new Chapel()
  lines(w,369.623,106.481,3)
  set('nested',374.496,104.286,.22)
  set('washTub',375.447,104.223)
  at(374.84,103.354,375.447,104.223,8,'stoop')
  woodenPump(local(391.482,66.173),1)
  marketCart(pt(375.779,79.621),bearing-.073,2,'tubs')
  at(375.392,78.116,375.779,79.621,4,'tend')
  at(374.218,77.633,375.392,78.116,3,'talk')
  set('case',373.613,82.134)
  set('cask',372.66,81.981)
  set('sack',373.122,82.774,.644)
  at(376.977,84.073,376.049,81.552,24,'draw')
  barrow(pt(362.116,38.813),bearing+.235,'cloth')
  set('lumber',361.726,35.04)
  at(391.947,41.333,392.611,41.211,6,'watch')
  set('case',392.551,41.324)
  set('cask',393.476,41.972)
  set('cask',427.243,44.876)
  set('cask',426.427,44.691)
  at(427.337,45.589,427.243,44.876,5,'tend')
  set('roundwood',347.174,38.623,1.759,.822)
  lines(w,338.441,30.192,1)
  at(340.611,29.115,340.411,30.411,9,'tend')
  set('wicker',341.434,28.984,.69)
  set('washTub',342.392,29.291)
  set('table',301.872,114.73)
  put('decanter',301.552,.809,114.72)
  put('utensils',302.047,.809,114.729)
  at(301.885,113.876,301.872,114.73,6,'stoop')
  barrow(pt(293.999,95.842),bearing+.132,'cloth')
  set('sack',300.407,53.843)
  set('bundle',300.972,53.857)
  at(300.586,54.679,300.407,53.843,4,'stoop')
  finish(w,parent,'Vejen til Toldboden',362,68)
}

export function occupations(parent:Group){
  nursery(parent)
  study(parent)
  kitchen(parent)
  reading(parent)
  inn(parent)
  service(parent)
}
