import * as T from 'three'
import {Batch,random,type P} from '../geometry'
import {waterTime} from '../materials'
import {tau} from './site'
import {basin,centre,octagon,radial,splash,well} from './well'

const landing=3.187

function pool(parent:T.Group){
  const water=new Batch()
  water.surface(0x5a6757,octagon(4.576),()=>basin)
  const cup:P[]=Array.from({length:56},(_,i)=>radial(i*tau/56,1.548).point(0,0))
  water.surface(0x887d52,cup,()=>splash)
  const m=new T.MeshStandardMaterial({roughness:.183,vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.nozzle={value:new T.Vector2(...centre)}
    shader.uniforms.bearing={value:new T.Vector2(well.dx,well.dz)}
    shader.fragmentShader='uniform float seconds; uniform vec2 nozzle,bearing;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        vec3 pt=cameraPosition-vViewPosition*mat3(viewMatrix);
        vec2 p=pt.xz-nozzle;
        float rad=length(p);
        // Use the nearest spout rather than ten independent distance tests.
        bool lower=pt.y<1.;
        float sector=lower?.62831853:2.0943951;
        float startAngle=atan(bearing.y,bearing.x)-(lower?0.:.078);
        float angle=startAngle+floor((atan(p.y,p.x)-startAngle)/sector+.5)*sector;
        vec2 off=p-(lower?${landing}:1.141)*vec2(cos(angle),sin(angle));
        float r=length(off);
        vec2 jitter=cos(p.yx*59.+p*11.+seconds*3.57)+.64*sin(p*48.-seconds*4.74);
        float wave=sin(38.*r-seconds*17.53)+.67*sin(62.*r-seconds*21.35);
        vec2 tilt=(wave*off/max(r,.012)+.49*jitter)*(.014+.113*exp(-2.01*r));
        normal=normalize(mat3(viewMatrix)*vec3(tilt.x,1.,tilt.y));
      `).replace('#include <opaque_fragment>',`
        vec3 eye=normalize(cameraPosition-streetPoint);
        vec3 reflection=reflectedStreet(streetPoint,reflect(-eye,streetNormal),.107);
        float grazing=1.-clamp(dot(streetNormal,eye),0.,1.);
        float fres=.145+.801*pow(grazing,3.);
        outgoingLight=mix(outgoingLight*.61,reflection*vec3(.83,.932,.87),fres);
        outgoingLight*=.751+.249*smoothstep(.552,1.08,rad);
        outgoingLight+=vec3(.452,.476,.488)*exp(-r*9.12)*(.76+.213*jitter.y);
        #include <opaque_fragment>
      `)
  }
  water.mesh(parent,m,false)
}

// The upper mouths are low-pressure dolphin jets. The ten lower
// dragons spill over the lip and splash into the octagonal basin.
function streams(parent:T.Group){
  const xyz:number[]=[],uv:number[]=[],indices:number[]=[]
  const jet=(a:number,h:number,k:number,start:number,end:number,r:number,arc:number)=>{
    const f=radial(a,0),base=xyz.length/3,reach=end-start
    const steps=36,ring=7
    for(let i=0;i<=steps;i++){
      const t=i/steps,y=h+(k-h)*t+arc*t*(1-t)
      const tilt=Math.atan2(k-h+arc*(1-2*t),reach)
      const width=r*(1-.317*t+.072*Math.sin(5.4*i+a))
      for(let j=0;j<ring;j++){
        const theta=j*tau/ring
        const rise=width*Math.sin(theta)
        xyz.push(...f.pos(width*Math.cos(theta),y+rise*Math.cos(tilt),start+t*reach-rise*Math.sin(tilt)))
        uv.push(t,a)
        if(i<steps){
          const u=base+i*ring+j,b=base+i*ring+(j+1)%ring
          indices.push(u,u+ring,b,b,u+ring,b+ring)
        }
      }
    }
  }
  for(let i=0;i<10;i++)jet(i*tau/10,1.814,basin,1.776,landing,.028,2.049)
  for(let i=0;i<3;i++)jet(.078+i*tau/3,2.594,splash,.301,1.141,.017,.962)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const m=new T.MeshStandardMaterial({color:0xb8c7c4,roughness:.107,opacity:.696,metalness:.341,
    side:T.DoubleSide,depthWrite:false,transparent:true})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds; varying float bead;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        float run=uv.x*76.5+uv.y*13.8-109.45*seconds;
        float current=sin(run)+.54*cos(1.47*run+uv.y);
        bead=.92+.329*current;
        vec3 transformed=position+normal*current*(.0024+.008*uv.x);
        transformed.xz+=.012*uv.x*sin(9.*uv.x+uv.y+seconds*4.);
      `)
    shader.fragmentShader='varying float bead;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 eye=normalize(cameraPosition-streetPoint);
        vec3 reflected=reflectedStreet(streetPoint,reflect(-eye,streetNormal),.081);
        outgoingLight=mix(outgoingLight,reflected,.297)+vec3(.092,.112,.127)*bead;
        diffuseColor.a*=bead;
        #include <opaque_fragment>
      `)
  }
  m.forceSinglePass=true
  const mesh=new T.Mesh(geo,m)
  mesh.receiveShadow=true
  parent.add(mesh)
}

function droplets(parent:T.Group){
  const geometry=new T.OctahedronGeometry(1,0)
  const material=new T.MeshStandardMaterial({color:0xd9e4e6,roughness:.094,opacity:.704,
    metalness:.204,depthWrite:false,transparent:true})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds; attribute vec4 spray;\n'+shader.vertexShader
      .replace('#include <project_vertex>',`
        float t=fract(spray.w+seconds/spray.y)*spray.y;
        vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
        mvPosition.xyz+=vec3(spray.x,4.905*(spray.y-t),spray.z)*t;
        mvPosition=modelViewMatrix*mvPosition;
        gl_Position=projectionMatrix*mvPosition;
      `)
  }
  const mist=new T.InstancedMesh(geometry,material,410)
  const velocity:number[]=[],rnd=random(1608)
  for(let i=0;i<mist.count;i++){
    const f=radial((i%10)*tau/10,landing)
    const a=tau*rnd(),speed=.121+rnd()**2*.91
    velocity.push(speed*Math.cos(a),.069+.337*rnd()**2,speed*Math.sin(a),rnd())
    const r=.004+.012*rnd()
    const m=new T.Matrix4().makeScale(r,r*1.396,r)
    m.setPosition(...f.pos(.16*rnd()-.08,basin,.164*rnd()-.082))
    mist.setMatrixAt(i,m)
  }
  geometry.setAttribute('spray',new T.InstancedBufferAttribute(new Float32Array(velocity),4))
  mist.receiveShadow=true
  parent.add(mist)
}

export function spring(parent:T.Group){
  pool(parent)
  streams(parent)
  droplets(parent)
}
