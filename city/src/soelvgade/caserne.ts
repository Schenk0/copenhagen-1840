import {through} from '../archway'
import {face,type House} from '../holmen/yard/plan'
import {archFace,arch,wall} from '../mason'
import {dress} from '../models'
import {course} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {corners,silver,silverReturn,west,wallReturn,shortArm,secondArm,portal,signs} from './site'
import {lights,attics,seal,pale,oak,tile} from './masonry'

const yellow=0xc4a97b,high=15.157
const rows:[number,number][]=[[1.136,2.252],[5.039,2.382],[8.926,2.176],[12.656,1.603]]

function barrack(w:YardWork,h:House,part?:House){
  const side=h===silver?3:1
  const external=h===west||h===silver
  for(const j of [0,1,2,3]){
    const {w:width,f}=face(h,j)
    const bays=j%2?3:external?23:13
    const blind:number[]=[]
    const doors:number[]=[]
    if(external&&j===2){
      for(let k=0;k<bays;k++){
        const d=(1-(k+.5)/bays)*h.w
        if(Math.abs(d-(h===silver?42.736:42.176))<8.161||h===silver&&d<14.618||h===west&&d>h.w-14.618)blind.push(k)
      }
      doors.push(6,16)
    }
    const covered=external?j===side:j===3
    lights(w,h,j,high,{rows,bays:covered?0:bays,colour:yellow,quoins:true,blind,doors:!external&&j===0?[5]:doors})
    w.body.stone.box(0xb69b77,f,width/2,4.027,.073,width+.21,.259,.246)
    if(j%2===0&&external){
      for(let i=0;i<bays;i++){
        if(blind.includes(i)||doors.includes(i))continue
        const x=width*(i+.5)/bays
        const at=archFace(f,x,3.401,.721,.193)
        arch(w.trim.get('straw'),0xb19670,at,0,.147,-.007,.056,7)
      }
    }
  }
  attics(w,h,high,6.419,3.892,external?8:4)
  if(!part)return
  // The short stair projections form the second crossbar on each F.
  for(const j of [0,1,2]){
    lights(w,part,j,high,{rows,colour:0xbca478,bays:j===1?3:1,doors:j===1?[1]:[],quoins:true})
  }
  pitched(w.body,part.p,high,3.633,tile,.193)
}

function gate(w:YardWork){
  const {body,trim}=w
  const x=portal.w/2
  for(const j of [0,2]){
    const {f}=face(portal,j)
    pierced(body.stone,f,portal.w,0xb79f7a,8.886,[{x,w:4.417,h:6.309,y:-.094}])
    for(const s of signs){
      const u=x+s*4.039
      for(let i=0;i<16;i++)
        body.stone.box(i%2?0xc1ac8e:0xb4a07f,f,u,(i+.5)*.525,.052,2.069,.503,.202)
      body.stone.box(0xbda280,f,u,8.368,.116,2.225,.316,.447)
      dress(f)('lantern',u,2.894,.267,0,1.213)
    }
    course(body.stone,pale,f,-.256,portal.w+.256,8.864,[[-.459,-.06],[-.424,.247],[-.257,.274],[-.073,.571],[.177,.594],[.187,-.261]])
    seal(w,f,x,7.292,.218,1.023)
    for(const s of signs)dress(f)('festoon',x+s*2.311,6.709,.217,0,.791)
  }
  for(const j of [1,3]){
    const {f,w:length}=face(portal,j)
    wall(body.stone,0xb9a689,f,0,length,0,8.91)
  }
  body.stone.box(0x8e7962,portal.f,x,8.922,-1.364,portal.w+.454,.244,3.47)
  through(body,trim,portal,4.397,1.818,true,oak)
  for(const h of corners){
    for(const j of [0,1,2,3]){
      const {f,w:length}=face(h,j)
      wall(body.get('straw'),0xb69e76,f,0,length,-.1,5.674)
      for(let i=0;i<Math.floor(length/2.716);i++){
        const u=(i+.5)*length/Math.floor(length/2.716)
        const at=archFace(f,u,3.808,1.026,1.086)
        arch(trim.stone,0xa48b71,at,0,.167,.008,.113,11)
        for(const s of signs)trim.stone.box(0xa18667,f,u+s*1.119,2.207,.065,.187,3.225,.128)
      }
    }
    body.stone.box(0x968267,h.f,h.w/2,5.66,-h.depth/2,h.w+.459,.214,h.depth+.444)
  }
}

export function barracks(w:YardWork){
  barrack(w,silver,shortArm)
  barrack(w,west,secondArm)
  barrack(w,silverReturn)
  barrack(w,wallReturn)
  gate(w)
}
