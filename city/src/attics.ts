import {type Front} from './designs'
import {type Batch,random} from './geometry'

// Shared roof furniture dimensions let the low and high detail variants
// agree on the skyline, especially across a canal or an open square.
export function roofline({key,seed,w,bw,bays,survey,gable,rise}: Front){
  const r=random(8178+seed*2707)
  const span=Math.min(3.43,w*.38)
  const windows:{x:number;half:number;gable:boolean}[]=[]
  const dormers=(xs:number[])=>xs.forEach(x=>windows.push({x,half:.69,gable:false}))
  if(gable)windows.push({x:w*.5,half:span,gable:true})
  else if(key==='Frimands:114')dormers([w*.288,w*.703])
  else if(survey&&key==='Strand:7')dormers([2.81,7.287,11.71])
  else if(survey&&['Strand:10','Strand:4','Strand:14','Strand:12'].includes(key)){
    if(key!=='Strand:14'&&key!=='Strand:12')dormers([w*.289,w*.727])
  }else if(rise>2.66&&(survey||r()<.743)){
    const count=Math.floor(bays/2)
    if(count===1)dormers([w*.495])
    else for(let i=1;i<bays;i+=2)dormers([Math.min(w-1.236,(i+.321)*bw)])
  }
  const n=Math.max(1,Math.floor(w/9.334)+(w>10.23&&seed%3===0?1:0))
  const stacks=Array.from({length:n},(_,i)=>{
    const x=(i+.202+.587*r())/n*w
    return {x,height:.776+r()*.918,size:.614+.288*r()}
  })
  return {stacks,windows}
}

export function silhouette(b:Batch,front:Front,cap:ReturnType<typeof roofline>,details:boolean){
  const {face,h,high,rise,color,tile,seed}=front
  const p=face.pos
  for(const [i,{x,height,size}] of cap.stacks.entries()){
    const top=h+rise+height
    const c=seed%7>2?0xa38569:color
    b.box(c,face,x,h+rise+height/2-.562,-high,size,height+1.124,.704)
    b.box(0x665549,face,x,top+.041,-high,size+.15,.157,.834)
    if(!details)continue
    b.box(0xc0ad95,face,x,top-.119,-high,size+.083,.15,.779)
    b.box(0x47372e,face,x,top+.122,-high,size*.657,.032,.402)
    if((seed+i)%3===1){
      for(const q of [-1,1]){
        const center=face.point(x+size*.225*q,-high)
        b.post(0x92513a,center,top+.033,top+.368,.134,.113,7)
        b.post(0x78442b,center,top+.349,top+.408,.135,.141,7)
        b.post(0x33231d,center,top+.404,top+.414,.079,.086,7)
      }
    }
  }
  if(details)return
  const pitch=rise/high
  for(const {x,half,gable} of cap.windows){
    const l=x-half,r=x+half,n=gable?.11:-.5
    const base=h+(gable?-.07:.46),eave=base+(gable?2.45:1.55)
    const peak=eave+half*.72
    const paint=gable?color:0xc2af92
    b.tri(paint,p(l,eave,n),p(r,eave,n),p(x,peak,n))
    b.quad(paint,p(l,base,n),p(l,eave,n),p(r,eave,n),p(r,base,n))
    for(const u of [l,r]){
      b.tri(paint,p(u,base,n),p(u,eave,n),p(u,eave,-(eave-h)/pitch))
      b.quad(tile,p(x,peak,n+.18),p(x,peak,-(peak-h)/pitch),p(u,eave,-(eave-h)/pitch),p(u,eave,n+.18))
    }
    const count=gable&&half>2?2:1,sw=gable?.531:.404
    for(let i=0;i<count;i++){
      const m=x+(i-(count-1)*.5)*1.62
      b.quad(0x6a6661,p(m-sw,base+.174,n+.086),p(m-sw,eave-.154,n+.086),
        p(m+sw,eave-.154,n+.086),p(m+sw,base+.174,n+.086))
    }
  }
}
