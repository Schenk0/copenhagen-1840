import {frame,type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {type Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {at,axis,base,tau} from './site'

type Ledger=[x:number,n:number,width:number,length:number,names:string[]]
// H. Storck's 1882 survey, fig. 49, lists seven visible stones before
// the temporary timber floor of 1918 concealed them.
const ledger:Ledger[]=[
  [-1.471,15.433,1.228,1.957,['PETER','BENDIZEN','1757']],
  [-1.551,19.661,1.447,2.033,['A. A. BUCH','PAULINE LUNO','1760']],
  [-1.534,23.496,1.402,2.088,[]],
  [.907,15.431,1.276,1.971,['JOHAN PETER','SCHNEIDER','1775']],
  [5.693,13.418,1.194,1.832,['EGGERT','RASMUSSEN','1769']],
  [3.443,26.576,1.316,1.898,['K. STEENBERG','L. F. LILLIE','1786']],
  [5.543,24.534,1.633,2.195,['C. P. GETREUER','M. T. RIIS','1780']],
]

export function slabs(w:Chapel){
  const edge=0x594e43
  for(const [j,[x,n,width,length,names]] of ledger.entries()){
    const color=[0xbcae9c,0x998e84,0x94897c,0x8e8073][j%4]
    const b=w.body.get('honed')
    b.box(edge,axis,x,base-.009,n,length+.076,.029,width+.076)
    b.box(color,axis,x,base-.003,n,length,.024,width)
    const p=(u:number,y:number,d=0)=>at(x+y,base+.011+d,n+u)
    for(const s of sides){
      const a=s*(width*.5-.062),l=length*.5-.062
      rod(w.trim.stone,edge,p(a,l),p(a,-l),.012,5)
      rod(w.trim.stone,edge,p(-a,l*s),p(a,l*s),.012,5)
      for(const q of sides){
        const u=(width*.5-.183)*s,y=(length*.5-.177)*q
        for(let i=0;i<8;i++){
          const a=tau*i/8
          w.fine.stone.tri(edge,p(u,y,.006),p(u+.058*Math.sin(a+.39),y+.052*Math.cos(a+.39),.006),p(u+.084*Math.sin(a),y+.084*Math.cos(a),.007))
        }
      }
    }
    const f:Frame={...frame([0,0],1,0),pos:(u,h,d)=>x>2?p(u,h,d):p(-u,-h,d)}
    for(const [i,t] of names.entries())lettering(w.fine.stone,edge,f,0,.191-i*.157,.007,t,.077,width-.249)
  }
}
