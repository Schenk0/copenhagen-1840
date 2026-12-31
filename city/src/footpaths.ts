import {openShops} from './shopfront'
import type {Obstacle} from './teams'
import type {Visit} from './district'
import {approaches} from './approaches'
import {clamp,dist,type P} from './geometry'
import {landing} from './landing'
import {disembark,ferryLeg,north,south} from './trangraven/canal'
import {blockEdges,blockSize,bounds,bridge,footing,measure,move,nearest} from './world'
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
  cost:number; closed?:boolean; previous?:Space; via?:P; board?:P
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
function* search(from:P,to:P,avoid:P[],radius:number,scale:number,budget=Infinity){
  if(dist(from,to)<.001)return [from]
  const side=blockSize*scale
  const blocks=new Map<number,Block>()
  function lookup(x:number,z:number){
    const i=floor(x/side),j=floor(z/side)
    const key=j*1024+i
    let squares=blocks.get(key)
    if(!squares){
      if(blocks.size>=budget)return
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
  // The walker can be inside a court whose narrow gate has vanished on
  // this grid. Prove the other endpoint is cut off before searching all
  // of Copenhagen. An inconclusive probe leaves the main search running.
  function* enclosed(end:Space){
    const limit=blocks.size+(dist(from,to)<12*blockSize?64:12)
    let visited=0
    const seen=new Set([end])
    function visit(x:number,z:number){
      const cell=lookup(x,z)
      if(cell)seen.add(cell)
    }
    for(const node of seen){
      if(node.closed||blocks.size>=limit||seen.size>1024)return false
      if(++visited%128===0)yield
      const {x,z,w,h}=node
      for(let i=x;i<x+w;i++){
        visit(i,z-1)
        visit(i,z+h)
      }
      for(let j=z;j<z+h;j++){
        visit(x-1,j)
        visit(x+w,j)
      }
    }
    return true
  }
  const start=closest(from),goal=closest(to)
  if(!start||!goal)return
  const {offer,take}=queue()
  const piers=[south,north].map((p,i)=>({
    p,to:i?south:north,x:floor(p[0]*scale),z:floor(p[1]*scale)
  }))
  start.space.cost=0
  offer({space:start.space,rank:0})
  let count=0
  for(let node=take();node;node=take()){
    if(node.closed)continue
    node.closed=true
    if(node===goal.space){
      const line=[to,goal.point]
      for(let n:Space|undefined=node;n?.via;n=n.previous){
        line.push(n.via)
        if(n.board)line.push(n.board)
      }
      line.push(start.point,from)
      return line.reverse().filter((p,i,v)=>!i||dist(p,v[i-1])>.001)
    }
    if(++count%256===0)yield
    if(count===1024&&budget===Infinity&&(yield* enclosed(goal.space)))return
    const here=node
    function offerStep(next:Space,via:P,cost:number,board?:P){
      if(next.closed||cost>=next.cost)return
      next.cost=cost
      next.previous=here
      next.via=via
      next.board=board
      offer({space:next,rank:cost+1.23*dist(next.p,to)})
    }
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
        offerStep(next,via,cost)
      }
    }
    const {x,z,w,h}=here
    // Only the two waiting places connect across open water. The far
    // quay must be reachable even while the boat is on this bank.
    for(const pier of piers){
      if(pier.x<x||pier.x>=x+w||pier.z<z||pier.z>=z+h)continue
      const next=lookup(floor(pier.to[0]*scale),floor(pier.to[1]*scale))
      if(next)offerStep(next,pier.to,here.cost+dist(here.p,pier.p)+dist(pier.p,pier.to)+dist(pier.to,next.p),pier.p)
    }
    edge(false,x,z,z+h,-1)
    edge(false,x+w,z,z+h,0)
    edge(true,z,x,x+w,-1)
    edge(true,z+h,x,x+w,0)
  }
}

