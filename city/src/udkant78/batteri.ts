import {Batch,frame,type Frame,type P,type V} from '../geometry'
import {elevation,grade} from '../glacis/site'

// A low silhouette for the view from the spire. The centre is close to
// the surviving earthwork. Positive n faces back towards Christianshavn.
export const yard=frame([557,1395],.996815,.079745)
export const outer:P[]=[[-81,-63],[81,-63],[81,72],[31,128],[-81,48]]
export const front:P[]=[[-48,55],[26,109],[65,68],[65,55]]

// The long, low roofs and farmhouse gables are visible from the ramparts.
// Drop each plinth below the meadow so that a rise cannot lift an end.
function range(b:Batch,f:Frame,length:number,width:number,roof:number){
  const half=length*.5,e=width*.5
  const base=grade+elevation(f.x,f.z)
  const p=(u:number,h:number,n:number)=>f.pos(u,base+h,n)
  const pitch=e*.91
  b.box(0xc9bd9b,f,0,base+.49,0,length,5.67,width)
  for(const s of [-1,1]){
    const x=s*half
    b.tri(0xd0c6a9,p(x,3.32,-e),p(x,3.32,e),p(x,3.32+pitch,0))
    b.quad(roof,p(-half-.29,3.07,s*(e+.32)),p(half+.29,3.07,s*(e+.32)),
      p(half+.29,3.32+pitch,0),p(-half-.29,3.32+pitch,0))
    for(let i=0;i<Math.floor(length/3);i++){
      const u=(i+.5)*length/Math.floor(length/3)-half
      const n=s*(e+.07)
      b.quad(0x42433a,p(u-.48,.95,n),p(u+.48,.95,n),p(u+.48,2.52,n),p(u-.48,2.52,n))
    }
  }
}

export function homestead(b:Batch,f:Frame,span:number,side:number,tile:number){
  range(b,f,span,7.618,tile)
  const annex=frame(f.point((span-8)*.5,side*13),f.dz,-f.dx)
  range(b,annex,16.75,6.53,0x897456)
}

// The 1853 drawing shows the rectangular work, ditch and a lower,
// triangular head across a timber bridge. Both stay outside the walk.
export function battery(b:Batch){
  const p=yard.pos
  function glacis(plan:P[],height:number){
    const centre=plan.reduce<P>((a,[x,z])=>[a[0]+x/plan.length,a[1]+z/plan.length],[0,0])
    const ring=(inset:number,y:number):V[]=>plan.map(([x,z])=>
      p(x+(centre[0]-x)*inset,y,z+(centre[1]-z)*inset))
    const foot=ring(0,.026),top=ring(.101,height)
    for(let j=0;j<plan.length;j++){
      const k=(j+1)%plan.length
      b.quad(0x6e743a,foot[j],top[j],top[k],foot[k])
      b.tri(0x8a8648,top[j],p(centre[0],height,centre[1]),top[k])
    }
  }
  glacis(front,1.97)
  glacis([[-65,-40],[65,-40],[65,40],[-65,40]],1.54)
  for(const s of [-1,1]){
    const n=s*33
    const base=1.53,crest=s<0?5.36:3.37
    for(const [a,d] of s<0?[[-60,60]]:[[-60,-7],[7,60]]){
      const cross=(u:number)=>[p(u,base,n-7),p(u,crest,n-2.6),p(u,crest,n+2.6),p(u,base,n+7)]
      const l=cross(a),r=cross(d)
      for(let j=0;j<3;j++)b.quad(j===1?0x918450:0x646431,l[j],l[j+1],r[j+1],r[j])
    }
  }
  for(const u of [-54,55])b.box(0x67673a,yard,u,2.1,0,9,1.39,55)
  for(const u of [-27,27]){
    const f=frame(yard.point(u,22),yard.dx,yard.dz)
    range(b,f,31.89,8.74,0x743c26)
  }
  for(const n of [6,-13])range(b,frame(yard.point(47,n),yard.dz,-yard.dx),14.7,6.51,0x594637)
  b.box(0x725336,yard,0,1.872,47.5,5.89,.5,20.411)
  for(const u of [-2.74,2.74])b.box(0x63432b,yard,u,2.44,47.5,.19,1.03,20.411)
}
