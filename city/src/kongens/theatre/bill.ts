import * as T from 'three'
import poster from '../../../assets/kongens/juni.webp'
import {Batch,type P} from '../../geometry'
import {onDuty} from '../../holmen/yard/exterior'
import {sides} from '../../mason'
import {raised,rod} from '../../moulding'
import {Lettering} from '../../nyhavn/lettering'
import {texture} from '../../surfaces'
import {sphere} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {theatre as f} from './plan'
import {lime,stone} from './stage'

// Two identical handbills tacked up on either side of the door.
// Shallow bends keep the printed sheet distinct from the wood behind it.
export function posters(work:YardWork){
  const {body,trim}=work
  const bill=new Batch()
  for(const s of sides){
    const x=s*2.844,y=1.664
    raised(body.wood,0x493729,f,x,y,.006,.792,1.108,.097,.022)
    raised(body.wood,0x735233,f,x,y,.102,.744,1.061,.026,.008)
    for(const z of sides){
      trim.wood.box(0x543d2b,f,x+.361*z,y,.139,.028,1.081,.039)
      trim.wood.box(0x382820,f,x,y+.527*z,.142,.743,.031,.042)
    }
    const point=(u:number,v:number)=>{
      const h=.143+.017*(1-v)**3+.004*Math.sin(12*u+9*v+x)+.006*Math.sin(3*u-11*v)
      return f.pos(x-(u-.5)*.636+.009*s*v,y+(v-.5)*.954+.006*s*u,h)
    }
    const uv=(i:number,j:number):P=>[i/10,j/14]
    for(let i=0;i<10;i++)for(let j=0;j<14;j++){
      const a=uv(i,j),b=uv(i,j+1),c=uv(i+1,j+1),d=uv(i+1,j)
      bill.tri(0xffffff,point(...a),point(...b),point(...c),a,b,c)
      bill.tri(0xffffff,point(...a),point(...c),point(...d),a,c,d)
    }
    for(const u of [.047,.935])for(const v of [.037,.957]){
      const [a,b,c]=point(u,v)
      rod(trim.iron,0x4f3e2e,[a,b,c],f.pos(x-(u-.5)*.636+.009*s*v,b,.187),.009)
      sphere(trim.iron,0x5c4d39,f,x-(u-.5)*.636+.009*s*v,b,.188,.014)
    }
  }
  const map=texture(poster,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=8
  const mesh=bill.mesh(trim.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.937}),false)
  if(mesh)mesh.name='Elverhøi · Emilies Hjertebanken'
  onDuty(f.point(-3.286,1.059),f.point(-2.844,0),6,'watch')
  onDuty(f.point(-4.301,1.633),f.point(-3.008,.762),5,'talk')
}

export function marble(work:YardWork){
  const {body,trim}=work
  const title=new Lettering(work)
  raised(body.stone,stone,f,0,6.53,.031,2.788,1.782,.111,.046)
  raised(body.stone,lime,f,0,6.53,.128,2.621,1.641,.063,.029)
  const legend=['STIFTET MDCCXLVIII','AF','FREDERIK DEN FEMTE','UDVIDET MDCCLXXIV','AF','CHRISTIAN DEN SYVENDE']
  legend.forEach((s,i)=>title.letters(s,f,0,7.138-i*.244,.194,2.339,.209,0x766348))
  title.finish()
  for(const i of sides){
    trim.stone.box(0xb29771,f,i*1.323,6.53,.183,.022,1.64,.017)
    trim.stone.box(0xb29771,f,0,6.53+i*.818,.183,2.655,.026,.017)
  }
}
