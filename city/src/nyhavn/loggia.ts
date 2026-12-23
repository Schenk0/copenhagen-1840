import type {Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {ring} from '../timbers'
import type {YardWork} from '../wing'
import {iron,sandstone} from '../holmen/stonework'

export function gallery(work:YardWork,f:Frame,x:number,h:number,w:number,reach:number){
  const {body,trim}=work
  const p=f.pos
  body.stone.box(sandstone,f,x,h-.088,reach*.43,w+.142,.154,reach+.243)
  for(const s of sides){
    const u=x+s*w*.5
    trim.iron.box(iron,f,u,h+.413,reach,.06,.862,.068)
    for(const z of [.118,.793,.884])rod(trim.iron,iron,p(u,h+z,.024),p(u,h+z,reach),.023)
    for(let n=.14;n<reach-.06;n+=.123)trim.iron.box(iron,f,u,h+.442,n,.019,.741,.019)
    if(reach>.413){
      body.stone.box(sandstone,f,x+s*w*.351,h-.218,reach*.362,.171,.218,reach*.811)
      trim.stone.box(sandstone,f,x+s*w*.351,h-.357,reach*.212,.122,.127,reach*.518)
    }
  }
  for(const z of [.107,.797,.884])rod(body.iron,iron,p(x-w*.5-.027,h+z,reach),p(x+w*.5+.027,h+z,reach),.022)
  const count=2*Math.ceil(w*2.53)
  for(let i=1;i<count;i++){
    const u=x+w*(i/count-.5)
    trim.iron.box(iron,f,u,h+.445,reach,.022,.738,.025)
    if(i%2)ring(trim.iron,iron,f,u,h+.472,reach,w/count*.927,.016,0,13)
  }
}
