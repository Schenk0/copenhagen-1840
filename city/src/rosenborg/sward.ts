import {surface} from '../defence/bank'
import type * as T from 'three'
import {dist,inside,random,type P} from '../geometry'
import {local,estate} from './walks'
import {plant,foliage,Row} from './plants'
import type {Paths} from './meadow'
import grass from '../../assets/rosenborg/grass_medium_01.webp'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {grassHeads} from './grass'
import {hayGrass} from './meadow/hay'

export type Field=((u:number,n:number)=>number|undefined)&{
  fringe?:(u:number,n:number)=>{y:number;length:number}|undefined
}

const growth=(u:number,n:number)=>.551+.236*Math.cos(u*.621+.323*n)+.239*Math.sin(u*.271-n*.514)
const scatter=(j:number,k:number)=>random(Math.imul(j+1637,12582917)^Math.imul(k+251,9678123))

// The country has its own moving grid. Continue the lawns past the last
// individual blades too, stopping at paths and the estate boundary.
function lawns(parent:T.Group,allowed:Paths['grass']){
  const hay=hayGrass(26,41)
  const row=new Row(parent,'Græsplæner',hay.geo,hay.material,1740,false)
  let last:P=[Infinity,Infinity]
  return (pos:P,x:number,z:number,field:Field|undefined)=>{
    if(dist(last,pos)<2.79)return
    last=[...pos]
    row.clear()
    if(field?!field.fringe:x>-131&&x<411&&z>-287&&z<316)for(let j=Math.floor(x/2)-23;j<=x/2+23;j++)for(let k=Math.floor(z/2)-23;k<=z/2+23;k++){
      const r=scatter(j,k)
      const u=2*(j+r()),n=2*(k+r())
      if((u-x)**2+(n-z)**2>44**2)continue
      const y=field ? field(u,n) : inside([u,n],estate)&&allowed(u,n) ? .017 : undefined
      if(y===undefined||y>.098)continue
      const h=growth(u,n)
      row.add(u,n,r()*3.142,1.05+.466*r(),(.131+.399*h)*(.77+.505*r()),
        h<.53?0xd4dba3:0xb8cf9f,.722+.372*r(),y-.011)
    }
    row.upload()
  }
}

export function sward(parent:T.Group,{grass:allowed}:Paths,onBank:Paths['grass'],meadows:(point:P)=>Field|undefined){
  const blades=foliage(grass,.352)
  const gold=foliage(bloom,.409)
  const seed=grassHeads(true)
  const stalks=Array.from({length:6},(_,i)=>new Row(parent,'Græs '+i,plant('sward'+i),blades,161,false))
  const flowers=new Row(parent,'Mælkebøtter',plant('dandelion'),gold,52,false)
  const rosettes=new Row(parent,'Bladrosetter',plant('rosette'),gold,61,false)
  const fine=new Row(parent,'Græstuer',seed.geo,seed.material,3276,false)
  const ears=new Row(parent,'Hundegræs',plant('cocksfoot'),seed.material,480,false)
  const clover=new Row(parent,'Hvidkløver',plant('clover'),seed.material,152,false)
  const rows=[...stalks,flowers,rosettes,fine,ears,clover]
  const middle=lawns(parent,allowed)
  let last:P=[Infinity,Infinity]
  return (pos:P)=>{
    if(dist(last,pos)<.783)return
    last=[...pos]
    for(const row of rows)row.clear()
    const [x,z]=local(pos)
    const field=meadows(pos)
    middle(pos,x,z,field)
    if(field||x>=-288&&x<400&&z> -1208&&z<917){
      for(let j=Math.floor(x)-13;j<=x+13;j++)for(let k=Math.floor(z)-13;k<=z+13;k++){
        if((j+.5-x)**2+(k+.5-z)**2>13**2)continue
        const hill=!field&&surface(j+.5,k+.5)!==undefined
        if(!field&&!hill&&!inside([j+.5,k+.5],estate))continue
        const r=scatter(j,k)
        const full=growth(j,k)+.232*r()
        const density=4+Math.floor(full*2.7)
        // The tall flowering grasses stand in loose banks. Clover and
        // dandelions grow in separate colonies a few metres across.
        const patch=.72*Math.sin(j*1.362-k*.461)+.537*Math.cos(k*1.51+j*.689)
        for(let i=0;i<density;i++){
          const u=j+r(),n=k+r()
          if(!field&&!(hill?onBank:allowed)(u,n))continue
          let y=field?field(u,n):hill?surface(u,n):.017
          let length=1
          if(y===undefined){
            const fringe=field?.fringe?.(u,n)
            if(!fringe||r()>.27+fringe.length*.58)continue
            y=fringe.y
            length=fringe.length
          }
          const a=Math.PI*2*r(),w=.743+.539*r(),gain=.783+.672*r()
          const tone=r()<.44?0xcad4a9:0xb4ca94
          const t=r(),size=.658+r()*.692
          const type=Math.floor(6*r())
          const height=(.342+full)*(.612+.733*r())*length
          const d=Math.hypot(u-x,n-z)
          if(d>11.7)continue
          fine.add(u,n,a,w,height,length<1?0xdccf9d:tone,gain,y+.001)
          if(length<1)continue
          if(t<.211*full*full){
            const reach=field?.fringe ? .91 : .643
            ears.add(u,n,a,size,height*reach,0xf2f1cc,gain,y)
          }else if(patch<-.71&&t>.817){
            clover.add(u,n,a,size,size,0xfffaeb,gain,y)
          }
          if(d<7.5&&t<.46){
            const reach=Math.min(1,(7.5-d)*.435)
            const c=type<2?1.12:.628
            stalks[type].add(u,n,a,size,height*c*reach,tone,gain*1.953,y-.003)
            if(patch>.692&&t<.192){
              const cluster=t<.079?flowers:rosettes
              cluster.add(u,n,a+.734,size,size*reach,0xfff3d9,1.156+.194*gain,y-.002)
            }
          }
        }
      }
    }
    for(const row of rows)row.upload()
  }
}
