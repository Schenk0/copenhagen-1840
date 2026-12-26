import * as T from 'three'
import {Batch,random,type P} from '../geometry'
import {Work} from '../mason'
import {resident} from '../crowd'
import {errands} from '../errands'
import {rod} from '../moulding'
import {stand} from '../placement'
import {lake,point,strips} from './lots'
import {grade} from './site'

const {sin,cos}=Math
const flax=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.962,vertexColors:true})
flax.userData.outdoors=true
const chalk=[0xe9e1d3,0xe3dbc9,0xcac0a8,0xeee7d8,0xddd8c9]

function cloth(b:Batch,x:number,n:number,l:number,width:number,tone:number){
  const count=Math.ceil(l/1.76)
  const turn=(u:number,v:number)=>{
    const y=.054+.023*sin(v*.848+u*1.98)*cos(.818*v)+.016*sin(.143*v+1.754*u)
    return lake.pos(u+.049*cos(.713*v+u),grade+y,v)
  }
  for(let k=0;k<count;k++){
    const a=n+k*l/count,e=a+l/count
    b.quad(tone,turn(x,a),turn(x,e),turn(x+width,e),turn(x+width,a))
  }
}

function lines(g:Batch,w:Work,u:number,n:number,width:number){
  const oak=0x684a34
  for(const x of [u,u+width])w.wood.post(oak,point(x,n),0,2.38,.093,.051,7)
  const cord=(v:number)=>lake.pos(u+width*v,2.234-.834*v*(1-v),n)
  for(let j=0;j<20;j++)rod(w.wood,0x8e754e,cord(j/20),cord((j+1)/20),.018,5)
  for(let k=0;k<4;k++){
    const t=k*.239+.045,reach=k%2?1.47:1.75
    const fold=(i:number,j:number)=>{
      const s=t+i*.021,h=j*reach/4
      return lake.pos(u+width*s-.071*h,2.215-.834*s*(1-s)-h,
        n+.147*h*h+.046*sin(126*s+.82*h)+.061*sin(31*s-3*h))
    }
    for(let i=0;i<10;i++)for(let j=0;j<4;j++)g.quad(chalk[k],
      fold(i,j),fold(i+1,j),fold(i+1,j+1),fold(i,j+1))
  }
}

export function flaxFields(parent:T.Group){
  for(let index=0;index<strips.length;index+=3){
    const w=new Work(),b=new Batch(),r=random(8043+index)
    for(const {u,left,width,i,buildings,deep} of strips.slice(index,index+3)){
      const bearing=Math.atan2(lake.dx,-lake.dz)
      if(!buildings.length)continue
      const put=stand(lake)
      for(let j=0;j<Math.floor(width/3.2)-3;j++){
        if(r()>.754)continue
        const begin=49+34*r()
        const len=(i===9?74:58)*(.441+r()*.692)
        const x=left+5+j*3.23
        cloth(b,x,begin,len,.83+r()*.812,chalk[(j+index)%chalk.length])
        if(x>left+12&&r()<.245)cloth(b,x,begin+len+1.711,8.25+r()*4,1.321,chalk[1])
      }
      if(i%3!==0){
        lines(b,w,u-4.1,deep-8.16,7.92)
        put('tub',u-.973,deep-9.953,.723,1.248)
        put('bundle',u-2.139,deep-9.946,.177)
        put('basket',u-2.318,deep-10.763,-.981)
        resident(point(u-.296,deep-10.697),bearing-.521,2,'tend')
        resident(point(u+.466,deep-11.78),bearing-.801,7,'talk')
      }
      if(i%2!==0){
        put('basket',u-6.836,123.78,.321)
        resident(point(u-6.32,123.471),bearing-.712,8,'stoop')
        resident(point(u-7.226,138.239),bearing-.832,9,'watch')
      }
      const x=u-width*.333
      const pts:P[]=[[x,30.46],[x+.586,27],[x+5,26],[x+7,27],[x+7.13,29.3],
        [x+5.23,31.05],[x+3.46,33.17],[x+3.11,39.713],[x+1,41],[x-.4,38.3]]
      if(i%3===0)errands(pts.map(p=>point(...p)),[2,7],1.041)
    }
    b.mesh(w.group,flax,true)
    w.finish(parent,'Lærred i solen',point(strips[index+1].u,121),409)
  }
  const route=(...pairs:P[])=>pairs.map(p=>point(...p))
  for(const [u,n] of [[-226,224],[121,227],[454,227],[679,225],[-130,17],[220,16],[510,19]]){
    const row=route([u-103,n],[u-62,n],[u+48,n],[u+91,n],[u+96,n+.26],
       [u+96,n+1.235],[u+93,n+1.844],[u+32,n+1.63],[u-64,n+2.139],
       [u-104,n+1.974],[u-109,n+1.226],[u-109,n+.216])
    errands(row,n>45?[11,7,3,5,4,8,7,2,11,7]:[10,7,2,9,11,8],1.219)
  }
}
