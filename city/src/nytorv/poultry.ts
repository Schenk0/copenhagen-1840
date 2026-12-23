import type {Group} from 'three'
import {resident} from '../crowd'
import {marketCart} from '../farm'
import {random} from '../geometry'
import {Chapel} from '../latin/craft'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {prop} from '../world'
import {hamper} from './baskets'
import {birds,carts,pumps} from './fair'
import {Fowl} from './fowl'
import {centre} from './well'
import {woodenPump} from './waterpost'

function pannier(w:Chapel,cloth:MarketCloth,flock:Fowl,id:number){
  const {f,outfit,customer,goose,raised}=birds[id]
  const angle=Math.atan2(f.dz,-f.dx)
  const width=goose?1.347:1.168,depth=goose?.737:.691
  const level=raised?.414:.023
  const put=dress(f),set=stand(f)
  if(raised){
    for(const s of [-1,1])put('trestle',width*.32*s,.001,0,Math.PI*.5,1.019)
    w.body.wood.box(0x885936,f,0,level-.012,0,width+.177,.051,depth+.098)
    cloth.throw(f,(id%2?.24:-.21),level+.018,depth*.5-.23,.574,.315,id+1)
  }
  hamper(w,f,level,width,depth,goose?.316:.213,801+id*6229)
  prop(rectangle(f,0,0,width+.077,depth+.066))
  if(goose){
    const white=[0xfffdfb,0xf7f4da,0xb7b0a7,0xe6e1d6]
    for(let j=0;j<3;j++){
      const k=(j+id)%4
      const turn=[.51,-.27,2.911,-.519,.735,-.109][(id+j)%6]
      flock.place('goose',f,(j-1)*.39,level+.066,j===1?.061:-.058,turn,.918+.042*k,white[k])
    }
  }else{
    const feather=[0xf1d3c4,0xa59c99,0xfffcf6,0xc1bdba,0xe6d295]
    for(let j=0;j<4;j++){
      const k=(j+id)%5
      const n=k%2?.058:-.018
      flock.place('hen',f,(j-1.5)*.274,level+.056,n,k%2?.18:2.994,.871+.033*k,feather[k])
    }
  }
  const s=id%2?1:-1
  const x=s*(width*.5+.392)
  const rnd=random(1643+id*1542)
  if(id%3===0){
    set('wicker',x,-.438,rnd(),1.062)
    set('stand',-x,-.602,rnd(),.906)
    put('eggs',-x,.434,-.602,rnd(),.946)
  }else{
    set('eggs',x,-.026,rnd())
    set(id%3===2?'sack':'pail',-x,-.182,rnd())
    set('wicker',x+.188*s,-.864,rnd(),.957)
  }
  if(raised){
    resident(f.point(.153*s,-.865),angle+.094*s,outfit,customer?'talk':'browse')
  }else{
    put('trestle',.086*s,.011,-.97,.142*s,[.722,1,.787])
    resident(f.point(.086*s,-.97),angle+.142*s,outfit,'sell')
  }
  if(customer)resident(f.point(-s*.347,1.108),angle+Math.PI-.217*s,customer,id%2?'talk':'stoop')
}

export function poultry(parent:Group){
  const w=new Chapel(),cloth=new MarketCloth(),flock=new Fowl()
  birds.forEach((_,id)=>pannier(w,cloth,flock,id))
  for(const {f,coat,load} of carts){
    marketCart([f.x,f.z],Math.atan2(f.dz,f.dx),coat,load)
  }
  for(const [i,p] of pumps.entries())woodenPump(p,i)
  cloth.mesh(w.trim.group)
  flock.mesh(w.trim.group)
  w.body.finish(parent,'Gammel Torv · bukke',centre,117)
  w.trim.finish(parent,'Gammel Torv · fjerkræ',centre,67)
  w.fine.finish(parent,'Gammel Torv · pileflet',centre,53)
}
