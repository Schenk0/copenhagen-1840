import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,performer,piece,smooth} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {local} from '../orlog/site'
import {shapeFingers} from '../posture'
import {timber} from '../siding'
import {under} from '../wain'
import {silt} from './barge'
import {hull,lighter} from './plan'

const {sin,PI}=Math

// The lighterman draws the pile away from the mouth of the chute while
// the next load is climbing. Both hands stay on the same rigid handle.
export function rake(parent:Group){
  const root=new Activity('Mudderprammen · Rageren')
  const x=-4.768,n=.061,floor=-.296
  const p=lighter.point(x,n)
  const [offset,d]=local(hull,p)
  root.position.set(offset,floor,-d)
  parent.add(root)
  const {pose,plant,grasp,expression}=performer(root,3,2)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,spine,chest,head}=pose
  under(root,0,0,.751,.952)
  const tool=piece(root,b=>{
    rod(b,0xb88b57,[0,0,-2.324],[0,0,.019],.028,9)
    box(b,0x765034,0,0,0,.565,.241,.066)
    box(b,0x40342c,0,-.091,0,.575,.073,.079)
    for(const s of sides)rod(b,0x645441,[.219*s,.021,-.021],[0,0,-.371],.012)
    rod(b,0x473b30,[0,0,-.464],[0,0,-.337],.038,8)
  },timber)
  return (time:number,eye:P,release:number)=>{
    const range=dist(p,eye)
    root.visible=range<69
    if(!root.visible)return
    const t=release-Math.floor(release)
    const reach=smooth(t,.028,.331)-smooth(t,.418,.79)
    const lift=smooth(t,.779,.986)+1-smooth(t,.211,.427)
    const lean=.168+.373*reach-.046*lift,turn=sin(release*PI)
    pelvis.bone.position.set(.059,.887-.037*reach,-.035+.103*reach)
    spine.bone.rotation.set(lean,.377+.033*turn,.032)
    chest.bone.rotation.set(.138,.204+.067*turn,-.048)
    head.bone.rotation.set(.382-.251*reach,.173+.097*turn,.044)
    plant(0,-.184,.093,.149,0,-.136,1)
    plant(1,.192,.093,-.159,0,.302,1)
    const u=.497+.227*turn,z=1.652+.471*reach
    const h=silt(x+z,n+u)-floor+.068+.193*lift
    const dx=(u-.234)/1.935,dy=(h-1.189+.047*reach-.061*lift)/1.935
    const dz=Math.sqrt(1-dx*dx-dy*dy)
    const pitch=-Math.asin(dy),yaw=Math.atan2(dx,dz)
    tool.position.set(u,h,z)
    tool.rotation.set(pitch,yaw,0,'YXZ')
    for(const [i,{s}] of pose.sides.entries()){
      const back=s<0?1.599:1.935
      grasp(i,u-back*dx,h-back*dy,z-back*dz,pitch-.691,yaw+.153*s,.476*s)
    }
    expression(time,range,.065,.286+.373*reach)
    if(range<10)fingers(time,0,0)
  }
}
