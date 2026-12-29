import { along, clamp, dist, type Batch, type Frame, type P, type V } from './geometry'
import type { Front } from './designs'

// Each plane gives the height above the eaves as a linear function of
// the plan. The lower envelope makes the cuts along the ridge and hips.
type Plane = {face:Frame; height:(p:P)=>number; slope:number}
function pitch(face:Frame, slope:number, lift=0): Plane {
  return {
    face, slope,
    height: ([x,z]) => lift + slope * ((z - face.z) * face.dx - (x - face.x) * face.dz)
  }
}

type Cut = (p:P) => number
function clipped(p:P[],cut:Cut) {
  const part:P[]=[]
  // Keep a vertex on the hip in both planes. A tiny negative roundoff
  // drops that corner when the endpoint crossing is skipped below.
  const distance=(q:P)=>{
    const d=cut(q)
    return Math.abs(d)<1e-8?0:d
  }
  let a=p[p.length-1], x=distance(a),first=-1,second=-1
  for(const b of p) {
    const y=distance(b)
    if((x<0)!==(y<0)){
      if(x<0){
        if(first<0)first=part.length
        else second=part.length
      }
      const f=x/(x-y)
      if (f>.000001 && f<.999999) part.push([a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f])
    }
    if(y>=0)part.push(b)
    a=b
    x=y
  }
  // A ridge can cross two wings of a recessed rear wall. Opposing
  // cut edges would join them across the recess, so tile them apart.
  if(second>=0){
    const a=part[first], b=part[second-1]
    const c=part[second], d=part[first?first-1:part.length-1]
    if((a[0]-d[0])*(c[0]-b[0])+(a[1]-d[1])*(c[1]-b[1])<0){
      const wing=part.splice(first,second-first)
      return [part,wing]
    }
  }
  return part.length>=3?[part]:[]
}

export function roofForm(front:Front, outline:P[]) {
  const {face,h,high,rise,ends,w,address}=front
  const slope=rise/high
  const planes=[pitch(face,slope),pitch(face,-slope,2*rise)]
  const ridge=face.point(w*.5,-high)
  if (front.lane?.returnBays || address?.roof==='hip' || (!address && w>7.5 && front.kind!==4)) {
    for(const i of ends){
      const a=outline[i], b=outline[(i+1)%outline.length]
      const f=along(a,b)
      const length=dist(a,b)
      if (length<1.6 || (length<3.6 && !address))continue
      if (Math.abs(f.dx*face.dx+f.dz*face.dz)>.84) continue
      const end=pitch(f,slope*1.07)
      if(end.height(ridge)<.65*rise || outline.some(q=>end.height(q)<-.222))continue
      planes.push(end)
    }
  }
  const level=(p:P)=>{
    let y=rise
    for(const plane of planes)y=Math.min(y,plane.height(p))
    return h+Math.max(0,y)
  }

  function walls(batch:Batch, index:number, side:Frame, length:number, inset:number) {
    const a=outline[index], b=outline[(index+1)%outline.length]
    const joins=[0,1]
    for(let i=0;i<planes.length;i++){
      const left=planes[i].height
      for(let j=0;j<i;j++){
        const right=planes[j].height
        const d=left(a)-right(a),e=left(b)-right(b)
        if((d<0)!==(e<0)) joins.push(d/(d-e))
      }
    }
    joins.sort((a,b)=>a-b)
    const edge=(x:number,y:number) => side.pos(x*length,y,inset)
    const y=(x:number)=>level(side.point(x*length,0))
    const uv:P=[0,0]
    for(let i=1;i<joins.length;i++){
      const from=joins[i-1],to=joins[i]
      if(to-from<.0001)continue
      const l=y(from), r=y(to)
      if(l>h+.001)batch.tri(front.color,edge(from,h),edge(from,l),edge(to,r),uv,uv,uv)
      if(r>h+.001)batch.tri(front.color,edge(from,h),edge(to,r),edge(to,h),uv,uv,uv)
    }
  }

  function slopeParts(plane:Plane) {
    // At Vester 235 the rounded survey doubles back on itself, missing
    // the same line by 1.7 mm. Collapse the spur for the roof alone.
    const footprint=front.key==='Vester:235'?outline.filter(([x,z])=>x!==-95||z!==428.9):outline
    let parts=[footprint]
    for(const check of planes){
      if(check===plane) continue
      parts=parts.flatMap(p=>clipped(p,q=>check.height(q)-plane.height(q)))
    }
    return parts
  }

  // Place the half-rounds on the same clipped edges as the roof cover.
  // A hip shortens the ridge and a recessed wing can interrupt it.
  function ridges(){
    const runs:[P,P][]=[]
    for(const plan of slopeParts(planes[0])){
      for(let j=1;j<=plan.length;j++){
        const a=plan[j-1],b=plan[j%plan.length]
        if(level(a)>h+rise-.003&&level(b)>h+rise-.003&&dist(a,b)>.26)runs.push([a,b])
      }
    }
    return runs
  }

  function cover(tiles:Batch,capSeams=true) {
    const {tile}=front
    for(const [index,plane] of planes.entries()){
      for(const part of slopeParts(plane))if(part.length>=3)coverPart(part,plane,index)
    }

    function coverPart(plan:P[],plane:Plane,index:number){
      const f=plane.face, scale=Math.hypot(1,plane.slope)
      const origin=plane.slope<0?high*2:0
      const direction=Math.sign(plane.slope)
      tiles.surface(tile,plan,level,([x,z])=>[
        direction*((x-f.x)*f.dx+(z-f.z)*f.dz)/2.18,
        direction*((z-f.z)*f.dx-(x-f.x)*f.dz-origin)*scale/2.07
      ])
      if(!capSeams)return
      for(let j=1;j<=plan.length;j++) {
        const a=plan[j-1], b=plan[j%plan.length]
        if(dist(a,b)<.26)continue
        const start=level(a),end=level(b)
        if(Math.max(start,end)<=h+.006)continue
        // A capped seam appears only where two slopes meet. The second
        // plane owns the edge so a hidden half never overlaps its twin.
        if(!planes.slice(0,index).some(q=>Math.abs(q.height(a)-plane.height(a))<.003&&
          Math.abs(q.height(b)-plane.height(b))<.003)) continue
        const axis=along(a,b),length=dist(a,b)
        const at=(x:number,y:number,z:number):V=>axis.pos(x,(x===0?start:end)+y,z)
        const cap=(u:number,v:number,s:number,t:number)=>
          tiles.quad(tile,at(0,u,v),at(0,s,t),at(length,s,t),at(length,u,v),length/2,.045)
        cap(-.057,-.132,.047,-.058)
        cap(.047,-.058,.064,.03)
        cap(.064,.03,-.05,.133)
      }
    }
  }
  // Chimneys on the ridge move inwards at the hipped end. If the
  // roof is irregular or too short, keep the stack rooted on the slope.
  function chimney(x:number) {
    let u=x
    for(const plane of planes.slice(2)){
      const a=plane.height(face.point(0,-high)), b=plane.height(face.point(w,-high))
      const inner=(rise-a)/(b-a)*w
      if(inner>0 && inner<w)u=a>b?Math.min(u,inner-.456):Math.max(u,inner+.456)
    }
    u=clamp(u,Math.min(w/2,.44),Math.max(w/2,w-.44))
    return {u,foot:level(face.point(u,-high))}
  }
  return {outline,level,cover,walls,chimney,ridges}
}

export type RoofForm = ReturnType<typeof roofForm>
