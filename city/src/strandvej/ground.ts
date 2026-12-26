import {along,clamp,dist,random,type Frame,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {a,b,bank,burial,g,grass,homes,l,landing,m,r,ridge,road,s,school,shelter,strandvejTracks,t,thicket} from './site'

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
  return {f:along(a,b),length:dist(a,b)}
}))
function uv(f:Frame,x:number,z:number):P{
  x-=f.x;z-=f.z
  return [x*f.dx+z*f.dz,x*f.dz-z*f.dx]
}
function cleared([x,z]:P){
  if(x< -149||x>1190||z> -1654||z< -2043)return false
  for(const [f,w,d] of clearings){
    const [u,n]=uv(f,x,z)
    if(Math.abs(u)<w&&Math.abs(n)<d)return true
  }
  for(const {f,length} of strips){
    const [u,n]=uv(f,x,z)
    if(Math.abs(n)<2.78&&Math.abs(u-clamp(u,0,length))<2.78)return true
  }
  return false
}

export function strandvejGround(ctx:CanvasRenderingContext2D,trees:Grove[],shrubs:Bed[]){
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
  lane([r(-100,-6),r(54,-6)],12.3,'#bd001e')
  lane([r(-49,-24),r(-32,-24)],17.8,'#570032')
  lane([r(-24,7),r(46,8)],7.4,'#7c000e')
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
  for(const u of [-100,-73,-59.6,-21,-17.5,-13.7,24,31,37,48,68,76,108])tree(r(u,-7.12),1.558,true)
  for(const u of [-88,-78,-44,-33,33,51,61,72])tree(r(u,10.48),1.39)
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
  for(const u of [-24,29,60])for(let i=0;i<10;i++)bush(r(u+i*1.086,-7.86),1.596)
}
