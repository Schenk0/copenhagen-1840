import {designs,type Front} from '../designs'
import {lights,windowWidth} from '../facade'
import {type Work,sides} from '../mason'
import {course,raised} from '../moulding'
import {pediment} from '../order'
import type {Elevation} from '../palazzi'
import {dormer} from '../pitched'
import {openPair,shade} from '../pladsFront'
import {glass} from '../windows'

// The fretted strip at No. 19 runs above the second floor. Make the
// corners of each key meet rather than crossing engraved lines.
function meander({body,trim}:Elevation,{face:f,w}:Front,y:number){
  const n=19,step=(w-.312)/n
  raised(body.stone,0xb47c59,f,w/2,y,-.021,w-.115,.548,.084,.032)
  for(const s of sides)body.stone.box(0xf1d6a5,f,w/2,y+s*.279,.068,w-.089,.056,.177)
  const turns=[[0,-2],[0,2],[4,2],[4,0],[2,0],[2,-2],[6,-2]]
  for(let i=0;i<n;i++)for(let j=1;j<turns.length;j++){
    const [a,b]=turns[j-1],[u,v]=turns[j]
    const x=.156+step*(i+(a+u)/12)
    trim.stone.box(0xf9dfaa,f,x,y+.042*(b+v),.085,Math.abs(a-u)*step/6+.052,.084*Math.abs(b-v)+.052,.061)
  }
}

// The long loft window and the small paired dormers sit on the
// ordinary pitched roofs. House 19 keeps its own curved caps.
function loft({body}:Elevation,{w,h,face:f,seed}:Front){
  const x=w/2,y=h+1.231,c=0x594e41
  body.wood.box(c,f,x,y,-.66,4.876,1.743,.311)
  body.roof.box(0x44443e,f,x,y+.887,-1.685,5.118,.136,2.964)
  body.wood.box(0xe4cc9d,f,x,y+.808,-.387,5.038,.106,.308)
  for(const s of sides)body.wood.box(c,f,x+s*2.381,y,-1.687,.137,1.733,2.462)
  for(const i of [-1,0,1]){
    const u=x+i*1.532,p=(s:number,t:number)=>f.pos(u+s*.621,y+t*.676,-.482)
    glass(body.panes,0xf5ebd6,seed+i,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
    body.wood.box(0x8e7962,f,u,y-.714,-.441,1.428,.097,.192)
  }
}

export function square(work:Elevation){
  const {body,trim,linen}=work
  for(const no of [44,45,46]){
    const d=designs.find(d=>d.key==='Øster:'+no)!
    const {w,h,bw,base,face:f,floors,edge:c,entry}=d
    const light=(j:number)=>lights(base,(h-base)/floors,j,floors)
    const {y,head}=light(1)
    if(no===44){
      for(const x of [w*.247,w*.752])dormer(body,f,x,h,-.392,440+Math.floor(x),true,d.tile)
      openPair(body.wood,body.panes,d,1,1)
      shade(linen,body.wood,d,3,2,.48)
    }else{
      if(no===45){
        loft(work,d)
        openPair(body.wood,body.panes,d,2,2,1.19,1.62)
      }else{
        meander(work,d,(light(2).head+light(3).y)/2)
        shade(linen,body.wood,d,3,1,.43)
        shade(linen,body.wood,d,4,1,.58)
      }
      const half=windowWidth(bw)
      for(const x of [bw*.5,w-bw*.5]){
        pediment(body,f,x,head+.286,.186,half+.125,.268,c)
        for(const s of sides)raised(trim.stone,c,f,x+s*(half-.025),head+.105,.107,.144,.264,.157,.028)
      }
      course(body.stone,c,f,bw,w-bw,y,[[-.194,-.042],[-.129,.151],[-.084,.237],[-.036,.235],[-.008,-.041]])
      if(no===45)course(body.stone,c,f,bw,w-bw,light(2).head,[[0,-.038],[.068,.235],[.183,.236],[.214,-.036]])
    }
    if(entry){
      const {x,top,width}=entry
      raised(body.stone,c,f,x,top+.248,-.021,2*width+.202,.127,.42,.032)
      for(const s of sides)trim.stone.box(0xb19670,f,x+s*(width-.073),top+.099,.205,.168,.248,.18)
    }
  }
}
