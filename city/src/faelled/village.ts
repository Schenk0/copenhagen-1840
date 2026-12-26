import type {Group} from 'three'
import {random,type Frame} from '../geometry'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Fowl} from '../nytorv/fowl'
import {beam} from '../timbers'
import {buildWing,type Exterior} from '../wing'
import {prop} from '../world'
import {at,avenue as f,box,fork,gate,keepers,milk,stalls,town,turn} from './site'
import {Yard,canopy,dray,flax,floor,iron,madder,oak,pile,rail,split,stand,tar,tether} from './yard'

const cream=[0xe7d2a3,0xdaaa66,0xe5d6b7,0xb87952,0xcac0a2,0xd7b378]
const paint=[0x304c42,0x714833,0x375261,0x463f31,0x6a3726]
type Home=typeof town[number]

export function cottage(w:Yard,h:Home,id:number){
  const {f,w:width,d}=h
  const bays=Math.round(width/2.366)
  const inn=id===0,shop=id===2||id===4
  const door=Math.floor(bays*.5)
  const wood=paint[id%5]
  const front:Exterior={family:'render',colour:cream[id%6],sash:id%3?0xdbd1bb:wood,wood,bays,
    rows:inn?[[.727,2.569],[3.283,4.956]]:shop?[[.882,2.217]]:[[.811,2.389]],
    door:[door],shutter:inn?[0,1,bays-2,bays-1]:[0,bays-1]}
  const end={...front,bays:2,door:[],shutter:[]}
  const high=inn?5.533:shop?2.731:3.093
  const base=floor(f)
  w.raise(base,()=>buildWing(w,h,{
    front,back:{...front,door:[1],shutter:[]},end,otherEnd:shop?undefined:end,
    roof:{tile:[0xa95234,0x8e4a36,0x99432a,0x7d4631][id%4],high,rise:d*.429,
      hip:shop?1.189:.517,dormers:inn?[width*.341,width*.661]:id%2?[width*.61]:[],
      stacks:width>16?[.222,.77]:[.271]}
  },821+id*57))
  w.body.stone.box(0x88755e,f,0,base-.252,0,width+.087,.721,d+.077)
  const x=width*((door+.5)/bays-.5)
  w.body.stone.box(0x95836b,f,x,base+.061,d/2+.247,1.871,.221,.58)
  if(id%3===0)for(const s of sides)for(let k=0;k<=bays;k++){
    const u=width*(k/bays-.5)
    w.trim.wood.box(wood,f,u,base+high*.5,s*(d*.5+.019),.117,high-.146,.094)
  }
  for(const s of sides){
    const u=s*(width*.5-.062),n=.5*d+.061
    w.body.wood.box(wood,f,u,base+high*.5,n,.169,high-.078,.136)
    if(inn||id%2)dress(f)('plantpot',x+s*1.35,floor(f,x+s*1.35,n+.34),n+.34,1.12*s,1.171)
  }
}

function jug(w:Yard,g:Frame,flowers=false){
  const put=dress(g),y=pile(g,'table',0,0)+.799
  put('flagon',.421,y,-.217)
  put('pitcher',-.364,y,-.076,.321)
  put('board',-.039,y,.033,.251)
  put('rye',-.063,y+.036,.055,1.121,.867)
  put(flowers?'posy':'cheese',.383,y,.112,1.72,.84)
  put('bowl',-.392,y,.179,.217)
  if(flowers){
    const pole=turn(g,-.931,-.912)
    const h=floor(pole)
    w.body.wood.post(oak,[pole.x,pole.z],h,h+2.363,.062)
    prop(box(pole,0,0,.135,.135))
    for(let i=0;i<10;i++){
      const c=i%2?0x64705a:flax
      w.cloth.patch(4,4,.841,{field:c,trim:0xa68650,braid:1},(u,v)=>{
        const a=(i+u)*Math.PI/5,r=.034+1.933*v
        return {p:pole.pos(r*Math.cos(a),h+2.549-v*v*.527-.11*v*Math.sin(Math.PI*u),r*Math.sin(a)),
          grain:[u*.841,v*1.984],hem:1.9*(1-v),slack:.12*v}
      })
    }
  }
}

