import type {Frame} from '../geometry'
import type {YardWork} from '../wing'
import {archFace,bead,sides,shifted} from '../mason'
import {overheadGate} from '../world'
import {course,raised} from '../moulding'
import {court} from './site'
import type {Arcade} from './arcadePlan'

export const cream=0xd4c4a8,limestone=0xe6d7bd,ochre=0xc6b59b,plinth=0x9c9081
export const string=6.308,coping=7.674
const spring=3.79
const {cos,PI}=Math

export function parapet({body,trim}:YardWork,f:Frame,width:number,spacing:number){
  course(body.stone,ochre,f,-.095,width+.095,string,[
    [-.321,-.084],[-.317,.036],[-.263,.043],[-.233,.101],[-.126,.113],[-.088,.233],
    [-.017,.252],[.012,.338],[.124,.339],[.132,-.104]
  ])
  body.stone.box(cream,f,width*.5,6.943,-.202,width,1.355,.412)
  for(let x=0;x<width+.1;x+=spacing){
    raised(trim.stone,limestone,f,x,6.965,.011,.59,1.091,.077,.034)
    if(x+spacing<=width+.1)
      raised(trim.stone,ochre,f,x+spacing*.5,6.954,.004,spacing-.966,.827,.035,.017)
  }
  course(body.stone,limestone,f,-.078,width+.078,coping,[
    [-.168,-.075],[-.141,.089],[-.083,.165],[.006,.17],[.039,-.452]
  ])
  trim.iron.box(0x675e51,f,width*.5,coping+.029,-.12,width+.243,.021,.63)
}

function pierStone({body,trim}:YardWork,f:Frame,w:number,d:number){
  body.stone.box(ochre,f,0,spring*.5,-d*.5,w,spring,d)
  body.stone.box(plinth,f,0,.219,-d*.5,w+.128,.565,d+.153)
  body.stone.box(limestone,f,0,spring-.028,-d*.5,w+.149,.174,d+.163)
  body.stone.box(cream,f,0,spring-.14,-d*.5,w+.074,.087,d+.081)
  const blocks=9
  for(let i=0;i<blocks;i++){
    const y=.477+(i+.5)*(spring-.482)/blocks
    raised(trim.stone,i%4===0?0xc7b8a0:cream,f,0,y,.003,w-.483,(spring-.482)/blocks-.01,.134,.023)
  }
  for(const s of sides)trim.stone.box(limestone,f,s*(w*.5-.026),2.002,.021,.065,3.015,.079)
  trim.stone.box(plinth,f,0,.368,.099,w-.337,.269,.171)
  course(trim.stone,limestone,f,-w*.5,w*.5,spring,[
    [-.22,.045],[-.219,.159],[-.131,.168],[-.108,.219],[.041,.235],[.041,-.06]
  ])
}

/** A continuous passage behind the piers. Each opening has a stone
 * soffit and a separate ring of slightly projecting arch stones. */
export function arcade(work:YardWork,a:Arcade,attic=false,bending=false){
  const {f,count,step,pier,reveal,depth}=a
  const {body,trim}=work
  const width=count*step
  const r=(step-pier)*.5
  const top=string-.068
  for(let i=0;i<=count;i++){
    const x=i*step
    pierStone(work,shifted(f,x,0),pier,reveal)
    body.stone.box(cream,f,x,(top+spring)*.5,-reveal*.5,pier+.012,top-spring,reveal)
    raised(trim.stone,cream,f,x,(top+spring)*.5+.011,.004,pier-.545,top-spring-.048,.092,.017)
  }
  for(let i=0;i<count;i++){
    const x=step*(i+.5)
    const p=archFace(f,x,spring,r,r)
    for(let j=0;j<20;j++){
      const lo=j*PI/20,hi=(j+1)*PI/20
      for(const d of [0,-reveal]){
        body.stone.quad(cream,p(lo,0,d),p(hi,0,d),
          f.pos(x+r*cos(hi),top,d),f.pos(x+r*cos(lo),top,d))
      }
      body.stone.quad(ochre,p(lo,0,0),p(hi,0,0),p(hi,0,-reveal),p(lo,0,-reveal))
      const inner=lo+.002,outer=hi-.002,w=.245
      trim.stone.quad(j%4===0?cream:limestone,p(inner,0,.053),p(outer,0,.053),p(outer,w,.053),p(inner,w,.053))
    }
    bead(body.stone,ochre,p,-.014,-.023,.074,18)
    bead(trim.stone,limestone,p,.208,.009,.061,20)
    raised(trim.stone,cream,f,x,spring+r+.159,.029,.319,.433,.076,.018)
  }
  // An even shadow under the eaves is broken up by the transverse ribs.
  body.stone.box(ochre,f,width*.5,top-.036,-depth*.5,width+pier,.193,depth+.092)
  const left=-pier/2,right=width+pier/2
  for(let i=0;i<=count;i++){
    const x=i*step
    body.stone.box(cream,f,x,top-.177,-depth*.5,.356,.174,depth)
    trim.stone.box(limestone,f,x,top-.26,-depth*.5,.255,.102,depth)
    if(bending||!attic&&(i===0||i===count))continue
    body.stone.box(cream,f,x,2.96,-depth+.097,.479,5.91,.222)
    trim.stone.box(ochre,f,x,.264,-depth+.138,.601,.602,.255)
  }
  if(attic)parapet(work,f,width,step)
  else course(body.stone,limestone,f,left,right,string,[
    [-.339,-.155],[-.278,.121],[-.154,.154],[-.104,.218],[.011,.287],[.083,.331],[.11,-.162]
  ])
  overheadGate(court(f,left,right,-depth,0),spring+.238)
}
