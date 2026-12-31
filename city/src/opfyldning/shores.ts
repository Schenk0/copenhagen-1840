import * as T from 'three'
import {Batch,random,type P,type V} from '../geometry'
import {waterTime} from '../materials'
import {local} from '../orlog/site'
import {plant,sway} from '../rosenborg/plants'
import {earth,grade,ground,half,tide,trench,walk,type Earth} from './land'

const {abs,cos,sin,PI}=Math

// Match the worn area to the disturbed earth. The green channel is kept
// free for the underlying meadow's stone and clipping masks.
export function spoils(g:CanvasRenderingContext2D){
  const r=random(1824)
  for(const {f,wet,long,wide} of earth){
    const fresh=f.z> -214
    g.save()
    g.translate(f.x,f.z)
    g.rotate(Math.atan2(f.dz,f.dx))
    const wash=(x:number,z:number,a:number,b:number,paint:string)=>{
      g.beginPath()
      g.ellipse(x,z,a,b,(r()-.5)*.216,0,PI*2)
      g.fillStyle=paint
      g.fill()
    }
    wash(0,0,long*.496,wide*.487,fresh?'#6a009f':'#320048')
    for(let i=0;i<long;i++){
      const angle=r()*2*PI,s=Math.sqrt(r())*.525
      const x=s*long*cos(angle),z=s*wide*sin(angle)
      const stain=fresh?(r()<.42?'#380092':'#b500c3'):(r()<.46?'#3c0071':'#18002c')
      wash(x,z,1.51+r()*5.13,.731+r()*1.783,stain)
    }
    if(wet)wash(0,0,long*.206,wide*.218,'#cd00f2')
    g.restore()
  }
}

function silt(){
  const m=new T.MeshLambertMaterial({color:0x363b2d,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='varying vec4 slip;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nslip=vec4(position.xz,uv*2.-1.);')
    shader.fragmentShader='varying vec4 slip; uniform float seconds;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        vec2 st=slip.xy;
        // The narrow cut is sheltered. Break up the sky near the muddy lip.
        vec2 drift=.078*sin(st.yx*5.56+st.xy*2.347+seconds*1.173);
        float w=dot(st+drift,vec2(.944,-.368));
        float r=.023*cos(w*5.1+sin(st.y*2.319)-seconds*1.83);
        float s=.017*sin(w*16.4+st.y*2.078+cos(st.x*2.3)+seconds*3.1);
        normal=normalize(mat3(viewMatrix)*vec3(r+s,1.,r-.79*s));
        float pool=1.-smoothstep(.38,.754,length(slip.zw+drift)+s+r);
        diffuseColor.rgb*=mix(vec3(.71,.491,.32),vec3(1.),pool);
      `)
      .replace('#include <emissivemap_fragment>',`
        vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float sky=smoothstep(.096,.358,ray.y+.067*cos(ray.x*46.)+.08*sin(ray.z*28.));
        float sheen=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.659);
        totalEmissiveRadiance+=(.14+.86*pool)*sheen*mix(vec3(.029,.039,.022),vec3(.269,.373,.495),sky);
      `)
  }
  return m
}

type Plant={p:V;angle:number;size:number;h:number;light:number}
function reeds(parent:T.Group,name:string,row:Plant[]){
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    sway(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
      'totalEmissiveRadiance+=.137*diffuseColor.rgb;')
  }
  const mesh=new T.InstancedMesh(plant(name),m,row.length)
  const matrix=new T.Matrix4(),scale=new T.Vector3(),colour=new T.Color()
  for(const [i,{angle,size,h,p,light}] of row.entries()){
    matrix.makeRotationY(angle).scale(scale.set(size,h,size)).setPosition(...p)
    mesh.setMatrixAt(i,matrix)
    mesh.setColorAt(i,colour.setScalar(light))
  }
  mesh.name='Lavningen · '+name
  mesh.receiveShadow=true
  mesh.matrixAutoUpdate=false
  parent.add(mesh)
}

export function shoals(parent:T.Group,soil:T.Material){
  const positions:number[]=[],uv:number[]=[],faces:number[]=[]
  const water=new Batch(),rushes:Plant[]=[],flags:Plant[]=[]
  const r=random(1786)
  function hollow({f,long,wide}:Earth){
    const point=(a:number)=>f.point(.296*long*cos(a),.291*wide*sin(a))
    const edge:P[]=Array.from({length:44},(_,i)=>point(i*PI/22))
    water.surface(0xffffff,edge,()=>tide,p=>{
      const [x,n]=local(f,p)
      return [.5+x/(.592*long),.5+n/(.582*wide)]
    })
    for(let i=0;i<long*2.33;i++){
      const a=i/long*2.76
      const cover=sin(a*4.952+f.z)+.541*sin(a*8.01-f.x)+.33*r()
      if(cover<0)continue
      const [x,z]=f.point((.171+.081*r())*long*cos(a),(.145+.118*r())*wide*sin(a))
      if(abs(local(walk,[x,z])[1])<half+.771&&Math.hypot(walk.x-x,walk.z-z)<trench.wide)continue
      const y=ground([x,z])
      if(y>.616)continue
      const row=r()<.197?flags:rushes
      row.push({p:[x,Math.max(y-.097,.016),z],angle:r()*2*PI,size:.73+.628*r(),h:.658+.429*r()+.16*cover,light:.765+.54*r()})
    }
  }
  for(const bank of earth){
    const {nx,nz,point,high}=bank
    const base=positions.length/3
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
      const [x,z]=point(i,j)
      positions.push(x,high(i,j),z)
      uv.push(x,z)
      if(i===nx||j===nz)continue
      const a=base+j*(nx+1)+i,b=a+nx+1
      if(Math.max(high(i,j),high(i+1,j),high(i,j+1),high(i+1,j+1))>grade)
        faces.push(a,a+1,b,a+1,b+1,b)
    }
    if(bank.wet)hollow(bank)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const banks=new T.Mesh(geo,soil)
  banks.name='Opfyldningen · banker'
  banks.receiveShadow=banks.castShadow=true
  banks.userData.fixedWorld=true
  parent.add(banks)
  const pool=water.mesh(parent,silt(),false)!
  pool.name='Opfyldningen · pytter'
  reeds(parent,'tagror',rushes)
  reeds(parent,'dunhammer',flags)
}
