import {leaf,stepCopper} from './gilding'
import {pt,tower} from './site'
import {Batch,type Frame,type P} from '../geometry'
import {Work} from '../mason'
import {course} from '../moulding'
import {Tower} from '../nikolaj/masonry'

export const brick=0xa77560, burnt=0x8e5846, rust=0xad684e, sand=0xbfaf92,
  ash=0x9d8e74, chalk=0xd5c8ae, granite=0x756960, blue=0x393e3f,
  black=0x343338, copper=0x4e7567, spire=0x476259, gold=0xffce68, ochre=0xc69b4c

export class Frelsers extends Tower{
  roof=new Work()
  steeple=new Work()
  high=new Work()
  bright=new Batch()
  filigree=new Batch()
  globe=new Batch()
  steps=new Batch()
  gilding(){
    const metal=leaf()
    for(const [b,g] of [[this.bright,this.steeple],[this.filigree,this.high]] as const){
      const mesh=b.mesh(g.group,metal)
      if(mesh)mesh.name='Tårnet · bladguld'
    }
    const copper=this.steps.mesh(this.steeple.group,stepCopper())
    if(copper)copper.name='Vor Frelsers Kirkes Spir · kobber'
    const orb=this.globe.mesh(this.steeple.group,metal)
    if(orb){
      orb.name='Tårnet · himmelkuglen'
      const [x,z]=pt(tower,0)
      const {normal,position}=orb.geometry.attributes
      for(let i=0;i<position.count;i++){
        const a=position.getX(i)-x,b=position.getY(i)-84.698,c=position.getZ(i)-z
        const sign=normal.getX(i)*a+normal.getY(i)*b+normal.getZ(i)*c<0?-1:1
        const d=sign/Math.hypot(a,b,c)
        normal.setXYZ(i,a*d,b*d,c*d)
      }
    }
  }
}

// A stepped profile returns into the wall at each end of a pilaster.
export function returnCourse(b:Batch,c:number,g:Frame,x:number,width:number,y:number,profile:P[],back=.01){
  course(b,c,g,x-width*.5,x+width*.5,y,profile)
  for(const u of [x-width*.5,x+width*.5]){
    for(let i=1;i<profile.length;i++){
      const [a,z]=profile[i-1],[h,n]=profile[i]
      if(h!==a)b.quad(c,g.pos(u,y+a,back),g.pos(u,y+a,z),g.pos(u,y+h,n),g.pos(u,y+h,back))
    }
  }
}
