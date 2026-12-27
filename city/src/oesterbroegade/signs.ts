import {DoubleSide,MeshStandardMaterial} from 'three'
import {along,Batch} from '../geometry'
import {sides,type Work} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {print} from '../prints'
import {turnings} from '../trinity/carving'
import {alley,axis,passage} from './plan'

const gilt=0xd2a554,iron=0x34362e,green=0x214335,red=0x743c2b

// The street sign hangs across the line of sight from the theatre.
// A hooped cask and iron S-scrolls give it a readable silhouette.
export function hanging(w:Work){
  const x=3.882,y=3.961,p=alley.pos
  const f=along(alley.point(x,.056),alley.point(x+.087,1.322))
  const u=.936,t=y-1.144,b=f.pos
  w.iron.box(iron,alley,x,y-.25,.091,.171,.915,.143)
  rod(w.iron,iron,p(x,y,.012),b(1.621,y,0),.036,8)
  rod(w.iron,iron,p(x,y-.675,.113),b(.719,y,0),.023)
  for(const s of sides){
    rod(w.iron,iron,b(u+s*.204,y,.017),b(u+s*.204,t+.636,.017),.014,6)
    const curl=(a:number)=>{
      const r=.173-.023*a
      return b(u+s*(.458+r*Math.sin(a)),y-.197+r*Math.cos(a),0)
    }
    for(let i=0;i<17;i++)rod(w.iron,iron,curl(i*.342),curl((i+1)*.342),.018,5)
  }
  turnings(w.wood,0x98562d,f,u,0,[[t,0],[t,.217],[t+.321,.277],[t+.631,.218],[t+.637,0]],14)
  for(const v of [.031,.173,.485,.603]){
    const r=.226+(.317-Math.abs(.316-v))*.191
    w.iron.post(gilt,f.point(u,0),t+v-.019,t+v+.019,r+.006,r+.006,14)
  }
  for(const s of sides)w.iron.box(gilt,f,u,t+.315,s*.269,.229,.142,.023)
  dress(alley)('lantern',passage.x+.916,2.169,.189,.27,.754)
  dress(axis)('lantern',13.714,2.197,.242,-.149,.914)
  dress(axis)('lantern',18.248,2.197,.242,.149,.914)
  dress(alley)('cask',.981,.262,-1.762,.032,1.147)
  dress(alley)('cask',.981,1.254,-1.767,.117,1.026)
}

export function lettering(w:Work){
  const labels=[
    [axis,2.762,4.108,4.774,.481,'J. ANTONETTI · HOFGIBSER ENKE',green],
    [axis,10.929,4.108,4.533,.481,'M. H. HARTING · GLAS',green],
    [alley,1.987,3.138,3.402,.486,'J. H. Bøgilds Værtshuus',red],
    [alley,passage.x,3.346,.611,.248,'67',green],
    [axis,15.92,4.999,.768,.377,'13',green]
  ] as const
  const atlas=paint(1024,1024,g=>{
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [i,[,,,,,text]] of labels.entries()){
      const y=i*196,w=i<3?1024:333
      g.fillStyle=i===2?'#602c1c':'#172a27'
      g.fillRect(0,y,w,196)
      g.strokeStyle='#cca566'
      g.lineWidth=4
      g.strokeRect(12,y+11,w-24,172)
      g.lineWidth=2
      g.strokeRect(19,y+18,w-38,158)
      g.fillStyle='#ffdc96'
      g.font=i===2?'121px Maguntia, Georgia, serif':'bold 116px Georgia, serif'
      g.fillText(text,w*.5,y+107,w-71)
    }
  })
  const signs=new Batch()
  for(const [i,[f,x,y,width,h,,c]] of labels.entries()){
    w.wood.box(c,f,x,y,.054,width+.033,h+.033,.112)
    print(signs,f,x,y,.113,width,h,[0,i*196/1024,i<3?1:333/1024,(i+1)*196/1024])
  }
  signs.mesh(w.group,new MeshStandardMaterial({map:atlas,roughness:.629,side:DoubleSide}),false)
}
