import * as T from 'three'
import {random,type V} from '../geometry'

const {cos,sin,PI}=Math
const tau=2*PI
export type Place=(x:number,y:number,z:number)=>V

// A single strip of fine fibres. UV runs round the cross section, so
// the same grain turns with each curl. Wax and silk use the blank edge.
function fibres(){
  const w=256,h=64,r=random(184017)
  const data=new Uint8Array(w*h*4)
  for(let x=0;x<w;x++){
    const tone=194+56*r()
    const phase=tau*r()
    for(let y=0;y<h;y++){
      const i=(x+y*w)*4
      const shade=x<4?255:Math.min(255,tone+18*sin(phase+tau*y/h)+11*r())
      data[i]=data[i+1]=data[i+2]=shade
      data[i+3]=255
    }
  }
  const map=new T.DataTexture(data,w,h)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.needsUpdate=true
  return map
}

// Smooth, indexed geometry for the full set of heads and loose tresses.
export class Sculpture {
  private xyz:number[]=[]
  private uv:number[]=[]
  private dye:number[]=[]
  private index:number[]=[]
  private seams:number[]=[]
  private colour=new T.Color()

  form(c:number,cols:number,rows:number,at:(u:number,v:number)=>V,hair=0){
    this.colour.setHex(c)
    const {r,g,b}=this.colour
    for(let i=0;i<=rows;i++){
      const v=i/rows
      const start=this.xyz.length/3
      for(let j=0;j<=cols;j++){
        const u=j/cols,n=start+j,m=n-cols-1
        this.xyz.push(...at(u,v))
        const fleck=hair?1+.183*cos(tau*(u*Math.ceil(cols*.421)+.19*v)):1
        this.dye.push(r*fleck,g*fleck,b*fleck)
        this.uv.push(hair?u*hair:.009,v)
        if(i&&j)this.index.push(m-1,n-1,n,m-1,n,m)
      }
      this.seams.push(start,start+cols)
    }
  }
  oval(c:number,at:Place,x:number,y:number,z:number,w:number,h:number,d:number,hair=0){
    this.form(c,hair?16:9,hair?9:5,(u,v)=>{
      const a=u*tau,b=(v-.5)*3.125
      return at(x+w*cos(b)*cos(a),y+h*sin(b),z+d*cos(b)*sin(a))
    },hair)
  }

  // Parallel transport keeps a long curved lock from twisting abruptly
  // as its tangent goes vertical. Cuts at the ends tuck under other hair.
  lock(c:number,curve:(t:number)=>V,radius:(t:number)=>number,steps=14,sides=7,hair=.531){
    const points=Array.from({length:steps+1},(_,i)=>new T.Vector3(...curve(i/steps)))
    const tangent=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3()
    let p=points[0],r=0
    this.form(c,sides,steps,(u,t)=>{
      if(!u){
        const i=Math.round(t*steps)
        p=points[i]
        tangent.subVectors(points[Math.min(i+1,steps)],points[Math.max(0,i-1)]).normalize()
        if(!i)Math.abs(tangent.y)>.8?a.set(1,0,0):a.set(0,1,0)
        a.addScaledVector(tangent,-a.dot(tangent)).normalize()
        b.crossVectors(tangent,a)
        r=radius(t)
      }
      const x=r*cos(u*tau),y=r*sin(u*tau)
      return [p.x+a.x*x+b.x*y,p.y+a.y*x+b.y*y,p.z+a.z*x+b.z*y]
    },hair)
  }

  finish(parent:T.Group){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.dye,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setIndex(this.index)
    g.computeVertexNormals()
    const n=g.getAttribute('normal'),v=new T.Vector3(),a=new T.Vector3()
    for(let i=0;i<this.seams.length;i+=2){
      const l=this.seams[i],r=this.seams[i+1]
      v.fromBufferAttribute(n,l).add(a.fromBufferAttribute(n,r)).normalize()
      n.setXYZ(l,v.x,v.y,v.z)
      n.setXYZ(r,v.x,v.y,v.z)
    }
    const mesh=new T.Mesh(g,new T.MeshStandardMaterial({
      map:fibres(),vertexColors:true,side:T.DoubleSide,roughness:.472
    }))
    mesh.castShadow=mesh.receiveShadow=true
    mesh.name='Bukler og Fletninger'
    parent.add(mesh)
  }
}
