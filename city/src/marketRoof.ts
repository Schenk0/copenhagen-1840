import type {Batch,Frame,P} from './geometry'

// Tarred boards, old iron oxide and unpainted repairs. The short faces of
// the two stalls at the entrance catch the light against the shaded counters.
const covers:Partial<Record<number,number>>={
  0:0x5d493b,1:0x594a41,4:0x786146,8:0x584f45,10:0x88735d,14:0x706354,
  18:0x6a5246,19:0x635c50,21:0x83533a,22:0x594739,23:0x99553c,
  24:0x594837,25:0x695346,26:0x987052,
}


// Painted, planked covers and raised battens. Give the two roof shapes
// different rhythms. Distances along the curve keep the timber in scale.
export function roof(f:Frame,wood:Batch,trim:Batch,id:number,end:number,front:number,
  eaves:number,rise:number,bowed:boolean,roofPaint:number,wallPaint:number){
  const half=front+.136,edge=end+.117
  const steps=bowed?14:2
  const pitch=bowed?.656+.093*Math.cos(id):.331+.058*Math.sin(id*3.4)
  const stripCount=Math.round(2*edge/pitch)
  const cover=covers[id]??roofPaint
  const rake=id===25?0xac734b:id===26?0xceb68b:id===23?0x91663c:0x634632
  const offset=id===0?0:Math.sin(id*5.7)*.133
  const crown=bowed?.72+.22*Math.sin(id*1.6):1
  const span=edge*2/stripCount
  const section=Array.from({length:steps+1},(_,i)=>{
    const t=i/steps*Math.PI
    const lift=i===0||i===steps?0:Math.sin(t)
    return {
      y:eaves+lift*rise,
      n:-half*Math.cos(t)*(1-(1-crown)*lift)+offset*lift,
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
      trim.quad(rake,at(i,x,.01),at(i,x,-.093),at(j,x,-.093),at(j,x,.01))
      if(s>0&&(id===25||id===26||id===23||id===0)){
        const lip=x+.014
        trim.quad(0x463222,at(i,lip,-.067),at(i,lip,-.096),at(j,lip,-.096),at(j,lip,-.067))
        trim.quad(rake,at(i,x,-.067),at(i,lip,-.067),at(j,lip,-.067),at(j,x,-.067))
      }
      trim.quad(0x422f23,at(i,x,-.093),at(i,x-s*.07,-.091),at(j,x-s*.07,-.091),at(j,x,-.093))
    }
    const a=section[i].arc*.439,b=section[j].arc*.439
    for(let k=0;k<stripCount;k++){
      const left=-edge+k*span,right=left+span
      const u=(bowed?3:1)/9
      const x=.056+u*k+(id%9)/9,z=x+u
      const tint=cover+Math.round(Math.sin(id+3.47*k)*9)*0x010101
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
      trim.box(0x533926,f,x,at(1,x)[1]+.016,offset,span+.007,.084,.144)
    }
    for(const s of [-1,1]){
      trim.box(0x543a26,f,s*end,eaves+rise-.078,offset,.369,.155,.123)
    }
  }

  // The gable ties carry either a ventilator or the butcher's painted ox.
  if(id===25||id===26||id===23||id===9||id===21||id===8){
    trim.box(rake,f,end+.058,eaves+.047,0,.099,.098,2*front+.09)
    if(id===25)return
    const width=rise*.686,base=eaves+.159
    const rows=rise>.7?4:2
    const height=rows*.068
    trim.box(0x281f18,f,end+.017,base+height*.5,offset,.029,height,width)
    for(const s of [-1,1]){
      trim.box(rake,f,end+.049,base+height*.5,offset+s*width*.5,.087,height+.031,.047)
      trim.box(rake,f,end+.053,base+(s+1)*height*.5,offset,.096,.043,width+.102)
    }
    for(let i=0;i<rows;i++){
      const n=offset-width*.5,y=base+.059+i*.068
      trim.quad(0x99734d,f.pos(end+.096,y-.041,n),f.pos(end+.031,y,n),
        f.pos(end+.031,y,n+width),f.pos(end+.096,y-.041,n+width))
    }
  }
}
