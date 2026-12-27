import type {Obstacle} from './teams'
import type {Visit} from './district'
import {clamp,dist,type P} from './geometry'
import {landing} from './landing'
import {blockEdges,blockSize,bounds,bridge,footing,measure,move} from './world'
import type {Walk} from './walks'

// Use the same edges as the player, including the stalls, rails and trees
// placed by the modeller at load time. Only rasterise blocks the search
// reaches. One empty 12 m block becomes a single node.
// Sample the horses when the map opens. A rider may have left one
// somewhere other than its usual rail. Moving traffic yields in play.
const resting:(()=>Obstacle)[]=[]
export function standingHorse(location:()=>Obstacle){
  resting.push(location)
}

const {floor,ceil,min,max,abs}=Math
type Space={
  x:number; z:number; w:number; h:number; p:P
  cost:number; closed?:boolean; previous?:Space; via?:P
}
type Block=(Space|undefined)[]
type Choice={space:Space; rank:number}

function block(col:number,row:number,avoid:P[],radius:number,scale:number):Block{
  const side=blockSize*scale
  const west=col*side,north=row*side
  const stop=new Uint8Array(side*side)
  const edges=blockEdges(col,row)
  if(edges)for(const {a,b,kind} of edges){
    const l=max(0,floor((min(a[0],b[0])-.68)*scale)-west)
    const r=min(side,ceil((max(a[0],b[0])+.68)*scale)-west)
    const t=max(0,floor((min(a[1],b[1])-.68)*scale)-north)
    const d=min(side,ceil((max(a[1],b[1])+.68)*scale)-north)
    const dx=b[0]-a[0],dz=b[1]-a[1],dd=dx*dx+dz*dz||1
    for(let j=t;j<d;j++)for(let i=l;i<r;i++){
      const index=j*side+i
      if(stop[index])continue
      const x=(west+i+.5)/scale,z=(north+j+.5)/scale
      const f=clamp(((x-a[0])*dx+(z-a[1])*dz)/dd,0,1)
      if((x-a[0]-f*dx)**2+(z-a[1]-f*dz)**2>radius**2)continue
      if(kind==='shore'&&(bridge([x,z])||landing([x,z])))continue
      stop[index]=1
    }
  }
  for(const [x,z] of avoid){
    const u=floor(x*scale)-west,v=floor(z*scale)-north
    for(let j=max(0,v-scale);j<=min(side-1,v+scale);j++)
      for(let i=max(0,u-scale);i<=min(side-1,u+scale);i++)stop[j*side+i]=1
  }
  const spans:Block=new Array(side*side)
  for(let j=0;j<side;j++){
    const z=north+j
    if(z<bounds.north*scale||z>=bounds.south*scale)continue
    for(let i=max(0,bounds.west*scale-west);i<side&&i+west<bounds.east*scale;){
      const offset=j*side
      if(stop[offset+i]){i++;continue}
      const start=i
      while(i<side&&i+west<bounds.east*scale&&!stop[offset+i])i++
      const x=west+start,w=i-start
      const prev=spans[offset-side+start]
      const space:Space=prev&&prev.x===x&&prev.w===w?prev:{
        x,z,w,h:0,p:[(x+w/2)/scale,0],cost:Infinity
      }
      space.h++
      space.p[1]=(space.z+space.h/2)/scale
      spans.fill(space,offset+start,offset+i)
    }
  }
  return spans
}

function queue(){
  const heap:Choice[]=[]
  function offer(item:Choice){
    let i=heap.length
    while(i>0){
      const j=(i-1)>>1
      if(heap[j].rank<=item.rank)break
      heap[i]=heap[j]
      i=j
    }
    heap[i]=item
  }
  function take(){
    const first=heap[0]?.space
    const end=heap.pop()
    if(!end||!heap.length)return first
    let i=0
    while(2*i+1<heap.length){
      let j=2*i+1
      if(j+1<heap.length&&heap[j+1].rank<heap[j].rank)j++
      if(heap[j].rank>=end.rank)break
      heap[i]=heap[j]
      i=j
    }
    heap[i]=end
    return first
  }
  return {offer,take}
}

