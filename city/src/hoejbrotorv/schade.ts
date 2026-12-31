import type {Group} from 'three'
import {cellar,display} from '../bredgade/cellars'
import {door,downpipe,elevation,level,string} from '../bredgade/facade'
import {chalk,dormer,stack} from '../bredgade/roof'
import {along,Batch,dist,type P} from '../geometry'
import {hip} from '../hip'
import {onDuty} from '../holmen/yard/exterior'
import {legend,shifted,wall,Work} from '../mason'
import {pediment,type Hole} from '../palace/masonry'
import {blind,canvas} from '../shop'
import {bevel,front,meal,rear,square,street} from './plan'

const lime=0xe6d7bd,oak=0x594637,top=14.831
const rows:P[]=[[4.924,2.184],[8.627,2.174],[12.417,1.71]]

// The view of Eegholm's shop shows the narrow chamfer, the triangular
// hood, and five bays towards the market. The cellar pitches are inferred.
export function schade(parent:Group){
  const body=new Work(),trim=new Work(),work={body,trim},linen=new Batch()
  const [a,b,c,d,e]=front,w=dist(d,e),span=dist(a,b),cut=dist(e,a),mid=cut*.5
  const squareCuts:Hole[]=[],cornerCuts:Hole[]=[],longCuts:Hole[]=[]
  door(work,bevel,cornerCuts,mid,.578,1.283,2.624,oak,.77)
  pediment(work,shifted(bevel,0,.066),mid,7.372,1.775,.312,.18,chalk)
  legend(trim,bevel,mid,3.737,.124,cut-.083,.598,['P. EEGHOLM'])
  for(let i=0;i<5;i++){
    const x=(i+.5)*w/5
    if(i===2)cellar(work,squareCuts,meal,'JOH. S. SCHADE','MEEL')
    else display(work,square,squareCuts,x,'meal')
    display(work,square,squareCuts,x,'hardware')
    if(i===0||i===3||i===4)blind(linen,body.iron,square,x,1.653,3.987,1.035,5+i)
  }
  for(let i=0;i<15;i++){
    const x=(i+.5)*span/15
    if(i===6||i===12)door(work,street,longCuts,x,.132,1.207,3.049,i===6?oak:0x364b42,.144)
    else if(i<3)display(work,street,longCuts,x,'brass')
    else level(work,street,longCuts,x,.261,1.036,.748,371+i,0x897761)
    if(i!==6&&i!==12)level(work,street,longCuts,x,1.761,1.108,1.806,453+i,oak)
  }
  for(const [f,width,bays,cuts] of [[street,span,15,longCuts],[square,w,5,squareCuts],[bevel,cut,1,cornerCuts]] as const){
    elevation(work,f,{width,top,colour:lime,bays,rows,id:381+bays,cuts,frame:oak,open:true,formal:true})
    string(work,f,width,4.163)
    string(work,f,width,7.927,0xd3c2a6)
  }
  legend(trim,street,span*.1,3.793,.133,4.117,.412,['ISENKRÆMMER'])
  downpipe(work,square,.146,top)
  for(const i of [3,12])downpipe(work,street,span*i/15,top)
  wall(body.get('render'),0xb7a58d,along(b,c),0,dist(b,c),-.127,top)
  elevation(work,along(c,d),{width:dist(c,d),top,colour:lime,bays:13,rows:[[1.635,1.845],...rows],id:382,plain:true})
  const at=street.point
  hip(body,front,[at(3.887,-5.514),at(span-4.996,-5.514)],[0,1,1,0,0],top,4.433,0x814537)
  for(const i of [1,3,5,7,9,11,13])dormer(work,street,span*i/15,top,307+i)
  for(const i of [1,3])dormer(work,square,w*(i+.5)/5,top,415+i)
  for(const x of [6.8,14.4,24.26])stack(body,street,x,-5.514,top+4.433,1.109)
  for(let i=0;i<3;i++){
    const p=rear[i],q=rear[i+1],width=dist(p,q)
    elevation(work,along(p,q),{width,top:7.151,colour:0xbba486,bays:Math.round(width/2.12),
      rows:[[1.09,1.713],[4.353,1.773]],id:413+i*19,plain:true})
  }
  wall(body.get('render'),0xbba486,along(rear[4],rear[0]),0,dist(rear[4],rear[0]),-.14,7.151)
  hip(body,rear,[at(3.284,-14.016),at(23.111,-14.016)],[1,0,0,0,1],7.151,2.61,0x9b5137)
  linen.mesh(body.group,canvas,true)
  const pt=square.point
  onDuty(pt(1.659,1.448),pt(2.435,.22),9,'browse')
  onDuty(pt(7.23,1.731),pt(8.15,1.116),18,'talk')
  onDuty(pt(8.15,1.116),pt(7.23,1.731),7,'talk')
  onDuty(at(1.738,1.217),at(.98,0),4,'browse')
  body.finish(parent,'Østergade 37',at(12,-5),359)
  trim.finish(parent,'Schade og Eegholm',at(3,-4),92)
}