function taproom(w:Yard,parent:Group){
  const inn=town[0].f
  const y=floor(inn)
  const front=turn(inn,-2,4.233)
  const beamEnd=turn(front,0,.752,-Math.PI/2)
  beam(w.body.wood,tar,front.pos(0,y+3.256,-.536),front.pos(0,y+3.256,1.677),.164,.162)
  beam(w.body.wood,tar,front.pos(0,y+3.883,-.575),front.pos(0,y+3.261,.418),.114,.11)
  for(const s of sides)rod(w.trim.iron,iron,beamEnd.pos(.517*s,y+3.219,0),beamEnd.pos(.517*s,y+2.912,0),.026)
  for(const s of sides)legend(w.body,turn(beamEnd,0,s*.081,s>0?0:Math.PI),0,y+2.623,0,1.621,.581,['ØL & VIIN'])
  const q=turn(f,9.491,7.621,-.221)
  jug(w,q,true)
  pile(q,'stool',1.117,.111)
  stand(q,1.117,.111,0,0,14,'sell')
  stand(q,-1.013,.42,.338,-.21,6,'talk')
  stand(q,-1.211,1.763,-.661,.21,1)
  pile(f,'cask',3.261,11.284,.376,.913)
  pile(f,'cask',2.632,11.031,.422,.851)
  pile(f,'nested',13.28,10.431)
  pile(f,'case',13.1,9.592)
  stand(f,2.187,10.184,2.636,11.492,4,'tend')
  stand(f,1.486,8.243,2.435,10.156,18,'talk')
  stand(f,-3.441,3.911,-1.14,2,19,'greet')
  rail(w,at(-6,-11.78),at(-1,-11.78))
  tether(parent,f,-4.76,-9.873,-1.571,5)
  tether(parent,f,-2.433,-9.921,-1.491,2)
  stand(f,-1.457,-10.433,-2.153,-11.588,23,'watch')
  dray(w,turn(f,10.21,-10.581,-.219),'field')
  stand(f,10.972,-9.233,10,-10.3,5,'tend')
  stand(f,13.512,-12.576,11.15,-9.272,3)
  pile(f,'sack',8.01,-11.326)
  pile(f,'hamper',6.899,-11.110)
  pile(f,'basket',7.117,-10.542)
  const post=gate.point(.48,-4.621),h=floor(gate,.48,-4.621)
  w.body.wood.post(0x685339,post,h,h+3.48,.117,.091)
  prop(box(gate,.48,-4.621,.25,.25))
  const board=turn(gate,.48,-4.621,Math.PI*.57)
  legend(w.body,board,-.281,h+2.884,.123,1.943,.298,['VIBENSHUUS'])
  legend(w.body,turn(board,0,0,-1.143),.461,h+2.469,.123,1.817,.298,['BLEGDAMME'])
}

function dairy(w:Yard){
  const q=milk
  canopy(w,q,3.8,3.2,false)
  const put=dress(q)
  const y=pile(q,'table',-1.771,-1.96)+.798
  put('pitcher',-1.443,y,-2.034,.782,1.37)
  put('bowl',-1.718,y,-1.762)
  put('ewer',-2.096,y,-2.152,.831)
  put('flagon',-1.931,y,-2.083,.772)
  stand(q,-1.687,-2.784,-2.12,-1.217,8,'tend')
  stand(q,-1.969,-.991,-1.468,-2.14,7,'talk')
  stand(q,-2.971,-1.136,-1.882,-2.319,19)
  pile(q,'tub',1.049,-1.974)
  pile(q,'washTub',1.976,-2.126,-.337)
  pile(q,'waterPail',1.896,-1.473,.927)
  pile(q,'stool',1.389,-.883)
  stand(q,1.389,-.883,1.08,-1.681,16,'sell')
  for(let i=0;i<4;i++)pile(q,i%2?'waterPail':'pail',3.397,4.418-.567*i,-.731*i)
  dray(w,turn(q,-6.244,-.97,-1.653),'pails')
  pile(q,'nested',-7.716,-1.868)
  stand(q,-7.707,-.797,-6,-1.33,4,'stoop')
  stand(q,-7.328,1.083,-5,-.4,11,'talk')
  stand(q,-8.664,.347,-6,1,6,'talk')
  rail(w,at(61,-13),at(73,-16))
  rail(w,at(81,-16),at(114,-17))
  rail(w,at(111,-68),at(62,-62))
  rail(w,at(117,-33),at(119,-64))
  stand(f,77,-21,87,-42,5)
  stand(f,79.121,-19.67,77,-21,2,'talk')
  const tub=turn(q,12.142,-.175,.161)
  pile(tub,'washTub',0,0,.173,1.384)
  stand(tub,-.315,1.182,0,0,9,'stoop')
  pile(tub,'pail',-.83,.444)
  stand(tub,1.337,.44,0,1.112,8,'talk')
}

