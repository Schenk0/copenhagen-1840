import {along,clamp,dist,random,type Frame,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local} from '../rosenborg/walks'
import type {Planting} from '../trees'
import {approach,yardFront} from './approach'
import {waysideYards} from './waysidePlan'
import {a,b,bank,burial,g,grass,homes,l,landing,m,r,ridge,road,s,school,shelter,strandvejTracks,t,thicket,yardRoad} from './site'

export {strandvejTracks}

// Half extents of the open ground around the houses, on each side of
// the two public roads. Keep the hedges outside the walks intact.
const clearings:[Frame,number,number][]=[
  [road,106,38],[bank,145,34],[burial,59,61],[grass,31,21],[ridge,124,11],
  [thicket,53,35],[school,39,47],[shelter,35,27],[landing,41,20],
  ...homes.map(({f,w,d}):[Frame,number,number]=>[f,.5*w+4,.5*d+4])
]
const strips=strandvejTracks.flatMap(path=>path.slice(1).map((b,j)=>{
  const a=path[j]
  return {f:along(a,b),length:dist(a,b),margin:path===yardRoad?3.72:2.78}
}))
function uv(f:Frame,x:number,z:number):P{
  x-=f.x;z-=f.z
  return [x*f.dx+z*f.dz,x*f.dz-z*f.dx]
}
function cleared([x,z]:P){
  if(x< -277||x>1190||z> -1654||z< -2260)return false
  if(yardFront(x,z))return true
  for(const [f,w,d] of clearings){
    const [u,n]=uv(f,x,z)
    if(Math.abs(u)<w&&Math.abs(n)<d)return true
  }
  for(const {f,length,margin} of strips){
    const [u,n]=uv(f,x,z)
    if(Math.abs(n)<margin&&Math.abs(u-clamp(u,0,length))<margin)return true
  }
  return false
}

