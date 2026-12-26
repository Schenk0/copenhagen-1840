import * as T from 'three'
import {promenade} from '../company'
import {random} from '../geometry'
import {beeStand,leafCluster} from '../glacis/crops'
import {onDuty} from '../holmen/yard/exterior'
import {Work,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {front,outline,pt} from '../rosenborg/site'
import {beam} from '../timbers'
import {plots} from './site'

export function kitchen(parent:T.Group){
  const r=random(18213),geo=leafCluster(),material=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
  const m=new T.Matrix4(),ink=new T.Color(),scale=new T.Vector3()
  for(const [index,[u,n]]of plots.entries()){
    const f=front(u,n),p=f.pos
    const head=new T.InstancedMesh(geo,material,5*3*22)
    const w=new Work()
    head.name='Køkkenhavens mistbænke'
    head.receiveShadow=head.castShadow=true
    head.count=0
    const colours=[0xd5cf9f,0x92767d,0xc0e2de,0xe5ddb4]
    for(let i=0;i<5;i++){
      const z=3.031*(i-2)
      const kind=(index+Math.floor(i*.624))%4
      for(const s of sides){
        w.wood.box(0x836245,f,0,.151,z+s*1.126,16.932,.239,.062)
        w.wood.box(0x7d644d,f,s*8.435,.156,z,.076,.26,2.29)
        for(let j=0;j<7;j++)w.wood.post(0x594637,f.point((j-3)*2.751,z+s*1.191),0,.365,.039,.037,5)
      }
      w.stone.box(0x63503e,f,0,.083,z,16.809,.19,2.212)
      if(kind===1||i===0&&index%2===0){
        // Pruned fruit and peas trained along rods joined overhead.
        for(let k=0;k<11;k++){
          const x=(k-5)*1.591
          for(const s of sides)rod(w.wood,0x8e7853,p(x,.153,z+s*.846),p(x+.103*r(),2.162,z-s*.08),.035,5)
        }
        rod(w.wood,0x897456,p(-8.391,1.976,z),p(8.391,1.977,z),.052)
        for(let j=0;j<3;j++)
          rod(w.wood,0x7b6846,p(-7.973,.632+.43*j,z+.4-j*.209),p(7.972,.632+.43*j,z+.4-j*.209),.014)
      }
      for(let j=-1;j<=1;j++){
        for(let k=0;k<22;k++){
          if(r()<(i===4?.43:.059))continue
          const x=(k-10.5)*.732+.121*r(),d=z+j*.704+.097*(r()-.5)
          const b=.68+.426*r()
          m.makeRotationY(r()*6.284)
          m.scale(scale.set(.893*b,(kind===1?2.451:1.324)*b,.94*b))
          m.setPosition(...p(x,.187,d))
          head.setMatrixAt(head.count,m)
          head.setColorAt(head.count++,ink.setHex(colours[kind]).multiplyScalar(.746+r()*.472))
        }
      }
    }
    head.computeBoundingSphere()
    w.group.add(head)
    w.finish(parent,'Køkkenhaven',pt(u,n),105)
  }
  const w=new Work()
  const g=front(151,213)
  beeStand(w,front(150,198))
  const place=stand(g)
  place('tub',6.73,-1.063,.504)
  place('basket',7.144,-1.357)
  onDuty(g.point(6.269,-.852),g.point(7.314,-1.4),4,'stoop')
  onDuty(g.point(7.548,-.617),g.point(6.879,-.964),9,'talk')
  for(const [i,[u,n]]of [[99.511,195],[121.39,217],[142.857,199],[177.4,224],[227.9,207],[266.3,219]].entries()){
    const f=front(u,n,i%2?175:-8),put=stand(f),fruit=dress(f)
    put(i===3?'ladder':'case',0,0,.25+i*.109)
    put('basket',.28,-.721,.784,1.21)
    for(let k=0;k<4;k++)fruit(i>2?'apple':'cabbage',.165+.086*k,.086,-.767+.061*(k%2),k*1.31,i>2?.693:.479)
    onDuty(f.point(-.613,.049),f.point(.09,-.411),i%2?7:4,'tend')
    if(i>2)onDuty(f.point(-.373,-1.073),f.point(.39,-.248),i===3?17:11,'stoop')
  }
  for(const [x,n,wid]of [[112.16,209.329,26.811],[172.9,207.771,19.564],[196.38,240.55,28.432],[243.47,219.445,8.678]]){
    const f=front(x,n,-2.69),p=f.pos
    const count=Math.floor(wid/2.5)
    for(let k=0;k<=count;k++){
      const u=(k/count-.5)*wid
      w.wood.post(0x6a4e39,f.point(u,0),0,1.857,.057,.044,6)
      beam(w.wood,0x655339,p(u,1.331,0),p(u+.123,.061,.738),.046,.058)
    }
    for(let j=0;j<5;j++)rod(w.wood,0x715b46,p(-wid/2,.27+j*.381,0),p(wid/2,.27+j*.381,0),.021,5)
  }
  w.finish(parent,'Frugthaven · espalier',pt(180,217),185)
  promenade(outline([78.2,186.31],[100,187.31],[131.32,189.315],[165,191.119],[210,193.49],
    [245,195.543],[255,197],[257.11,210],[255.3,230.923],[250.47,239.13],[227.91,235.403],
    [182.13,232.314],[157,231.13],[127,230.437],[94,229.24],[79,227.32],[77.53,215],[77.34,193]),347,
    [{at:5,clothes:[4]},{at:59,clothes:[7,18]},{at:129,clothes:[2]},{at:161,clothes:[11]},
      {at:229,clothes:[7]},{at:269,clothes:[9,17]},{at:314,clothes:[4]}])
}
