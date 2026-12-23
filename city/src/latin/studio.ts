import {BufferAttribute,Color} from 'three'
import {Batch,type Frame,type V} from '../geometry'
import type {Work} from '../mason'
import {honed} from '../siding'
import {tau} from './site'

export type Ring=[x:number,y:number,z:number,width:number,depth:number]
export type Node=[x:number,y:number,z:number,radius:number]
export type Surface=(u:number,v:number)=>V
export const add=(a:V,b:V,t=1):V=>[a[0]+t*b[0],a[1]+t*b[1],a[2]+t*b[2]]
export const diff=(a:V,b:V):V=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const mix=(a:V,b:V,t:number):V=>add(a,diff(b,a),t)
export const unit=([x,y,z]:V):V=>{
  const d=Math.hypot(x,y,z)||1
  return [x/d,y/d,z/d]
}
function normal([a,b,c]:V,[x,y,z]:V){
  return unit([b*z-c*y,c*x-a*z,a*y-b*x])
}
export const white=0xfff9f0,cream=0xefe9dc,linen=0xf5ebd7,shade=0xd4cabc,grey=0xb3a38b

// A small patch modeller for the sculptures. Tangents are continuous
// around a ring, but independent across the hems, cuffs and carved edges.
// Output stays non-indexed, in the same world coordinates as the light bake.
export class Studio {
  private surface=new Batch()
  private normals:number[]=[]
  protected raw=new Batch()
  finish(work:Work,name:string,tone?:number){
    if(tone){
      const tint=new Color(tone).toArray()
      for(const b of [this.surface,this.raw])for(let i=0;i<b.rgb.length;i++)b.rgb[i]*=tint[i%3]
    }
    const skin=this.surface.mesh(work.group,honed)
    if(skin){
      skin.name=name
      skin.geometry.setAttribute('normal',new BufferAttribute(new Float32Array(this.normals),3))
    }
    const cut=this.raw.mesh(work.group,honed)
    if(cut)cut.name=name+' · attributter'
  }

  patch(c:number,cols:number,rows:number,at:Surface,loop=false){
    const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:cols+1},(_,i)=>at(i/cols,j/rows)))
    const normals=grid.map((row,j)=>row.map((_,i)=>{
      const left=i?i-1:loop?cols-1:0,right=i===cols?(loop?1:cols):i+1
      const up=j===rows?rows:j+1,down=j?j-1:0
      let du=diff(row[right],row[left])
      if(Math.hypot(...du)<1e-5){
        const q=grid[j?j-1:1]
        du=diff(q[right],q[left])
      }
      return normal(du,diff(grid[up][i],grid[down][i]))
    }))
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const p=grid[j],q=grid[j+1]
      const a=normals[j],b=normals[j+1]
      this.surface.quad(c,p[i],p[i+1],q[i+1],q[i])
      this.normals.push(...a[i],...a[i+1],...b[i+1],...a[i],...b[i+1],...b[i])
    }
  }

  triangle(c:number,a:V,b:V,d:V){this.raw.tri(c,a,b,d)}
}

// Figure coordinates follow the sculpture as seen head on, +x to the
// viewer's right, +z forward, one unit = 1 m on a 1.8 m mannequin.
export class Figure {
  readonly base:V
  readonly sin:number
  readonly cos:number
  constructor(private studio:Studio,f:Frame,y:number,private scale:number,u=0,n=0,turn=0){
    this.base=f.pos(u,y,n)
    this.cos=Math.cos(turn)*f.dx-Math.sin(turn)*f.dz
    this.sin=Math.cos(turn)*f.dz+Math.sin(turn)*f.dx
  }
  world=([x,y,z]:V):V=>[
    this.base[0]+this.scale*(this.sin*z-this.cos*x),this.base[1]+this.scale*y,
    this.base[2]+this.scale*(-this.cos*z-this.sin*x),
  ]
  patch(c:number,cols:number,rows:number,at:Surface,loop=false){
    this.studio.patch(c,cols,rows,(u,v)=>this.world(at(u,v)),loop)
  }
  rings(c:number,points:Ring[],sides=12,change?:(p:V,a:number,i:number)=>V){
    const m=points.length-1
    this.patch(c,sides,m,(u,v)=>{
      const i=Math.round(v*m)
      const [x,y,z,w,d]=points[i],a=u*tau
      const p:V=[x+Math.sin(a)*w,y,z+Math.cos(a)*d]
      return change?change(p,a,i):p
    },true)
  }
  oval(c:number,[x,y,z]:V,w:number,h:number,d:number,sides=8){
    this.patch(c,sides,Math.ceil(sides*.5),(u,v)=>{
      const a=tau*u,b=Math.PI*(v-.5)
      return [x+w*Math.sin(a)*Math.cos(b),y+h*Math.sin(b),z+d*Math.cos(a)*Math.cos(b)]
    },true)
  }
  curve(c:number,path:Node[],sides=6){
    const points=path.map(([x,y,z]):V=>[x,y,z])
    const circles=points.map((p,i)=>{
      const t=unit(diff(points[Math.min(points.length-1,i+1)],points[Math.max(0,i-1)]))
      const q=normal(t,Math.abs(t[2])>.974?[1,0,0]:[0,0,1])
      return {p,q,d:normal(q,t),r:path[i][3]}
    })
    this.patch(c,sides,path.length-1,(u,v)=>{
      const {p,q,d,r}=circles[Math.round(v*(path.length-1))]
      return add(add(p,q,r*Math.sin(u*tau)),d,r*Math.cos(u*tau))
    },true)
  }
  bar(c:number,a:V,b:V,r:number,r1=r,sides=6){
    this.curve(c,[[...a,r],[...b,r1]],sides)
  }
  triangle(c:number,a:V,b:V,d:V){this.studio.triangle(c,this.world(a),this.world(b),this.world(d))}
}
