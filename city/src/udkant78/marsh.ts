import * as T from 'three'
import {water} from '../../data/waters.json'
import {Batch,along,clamp,dist,random,type P} from '../geometry'
import {waterline} from '../landing'
import {grass} from '../materials'
import {foliage,Row} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import sedges from '../../assets/rosenborg/hedgerow1.webp'

// The harbour wall continues around the whole water mesh. Cover it on
// the far bank of Stadsgraven with the sloping turf of the salt meadow.
export function marsh(parent:T.Group){
  const turf=new Batch(),r=random(4172)
  const clumps:{p:P;h:number;w:number;y:number}[]=[]
  const ring=(water as P[][]).find(loop=>loop.some(([x,z])=>x===163&&z===1970))!
  const start=ring.findIndex(([x,z])=>x===163&&z===1970)
  const end=ring.findIndex(([x,z])=>x===1074&&z===991)
  for(let i=start;i<end;i++){
    const a=ring[i],b=ring[i+1],f=along(a,b),length=dist(a,b)
    const close=a[0]>=314,count=Math.ceil(length/(close?1.55:5.72))
    function section(u:number){
      // Overlap adjacent strips at each bend. At the two open ends
      // taper the last few metres down the face of the retaining wall.
      const taper=clamp(Math.min((1074-f.point(u,0)[0])/31,(1970-f.point(u,0)[1])/36),0,1)
      const cover=clamp(.531+.413*Math.sin(.165*u+a[0])+.316*Math.cos(.347*u+a[1])+.132*r(),0,1)*taper
      const width=(close?1:2.31)*(.936+cover*1.91+.151*r())*taper
      const lip=.087+taper*(.511+.086*Math.cos(.426*u)),foot=lip+width,top=.021+(.096+.045*r())*taper
      if(close&&cover>.316){
        clumps.push({p:f.point(u,lip-.146),y:top-.106,h:.181+cover*.473,w:.788+.463*r()})
        for(let i=0;i<3*cover;i++){
          clumps.push({p:f.point(u+.887*r(),foot+i*.721+.328*r()),y:waterline-.196,
            h:(.547+.557*cover)*(.61+.528*r()),w:.88+.631*r()})
        }
      }
      return [f.pos(u,.012,-.163),f.pos(u,top,lip),f.pos(u,-.683,lip+.653*width),
        f.pos(u,waterline-.213,foot)]
    }
    let prev=section(-.194)
    for(let i=1;i<=count;i++){
      const u=i*length/count
      const next=section(i===count?u+.194:u)
      for(const [j,tone] of [0xe8c993,0xbca77a,0x806950].entries())
        turf.quad(tone,prev[j],prev[j+1],next[j+1],next[j])
      prev=next
    }
  }
  const bank=turf.mesh(parent,grass,false)!
  bank.name='Amager Fælled · strandeng'
  const blade=new T.PlaneGeometry(2.472,2.472).translate(0,.82,0)
  const bed=new Row(parent,'Tagrør ved voldgraven',blade,foliage(sedges,.172,true),clumps.length*2,false)
  for(const {p,h,w,y} of clumps){
    const [u,n]=local(p),angle=r()*Math.PI
    bed.add(u,n,angle,w,h,0xc0c359,.98,y)
    bed.add(u,n,angle+1.57,w,h*.867,0xa7ba71,1.1,y)
  }
  bed.upload()
  // Only test this small bed as a whole, even from the market.
  bed.mesh.userData.streetInstances=false
}
