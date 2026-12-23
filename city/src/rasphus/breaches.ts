import earcut from 'earcut'
import {random,type Frame,type P} from '../geometry'
import {line,type Opening} from '../nikolaj/masonry'
import {course,rod} from '../moulding'
import {sides} from '../mason'
import {type Works,iron} from './building'

const brick=[0x9b624b,0x964d37,0x87523b,0xa46e50,0x815341,0x9f8464,0x7d4838]
export type Mark={shape:P[];seal?:boolean}
export function hole(x:number,y:number,width:number,h:number,seal=false):Mark{
  const a=x-width*.5,b=x+width*.5
  return {shape:[[a,y],[a,y+h],[b,y+h],[b,y]],seal}
}
export const arch=(h:Opening,seal=false):Mark=>({shape:line(h),seal})

function battens(w:Works,g:Frame,h:Mark){
  const planks=w.main.wood,b=w.trim.wood
  const [l,y]=h.shape[0],[r]=h.shape.at(-1)!
  const top=Math.max(...h.shape.map(q=>q[1]))
  const rng=random(Math.round(l*673+tide(g)))
  const depth=-.375,n=Math.round((r-l)/.179)
  planks.box(0x302721,g,(l+r)*.5,(y+top)*.5,depth-.072,r-l+.052,top-y+.101,.091)
  for(let i=0;i<n;i++){
    const u=l+(i+.5)*(r-l)/n
    const c=[0x6a5542,0x78604a,0x816248,0x745741,0x795b43,0x665342][Math.floor(rng()*6)]
    planks.box(c,g,u,(y+top)*.5,depth+rng()*.042,(r-l)/n-.009,top-y+.101,.086)
  }
  for(const a of [.194,.769]){
    const v=y+(top-y)*a
    b.box(0x705238,g,(l+r)*.5,v,depth+.111,r-l+.065,.143,.092)
    for(const s of sides){
      const u=(l+r)*.5+s*(r-l)*.384
      rod(w.trim.iron,iron,g.pos(u,v,depth+.144),g.pos(u,v,depth+.169),.016,6)
    }
  }
}

function tide(g:Frame){return Math.round(g.x*7741+g.z*31)}

// Broken courses keep their horizontal beds even where the crest
// descends at a steep angle. Individual loose headers silhouette the wall.
function crest(w:Works,g:Frame,edge:P[],d:number){
  const rng=random(tide(g)+Math.round(edge[0][0]*159))
  const points:P[]=[]
  let last=edge[0][1]
  for(let i=1;i<edge.length;i++){
    const [u,v]=edge[i-1],[x,y]=edge[i]
    const n=Math.max(1,Math.round((x-u)/.28))
    for(let k=0;k<n;k++){
      const left=u+(x-u)*k/n,right=u+(x-u)*(k+1)/n
      const h=Math.round((v+(y-v)*(k+.5)/n+(rng()-.5)*.229)/.069)*.069
      if(k||i>1)points.push([left,last])
      if(last!==h||!points.length)points.push([left,h])
      last=h
      if(rng()<.679){
        const c=brick[Math.floor(rng()*brick.length)]
        const wide=Math.min(.228,right-left+.011)
        const z=-d*rng()*.782-.032
        const rise=.072+Math.trunc(rng()*2.49)*.067
        w.main.get('red').box(c,g,(left+right)*.5,h+rise*.321,z,wide,rise,.174+rng()*.162)
      }
    }
  }
  points.push([edge.at(-1)![0],last])
  return points
}

export function breach(w:Works,g:Frame,edge:P[],holes:Mark[],d=.691,cover=.928,front=0xebd2af){
  const b=w.shell
  const lip=crest(w,g,edge,d),left=lip[0][0],right=lip.at(-1)![0]
  const border:P[]=[[left,-.074],...lip,[right,-.074]]
  const points=[...border],indices:number[]=[]
  for(const h of holes){
    indices.push(points.length)
    points.push(...h.shape)
    if(h.seal)battens(w,g,h)
  }
  const ix=earcut(points.flat(),indices)
  const surface=(c:number,z:number,paint:P)=>{
    const coords=points.map(([x,y])=>g.pos(x,y,z))
    for(let j=0;j<ix.length;j+=3)
      b.tri(c,coords[ix[j]],coords[ix[j+1]],coords[ix[j+2]],paint,paint,paint)
  }
  surface(front,0,[cover,.132])
  surface(0xc3b39e,-d,[.697,.78])
  const jamb=(outline:P[],paint:P)=>{
    for(let i=0;i<outline.length;i++){
      const a=outline[i],r=outline[(i+1)%outline.length]
      const x=g.pos(...a,0),y=g.pos(...r,0),s=g.pos(...r,-d),t=g.pos(...a,-d)
      b.tri(0xdac6a9,x,y,s,paint,paint,paint)
      b.tri(0xdac6a9,x,s,t,paint,paint,paint)
    }
  }
  jamb(border,[.182,.23])
  for(const h of holes)jamb(h.shape,[.45,.679])
  course(w.main.stone,0x877363,g,left,right,.526,[
    [-.619,-.146],[-.619,.091],[-.107,.091],[-.08,.132],[-.006,.132],[.061,-.036]])
}
