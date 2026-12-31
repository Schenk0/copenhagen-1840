import data from '../../assets/stald79/kaleche.bin'
import {under} from '../contact'
import {type Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import {court,line} from '../ridebane/site'
import {tub} from '../saebe/soap'
import {beam} from '../timbers'
import {prop} from '../world'

// Both cuts come from one Blender cloth bake. The second runs from the
// rear of the seat to the front of the hood, across five sprung bows.
if(typeof data==='string')throw new Error('Missing stable cloth')
const mm=new Int16Array(data.buffer,data.byteOffset,data.byteLength/2)
function pattern(start:number){
  const cols=mm[start],rows=mm[start+1],offset=start+2
  return {cols,rows,next:offset+(cols+1)*(rows+1)*3,
    point(f:Frame,i:number,j:number,h=0){
      const k=offset+3*(i*(rows+1)+j)
      return f.pos(.001*mm[k],h+.001*mm[k+2],.001*mm[k+1])
    }}
}
const rug=pattern(0)
export const hood=pattern(rug.next)
export const chaise=line(46.43,222.13,46.89,223.04)
export const post=line(-46.645,184.09,-46.17,185.926)

export function contact(w:Work,f:Frame,y:number,length:number,width:number){
  const m=under(w.group,f.x,f.z,length,width)
  m.position.y+=y
  m.rotation.z=-Math.atan2(f.dz,f.dx)
}

export function rack(w:Work,f:Frame,y:number,field:number){
  const p=(u:number,h:number,n:number)=>f.pos(u,y+h,n)
  const oak=0x87532f,elm=0xb28253
  // The posts sit outside the ends of the rug. A lower stretcher keeps
  // the splayed feet apart while the two free ends move a little.
  rod(w.wood,oak,p(-.89,1.083,0),p(.89,1.083,0),.092,12)
  w.wood.box(oak,f,0,y+.254,0,1.633,.107,.079)
  for(const s of sides){
    const u=s*.787
    for(const t of sides)beam(w.wood,elm,p(u,0,t*.32),p(u,1.099,t*.007),.084,.092)
    w.wood.box(oak,f,u,y+.254,0,.099,.098,.627)
    rod(w.iron,0x423629,p(u-.063,1.072,0),p(u+.064,1.072,0),.038,6)
  }
  const cloth=new MarketCloth()
  const {cols,rows}=rug
  cloth.patch(cols,rows,1.4,{field,trim:0xe5bf73,braid:3},(u,v)=>{
    const p=rug.point(f,Math.round(u*cols),Math.round(v*rows),y)
    return {p,grain:[1.4*u,1.7*v],slack:Math.max(0,y+.816-p[1])*.34,hem:1.7*Math.min(v,1-v)}
  })
  cloth.mesh(w.group)
  contact(w,f,y,2.486,1.161)
  prop(court(f,-.855,.855,-.366,.366))
  const pail=shifted(f,.488,.529)
  tub(w,pail,y,.158,.276,0xa4713c,'pail')
  prop(court(pail,-.147,.147,-.147,.147))
}
