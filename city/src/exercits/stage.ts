import {Batch} from '../geometry'
import {matte} from '../materials'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {onDuty} from '../holmen/yard/exterior'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {coast} from './backdrop'
import {stage as f} from './site'

const pine=0x9e7547,elm=0x65462f,cord=0xb69d74

export function flats({body,trim}:YardWork){
  const p=f.pos,canvas=new Batch()
  const w=3.102,base=.146,high=4.702
  for(let i=0;i<3;i++){
    const u=(i-1)*w,angle=i===1?0:(i-1)*.063
    const n=(x:number,y:number)=>.328+angle*x+.096*Math.abs(i-1)-.107*(y-1.339)
    const v=(x:number,h:number,offset=0)=>p(u+x,h,n(x,h)+offset)
    const l=-w*.5+.013,r=-l
    const a=v(r,base),b=v(r,high),c=v(l,high),d=v(l,base)
    const left=1-(i+1)/3,right=1-i/3
    canvas.tri(0xffffff,a,b,c,[left,0],[left,1],[right,1])
    canvas.tri(0xffffff,a,c,d,[left,0],[right,1],[right,0])
    for(const y of [base,1.682,3.106,high])
      beam(body.wood,elm,v(l,y,-.066),v(r,y,-.066),.084,.091)
    beam(body.wood,pine,v(l,base,-.107),v(r,high,-.107),.074,.108)
    for(const s of sides){
      const x=s*r
      beam(body.wood,pine,v(x,.002,-.033),v(x,high+.026,-.036),.077,.078)
      const foot=p(u+.86*x,.069,-.591)
      beam(body.wood,elm,v(.86*x,.067,.088),foot,.129,.117)
      beam(body.wood,elm,v(.86*x,3.141,-.085),foot,.093,.092)
      rod(trim.wood,cord,v(.86*x,2.847,-.067),v(.78*x,.11,-.066),.012)
      for(let k=0;k<4;k++){
        const y=.31+k*1.352
        rod(trim.iron,0x443329,v(x*.932,y,.013),v(x,y,.013),.014)
      }
    }
  }
  canvas.mesh(body.group,matte(coast()),true)
  const put=dress(f),place=stand(f)
  put('ladder',-4.109,.011,.634,.038,1.227)
  place('stool',1.913,1.083,.262)
  place('pail',1.509,1.242,.91)
  place('case',-2.794,1.151,.17)
  put('pail',-2.903,.365,1.143,.21,.76)
  for(let i=0;i<7;i++)
    rod(trim.wood,i%2?pine:elm,p(-2.914,.451,1.112),p(-3.047+i*.041,.868+.046*Math.cos(i),1.121),.008)
  onDuty(f.point(2.612,.994),f.point(2.612,0),3,'paint')
  onDuty(f.point(4.321,1.364),f.point(2.63,.957),1,'talk')
  onDuty(f.point(-1.164,2.493),f.point(1.134,.937),2,'watch')
}