export function strandvejGround(ctx:CanvasRenderingContext2D,trees:Planting[],shrubs:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(cleared(trees[i].at))trees.splice(i,1)
  for(let i=shrubs.length-1;i>=0;i--)if(cleared(pt(shrubs[i].u,shrubs[i].n)))shrubs.splice(i,1)
  ctx.save()
  ctx.lineJoin=ctx.lineCap='round'
  ctx.globalCompositeOperation='lighten'
  function lane(p:P[],w:number,col:string){
    ctx.beginPath()
    for(const v of p)ctx.lineTo(...v)
    ctx.lineWidth=w
    ctx.strokeStyle=col
    ctx.stroke()
  }
  for(const {f,w,d} of homes)lane([f.point(-.47*w,0),f.point(.47*w,0)],d+4,'#ab0046')
  for(const {f,w,d} of waysideYards)lane([f.point(-.32*w,0),f.point(.32*w,0)],d+1.68,'#b40046')
  lane([r(-100,-6),r(54,-6)],12.3,'#bd001e')
  lane([r(-49,-24),r(-32,-24)],17.8,'#570032')
  lane([g(-19,30),g(41,30)],45,'#410024')
  lane([s(-19,19),s(6,19)],24,'#620011')
  lane([s(-11,21),s(6,21)],15,'#af0039')
  lane([b(-46,-16),b(7,-14)],13,'#460013')
  lane([a(-15,0),a(13,0)],16,'#810036')
  lane([l(-13,6),l(16,6)],8.5,'#bb0029')
  lane([m(-7,1),m(8,3)],10,'#4e0016')
  for(const [i,p] of strandvejTracks.entries()){
    const width=i===1||i===3||i===9?2.846:i===2?1.157:1.591
    lane(p,width+3.15,'#240015')
    lane(p,width+1.23,'#56001e')
    lane(p,width,i===1||i===3||i===9?'#d0002c':'#9a001d')
  }
  // The wheel ruts, grass below the pump and raised footway form
  // parallel bands right along the head of the lake. The verge replaces
  // the shoulder of the general country road in this stretch.
  ctx.globalCompositeOperation='source-over'
  lane([r(-181,9.816),r(43,9.816)],5.4,'#e6000c')
  lane([r(-180,6.03),r(44,6.03)],2.312,'#5c0027')
  lane([r(-10,6.08),r(-7.23,6.08)],2.6,'#a4009b')
  lane([r(-181,11.925),r(16,11.925)],.944,'#b80088')
  lane([r(-102,-7.456),r(57,-7.456)],2.793,'#bf0076')
  lane([r(-8.57,-1),r(-8.57,-18)],3.382,'#d1005a')
  ctx.restore()

  const rnd=random(183606)
  function tree(at:P,factor=1.526,tall=false){
    const scale=factor*(.87+.263*rnd())
    trees.push({at,scale,height:scale*((tall?1.38:.864)+.327*rnd())})
  }
  function bush(p:P,d:number){
    const [u,n]=local(p)
    shrubs.push({u,n,y:grade+elevation(...p),w:d*(.9+.38*rnd()),h:d*(.34+.42*rnd()),
      angle:rnd()*6.28,gain:.762+.318*rnd(),tone:rnd()>.3?0xc0c281:0x9dae68})
  }
  // Købke's tall pointed crowns stand together by the railings.
  function poplar(u:number,n:number,s:number,h:number){
    trees.push({at:r(u,n),scale:s*(.931+.138*rnd()),height:h*(.97+.06*rnd()),poplar:true})
  }
  for(const u of [-100,-73,-59.6])tree(r(u,-7.12),1.558,true)
  poplar(-20.56,-11.97,1.388,1.285)
  poplar(-16.92,-11.39,1.396,1.431)
  poplar(-12.19,-13.21,1.233,1.106)
  poplar(25.31,-10.26,1.182,1.252)
  for(const u of [31,37])tree(r(u,-10.07),1.31)
  for(const u of [48,68,76,108])tree(r(u,-7.12),1.558,true)
  // The footway follows the open shore. Resume the avenue after
  // the last waterside cottage, beyond the end of the lake.
  for(const u of [-88,-78,-55])tree(r(u,-20.881),1.39)
  // A shorter, narrower crown stands on the road side of the fence.
  poplar(-14.86,-7.15,.88,1.178)
  for(const u of [55,61,67,73])tree(r(u,10.48),1.39)
  for(const u of [-81,-44,-28,-3,14,24,37,64])tree(r(u,-29.54),1.87)
  for(const u of [-148,-129,-99,-75,-50,-34,-23,-10,8,19])tree(b(u,-13.7-rnd()*2.13),1.47)
  for(const u of [-31,-18,-9,9,21,32,44])for(const v of [2.319,55.84])tree(g(u,v),1.46)
  for(const v of [10,23,33,46])for(const side of [-1,1])tree(g(side*3.9,v),1.217,true)
  for(const u of [-26,-15,-3,9,22])tree(s(u,u===-3?29.037:33.96),1.437)
  for(const u of [-25.27,27.56])for(const v of [-7,6,15])tree(s(u,v),1.76)
  for(const v of [8.75,-13.4])for(const u of [-16,-11,12,15])tree(a(u,v),1.513)
  for(const u of [-6,7,23,44,77,85,96,121,128])tree(ridge.point(u,12.37),1.793)
  for(const u of [16,54,94,105,117])tree(ridge.point(u,-5.173),1.768,true)
  for(const u of [3,65,112])for(let i=0;i<9;i++)bush(ridge.point(u+i*1.392,12.487),1.264)
  for(const u of [-13,-9,15])tree(m(u,8.6),1.499)
  for(const p of [[-25,10],[-21,14],[-18,4],[-8,10],[6,9],[17,-2],[18,-14],[29,-18],[-13,-17],[-11,-22],
    [-25,-7],[-34,-3],[-1,-13],[9,-11],[-1,16],[11,22],[16,23],[-36,18]] as P[])tree(t(...p),2.047)
  for(let i=0;i<206;i++){
    const u=rnd()*56-33,n=rnd()*31-13
    if((Math.abs(u)<8&&Math.abs(n)<4)||(u< -8&&n< -6)||Math.abs(n+5.33)<3.58)continue
    bush(t(u,n),.76+1.46*rnd())
  }
  for(const u of [-30,-19,10,19,30])for(let i=0;i<8;i++)bush(g(u+i*1.229,4.14),1.426)
  for(const u of [-16,13])for(let i=0;i<8;i++)bush(s(u+i*1.241,32.682),1.462)
  for(const u of [-54,-36,-20,9])for(let i=0;i<8;i++)bush(b(u+i*1.13,-13.144),.918)
  // Keep the taller growth back from the pickets, with smaller
  // shoots coming through the gaps at the foot of the fence.
  for(let i=0;i<10;i++)bush(r(-23.41+i*1.01,-10.05+.153*Math.sin(i)),.894)
  for(let i=0;i<10;i++)bush(r(27.69+i*1.034,-10.87),1.416)
  for(let i=0;i<10;i++)bush(r(60+i*1.086,-7.86),1.596)
  for(const u of [-22.01,-20.56,-18.95,-17.26,-15.63,-14.21,23.71,25.39,26.71]){
    bush(r(u,-11.68+.21*Math.sin(u)),1.729)
  }
  // Two limes frame the lakeside houses. Keep the low branches
  // off the roofs and the taller stem on the strip between the walks.
  trees.push({at:r(18.14,20.39),scale:.708,height:1.381},
    {at:r(33.05,6.58),scale:.879,height:2.022})
  for(let i=0;i<7;i++)bush(r(17.96,14.67+i*.486),.119+.039*i)
  approach(trees,bush,cleared)
}
