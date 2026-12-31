import {Group} from 'three'
import {resident} from '../crowd'
import {Activity} from '../exercits/activity'
import {Yard} from '../faelled/yard'
import {turn} from '../faelled/site'
import {catchTub} from '../fishmarket'
import {workman} from '../fladen/crew'
import {Batch,dist,type Frame,type P} from '../geometry'
import {wagonBody} from '../kultorv/loads'
import {team} from '../kultorv/teams'
import {strand} from '../landing'
import {sides} from '../mason'
import {dress,propModel} from '../models'
import type {Activity as Action} from '../people'
import {rectangle,stand} from '../placement'
import {brine} from '../shoal'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {four,funen,lakes,lund,three} from './site'

const {sin,cos,PI}=Math

function buyer(f:Frame,x:number,n:number,u:number,v:number,coat:number,action:Action){
  const p=f.point(x,n),q=f.point(u,v)
  resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),coat,action,0)
}

// The cloth hangs between the wheel rims, over the side boards.
function linen(yard:Yard,f:Frame,trim:number){
  for(const s of sides){
    yard.cloth.patch(36,12,1.002,{field:0xc2b79c,trim,braid:7},(u,v)=>{
      const fold=sin(u*19+v*.621)+.37*cos(u*34-v*.972)
      const d=Math.max(0,v-.416)/.584
      const y=1.479-.157*Math.max(0,1-v/.333)-d*(.371+.128*sin(u*PI)+.029*fold)
      const n=.502+.309*Math.min(1,v/.416)+.026*fold*(.29+d)+.037*d
      return {p:f.pos(-.437+u*1.002+.016*d*fold,y,s*n),grain:[u*1.002,v*.824],
        slack:.018*d,hem:.824*(1-v)}
    })
  }
}

// The seller's grip, wicker basket and pike move together. The same
// working pose is used aboard the boats at Knippelsbro.
function liftPike(root:Group,f:Frame){
  const feet=new Group(),basket=new Group()
  feet.position.set(...f.pos(-2.191,0,.043))
  feet.rotation.y=Math.atan2(f.dx,f.dz)
  feet.add(basket)
  root.add(feet)
  const lift=workman(feet,4,2,0,0,0)
  return (time:number,eye:P)=>{
    const d=dist(eye,f.point(-2.191,.043))
    feet.visible=d<74
    if(!feet.visible)return
    if(!basket.children.length){
      const tray=propModel('wicker',true)
      const fish=propModel('pike')
      fish.position.set(.007,.147,.008)
      fish.rotation.set(PI/2,-.18,.06,'YXZ')
      basket.add(tray,fish)
    }
    const a=1.21*time+.37*sin(.82*time)
    const reach=.5+.5*cos(a),y=.71+.644*reach,z=.398+.149*reach
    basket.position.set(0,y-.098,z)
    lift(time,d,.827+.059*reach,.469-.413*reach,y,z)
  }
}

function lakeFish(yard:Yard,water:Batch){
  wagonBody(lakes,0xd1bb93)
  linen(yard,lakes,0x334557)
  const put=dress(lakes)
  catchTub(water,lakes,'bream',-.817,.911,0,1.267)
  catchTub(water,lakes,'perch',.199,.911,.01,1.193)
  put('dipnet',-.902,1.293,-.56,.262,1.16,-.407,-.383)
  for(const [x,n,kind] of [[-1.812,-1.157,'bream'],[-2.666,-1.091,'perch']] as const){
    catchTub(water,lakes,kind,x,0,n,1.063)
    prop(rectangle(lakes,x,n,.771,.771))
  }
  stand(lakes)('waterPail',-2.084,.897)
  buyer(lakes,-3.18,.426,-2.16,.06,8,'browse')
  buyer(lakes,-3.493,-.988,-2.666,-1.091,7,'stoop')
  buyer(lakes,-1.054,1.458,-2.14,.091,10,'watch')
  buyer(lakes,3.713,1.177,3.828,0,1,'tend')
}

