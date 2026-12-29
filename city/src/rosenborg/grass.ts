import * as T from 'three'
import {random} from '../geometry'
import {sway} from './plants'

// Each strip curls about half way up and narrows to a point. The bent
// normals face partly skywards so the backs receive the same skylight.
export function grassHeads(streamed=false){
  const p:number[]=[],c:number[]=[],normal:number[]=[],faces:number[]=[]
  const rnd=random(7812)
  // Spend the curve on a few arching leaves. The much shorter blades
  // between them run out along the ground and need just one triangle.
  const curled=[[-1,0],[1,0],[-.681,.63],[.681,.63],[0,1]]
  const low=[[-1,0],[1,0],[0,1]]
  for(let i=0;i<111;i++){
    const t=i*2.39996,r=.54*Math.sqrt(rnd())
    const x=r*Math.cos(t),z=r*Math.sin(t)
    const a=6.283*rnd(),dx=Math.cos(a),dz=Math.sin(a)
    const tall=i%4===0
    const l=(tall?.11+.159*rnd():.044+.099*rnd())*(1-.59*r)
    const curve=l*(tall?.227+.941*rnd():.656+1.317*rnd())
    const half=.0041+.0046*rnd()
    const dry=rnd()<.117,light=.812+.421*rnd()
    const start=p.length/3
    for(const [w,h] of tall?curled:low){
      const warp=h*curve*(.194+.806*h)
      p.push(x+dx*warp-dz*w*half,l*h-.006,z+dz*warp+dx*w*half)
      normal.push(dx*.362,.932,dz*.362)
      const value=light*(.628+.522*h)
      c.push((dry?.465:.268)*value,(dry?.362:.311)*value,(dry?.188:.124)*value)
    }
    faces.push(start,start+2,start+1)
    if(tall)faces.push(start+2,start+3,start+1,start+2,start+4,start+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  geo.setIndex(faces)
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.userData.outdoors=true
  material.customProgramCacheKey=()=>streamed?'grass.walk':'grass.patch'
  material.onBeforeCompile=shader=>{
    sway(shader)
    if(streamed)shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
      float d=distance(instanceMatrix[3].xz,cameraPosition.xz);
      transformed.y=mix(transformed.y,-.014,smoothstep(6.7,10.8,d));
      #include <project_vertex>
    `).replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      objectNormal.y=.79+.35*abs(objectNormal.y);
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `)
  }
  return {geo,material}
}
