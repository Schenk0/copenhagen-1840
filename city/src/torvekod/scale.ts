import * as T from 'three'
import {box,oval,performer,piece,smooth,staging,unit} from '../gadeliv/stage'
import {frame} from '../geometry'
import {brass,iron,oak,walnut} from '../latin/craft'
import {sides} from '../mason'
import {propModel} from '../models'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {carried} from '../ware'
import {weighing,weighPeriod,weightHits} from './signals'

const {sin,cos,PI}=Math
export const counterTop=.823
const deep=0x875729,gilt=0xe6b762
const high=1.576,reach=.337,chain=.447,depth=.658

// A freestanding equal-arm balance, with the pointer fixed to the beam.
// Lift the weight from the near tray through the gap between two stays.
export function weigher(parent:T.Group){
  const p=weighing.point(.091,-.774)
  const f=frame(p,-weighing.dx,-weighing.dz)
  const yaw=Math.atan2(weighing.dz,-weighing.dx)
  const stage=staging(parent,{p,yaw,f,at:(x,z)=>f.point(x,-z)},'Nytorv · Skaalvægten')
  const {root,work,occupy}=stage
  occupy(0,0,.473,.331)
  work.wood.box(walnut,f,0,counterTop+.033,-depth,.371,.066,.214)
  work.wood.box(oak,f,.264,counterTop+.015,-.446,.419,.03,.184)
  turnings(work.iron,brass,f,0,-depth,[[.878,.089],[.893,.087],[.904,.048],
    [.934,.03],[1.317,.026],[1.324,.034],[1.345,.034],[1.349,.022],[1.424,.022]],14)
  for(const s of sides){
    const z=depth+s*.039
    rod(work.iron,iron,f.pos(0,1.412,-depth),f.pos(0,1.481,-z),.012)
    rod(work.iron,iron,f.pos(0,1.481,-z),f.pos(0,high,-z),.012)
  }
  rod(work.iron,gilt,f.pos(0,high,-depth+.069),f.pos(0,high,-depth-.069),.022,10)
  const metal=new T.MeshStandardMaterial({roughness:.371,metalness:.366,vertexColors:true,
    side:T.DoubleSide,userData:{actor:true}})
  const beam=piece(root,b=>{
    for(const s of sides){
      rod(b,brass,[0,0,0],[s*reach,0,0],.014,8)
      rod(b,deep,[0,-.061,0],[s*reach,0,0],.007)
      oval(b,gilt,s*reach,0,0,.02,.025)
    }
    box(b,iron,0,.036,0,.016,.228,.018)
    oval(b,gilt,0,.141,0,.014,.023)
  },metal)
  beam.position.set(0,high,depth)
  const pans=sides.map(s=>{
    const pan=piece(root,b=>{
      turnings(b,brass,unit,0,0,[[-chain-.012,0],[-chain-.011,.078],[-chain+.012,.143],
        [-chain+.057,.168],[-chain+.062,.162],[-chain+.017,.136],[-chain,.075],[-chain,0]],20)
      for(let j=0;j<3;j++){
        const a=PI*.5+2*PI*j/3
        rod(b,deep,[0,0,0],[.159*cos(a),-chain+.055,.159*sin(a)],.004,5)
      }
    },metal)
    if(s<0){
      const cut=propModel('bacon')
      cut.traverse(o=>{if(o instanceof T.Mesh)o.material=carried})
      cut.position.set(.007,-chain+.004,.001)
      cut.rotation.y=-.082
      cut.scale.setScalar(.594)
      pan.add(cut)
    }
    return {s,pan}
  })
  const weight=piece(root,b=>{
    turnings(b,gilt,unit,0,0,[[0,0],[0,.053],[.068,.046],[.076,.046],
      [.081,.023],[.088,.016],[.104,.017],[.116,.031],[.132,.028],[.14,0]],16)
  },metal)
  const {pose,plant,grasp,expression}=performer(root,1,1)
  const [down,back]=weightHits
  const lift=down-1.071,unload=back-1.137
  function rock(t:number){
    return (cos(t*9.1)+.231*sin(t*9.1))*Math.exp(-2.102*t)
  }
  stage.cue((time,d)=>{
    const t=time%weighPeriod
    const a=smooth(t,lift,down)-smooth(t,unload,back)
    const carry=sin(a*PI)
    const angle=.146*(t<down?1:t<unload?rock(t-down):1-rock(t-unload))
    beam.rotation.z=angle
    for(const {s,pan} of pans)
      pan.position.set(s*reach*cos(angle),high+s*reach*sin(angle),depth)
    const x=.257+(reach*cos(angle)-.257)*a
    const from=counterTop+.031
    const y=from+(high+reach*sin(angle)-chain-from)*a+.146*carry
    const z=.442+(depth-.057-.442)*a-.195*carry
    weight.position.set(x,y,z)

    const take=smooth(t,lift-.624,lift)-smooth(t,down,down+.537)
    const put=smooth(t,unload-.558,unload)-smooth(t,back,back+.461)
    const hold=take+put
    const watch=smooth(t,down+.537,down+1.316)-smooth(t,unload-1.416,unload-.618)
    const breath=.5+.5*sin(time*1.94)
    pose.pelvis.bone.position.set(.021*hold,.915-.039*hold,.034+.061*hold)
    pose.spine.bone.rotation.set(.122+.094*hold+.015*breath,.086*hold,-.052*hold)
    pose.head.bone.rotation.set(.253-.274*watch-.12*a,.234-.661*watch+.042*breath,-.048*watch)
    plant(0,-.153,.093,-.061,0,-.17,1)
    plant(1,.163,.093,.081,0,.131,1)
    grasp(0,-.124,1.041+.042*breath+.16*watch,.312+.074*watch,-1.207,-.238,-.126)
    grasp(1,.256+(x-.256)*hold,1.034+(y+.106-1.034)*hold+.054*breath*(1-hold),
      .254+(z-.254)*hold,-1.3,.148,-.224)
    expression(time,d,.131+.276*watch,.438-.151*watch)
  })
  return stage.finish()
}
