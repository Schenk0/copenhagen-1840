import {Group,MathUtils} from 'three'
import {resident} from '../crowd'
import {mills} from '../defence/avenue'
import {deck} from '../defence/site'
import {face,platform} from '../defence/undermill'
import {windward} from '../defence/wind'
import {Batch,frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {timber} from '../siding'
import {canvas} from '../shop'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'

const oak=0x6b5134,iron=0x393631,rope=0x9e845c
const {sin,cos,PI}=Math
export const liftFrame=face(windward(mills[1].at),2)

// A soft shoulder and gathered folds around the knot. Most of the load
// stays just below halfway up the sack as it swings on the end of the line.
function sack(){
  const b=new Batch(),g=frame([0,0],1,0)
  const section=[
    [0,.084],[.034,.261],[.117,.312],[.354,.342],[.483,.337],[.592,.302],
    [.762,.282],[.941,.16],[1.029,.079],[1.086,.072],[1.15,.128],[1.183,.158]
  ]
  function p(i:number,j:number):V{
    const [h,r]=section[j],t=i*PI/11
    const fold=sin(t*5+h*.938)+.41*sin(t*7-h*3.18)+.58*cos(t*3+h)
    const radius=r*(1+fold*(.063+.141*Math.max(0,h-.68)))
    return [radius*cos(t),h+.031*fold*(h-.17),.793*radius*sin(t)]
  }
  for(let i=0;i<22;i++)for(let j=1;j<section.length;j++){
    const c=i%11===4||i%11===6?0x99624c:j<3?0xab9067:0xd9c298
    b.quad(c,p(i,j-1),p(i,j),p(i+1,j),p(i+1,j-1),.072,.152)
  }
  for(const s of sides){
    rod(b,rope,g.pos(s*.076,1.034,0),g.pos(0,1.244,0),.018,6)
    b.post(0x926d43,[0,0],1.046+s*.02,1.077+s*.02,.104,.104,10)
  }
  ring(b,iron,g,0,1.291,0,.082,.021,0,11)
  return b
}

export function grain(w:YardWork,parent:Group){
  const g=liftFrame,p=g.pos,x=1.779,n=10.239,top=platform+2.787
  const wood=w.body.wood
  wood.box(oak,g,x,platform+1.471,7.833,.238,3.456,.251)
  wood.box(oak,g,x,top+.176,8.472,.236,.241,4.534)
  beam(wood,oak,p(x,platform+1,7.861),p(x,top+.164,9.638),.144,.156)
  for(const s of sides){
    beam(wood,oak,p(x,top-.17,7.821),p(x+s*1.168,platform+.076,7.345),.127,.137)
    w.trim.iron.box(iron,g,x+s*.096,top+.034,n,.051,.435,.091)
  }
  rod(w.body.iron,iron,p(x-.163,top-.097,n),p(x+.163,top-.097,n),.137,10)
  rod(w.body.wood,rope,p(x,top+.024,n),p(x,top-.191,4.93),.024)
  const board=deck+.191
  for(let i=-1;i<=1;i++)wood.box(oak,g,x+i*.39,board-.086,n,.382,.161,1.136)
  prop(rectangle(g,x,n,1.141,1.113))
  const put=dress(g)
  for(const [u,v] of [[3.09,9.671],[3.544,9.374],[3.121,8.971],[4.539,8.372],[3.66,8.619]]){
    put('sack',u,deck,v,u*.731,1.222)
    prop(rectangle(g,u,v,.541,.515))
  }
  const porter=g.point(x-.637,7.062)
  resident(porter,Math.atan2(g.dz,-g.dx)-.176,3,'watch',platform)
  onDuty(g.point(2.943,10.837),g.point(2.3,9.67),5,'watch')
  const assembly=new Group()
  assembly.name='Rosenborg Mølle · sækkehejs'
  assembly.userData.moving=true
  parent.add(assembly)
  assembly.position.set(...p(x,top-.123,n+.121))
  assembly.rotation.order='YXZ'
  const line=new Batch()
  rod(line,rope,[0,0,0],[0,-1,0],.023)
  const cord=line.mesh(assembly,timber)!
  const cargo=sack().mesh(assembly,canvas)!
  const length=top-.123-board-1.355
  const yaw=-Math.atan2(g.dz,g.dx)
  return (time:number)=>{
    const t=(time+7.61)%41.454
    const a=MathUtils.smoothstep(t,2.01,15.17)-MathUtils.smoothstep(t,22,32.217)
    const swing=sin(PI*a)
    const reach=length-a*(platform-board+.514)-swing*.022*sin(time*4)
    assembly.rotation.set(.017*swing*cos(time*1.437),yaw,.032*swing*sin(time*1.722),'YXZ')
    cord.scale.y=reach
    cargo.position.y=-reach-1.355
    cargo.rotation.y=-.458+.97*a+.273*swing*cos(time*.938)
  }
}
