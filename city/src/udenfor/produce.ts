import * as T from 'three'
import {barrow} from '../carts'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {Batch,random,type Frame,type V} from '../geometry'
import {leafCluster} from '../glacis/crops'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {angle,green,oak,pine,rails,tar} from './rural'
import {cluster,garden,nursery,plots,rows} from './site'

const {sin,cos}=Math

// Crimped leaves spring from a pale central shoot. The broad heads nearest
// the road use the same curled leaves as the garden by the beehives.
function shoots(){
  const b=new Batch()
  for(let i=0;i<9;i++){
    const a=2.401*i,t=i/9
    const u=.052+.283*t*t,h=.454-.211*t*t
    const at=(j:number,s:number):V=>{
      const k=j/5
      const d=u*(k*.563+.651*k*k)
      const l=.088*s*(.071+sin(k*3.13)**.81)+.022*sin(7*k+i)
      const y=h*sin(k*(1.843+.694*t))-.043*s*s*k+.015*s*sin(27*k+1.3*i)
      return [d*cos(a)-l*sin(a),y,l*cos(a)+d*sin(a)]
    }
    for(let j=0;j<5;j++)for(const s of sides){
      const tone=j<2?0x596829:i%3===0?0x859748:s<0?0x6d8134:0x81994b
      b.quad(tone,at(j,0),at(j,s),at(j+1,s),at(j+1,0))
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(b.xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
  geo.computeVertexNormals()
  return geo
}

export function beds(parent:T.Group){
  const kale=leafCluster(),herbs=shoots()
  const leaves=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
  const m=new T.Matrix4(),ink=new T.Color(),size=new T.Vector3(),r=random(101061)
  for(const [i,f] of rows.entries()){
    const use=i<2||i===3||i===5
    const crop=new T.InstancedMesh(use?kale:herbs,leaves,6*3*17)
    crop.name=use?'Hovedkål':'Køkkenurter'
    crop.count=0
    crop.receiveShadow=crop.castShadow=true
    for(let j=0;j<6;j++){
      const n=(j-2.5)*2.329
      const space=(i+j)%3===0?.37:.069
      const smaller=(i+j)%2===0
      for(const row of [-1,0,1])for(let k=0;k<17;k++){
        if(r()<space)continue
        const u=(k-8)*.681+(r()-.5)*.117
        const v=n+.633*row+r()*.082
        const a=(smaller?.744:.861)+.231*r()
        size.set(a,use?a*(.861+r()*.328):a*(.884+r()*.461),a)
        m.makeRotationY(r()*6.284).scale(size)
        m.setPosition(...f.pos(u,.003,v))
        crop.setMatrixAt(crop.count,m)
        crop.setColorAt(crop.count++,ink.setHex([0xd7e9ae,0xcacdd0,0xb4e3a9,0xf5eb82][(j+i)%4]).multiplyScalar(.847+.347*r()))
      }
    }
    crop.computeBoundingSphere()
    const block=new Work()
    block.group.add(crop)
    block.finish(parent,'Lod '+i,[f.x,f.z],96)
  }
}

function coldframe({body,trim}:YardWork,f:Frame){
  const p=f.pos
  contact(f,0,0,8.448,2.117)
  prop(box(f,0,0,8.172,1.874))
  body.wood.box(tar,f,0,.139,0,8.139,.278,1.842)
  for(const s of sides){
    const high=s>0?.371:.826
    body.wood.box(oak,f,0,high/2,s*.947,8.181,high,.091)
    body.wood.box(oak,f,s*4.023,.391,0,.068,.313,1.901)
    body.wood.tri(pine,p(s*4.029,.412,-.951),p(s*4.029,.822,-.951),p(s*4.029,.376,.946))
  }
  const put=dress(f)
  for(let i=0;i<7;i++){
    const x=(i-3)*1.149
    const d=(i===1||i===2)?.391:1
    const h=d===1?.376:2.098
    const n=d===1?.946:.516
    for(const t of [-1,0,1]){
      const u=x+.551*t
      beam(body.wood,green,p(u,.813,-.947),p(u,h,n),.056,.058)
    }
    for(const z of [0,.5,1]){
      const y=.813+z*(h-.813),v=-.947+z*(n+.947)
      body.wood.box(green,f,x,y,v,1.133,.059,.054)
    }
    body.get('crownGlass').quad(0xc0c6a9,p(x-.551,.813,-.947),p(x-.551,h,n),p(x+.551,h,n),p(x+.551,.813,-.947))
    if(d!==1)rod(trim.wood,pine,p(x+.49,.362,.794),p(x+.52,h,n),.027)
    for(let j=0;j<4;j++)put('plantpot',x-.263+.521*(j%2),.273,-.493+.612*Math.floor(j/2),j,1.094)
  }
}

function poles(w:YardWork,f:Frame){
  const {body,trim}=w,p=f.pos
  for(const s of sides){
    beam(body.wood,tar,p(s*4.144,.026,0),p(s*4.223,2.429,0),.087,.118)
    prop(box(f,s*4.144,0,.143,.143))
  }
  const cloth=new MarketCloth()
  for(const y of [.643,1.34,2.201])rod(body.wood,oak,p(-4.196,y,0),p(4.196,y,0),.032)
  for(let i=0;i<17;i++){
    const x=(i-8)*.472
    rod(trim.wood,pine,p(x,.034,.186),p(x+.094,2.243,0),.026)
    for(let j=0;j<16;j++){
      const y=.129+j*(1.847+.34*sin(i*.817))/16
      const v=.038+.077*cos(j*2.236)
      const u=x+.108*sin(j*2.23)
      const tone=j<4?0x566628:j%2?0x889344:0x6a783b
      for(const s of sides)trim.get('chips').quad(tone,p(u,y,v),p(u+.064*s,y+.077,v+.018),
        p(u+.156*s,y+.046,v+.053),p(u+.072*s,y-.038,v+.062))
    }
  }
  prop(box(f,0,0,8.214,.357))
  cloth.patch(18,9,8.559,{field:0xd9cdae,trim:0x936952,braid:0},(u,v)=>{
    const billow=sin(u*9.424)*sin(v*3.141)
    return {p:p((u-.5)*8.559,2.311-.646*v+.133*billow,-.716*v-.066),grain:[8.559*u,1.118*v],
      slack:v*.314,hem:(1-v)*.997}
  })
  cloth.mesh(body.group)
}

function work(f:Frame,index:number){
  const put=dress(f)
  for(const x of [-5.788,5.788])for(const i of [-2,1,2]){
    put('cabbage',x,.089,i*2.173,.383*i,.839)
  }
  const person=at(f,-5.941,1.186)
  onDuty(person.point(0,0),f.point(-5.559,.267),index%2?7:3,'stoop')
  stand(f)('basket',-5.866,1.792,.223,1.36)
  put('cabbage',-5.87,.143,1.8,index,1.072)
}

export function kitchen(w:YardWork){
  const f=plots
  rails(w,at(f,-7.912,-8.193),12.69)
  rails(w,at(f,8.207,-8.193),12.614)
  marketCart(f.point(-7.738,8.535),angle(f),2,'greens')
  const s=stand(f)
  s('case',-10.284,8.341,.724)
  dress(f)('greens',-10.332,.371,8.266,.184,.871)
  s('barrelBasket',-11.01,8.288)
  onDuty(f.point(-8.379,7.311),f.point(-7.862,8.416),4,'tend')
  onDuty(f.point(-10.818,7.534),f.point(-10.331,8.167),9,'talk')
  onDuty(f.point(-11.698,7.481),f.point(-10.914,7.512),1,'watch')
  work(rows[0],0)
  work(rows[1],1)
}

export function herbs(w:YardWork){
  coldframe(w,at(nursery,-8.306,8.487,3.141))
  coldframe(w,at(nursery,7.527,8.707,3.141))
  poles(w,at(nursery,-8.092,-9.443))
  onDuty(nursery.point(-6.776,6.884),nursery.point(-6.588,8.148),3,'tend')
  onDuty(nursery.point(-4.174,7.223),nursery.point(-6.613,7.124),9,'watch')
  barrow(nursery.point(4.181,-8.828),angle(nursery)+.183,'food')
  work(rows[2],1)
  work(rows[3],2)
}

export function orchard(w:YardWork){
  for(const x of [-7.844,7.754])poles(w,at(garden,x,8.169))
  rails(w,at(garden,7.683,-8.743),11.884)
  barrow(garden.point(-8.97,-8.664),angle(garden),'food')
  work(rows[4],0)
  work(rows[5],1)
}

export function roadside(w:YardWork){
  rails(w,at(cluster,-7.1,0,Math.PI/2),12.144,.937)
  rails(w,at(cluster,7.119,0,Math.PI/2),12.218,.937)
  work(rows[6],2)
  stand(cluster)('tub',6.331,-1.286)
  onDuty(cluster.point(5.85,-.657),cluster.point(6.221,-1.113),7,'stoop')
}
