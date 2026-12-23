import type {Batch,Frame,P} from './geometry'

// Painted, planked covers and raised battens. Give the two roof shapes
// different rhythms. Distances along the curve keep the timber in scale.
export function roof(f:Frame,wood:Batch,trim:Batch,id:number,end:number,front:number,
  eaves:number,rise:number,bowed:boolean,roofPaint:number,wallPaint:number){
  const half=front+.136,edge=end+.117
  const steps=bowed?14:2
  const stripCount=Math.round(2*edge/(bowed?.681:.316))
  const span=edge*2/stripCount
  const section=Array.from({length:steps+1},(_,i)=>{
    const t=i/steps*Math.PI
    return {
      y:eaves+(bowed?Math.sin(t):i===1?1:0)*rise,
      n:-half*Math.cos(t),
      arc:0
    }
  })
  for(let i=1;i<=steps;i++){
    const p=section[i-1],s=section[i]
    s.arc=p.arc+Math.hypot(s.y-p.y,s.n-p.n)
  }
  const sag=.029+.014*Math.sin(id)
  function at(i:number,x:number,h=0){
    const t=x/edge
    const warp=(1-t*t)*(sag+.009*Math.sin(5.41*x+id))
    const {y,n}=section[i]
    return f.pos(x,y+h-warp,n)
  }
  const gableUV=(i:number):P=>[(section[i].n+front)/2,(section[i].y-.055)/2]
  for(let i=0;i<steps;i++){
    const j=i+1
    for(const s of [-1,1]){
      const x=s*edge
      wood.tri(wallPaint,f.pos(s*end,eaves,0),at(i,s*end),at(j,s*end),
        [front/2,(eaves-.055)/2],gableUV(i),gableUV(j))
      trim.quad(0x573b29,at(i,x,.01),at(i,x,-.093),at(j,x,-.093),at(j,x,.01))
      trim.quad(0x422f23,at(i,x,-.093),at(i,x-s*.07,-.091),at(j,x-s*.07,-.091),at(j,x,-.093))
    }
    const a=section[i].arc*.439,b=section[j].arc*.439
    for(let k=0;k<stripCount;k++){
      const left=-edge+k*span,right=left+span
      const u=(bowed?3:1)/9
      const x=.056+u*k,z=x+u
      const tint=roofPaint+(Math.round(Math.sin(id+3.47*k)*6)*0x010101)
      const l=at(i,left),r=at(i,right),p=at(j,left),q=at(j,right)
      wood.tri(tint,l,p,q,[x,a],[x,b],[z,b])
      wood.tri(tint,l,q,r,[x,a],[z,b],[z,a])
      if(i===0||j===steps){
        const e=i===0?i:j
        trim.quad(0x5f4631,at(e,left),at(e,left,-.038),at(e,right,-.038),at(e,right))
      }
      // A raised strip over the joint, with a dark return on each edge.
      if(!k)continue
      const d=bowed?.022:.018
      const h=bowed?.021:.023
      const c=bowed?0x443c32:0x69513c
      trim.quad(c,at(i,left-d,h),at(j,left-d,h),at(j,left+d,h),at(i,left+d,h))
      if(i===0||j===steps){
        const e=i===0?i:j
        trim.quad(0x4e3b2b,at(e,left-d,h),at(e,left+d,h),at(e,left+d+.005,-.004),at(e,left-d-.005,-.004))
      }
      for(const s of [-1,1]){
        const v=left+d*s
        trim.quad(0x493729,at(i,v,h),at(j,v,h),at(j,v+.005*s,-.004),at(i,v+.005*s,-.004))
      }
    }
  }
  if(!bowed){
    for(let k=0;k<stripCount;k++){
      const x=-edge+(k+.5)*span
      trim.box(0x533926,f,x,at(1,x)[1]+.016,0,span+.007,.084,.144)
    }
    for(const s of [-1,1]){
      trim.box(0x543a26,f,s*end,eaves+rise-.078,0,.369,.155,.123)
    }
  }
}