function clear(a:P,b:P,avoid:P[],margin=.734){
  const n=ceil(dist(a,b)/.45)
  for(let i=0;i<=n;i++){
    const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n
    for(const [u,v] of avoid)if((x-u)**2+(z-v)**2<1.6)return false
    const edges=blockEdges(floor(x/blockSize),floor(z/blockSize))
    if(!edges)continue
    for(const {a:[u,v],b:[s,t],kind} of edges){
      const dx=s-u,dz=t-v
      const f=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1)
      if((x-u-f*dx)**2+(z-v-f*dz)**2>margin**2)continue
      if(kind==='shore'&&(bridge([x,z])||landing([x,z])))continue
      return false
    }
  }
  return true
}

const maxStraight=62
function straighten(line:P[],avoid:P[],margin?:number){
  const path=[line[0]]
  for(let i=0;i<line.length-1;){
    let j=i+1
    while(j+1<line.length&&j-i<25&&dist(line[i],line[j+1])<maxStraight)j++
    while(j>i+1&&!clear(line[i],line[j],avoid,margin))j--
    path.push(line[j])
    i=j
  }
  return path
}

// The plan alone cannot see drops, closed stairs or different levels
// above the same paving. Check each segment with the player's feet.
function traverse(a:P,b:P,height:number,profile=false){
  if(ferryLeg(a,b))return {height:footing(b)}
  const count=ceil(dist(a,b)/.27)
  let p=a
  for(let j=1;j<=count;j++){
    const q:P=[a[0]+(b[0]-a[0])*j/count,a[1]+(b[1]-a[1])*j/count]
    const h=footing(q,height)
    if(!profile){
      const next=move(p,q[0]-p[0],q[1]-p[1],height)
      if(abs(height-h)>.309||dist(q,next)>.012)return {height,blocker:q}
    }
    height=h
    p=q
  }
  return {height}
}

// Find the reachable flight under the walker, even if they left the
// guide partway up. Remember only the elevations of the fixed stairs.
// The proposed walk is swept for collisions every time.
const profiles=new WeakMap<P[],number[]>()
function* departure(p:P,height:number){
  // An upstairs room may extend beyond the landing. At ground level
  // stay close to the track so a passing pedestrian stays on the street.
  let radius=abs(height-footing(p))>.2||height<0?12:1
  // A walker can step away from a counter to explore the rest of the
  // shop. Find a clear return to the same door from across the room.
  for(const shop of openShops.values())if(shop.level(p)===shop.floor)radius=shop.w+shop.depth
  const nearby:{path:P[];i:number;q:P;d:number}[]=[]
  for(const path of approaches().values()){
    for(let i=1;i<path.length;i++){
      const q=nearest(p,path[i-1],path[i]),d=dist(q,p)
      if(d<radius)nearby.push({path,i,q,d})
    }
  }
  for(const {path,i,q} of nearby.sort((a,b)=>a.d-b.d)){
    const join=traverse(p,q,height)
    if(join.blocker)continue
    const heights=profiles.get(path)??[footing(path[0])]
    profiles.set(path,heights)
    while(heights.length<i){
      const j=heights.length
      heights.push(traverse(path[j-1],path[j],heights[j-1],true).height)
      if(j%24===0)yield
    }
    const approach=traverse(path[i-1],q,heights[i-1])
    if(!approach.blocker&&abs(join.height-approach.height)<.15)return [...path.slice(0,i),q,p]
  }
  return [p]
}