// A* joins adjacent rectangles through the middle of the shared opening.
// Keep the full set of crossings until the path has been straightened.
function* search(from:P,to:P,avoid:P[],radius:number,scale:number){
  const side=blockSize*scale
  const blocks=new Map<number,Block>()
  function lookup(x:number,z:number){
    const i=floor(x/side),j=floor(z/side)
    const key=j*1024+i
    let squares=blocks.get(key)
    if(!squares){
      squares=block(i,j,avoid,radius,scale)
      blocks.set(key,squares)
    }
    return squares[(z-j*side)*side+x-i*side]
  }
  function closest(p:P){
    const x=floor(p[0]*scale),z=floor(p[1]*scale)
    let best=lookup(x,z)
    if(best)return {space:best,point:p}
    let score=Infinity,point=p
    for(let j=z-4;j<=z+4;j++)for(let i=x-4;i<=x+4;i++){
      const room=lookup(i,j)
      if(!room)continue
      const q:P=[(i+.5)/scale,(j+.5)/scale]
      const d=dist(q,p)
      if(d<score&&dist(move(p,q[0]-p[0],q[1]-p[1]),q)<.009){
        point=q
        best=room
        score=d
      }
    }
    if(best)return {space:best,point}
  }
  const start=closest(from),goal=closest(to)
  if(!start||!goal)return
  const {offer,take}=queue()
  start.space.cost=0
  offer({space:start.space,rank:0})
  let count=0
  for(let node=take();node;node=take()){
    if(node.closed)continue
    node.closed=true
    if(node===goal.space){
      const line=[to,goal.point]
      for(let n:Space|undefined=node;n?.via;n=n.previous)line.push(n.via)
      line.push(start.point,from)
      return line.reverse().filter((p,i,v)=>!i||dist(p,v[i-1])>.001)
    }
    if(++count%256===0)yield
    const here=node
    function edge(horizontal:boolean,fixed:number,begin:number,end:number,delta:number){
      let i=begin
      while(i<end){
        const next=horizontal?lookup(i,fixed+delta):lookup(fixed+delta,i)
        if(!next){i++;continue}
        const last=min(end,horizontal?next.x+next.w:next.z+next.h)
        const midpoint=(last+i)/(2*scale)
        const gap=(last-i)/scale
        i=last
        if(next.closed)continue
        const via:P=horizontal?[midpoint,fixed/scale]:[fixed/scale,midpoint]
        const cost=here.cost+dist(here.p,via)+dist(next.p,via)+.086/max(.5,gap)
        if(cost>=next.cost)continue
        next.cost=cost
        next.previous=here
        next.via=via
        offer({space:next,rank:cost+1.23*dist(next.p,to)})
      }
    }
    const {x,z,w,h}=here
    edge(false,x,z,z+h,-1)
    edge(false,x+w,z,z+h,0)
    edge(true,z,x,x+w,-1)
    edge(true,z+h,x,x+w,0)
  }
}

function clear(a:P,b:P,avoid:P[]){
  const n=ceil(dist(a,b)/.45)
  for(let i=0;i<=n;i++){
    const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n
    for(const [u,v] of avoid)if((x-u)**2+(z-v)**2<1.6)return false
    const edges=blockEdges(floor(x/blockSize),floor(z/blockSize))
    if(!edges)continue
    for(const {a:[u,v],b:[s,t],kind} of edges){
      const dx=s-u,dz=t-v
      const f=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1)
      if((x-u-f*dx)**2+(z-v-f*dz)**2>.734**2)continue
      if(kind==='shore'&&(bridge([x,z])||landing([x,z])))continue
      return false
    }
  }
  return true
}

function straighten(line:P[],avoid:P[]){
  const path=[line[0]]
  for(let i=0;i<line.length-1;){
    let j=i+1
    while(j+1<line.length&&j-i<25&&dist(line[i],line[j+1])<62)j++
    while(j>i+1&&!clear(line[i],line[j],avoid))j--
    path.push(line[j])
    i=j
  }
  return path
}

// The plan alone cannot see drops, closed stairs or different levels
// above the same paving. Check the proposed walk with the player's feet.
export async function footpath(from:P,height:number,place:Visit,cancelled:()=>boolean):Promise<Walk|undefined>{
  const to=place.pos
  if(dist(from,to)<.82||abs(footing(to,place.height)-footing(to))>.4)return
  let until=performance.now()+12
  async function pause(){
    await new Promise<void>(resolve=>setTimeout(resolve,0))
    until=performance.now()+12
    return cancelled()
  }
  const avoid:P[]=[]
  for(const location of resting){
    const {x,z,dx,dz}=location()
    for(const k of [-1,0,1])avoid.push([x+dx*k,z+dz*k])
  }
  let radius=.61,scale=2
  for(let trial=0;trial<5;trial++){
    const reverse=trial%2===0||radius<.5
    const planner=reverse?search(to,from,avoid,radius,scale):search(from,to,avoid,radius,scale)
    let result=planner.next()
    while(!result.done){
      if(performance.now()>until&&await pause())return
      result=planner.next()
    }
    if(!result.value){
      // Even at walking clearance an oblique doorway can fall between
      // adjoining half-metre cells. Refine only after both coarse searches.
      if(scale===4)return
      if(radius<.5)scale=4
      radius=.465
      continue
    }
    const path=straighten(reverse?result.value.reverse():result.value,avoid)
    let p=from,y=height,blocker:P|undefined
    check:for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i]
      const count=ceil(dist(a,b)/.27)
      if(performance.now()>until&&await pause())return
      for(let j=1;j<=count;j++){
        const q:P=[a[0]+(b[0]-a[0])*j/count,a[1]+(b[1]-a[1])*j/count]
        const next=move(p,q[0]-p[0],q[1]-p[1],y)
        const h=footing(q,y)
        if(abs(y-h)>.309||dist(q,next)>.012){
          blocker=q
          break check
        }
        y=h
        p=q
      }
    }
    if(!blocker){
      if(abs(y-footing(to,place.height))>.38)return
      const line=measure(path)
      return {...line,direct:true,name:place.name,stops:[{...place,at:line.length}]}
    }
    if(dist(blocker,from)<1||dist(blocker,to)<1)return
    avoid.push(blocker)
  }
}
