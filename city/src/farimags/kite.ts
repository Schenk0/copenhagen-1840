import * as T from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {turn} from '../faelled/site'
import {Yard,floor,stand} from '../faelled/yard'
import {Batch,frame,type P} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {timber} from '../siding'
import {ash,block,cargo,oak} from '../stadsgrav/kit'
import {gust as f} from './site'

const {sin,cos}=Math
const flax=0xf5dfab,red=0xc74a2e

function blanket(w:Yard){
  const g=turn(f,-6.736,-1.873,.286)
  const put=dress(g)
  const p=(u:number,v:number)=>g.pos(u,floor(g,u,v)+.048,v)
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
    const u=(i-4)*.36,v=(j-3)*.361
    w.body.get('chips').quad((i+j)%2?0xa4ad91:0xe6d4a9,p(u,v),p(u+.36,v),p(u+.36,v+.361),p(u,v+.361))
  }
  put('pitcher',.626,floor(g,.626,.311)+.051,.311,.322)
  put('cheese',-.341,floor(g,-.341,-.331)+.052,-.331)
  put('rye',.182,floor(g,.182,-.726)+.053,-.726)
  cargo(g,'hamper',-1.446,-.069)
  stand(g,-1.717,.711,.139,.388,10,'stoop')
  stand(g,.791,-1.518,4.173,-2.163,2,'watch')
  for(const s of sides)for(let i=0;i<11;i++){
    const u=s*13.873+sin(i),n=-1.24*i
    leafy(w.body,f,u,n,floor(f,u,n),1.62,1.116+.411*sin(i))
  }
}

function diamond(parent:T.Group){
  const kite=new T.Group()
  const b=new Batch(),cloth=new MarketCloth()
  const {pos:p}=frame([0,0],.243,.97)
  // Two bowed spars and four sewn panels. The bridle meets in front
  // of the spine, which is also the pivot of the rocking frame.
  for(const s of sides){
    rod(b,ash,p(0,.307,.183),p(s*.893,.256,.063),.022,5)
    rod(b,ash,p(0,.793*s,.19),p(0,0,-.116),.008,4)
    for(const d of sides){
      const spec={field:s===d?flax:red,trim:0xc79549,braid:0}
      cloth.patch(7,7,.887,spec,(u,v)=>{
        const x=s*.893*u*v,y=.283*(1-v*u)+v*(1-u)*(d>0?.734:-1.683)
        return {p:p(x,y,.213-.117*x*x+.078*sin(3.142*u)*sin(3.142*v)),grain:[u*.84,v],slack:.166*v,hem:v}
      })
    }
  }
  rod(b,oak,p(0,1.061,.193),p(0,-1.431,.193),.026)
  cloth.mesh(kite)
  b.mesh(kite,timber)
  parent.add(kite)
  return kite
}

export function flight(parent:T.Group){
  const w=new Yard()
  blanket(w)
  const h=floor(f),anchor=f.pos(0,h+1.183,0)
  w.body.wood.post(oak,f.point(0,0),h-.141,h+1.386,.047,.034,7)
  rod(w.body.wood,ash,f.pos(-.21,h+1.166,0),f.pos(.21,h+1.166,0),.106,9)
  for(const s of sides)rod(w.trim.wood,oak,f.pos(s*.18,h+1.166,0),f.pos(s*.206,h+1.166,0),.147,9)
  block(f,0,0,.332,.211)
  stand(f,-.525,-.427,0,0,3,'tend')
  stand(f,.261,1.113,8.122,-4.191,19,'catch')
  stand(f,-1.816,.331,9.441,-4.08,11,'watch')
  finishDomestic(w.body)
  w.finish(parent,'Dragen ved Søen',f,256)
  const root=new T.Group()
  root.name='Dragen · Papir og Baand'
  root.userData.moving=true
  parent.add(root)
  const kite=diamond(root)
  kite.scale.setScalar(1.194)
  const line=new T.BufferGeometry(),tails=new T.BufferGeometry()
  const cords=new T.BufferAttribute(new Float32Array(13*3),3)
  line.setAttribute('position',cords)
  const string=new T.Line(line,new T.LineBasicMaterial({color:0x755137,transparent:true,opacity:.72}))
  string.frustumCulled=false
  const bands=new T.BufferAttribute(new Float32Array(31*6),3)
  const colors:number[]=[],faces:number[]=[]
  for(let j=0;j<=30;j++){
    const dye=new T.Color(j%8<4?red:flax)
    colors.push(...dye.toArray(),...dye.toArray())
    const k=2*j
    if(j)faces.push(k-2,k-1,k,k,k-1,k+1)
  }
  tails.setIndex(faces)
  tails.setAttribute('position',bands)
  tails.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const silk=new T.Mesh(tails,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}))
  silk.frustumCulled=false
  root.add(string,silk)
  const tail=new T.Vector3(),tip=new T.Vector3()
  return (time:number,[u,v]:P)=>{
    if(!(root.visible=(u-f.x)**2+(v-f.z)**2<221*221))return
    const a=sin(time*.733),b=sin(time*1.41),t=cos(time*.613)
    kite.position.set(anchor[0]+14.143+.781*a,anchor[1]+12.227-.961*a+.227*b,anchor[2]-4.232+1.515*t)
    kite.rotation.set(.138*sin(time*1.218),.216*b-.14,-.477-.066*t)
    tip.set(-.133,0,.032).applyQuaternion(kite.quaternion).add(kite.position)
    for(let i=0;i<=12;i++){
      const d=i/12
      cords.setXYZ(i,anchor[0]+(tip.x-anchor[0])*d,anchor[1]+(tip.y-anchor[1])*d-.461*sin(Math.PI*d),
        anchor[2]+(tip.z-anchor[2])*d)
    }
    tail.set(.221,-1.691,-.054).applyQuaternion(kite.quaternion).add(kite.position)
    for(let i=0;i<=30;i++){
      const d=i/30,r=.332+.668*d
      const x=tail.x+d*(4.17+.491*sin(time*3.1-d*9.15))
      const y=tail.y-d*(1.71+.448*sin(time*2.83-d*11.37))
      const z=tail.z+d*(.693*sin(time*4.27-d*15)-1.11)
      const width=i%4===2?.162:.031
      bands.setXYZ(i*2,x,y-width*r,z-width)
      bands.setXYZ(i*2+1,x,y+width*r,z+width)
    }
    bands.needsUpdate=cords.needsUpdate=true
  }
}
