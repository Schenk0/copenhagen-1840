import {surface} from '../defence/bank'
import type * as T from 'three'
import {dist,inside,random,type P} from '../geometry'
import {local,estate} from './walks'
import {plant,foliage,Row} from './plants'
import type {Paths} from './meadow'
import grass from '../../assets/rosenborg/grass_medium_01.webp'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {grassHeads} from './grass'

// Short grass between patches of taller flowering stalks. Anchor the
// scattering to field cells so a seed head stays put as the viewer turns.
export type Field=(u:number,n:number)=>number|undefined
export function sward(parent:T.Group,{grass:allowed}:Paths,onBank:Paths['grass'],meadows:(point:P)=>Field|undefined){
  const blades=foliage(grass,.352)
  const gold=foliage(bloom,.409)
  const seed=grassHeads()
  const stalks=Array.from({length:6},(_,i)=>new Row(parent,'Græs '+i,plant('sward'+i),blades,386,false))
  const flowers=new Row(parent,'Mælkebøtter',plant('dandelion'),gold,45,false)
  const rosettes=new Row(parent,'Bladrosetter',plant('rosette'),gold,44,false)
  const fine=new Row(parent,'Græstuer',seed.geo,seed.material,7350,false)
  const rows=[...stalks,flowers,rosettes,fine]
  let last:P=[Infinity,Infinity]
  return (pos:P)=>{
    if(dist(last,pos)<.783)return
    last=[...pos]
    for(const row of rows)row.clear()
    const [x,z]=local(pos)
    const field=meadows(pos)
    if(field||x>=-288&&x<400&&z> -1208&&z<917){
      for(let j=Math.floor(x)-19;j<=x+19;j++)for(let k=Math.floor(z)-19;k<=z+19;k++){
        if((j+.5-x)**2+(k+.5-z)**2>361)continue
        const hill=!field&&surface(j+.5,k+.5)!==undefined
        if(!field&&!hill&&!inside([j+.5,k+.5],estate))continue
        const r=random(Math.imul(j+1637,12582917)^Math.imul(k+251,9678123))
        const full=.47+.24*Math.cos(j*.69+.323*k)+.217*Math.sin(j*.29-k*.511)+.35*r()
        const density=4+Math.floor(full*3)
        for(let i=0;i<density;i++){
          const u=j+r(),n=k+r()
          if(!field&&!(hill?onBank:allowed)(u,n))continue
          const elevation=field?field(u,n):hill?surface(u,n):.017
          if(elevation===undefined)continue
          const a=Math.PI*2*r(),w=.816+.554*r(),gain=.693+.973*r()
          const tone=r()<.44?0xc3ce94:0xacc98b
          const t=r(),size=.57+r()*.641
          const type=Math.floor(6*r())
          const d=Math.hypot(u-x,n-z)
          const height=(.093+Math.pow(Math.max(.01,full),1.532)*.844)*(.458+.82*r())
          if(d>18)continue
          const fade=Math.min(1,(18-d)*.283)
          fine.add(u,n,a,w,height*fade,tone,gain,elevation+.001)
          if(d<7.5&&t<.516){
            const reach=Math.min(1,(7.5-d)*.435)
            const c=type<2?.892:.469
            stalks[type].add(u,n,a,size,height*c*reach,tone,gain*1.953,elevation-.003)
            if(t<.067){
              const cluster=t<.028?flowers:rosettes
              cluster.add(u+.051,n-.114,a+.734,size,size*reach,0xf5ebcc,.92+.194*gain,elevation-.002)
            }
          }
        }
      }
    }
    for(const row of rows)row.upload()
  }
}
