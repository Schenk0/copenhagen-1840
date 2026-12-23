import * as T from 'three'
import {random} from '../geometry'
import {sway} from './plants'

// Each strip curls about half way up and narrows to a point. The bent
// normals face partly skywards so the backs receive the same skylight.
export function grassHeads(){
  const p:number[]=[],c:number[]=[],normal:number[]=[],faces:number[]=[]
  const rnd=random(7812)
  for(let i=0;i<76;i++){
    const t=i*2.39996,r=.552*Math.sqrt(rnd())
    const x=r*Math.cos(t),z=r*Math.sin(t)
    const a=6.283*rnd(),dx=Math.cos(a),dz=Math.sin(a)
    const half=.0025+.0045*rnd()
    const l=.061+.137*rnd()*(1-.66*r)
    const curve=l*(.137+.57*rnd())
    const dry=rnd()<.062
    const light=.61+.73*rnd()
    const start=p.length/3
    for(const [w,h] of [[-1,0],[1,0],[-.65,.568],[.65,.568],[0,1]]){
      const warp=h*h*curve
      p.push(x+dx*warp-dz*w*half,l*h-.008,z+dz*warp+dx*w*half)
      normal.push(dx*.514,.859,dz*.514)
      const value=light*(.413+.652*h)
      c.push((dry?.548:.248)*value,(dry?.385:.306)*value,(dry?.183:.087)*value)
    }
    faces.push(start,start+2,start+1,start+2,start+3,start+1,start+2,start+4,start+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  geo.setIndex(faces)
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    sway(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `)
  }
  return {geo,material}
}
