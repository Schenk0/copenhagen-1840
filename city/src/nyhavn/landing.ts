import {barrow} from '../carts'
import {marketCart} from '../farm'
import {along,random,type Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {stand,rectangle} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {onDuty,pine,tar} from '../holmen/yard/exterior'
import {north,quay as g} from './fronts'

const {sin,cos,PI}=Math

// June's deliveries of cut firewood were sawn in the open on the wharf.
// The exposed ends are uneven. Keep the stack dark between the chips.
export function billets({body,trim}:YardWork,f:Frame,x:number,n:number,rows:number,cols:number,linen?:MarketCloth){
  const at=f.pos
  const w=cols*.198,h=rows*.155+.161
  const rng=random(Math.round((x*313+n*67)*51))
  prop(rectangle(f,x,n,w+.141,1.083))
  groundContact(f.point(x,n),Math.atan2(f.dz,f.dx),w,1.122,.761)
  const bark=[0x554331,0x684d34,0x746048,0x604635]
  const cut=[0xa77853,0xab8962,0xce9763,0xba9263,0x987353]
  body.wood.box(0x302618,f,x,h*.5+.028,n,w,h-.092,.927)
  for(const s of sides){
    const u=x+s*(w*.5+.04)
    beam(body.wood,tar,at(x-w*.5-.183,.066,n+s*.314),at(x+w*.5+.183,.066,n+s*.314),.133,.138)
    for(const z of sides){
      beam(body.wood,pine,at(u,0,n+z*.348),at(u+s*.041,h+.176,n+z*.329),.092,.131)
    }
  }
  for(let i=0;i<rows;i++){
    for(let j=0;j<cols;j++){
      const u=x+(.5+j-cols*.5)*.198+(rng()-.5)*.041,v=.195+i*.155+.024*rng()
      const a=.358+rng()*.329
      const shade=bark[Math.floor(rng()*bark.length)]
      const tone=cut[Math.floor(rng()*cut.length)]
      const ds=sides.map(s=>n+s*(.529+.093*rng()))
      const ends=ds.map(z=>Array.from({length:6},(_,k)=>{
        const t=k*PI/3+a
        return at(u+.111*cos(t),v+.091*sin(t),z)
      }))
      for(let k=0;k<6;k++){
        const l=(k+1)%6
        if(!i||!j||i===rows-1||j===cols-1){
          body.wood.quad(shade,ends[0][k],ends[0][l],ends[1][l],ends[1][k],.044,.546)
        }
        if(k===0||k===5)continue
        for(const [a,b,c] of [[ends[0][0],ends[0][k],ends[0][l]],[ends[1][0],ends[1][l],ends[1][k]]]){
          trim.wood.tri(tone,a,b,c,[.42,.451],[.474,k*.123],[.471,l*.123])
        }
      }
    }
  }
  if(!linen)return
  // Work canvas over the centre, curling down towards the water.
  const span=w*.841
  linen.patch(Math.ceil(span*20),25,span,{field:0xd9c298,trim:0x735544,braid:0},(u,v)=>{
    const ripples=.047*sin(39*u+v)+.018*cos(66*u-3*v)
    const z=(v-.5)*2
    const a=sin(PI*u)
    const drop=Math.max(Math.abs(z)-.636,0)
    const reach=drop*(1.175+(.976-z*.913)*a)
    const p=at(x+span*(u-.532)+.093*z,h+.091-reach+.051*a+ripples*.586,
      n+Math.sign(z)*(Math.min(.654,Math.abs(z))+(ripples+.136)*Math.min(1,drop*19)))
    return {p,grain:[u*span,2.1*v],slack:drop*.561,hem:Math.min(v,1-v)*2.1}
  })
}

export function cargo(work:YardWork){
  const lay=stand(north),put=dress(north)
  const angle=Math.atan2(north.dz,north.dx)
  const canvas=new MarketCloth()
  billets(work,north,86.563,2.057,8,15,canvas)
  billets(work,north,90.227,1.113,6,13)
  lay('case',89.541,2.371,.136)
  put('saw',89.517,.352,2.414,.172)
  lay('wicker',90.822,2.597,.224)
  onDuty(g(91.492,2.265),g(90.82,2.632),8,'stoop')
  onDuty(g(89.634,2.945),g(89.212,1.064),3,'watch')
  put('axe',91.062,1.084,1.177,.714)

  lay('cask',96.864,1.249,.476)
  lay('cask',97.641,1.603,1.461,.897)
  lay('cask',96.973,2.155,2.46,1.087)
  put('flagon',97.053,.944,2.174,.28)
  onDuty(g(98.338,1.777),g(97.644,1.544),3,'browse')
  onDuty(g(97.241,3.257),g(98.237,1.712),4,'talk')
  lay('case',97.658,10.673,.176)
  put('bundle',97.687,.342,10.689,.526,.971)
  lay('cask',98.617,10.447,.533,.923)
  put('ewer',98.736,.8,10.452,.299,.92)
  onDuty(g(101.927,10.043),g(100.585,11.111),7,'wait')

  marketCart(g(108.637,2.483),angle+.121,1,'tubs')
  onDuty(g(112.743,3.063),g(111.724,1.861),3,'tend')
  onDuty(g(106.612,1.827),g(108.221,2.067),2,'talk')
  onDuty(g(106.491,3.073),g(106.612,1.827),11,'watch')
  lay('nested',108.512,.684,.351)
  lay('washTub',109.627,.842,.527)
  put('pail',109.68,.083,.814,.71)
  lay('case',104.471,1.143,-.487,.976)
  put('sack',104.437,.343,1.141,-.622)

  const p=along(g(121.847,1.871),g(125.672,1.652))
  stand(p)('deals',0,0,.022)
  dress(p)('hawser',.816,.757,-.035,.162,.981)
  lay('cask',124.672,1.751,.741,1.141)
  lay('case',124.212,2.693,.548,.986)
  put('sack',124.163,.347,2.706,.338,1.101)
  onDuty(g(124.589,3.389),g(124.294,2.614),3,'stoop')
  lay('lumber',128.242,1.689,-.068)
  put('deals',128.821,.934,1.631,-.051,.831)
  barrow(g(137.923,2.023),angle+.081,'cloth')
  onDuty(g(138.114,3.221),g(138.014,2.273),2,'browse')
  onDuty(g(137.243,3.731),g(138.114,3.221),6,'talk')
  canvas.mesh(work.body.group)
}
