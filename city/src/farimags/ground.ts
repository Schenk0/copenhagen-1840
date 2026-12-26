import {dist,random,type Frame,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import type {Grove} from '../rosenborg/walks'
import {chain,gust,inn,kirk,lanes,mill,nurseryman,pens,road,shade,shore,yard} from './site'

const clearings:[Frame,number][]=[[inn,26],[yard,22],[kirk,22],[shade,19],[pens,25],[mill[0],28],
  [mill[1],28],[chain,24],[gust,25],[nurseryman,30]]
function occupies(p:P){
  const [x,z]=p
  if(x> -97||z> -208||z< -1421||x< -1178)return false
  return clearings.some(([f,r])=>dist(p,[f.x,f.z])<r)
}

export function farimagsGround(g:CanvasRenderingContext2D,trees:Grove[],shrubs:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(occupies(trees[i].at))trees.splice(i,1)
  for(let i=shrubs.length-1;i>=0;i--)if(occupies(pt(shrubs[i].u,shrubs[i].n)))shrubs.splice(i,1)
  const r=random(18396)
  function tree(at:P,k=1,h=1){
    const scale=k*(.877+.327*r())
    trees.push({at,scale,height:scale*h})
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      tree(kirk.point(s*(13.441+r()*1.619),-16.371+i*8.224-(i===2?2.846:0)),1.134,1.336)
      if(i!==3)tree(nurseryman.point(s*(18.93+1.642*r()),-9+i*5.237),1.126)
    }
    for(let j=0;j<20;j++){
      const u=19+9.638*j+1.267*r()
      if(s>0&&u>95||s<0&&u>46&&u<79)continue
      tree(shore.point(u,(3.237+r()*.818)*s),1.282,1.261)
    }
    for(let j=0;j<3;j++)tree(gust.point(20.311*s+r()*2.371,s>0?6.317+j*4.314:-5.623-j*4.876),1.56,1.086)
    tree(yard.point(13.18*s,-11.107),1.291)
    tree(pens.point(14.913*s,-9.736),1.266)
    tree(chain.point(13.11*s,-9.184),1.018)
    tree(inn.point(10.183*s,13.993),1.18,1.124)
  }
  tree(road.point(75,-12),1.27)
  tree(road.point(90,11),1.316)
  tree(road.point(104,9.562),1.34)
  tree(road.point(158,-11.848),1.564)
  for(const q of [[-408,-1207],[-438,-1237],[-453,-1226],[-292,-1219],[-295,-1231],[-274,-1261],
    [-498,-1088],[-665,-953],[-653,-955],[-631,-976],[-973,-348],[-957,-371],[-975,-332],[-932,-321],
    [-934,-463],[-952,-467],[-956,-472],[-904,-505],[-892,-502],[-889,-480],[-911,-566],
    [-882,-610],[-878,-606],[-885,-602],[-832,-567],[-836,-555],[-825,-558],[-246,-1221],
    [-1106,-287],[-1101,-276],[-1045,-297],[-1041,-288],[-980,-242],[-995,-226]] as P[])tree(q,1.127)

  function path(points:P[],width:number,tone:string){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  function yardAt(f:Frame,x:number,n:number,w:number,d:number,tone='#bd0044'){
    const a=f.point(x-w/2,n),b=f.point(x+w/2,n)
    path([a,b],d+1.968,'#4e0036')
    path([a,b],d,tone)
    for(let j=0;j<21;j++){
      const u=x+w*(r()-.5),v=n+d*(r()-.5)
      path([f.point(u,v),f.point(u+2.277*r(),v+.741*r())],.63+1.236*r(),'#7c0067')
    }
  }
  g.save()
  g.lineJoin=g.lineCap='round'
  yardAt(inn,1,7.526,31.411,13.553)
  yardAt(inn,-.158,-9.873,29.383,9.764)
  yardAt(yard,0,-.583,17.549,22.617,'#a40074')
  yardAt(pens,0,.112,18.733,13.793,'#7c00d4')
  yardAt(nurseryman,-.43,-3.791,27.133,4.736)
  yardAt(shade,0,-.673,9.776,6.314)
  for(const f of mill){
    yardAt(f,0,-4,5.479,12.796)
    yardAt(f,4.154,-12.237,6.425,7.837)
  }
  for(const [w,t] of [[3.581,'#3f003e'],[2.137,'#760032'],[1.131,'#ad0029']] as const)
    for(const [i,l] of lanes.entries())path(l,w*(i<4?1.713:i===13?.61:1),t)
  g.restore()
}