function mackerel(yard:Yard){
  wagonBody(funen,0xb5bab2)
  linen(yard,funen,0x923628)
  const put=dress(funen)
  for(const s of sides)for(const x of [-.804,.171]){
    put('case',x,.898,s*.256,.012*s,[1.13,1.243,1.198])
    put('smoked',x,1.333,s*.274,.058*s,1.017)
  }
  put('smoked',-.385,1.501,-.018,.083,1.274)
  const lay=stand(funen)
  for(const x of [-2.121,-2.925]){
    lay('cask',x,-.44,.23*x)
    put('smoked',x,.869,-.44,-.167*x,.98)
  }
  lay('wicker',-2.073,.241,.15)
  buyer(funen,-2.948,.451,-2.592,-.669,15,'talk')
  buyer(funen,-2.343,-1.381,-2.833,.413,5,'browse')
  buyer(funen,-3.788,-.633,-2.956,-.35,11,'watch')
  buyer(funen,.446,1.398,-.52,.493,3,'watch')
  buyer(funen,3.448,-1.241,3.86,0,4,'tend')
}

function fishHouses(yard:Yard,water:Batch){
  // The halibut notice specifies an outside sale. It is unsigned,
  // separate from the freshwater offer by the business at this address.
  const table=turn(four,4.47,1.513,-.054)
  const put=dress(table)
  for(const s of sides)stand(table)('cask',s*.568,0,.18*s,.929)
  for(let i=-1;i<=1;i++)yard.body.wood.box(0x91623c,table,0,.845,.245*i,2.073,.071,.238)
  prop(rectangle(table,0,0,2.073,.722))
  groundContact(table.point(0,0),Math.atan2(table.dz,table.dx),2.98,1.135,.865)
  put('halibut',-.136,.887,-.114,.112,1.06)
  put('halibut',.357,.924,.093,3.128,.875,-.16)
  put('knife',-.786,.891,.128,-.271,1.14)
  buyer(table,-.036,-.748,.124,.607,3,'tend')
  buyer(table,-1.327,.447,0,-.331,8,'browse')
  buyer(table,1.383,.057,0,.086,10,'watch')
  const shop=dress(three)
  for(const x of [1.046,2.167]){
    catchTub(water,three,x<2?'bream':'perch',x,0,.81,1.29,.223*x)
    prop(rectangle(three,x,.81,.948,.938))
  }
  stand(three)('cask',3.238,.722,.17,1.067)
  shop('board',3.22,.93,.731,-.06,[1.915,1.28,1.886])
  shop('pike',3.251,1.044,.736,-.15,1.144,PI/2)
  buyer(three,3.519,1.657,2.181,.774,2,'talk')
  buyer(three,1.819,1.958,1.221,.757,7,'browse')
}

// The 28 April opening and 10 June sale both give plot 75 behind
// the exchange. This position leaves the Salt Company arch clear.
function saltwater(water:Batch){
  const put=dress(lund)
  for(const x of [15.493,16.56,17.607]){
    catchTub(water,lund,'plaice',x,0,.701,1.288,.191*x)
    prop(rectangle(lund,x,.701,.944,.944))
  }
  stand(lund)('cask',18.819,.752,.531)
  put('board',18.801,.878,.752,.012,[2.19,1.12,2.156])
  for(const u of [-.198,.138])put('plaice',18.822+u,.924,.756,1.522+u,1.163)
  put('dipnet',15.17,.071,.809,.234,1.152,-.187,.758)
  buyer(lund,17.951,1.699,17.172,.811,1,'tend')
  buyer(lund,16.128,1.694,16.54,.675,10,'browse')
  buyer(lund,19.666,1.347,18.733,.758,5,'watch')
}

export function buildFishWagons(parent:Group){
  const yard=new Yard(),water=new Batch()
  const root=new Activity('Fiskertorvet')
  parent.add(root)
  lakeFish(yard,water)
  mackerel(yard)
  fishHouses(yard,water)
  water.mesh(yard.trim.group,brine(),false)
  const salt=new Batch()
  saltwater(salt)
  salt.mesh(parent,brine(),false)
  yard.finish(parent,'Fiskervogne',turn(strand,37,11),151,76)
  const crew=[team(root,lakes,1),team(root,funen,3),liftPike(root,lakes)]
  const centre=strand.point(22,9)
  return (time:number,eye:P)=>{
    root.visible=dist(eye,centre)<105
    if(root.visible)for(const move of crew)move(time,eye)
  }
}
