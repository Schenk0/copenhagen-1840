import {hens} from '../backyards/domesticMotion'
import {random,type Frame,type V} from '../geometry'
import {Fowl} from '../nytorv/fowl'
import type {YardWork} from '../wing'
import {beach,dairy,eels,mill,reed,shore} from './site'

const {cos,sin,PI}=Math

// Keep the taller rushes out of the landings. The bank normals vary
// along the moat, while the artificial western bank is nearly straight.
export function bankGrass(w:YardWork,f:Frame){
  const r=random(Math.round(f.x*41))
  const salt=f===eels||f===beach
  const lip=(x:number)=>f===shore?11.07+x*.108:f===reed?18.56+.087*Math.abs(x+5):f===beach?17.04:5.74
  const stalks=w.trim.get('chips')
  for(let i=0;i<35;i++){
    const u=i*1.251-21.2+r()
    if(f!==reed&&Math.abs(u)<4.847||r()>.818)continue
    for(let j=0;j<7;j++){
      const x=u+r()-.52,n=lip(x)-1.193*r()-.227
      const high=.34+r()**2*(salt?.61:.914)
      for(let k=0;k<6;k++){
        const a=PI*2*r()
        const h=high*(.56+.514*r()),spread=h*(.287+.315*r())
        const leaf=(y:number,s:number):V=>f.pos(x+spread*cos(a)*y*y-s*sin(a),h*y-.031,n+spread*sin(a)*y*y+s*cos(a))
        const base=leaf(0,-.038),p=leaf(.617,-.019),q=leaf(.617,.026)
        stalks.tri(0x637235,base,leaf(0,.038),q)
        stalks.tri(k%2?0x727d3e:0x5e6a32,base,q,p)
        stalks.tri(k%3?0x8e9141:0xaaa150,p,q,leaf(1,0))
      }
      if(high>.986){
        stalks.post(0x84834c,f.point(x,n),0,high,.014,.008,4)
        stalks.post(0x7e452b,f.point(x,n),high*.872,high+.104,.023,.019,5)
      }
    }
  }
}

export function pecking(w:YardWork,f:Frame){
  if(f===beach)hens(w.trim,f,3.763,-7.271,2.447)
  if(f===dairy)hens(w.trim,f,-3.489,6.317,4.421)
  if(f===mill)hens(w.trim,f,4.643,7.284,16.627)
  if(f===reed){
    const birds=new Fowl()
    for(const [i,x,n] of [[0,2.741,4.467],[1,1.729,4.619],[2,1.281,3.982],[3,2.511,5.495],[4,3.449,5.13]]){
      birds.place('goose',f,x,0,n,2.271+.713*i,.946+.135*cos(i),i%2?0xcfc6b4:0xffffff)
    }
    birds.mesh(w.trim.group)
  }
}