export async function footpath(start:P,height:number,place:Visit,cancelled:()=>boolean):Promise<Walk|undefined>{
  const goal=place.pos,end=footing(goal,place.height)
  const gap=dist(start,goal)
  if(gap<.82&&abs(height-end)<.4)return
  function walk(path:P[],heights:number[]):Walk{
    const line=measure(path)
    return {...line,heights,direct:true,name:place.name,stops:[{...place,at:line.length}]}
  }
  const quay=disembark(start)
  if(quay){
    const bank=footing(quay)
    if(dist(quay,goal)<.01)return walk([start,quay],[height,bank])
    const rest=await footpath(quay,bank,place,cancelled)
    if(rest?.heights)return walk([start,...rest.path],[height,...rest.heights])
    return
  }
  let until=performance.now()+12
  async function pause(){
    await new Promise<void>(resolve=>setTimeout(resolve,0))
    until=performance.now()+12
    return cancelled()
  }
  async function finish<T>(job:Generator<void,T>){
    let result=job.next()
    while(!result.done){
      if(performance.now()>until&&await pause())return
      result=job.next()
    }
    return result.value
  }
  const leave=await finish(departure(start,height))
  if(!leave||cancelled())return
  const approach=approaches().get(place.name)
  const enter=approach&&dist(approach.at(-1)!,goal)<.001?approach:[goal]
  // Two views in one tower share the same staircase. Keep only the
  // turns between them, including a partial flight under the walker.
  let common=0
  while(common<leave.length&&common<enter.length&&dist(leave[common],enter[common])<.001)common++
  const first=max(0,common-1)
  const from=leave[first],to=enter[first]
  const back=leave.slice(first+1).reverse()
  const ahead=enter.slice(first+1)
  const join=back.at(-1)
  const onFlight=common>0&&join&&ahead.length>0&&dist(join,nearest(join,from,ahead[0]))<.001
  const avoid:P[]=[]
  for(const location of resting){
    const {x,z,dx,dz}=location()
    for(const k of [-1,0,1])avoid.push([x+dx*k,z+dz*k])
  }
  // A clear sightline through a gate can fall between cells on the grid.
  if(gap>.001&&gap<maxStraight&&clear(start,goal,avoid)){
    const step=traverse(start,goal,height)
    if(!step.blocker&&abs(step.height-end)<.01)return walk([start,goal],[height,step.height])
  }
  async function check(street:P[]){
    const path=[...back,...street,...ahead].filter((p,i,line)=>!i||dist(p,line[i-1])>.001)
    const heights=[height]
    for(let i=1;i<path.length;i++){
      if(performance.now()>until&&await pause())return
      const step=traverse(path[i-1],path[i],heights[i-1])
      if(step.blocker)return {blocker:step.blocker}
      heights.push(step.height)
    }
    if(abs(heights.at(-1)!-end)<=.38)return walk(path,heights)
  }
  const span=dist(from,to)
  let radius=.61,scale=2
  for(let trial=0;trial<5;trial++){
    const reverse=trial%2===0||radius<.5
    const planner=reverse?search(to,from,avoid,radius,scale):search(from,to,avoid,radius,scale)
    const result=await finish(planner)
    if(cancelled())return
    const street=result&&(onFlight?[]:straighten(reverse?result.reverse():result,avoid))
    // Measure only the street, leaving fixed approaches and stairs intact.
    // On a diagonal a 1.10 m lane leaves .21 m after the two clearances.
    // At seven cells per metre even a cell's diagonal fits. Bound the
    // extra blocks so a real obstruction cannot trigger a city-wide retry.
    const local=trial===0&&span<=12*blockSize
    const distance=local&&street?measure(street).length:Infinity
    if(local&&distance>span*1.5+5){
      const budget=4+4*ceil(span/blockSize)
      const line=await finish(search(to,from,avoid,.445,7,budget))
      if(cancelled())return
      if(line){
        const shortcut=straighten(line.reverse(),avoid,.465)
        if(measure(shortcut).length+2<distance){
          const route=await check(shortcut)
          if(cancelled())return
          if(route&&'path' in route)return route
        }
      }
    }
    if(!street){
      // The unbounded retries use walking clearance, then smaller cells.
      if(scale===4)return
      if(radius<.5)scale=4
      radius=.465
      continue
    }
    const route=await check(street)
    if(!route||'path' in route)return route
    const {blocker}=route
    if(common||dist(blocker,from)<1||dist(blocker,to)<1)return
    avoid.push(blocker)
  }
}
