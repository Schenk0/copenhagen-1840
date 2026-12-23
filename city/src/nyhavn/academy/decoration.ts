import * as T from 'three'
import {Batch,type P} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {texture} from '../../surfaces'
import type {YardWork} from '../../wing'
import figures from '../../../assets/nyhavn/KMS3110-detail.jpg'
import design from '../../../assets/nyhavn/Thurah.jpg'
import {face,room,stair} from './room'

// Correct the perspective of the panel in Exner’s 1843 view. The line
// under the cornice crosses the upper edge of the painted canvas. Only
// a run of this frieze is recorded, so repeat it along the two end walls.
export function procession(work:YardWork){
  const plast=new Batch()
  const {front,back,left,right}=room
  const l=back-front
  const images=['fortitude','health','justice','wisdom'] as const
  const ends=[face(left,front,left,back),face(right,back,right,front)]
  for(const [side,f] of ends.entries()){
    for(const j of [0,1,2]){
      const w=(l-.264)/3,a=.132+j*w
      for(let i=0;i<24;i++){
        const x=i/24,v=(i+1)/24
        const base=(t:number)=>f.pos(a+w*t,9.968,.061)
        const top=(t:number)=>f.pos(a+w*t,10.891,.061)
        const uv=(t:number,upper:boolean):P=>{
          const u=j===1?1-t:t
          const y=upper?Math.max(.037,u*.281-.058):.621+.309*u
          return [.018+.951*u,1-y]
        }
        plast.tri(0xfffcf6,base(x),top(x),top(v),uv(x,false),uv(x,true),uv(v,true))
        plast.tri(0xfffcf6,base(x),top(v),base(v),uv(x,false),uv(v,true),uv(v,false))
      }
      work.trim.stone.box(0xdac29d,f,a,10.432,.064,.043,.953,.044)
    }
    for(const [i,x] of [2.623,l-2.623].entries()){
      dress(f)(images[side*2+i],x,12.047,.041)
      const p=(a:number,r:number,n:number)=>f.pos(x+r*Math.cos(a),12.047+r*Math.sin(a),n)
      for(let j=0;j<52;j++){
        const a=j*Math.PI/26,b=(j+1)*Math.PI/26
        work.body.stone.quad(0xd7c9ae,p(a,.731,.092),p(b,.731,.092),p(b,.811,.02),p(a,.811,.02))
      }
    }
  }
  const map=texture(figures,true)
  const plaster=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.061,roughness:.868,side:T.DoubleSide})
  plaster.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      float figure=texture2D(map,vMapUv).g;
      diffuseColor.rgb*=vec3(1.,.922,.784)*clamp(2.237*figure-.517,.174,.913);
    `)
  }
  plast.mesh(work.body.group,plaster,false)
}

export function print(work:YardWork){
  const {body,trim}=work
  const f=face(stair.right,stair.front,stair.left,stair.front)
  const x=(stair.right-stair.left)*.5
  const y=5.312
  const w=2.326,h=1.453
  const b=new Batch()
  const p=(s:number,t:number)=>f.pos(x-s*w/2,y+t*h/2,.116)
  b.quad(0xffffff,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
  b.mesh(body.group,new T.MeshStandardMaterial({map:texture(design,true),side:T.DoubleSide,roughness:.827}),false)
  const W=w+.313,H=h+.276
  body.wood.box(0x714527,f,x,y,.048,W+.24,H+.24,.088)
  body.wood.box(0xe4cda2,f,x,y,.089,W,H,.044)
  for(const s of sides){
    const u=x+s*(W+.063)*.5,t=y+s*(H+.064)*.5
    trim.wood.box(0x654021,f,x,t,.127,W+.224,.112,.106)
    trim.wood.box(0x654021,f,u,y,.127,.112,H+.154,.099)
    rod(trim.iron,0xae7a31,f.pos(x-W/2,t,.171),f.pos(x+W/2,t,.171),.014,6)
    rod(trim.iron,0xae7a31,f.pos(u,y-H/2,.171),f.pos(u,y+H/2,.171),.014,6)
    rod(trim.wood,0x443626,f.pos(u,y+.364,.044),f.pos(x,6.821,.058),.009,5)
  }
  rod(trim.iron,0x3e3730,f.pos(x,6.821,0),f.pos(x,6.821,.117),.024)
}
