import * as T from 'three'
import {Batch,random,type V} from '../../geometry'
import {paint} from '../../materials'
import {texture} from '../../surfaces'
import type {YardWork} from '../../wing'
import {north} from '../fronts'
import {beds} from './paths'
import dirt from '../../../assets/details/dirt_floor.webp'
import relief from '../../../assets/details/dirt_floor-n.webp'

// The name labels introduced in 1841 are a year too late. In the
// preceding system a number pointed the student to a printed catalogue.
function stakes(work:YardWork){
  const cards=new Batch()
  const rnd=random(1645)
  const paper=paint(512,512,c=>{
    c.fillStyle='#efe4bc'
    c.fillRect(0,0,512,512)
    c.fillStyle='#31291e'
    c.font='39px serif'
    c.textAlign='center'
    for(let i=0;i<32;i++)c.fillText(String(132+Math.floor(rnd()*1721)),(i%4)*128+64,Math.floor(i/4)*64+45,94)
  },17)
  let number=0
  function plant(x:number,d:number){
    const y=.527+rnd()*.113
    work.trim.wood.box(0x736047,north,x,y*.5,-d,.039,y,.043)
    work.trim.wood.box(0x926f48,north,x,y,-d,.198,.104,.047)
    const p=(j:number,k:number)=>north.pos(x+.097*j,y+.049*k,-d)
    const i=number++%32,u=(i%4)*.25,v=1-.125*Math.floor(i/4)
    for(const j of [1,-1]){
      const a=p(-1,-1),b=p(-1,1)
      const c=p(1,1),e=p(1,-1)
      for(const q of [a,b,c,e]){q[0]+=.032*north.dz*j;q[2]-=.032*north.dx*j}
      const l=j>0?u+.249:u,r=j>0?u:u+.249
      cards.tri(0xfffdef,a,b,c,[l,v-.124],[l,v],[r,v])
      cards.tri(0xfffdef,c,e,a,[r,v],[r,v-.124],[l,v-.124])
    }
  }
  return {plant,finish(){
    cards.mesh(work.trim.group,new T.MeshLambertMaterial({map:paper,side:T.DoubleSide,vertexColors:true}),false)
  }}
}

export function furrows(work:YardWork){
  const earth=new Batch(),tags=stakes(work),rnd=random(9278)
  const colours=[0xe8c69e,0xc0ad8e,0xdac6a0,0xcca583]
  const p=(x:number,d:number,y:number):V=>north.pos(x,y,-d)
  const frames=work.body.wood
  for(const [x,r,d,b]of beds){
    for(let j=x;j<r-.383;j+=2.031){
      const w=Math.min(r-j,1.721)
      const step=Math.ceil((b-d)/2)
      const trace=(i:number)=>{
        const v=d+(b-d)*i/step
        const rise=.072+.027*rnd()
        return [p(j-.086,v,.024),p(j+.084,v,.071),p(j+w*.5,v,rise),p(j+w-.11,v,.062),p(j+w+.079,v,.024)]
      }
      const c=colours[Math.floor(rnd()*colours.length)]
      let a=trace(0)
      for(let i=0;i<step;i++){
        const nxt=trace(i+1)
        for(let l=0;l<=3;l++){
          const tint=l===0||l===3?0x9d846c:c
          earth.quad(tint,a[l],nxt[l],nxt[l+1],a[l+1],l%3?.382:.061,.994)
        }
        a=nxt
      }
      for(const v of [d,b]){
        const end=v===d?1:-1
        tags.plant(j+.413,v+.132*end)
        frames.box(0x866948,north,j+w*.5,.071,-v,w,.114,.037)
      }
    }
    for(const u of [x,r])frames.box(0x876b4a,north,u,.067,-(d+b)*.5,.053,.124,b-d)
  }
  tags.finish()
  const material=new T.MeshStandardMaterial({map:texture(dirt,true),normalMap:texture(relief),
    normalScale:new T.Vector2(.793,.821),roughness:.946,side:T.DoubleSide,vertexColors:true})
  material.userData.outdoors=true
  earth.mesh(work.body.group,material,false)
}
