import type {Group} from 'three'
import {along,dist,type Frame} from '../geometry'
import {Chapel,brass,cream,gilt} from '../latin/craft'
import {sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {prop} from '../world'
import {rectangle} from '../placement'
import {sphere,turnings} from '../trinity/carving'
import {vase} from '../spirit/ornament'
import {forecourt,yardWalls} from './courts'
import {axis,pt,turn} from './site'

const buff=0xccae84,red=0x9c5941,iron=0x332f2b,slate=0x53463c,ash=0xb3a187

function wrought(w:Chapel,f:Frame,length:number){
  const {body,trim}=w
  const p=f.pos
  body.stone.box(ash,f,length/2,.161,0,length,.432,.482)
  for(const s of [.37,.831,2.489,2.726])body.iron.box(iron,f,length/2,s,0,length,.068,.071)
  const count=Math.ceil(length/.187)
  for(let i=0;i<=count;i++){
    const u=length*i/count
    const h=2.803+.174*(i%2)
    body.iron.box(iron,f,u,(h+.319)/2,0,.033,h-.317,.033)
    trim.iron.post(brass,f.point(u,0),h,h+.131,.052,.007,4)
    if(i%2!==0)continue
    for(const s of sides){
      const a=p(u,.429,0),b=p(u+.176*s,.577,0),c=p(u,.791,0)
      rod(trim.iron,iron,a,b,.015,4)
      rod(trim.iron,iron,b,c,.015,4)
    }
  }
  for(let i=1;i<4;i++){
    const u=length*i/4
    body.stone.box(cream,f,u,1.492,0,.576,3.019,.65)
    body.stone.box(buff,f,u,3.032,0,.753,.176,.758)
    sphere(trim.stone,cream,f,u,3.318,0,.247)
  }
  prop(rectangle(f,length/2,0,length,.371))
}

function screen(w:Chapel,f:Frame,length:number,church:boolean,id:number){
  const {body,trim}=w
  const h=church?1.932:1.381+(id%4)*.243
  const b=body.get(church?'render':id%3?'straw':'red')
  const tone=church?0xb5ab9a:id%3?0xc1a981:red
  body.stone.box(0x887b6a,f,length/2,.128,0,length,.371,.523)
  b.box(tone,f,length/2,(h+.172)/2,0,length,h-.159,.359)
  const segments=Math.max(1,Math.round(length/5.33))
  for(let i=0;i<=segments;i++){
    const x=i*length/segments
    b.box(tone,f,x,h/2,0,.557,h,.486)
    body.stone.box(ash,f,x,h+.037,0,.651,.151,.575)
    if(church)body.stone.box(cream,f,x,h+.17,0,.71,.123,.619)
  }
  body.stone.box(church?cream:red,f,length/2,h-.022,0,length,.117,.459)
  for(let i=0;i<Math.floor(length/.42);i++){
    const u=i*.42+.21
    trim.stone.box(church?ash:id%3?red:slate,f,u,h+.067,0,.414,.106,.484)
  }
  prop(rectangle(f,length/2,0,length,.448))
}

function gate(w:Chapel,f:Frame,gap:number,palace=false){
  const {body,trim}=w
  const height=palace?4.631:3.168,depth=palace?1.037:.834
  for(const s of sides){
    const x=(gap/2+.033)*s
    body.stone.box(cream,f,x,height/2,0,depth,height,depth)
    for(const [h,y,k] of [[.213,.449,1.23],[.519,.171,1.174],[height-.631,.081,1.141],
      [height-.117,.32,1.329],[height+.157,.18,1.482]]){
      body.stone.box(ash,f,x,h,0,depth*k,y,depth*k)
    }
    for(const a of sides){
      const side=turn(f,x,a*.501*depth,a,0)
      raised(trim.stone,ash,side,0,height*.485,0,depth-.224,height-1.583,.058,.066)
      raised(trim.stone,cream,side,0,height*.485,.049,depth-.311,height-1.691,.043,.049)
    }
    if(palace){
      vase(w,f,x,height+.248,0,2.114,cream,true)
      dress(f)('sconce',x,2.021,depth*.534,0,1.621)
    }else{
      const base=height+.213
      turnings(trim.stone,cream,f,x,0,[[base,.242],[base+.12,.166],[base+.192,.205]],9)
      sphere(body.stone,ash,f,x,base+.397,0,.303,9)
      sphere(trim.iron,brass,f,x,base+.708,0,.061,6)
    }
    prop(rectangle(f,x,0,depth*1.173,depth*1.173))
  }
  if(palace){
    // Wrought-iron central cartouche above the clear carriage opening.
    const top=5.28,rise=1.097
    const p=(u:number,y:number,n:number)=>f.pos(u,top-rise*(2*u/gap)**2+y,n)
    for(let i=-16;i<16;i++){
      const left=i*gap/32,right=left+gap/32
      for(const h of [-.339,0])rod(body.iron,iron,p(left,h,0),p(right,h,0),.044)
      rod(trim.iron,iron,p(left,-.339,0),p(right,0,0),.022,5)
      if(i%2===0)sphere(trim.iron,gilt,f,left,top-rise*(2*left/gap)**2+.057,0,.07)
    }
    for(const s of sides){
      const show=turn(f,0,.074*s,s,0)
      const put=dress(show)
      put('festoon',s*1.866,5.052,0,0,.569)
      put('shellKey',0,4.676,0,0,.832)
    }
    dress(f)('giltCrown',0,5.161,0,0,.764)
  }else{
    for(const s of sides){
      const g=turn(f,0,s*.105,s,0)
      course(trim.stone,ash,g,-gap*.5,gap*.5,height-.218,
        [[-.151,-.491],[-.151,.096],[.061,.124],[.107,.194],[.152,.218],[.154,-.355]])
      const step=gap/23
      for(let j=0;j<=23;j++){
        const x=step*(j-11.5)
        body.iron.box(iron,g,x,height-.51,-.079,.027,.342,.027)
      }
    }
    body.iron.box(iron,f,0,height-.688,0,gap,.079,.084)
  }
}

export function enclosures(parent:Group){
  const w=new Chapel()
  for(const [i,[p,q]] of yardWalls.entries()){
    const a=pt(...p),b=pt(...q),f=along(a,b),length=dist(a,b)
    if(Math.abs(p[1]-175.393)<.001)wrought(w,f,length)
    else screen(w,f,length,i<=7,i)
  }
  const main=turn(axis,forecourt,175.393,1,0)
  gate(w,main,7.154,true)
  for(const n of [108.304,137.19])gate(w,turn(axis,-312.5,n,0,-1),4.772)
  gate(w,turn(axis,-112.797,282.436,1,0),6.202)
  gate(w,turn(axis,-203.111,94.531,-1,0),4.834)
  for(const [x,n] of [[-385.625,199.872],[-371.53,303.263],[-337.539,297.09],[-120.602,233.843]]){
    for(const s of sides){
      const u=x+s*2.214
      const h=1.965
      w.body.stone.box(ash,axis,u,.972,n,.731,h,.728)
      w.body.stone.box(cream,axis,u,h,n,.851,.167,.88)
      vase(w,axis,u,h+.078,n,1.287,cream)
      prop(rectangle(axis,u,n,.689,.69))
    }
  }
  const center=pt(-255,212)
  w.body.finish(parent,'Havemurene',center,356)
  w.trim.finish(parent,'Portstolper',center,238)
}