function provision(w:Yard){
  const field=turn(stalls,-2.43,-1.61,.046)
  const put=dress(field)
  const y=pile(field,'table',0,0,0,1.27)+1.016
  put('roots',.372,y,.17,.073,.783)
  put('greens',-.318,y,.149,.813,.731)
  put('wicker',-.284,y,-.163,0,.741)
  pile(field,'basket',.593,.831)
  stand(field,-.421,.91,.26,.12,7,'tend')
  stand(field,.844,-1.18,.462,.488,8,'talk')
  stand(field,1.731,.234,-.773,-.11,9)
  dray(w,turn(stalls,-6.384,-.314,1.432),'pails')
  for(const x of [34,93])rail(w,at(-x*.315-6,x),at(-x*.315-10,x+12))
  rail(w,at(14.381,41),at(15.423,64))
  const poultry=new Fowl(),rand=random(108)
  for(let i=0;i<9;i++){
    const x=-4+rand()*1.34,n=41+rand()*6.136
    poultry.place('hen',f,x,floor(f,x,n),n,rand()*6.29,.87+.22*rand(),i%2?0xffffff:0xb8a285)
  }
  poultry.mesh(w.trim.group)
  stand(f,-5.151,44.395,-2.816,43.72,7,'stoop')
  pile(f,'pail',-5.992,44.11)
  stand(f,-30.432,59.374,-31.383,60.793,10,'talk')
  stand(f,-30.948,60.741,-29.781,59.973,17)
  stand(f,-44.713,117.332,-47.288,112.933,3)
  pile(f,'case',-45.227,119.138)
  pile(f,'bundle',-44.732,118.488,.702)
}

export function village(parent:Group){
  const w=new Yard()
  town.forEach((h,i)=>cottage(w,h,i))
  taproom(w,parent)
  provision(w)
  dairy(w)
  w.finish(parent,'Vejen til Fælleden',f,511,198)
}

export function keeper(parent:Group){
  const w=new Yard()
  const put=dress(fork)
  keepers.forEach((h,i)=>cottage(w,h,i+7))
  const y=floor(fork,1,5.641)
  for(const s of sides){
    const p=fork.point(0,s*4.74)
    const h=floor(fork,0,s*4.74)
    w.body.wood.post(oak,p,h,h+2.173,.187,.178,4)
    for(let j=0;j<4;j++)w.body.wood.post(j%2?madder:flax,p,h+.992+j*.284,h+1.276+j*.284,.184,.186,4)
    prop(box(fork,0,s*4.74,.349,.347))
  }
  beam(w.body.wood,madder,fork.pos(0,y+.751,6.446),fork.pos(0,y+7.186,2.918),.181,.194)
  beam(w.body.wood,split,fork.pos(0,y+.77,7.317),fork.pos(0,y+1.816,4.811),.668,.596)
  for(let i=0;i<5;i++){
    const start=.188+.17*i
    const a=(t:number)=>fork.pos(0,y+.751+6.435*t,6.446-3.528*t)
    beam(w.body.wood,flax,a(start),a(start+.081),.191,.211,0)
  }
  rod(w.body.iron,iron,fork.pos(-.37,y+1.658,5.883),fork.pos(.37,y+1.658,5.883),.106)
  for(const x of [-.157,.157])w.body.wood.box(oak,fork,x,y+.902,5.883,.134,1.93,.208)
  prop(box(fork,0,6.113,.772,2.719))
  stand(fork,-.91,4.919,-1.3,2,12,'sentry')
  stand(fork,1.732,6.649,3.44,6.173,1,'talk')
  stand(fork,3.018,6.585,2.021,5.159,4)
  pile(fork,'cask',-4.726,9.659)
  pile(fork,'pail',-4.27,8.863)
  const h=pile(fork,'table',6.082,9.53)+.799
  put('flagon',5.723,h,9.66)
  put('board',6.32,h,9.415)
  put('rye',6.34,h+.043,9.411,1.03,.82)
  stand(fork,6.33,8.601,6.644,9.763,5,'tend')
  rail(w,fork.point(2,-12.861),fork.point(10,-12.492))
  tether(parent,fork,5.7,-10.69,-1.571,1)
  stand(fork,6.901,-11.713,5.411,-12.66,4,'stoop')
  dray(w,turn(fork,-16.861,11.413,-1.461),'timber')
  stand(fork,-17.949,10.32,-15,11.72,8)
  rail(w,fork.point(-23.51,7.832),fork.point(-20.79,22.996))
  rail(w,fork.point(12.683,12.467),fork.point(17.733,23.111))
  w.finish(parent,'Bommen ved Nørre Allé',fork)
}
