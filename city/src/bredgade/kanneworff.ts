import type {Group} from 'three'
import {along,Batch,dist,type Frame} from '../geometry'
import {hip} from '../hip'
import {onDuty} from '../holmen/yard/exterior'
import {legend,shifted,sides,wall,Work} from '../mason'
import {rod} from '../moulding'
import type {Hole} from '../palace/masonry'
import {blind,canvas} from '../shop'
import type {YardWork} from '../wing'
import {display} from './cellars'
import {door,downpipe,elevation,level,string} from './facade'
import {clothFront,fork,strand} from './plan'
import {dormer} from './roof'

const lime=0xe6d7bd,slate=0x494447,blue=0x394857,top=11.46

// The narrow end is a party wall. A rectangular hip here would overhang
// Store Strandstræde. Follow the crease in the two-stage roof to the fork.
function mansard(work:YardWork,broad:Frame){
  const at=clothFront.point
  const bend=[at(5.169,-1.147),at(5.112,-9.489),at(-1.593,-3.491),at(.457,-1.148)]
  hip(work.body,fork,bend,[0,1,1,2,3],top,2.911,slate)
  const stack=hip(work.body,bend,[at(3.783,-6.47),at(1.879,-3.312)],[1,0,1,1],top+2.911,1.614,slate)
  stack(0,.134,1.182,.823,lime)
  dormer(work,shifted(clothFront,0,.837),3.203,top,519)
  dormer(work,shifted(strand,0,.742),2.958,top,520)
  dormer(work,shifted(broad,0,.806),3.066,top,521)
  dormer(work,shifted(broad,0,.806),7.672,top,522)
}

// A sloping timber cover over the cellar steps on Store Strandstræde.
function hatch({body,trim}:YardWork,f:Frame,x:number){
  const pt=(u:number,t:number)=>f.pos(x+u,.809-.754*t,t*.988)
  for(const s of sides){
    body.wood.tri(blue,pt(s*.614,0),pt(s*.614,1),f.pos(x+s*.614,.017,0))
    rod(trim.iron,0x443938,pt(s*.427,.026),pt(s*.427,.927),.022)
  }
  for(let i=0;i<8;i++){
    const u=(i-4)*.154
    body.wood.quad(i%2?0x626765:0x575958,pt(u,0),pt(u+.152,0),pt(u+.152,1),pt(u,1),.154,1.246)
  }
}

export function kanneworff(parent:Group){
  const [a,b,c,d,e]=fork
  const body=new Work(),trim=new Work(),work={body,trim}
  const broad=along(a,b),linen=new Batch()
  const facades=[clothFront,broad,strand],bays=[3,4,2],widths=[dist(e,a),dist(a,b),dist(d,e)]
  for(const [j,f] of facades.entries()){
    const width=widths[j],pitch=width/bays[j],cuts:Hole[]=[]
    for(let i=0;i<bays[j];i++){
      const x=pitch*(i+.5)
      if(!j&&i===1){
        door(work,f,cuts,x,.581,1.364,2.601,blue,.851)
        continue
      }
      if(!j||j===1&&i===0||j===2&&i===1){
        display(work,f,cuts,x,i===0?'linen':'wool')
        blind(linen,body.iron,f,x,1.781,3.427,1.104,j*2+i)
      }else level(work,f,cuts,x,1.057,1.277,2.018,184+i+7*j)
      if(j===2&&!i)hatch(work,f,x)
      else level(work,f,cuts,x,.164,.909,.364,169+i+5*j,0x786a58)
    }
    elevation(work,f,{width,top,colour:lime,bays:bays[j],rows:[[4.691,2.304],[8.644,1.611]],
      id:254+j*47,cuts,frame:0xe9e1d3,trimColour:0xe7d8bd,formal:true})
    string(work,f,width,4.059,0xb7aea1)
    wall(body.stone,0x796f63,f,0,width,-.14,.135,.038)
    if(j!==1)downpipe(work,f,.127,top)
  }
  for(const [l,r] of [[b,c],[c,d]])wall(body.get('render'),0xbfab94,along(l,r),0,dist(l,r),-.151,top)
  legend(trim,clothFront,widths[0]/2,3.631,.127,3.447,.466,['L. J. KANNEWORFF'])
  legend(trim,broad,4.671,3.625,.112,3.817,.402,['ULDEN- OG LÆRREDSHANDEL'])
  linen.mesh(body.group,canvas,true)
  mansard(work,broad)
  const pt=clothFront.point,centre=pt(3.221,-3.196)
  body.finish(parent,'Kanneworffs Gaard',centre,384)
  trim.finish(parent,'Kanneworffs Vinduer',centre,94)

  onDuty(pt(4.491,1.918),pt(5.371,.387),4,'browse')
  onDuty(pt(5.713,1.169),pt(4.491,1.918),5,'tend')
  onDuty(pt(1.391,1.684),pt(.887,0),9,'browse')
  onDuty(strand.point(2.639,1.699),strand.point(3.654,1.166),8,'talk')
  onDuty(strand.point(3.654,1.166),strand.point(2.639,1.699),2,'talk')
  onDuty(broad.point(1.632,1.21),broad.point(1.225,0),18,'watch')
}
