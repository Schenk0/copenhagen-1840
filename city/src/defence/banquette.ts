import * as T from 'three'
import {clamp,random,type P,type V} from '../geometry'
import {hayGrass} from '../rosenborg/meadow/hay'
import {soilMaterial} from '../rosenborg/meadow'
import {traffic} from '../paving'
import {local} from '../rosenborg/walks'
import {surface} from './bank'

type Field=(u:number,n:number)=>number|undefined
const edge=24,span=5
const occupied=new Set<number>()

// Record the raised triangles as they go into the permanent ground mesh.
// Most of the city can then skip the grass sampler entirely.
export function markBank(a:V,b:V,c:V){
  if(Math.max(a[1],b[1],c[1])<.127)return
  const right=Math.floor(Math.max(a[0],b[0],c[0])/edge)
  const top=Math.floor(Math.min(a[2],b[2],c[2])/edge)
  const bottom=Math.floor(Math.max(a[2],b[2],c[2])/edge)
  for(let i=Math.floor(Math.min(a[0],b[0],c[0])/edge);i<=right;i++){
    for(let j=top;j<=bottom;j++)occupied.add(i*256+j)
  }
}

// Keep the garden paths, but let pale, close-cropped turf on the high
// shoulders give way to a deeper green at the damp foot of the wall.
export function bankSoil(...args:Parameters<typeof soilMaterial>){
  const soil=soilMaterial(...args)
  const field=soil.onBeforeCompile
  soil.onBeforeCompile=(shader,renderer)=>{
    field.call(soil,shader,renderer)
    Object.assign(shader.uniforms,traffic.uniforms)
    const header='varying vec4 rampart;\n'
    shader.vertexShader=header+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      rampart=vec4(position.y,1.-abs(normal.y),position.xz);
    `)
    shader.fragmentShader=header+`
      uniform vec2 wearCentre;
      uniform float wearSpan;
      uniform sampler2D roadMask;
    `+shader.fragmentShader.replace('if(groundPlan.g>.529)discard;',`
      if(groundPlan.g>.05){
        float grit=textureLod(peaShingle,f*.237,3.8).g;
        if(.64*groundPlan.g+.36*edge.g+1.68*(grit-.218)+.611*(stones.g-.21)>.517)discard;
      }
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      float incline=smoothstep(.022,.18,rampart.y);
      float exposure=texture2D(peaShingle,p*.046+drift*.51+.127*tint).g;
      float scuff=exposure+.468*(longGrain.g-.21)+.333*(clump.g-.22);
      float dryBank=smoothstep(.138,.411,scuff+.048*(rampart.x-4.)+.024*incline);
      float damp=1.-smoothstep(.096,1.811,rampart.x+1.23*(exposure-.226));
      vec3 sod=diffuseColor.rgb*mix(vec3(.693,.812,.654),vec3(1.374,1.128,.924),dryBank);
      sod=mix(sod,stones*vec3(.817,.637,.417),(.123+.163*incline)*smoothstep(.264,.51,scuff));
      sod*=mix(vec3(1.),vec3(.612,.86,.687),damp)*(.827+.681*longGrain.g);
      // The road mask runs in world space. Keep the same wheel tracks
      // and contact shadows as the paved street through the exposed soil.
      vec2 district=(rampart.zw-wearCentre)/wearSpan;
      vec4 use=texture2D(roadMask,district+.5);
      float reach=1.-smoothstep(.342,.484,max(abs(district.x),abs(district.y)));
      float tread=smoothstep(.04,.77,use.r+.58*(longGrain.g-.263))*reach;
      vec3 track=diffuseColor.rgb*mix(vec3(.601,.628,.689),vec3(1.11,1.043,.98),smoothstep(.217,.558,scuff));
      track*=1.-.382*tread-.176*use.g*reach;
      diffuseColor.rgb=mix(sod,track,path)*mix(1.,use.a,reach);
    `)
  }
  return soil
}

// Keep the near stems, paths and passage under each gate from the existing
// fields. Only raised ground needs a second layer beyond the first few metres.
export function bankGrass(parent:T.Group,citadel:Field,west:Field,clear:(u:number,n:number)=>boolean,south:Field){
  function sample(x:number,z:number){
    const [u,n]=local([x,z])
    if(x>656&&x<1182&&z> -1875&&z< -1341)return citadel(u,n)
    if(x> -825&&x< -3&&z>64&&z<721)return west(u,n)
    if(x<570&&x> -1024&&z<229&&z> -1660&&clear(u,n)){
      const y=surface(u,n)
      if(y!==undefined)return y
    }
    if(x>121&&x<2093&&z> -1280&&z<966&&(x>1368||z>75))return south(u,n)
  }
  const {geo,material}=hayGrass(36,47)
  const strips=Array.from({length:span*span},()=>{
    const mesh=new T.InstancedMesh(geo,material,edge*edge)
    mesh.name='Voldgræs'
    mesh.receiveShadow=true
    mesh.visible=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    parent.add(mesh)
    return mesh
  })
  const m=new T.Matrix4(),v=new T.Vector3(),c=new T.Color()
  function seed(i:number,j:number){
    const mesh=strips[(i%span+span)%span*span+(j%span+span)%span]
    mesh.count=0
    mesh.visible=false
    if(!occupied.has(i*256+j))return
    const r=random(Math.imul(i+77,15396101)^Math.imul(j+263,5745953))
    for(let a=0;a<edge;a++)for(let b=0;b<edge;b++){
      const x=i*edge+a+r(),z=j*edge+b+r()
      const y=sample(x,z)
      if(y===undefined||y<.127)continue
      // Shear the foot of the four sprays onto the slope. A vertical
      // shoot still stands upright. Discard drops beside a gate or wall.
      const dx=((sample(x+.25,z)??y)-y)*4
      const dz=((sample(x,z+.25)??y)-y)*4
      const grade=Math.hypot(dx,dz)
      if(grade>1.233)continue
      const patch=.481+.291*Math.sin(x*.438+z*.239)+.246*Math.cos(z*.706-x*.312)+.198*Math.sin(x*1.391+z*.592)
      const tuft=clamp(patch+.231*r(),.166,1.08)
      const w=(.162+.226*r())*(1.-.328*grade)
      const h=(.217+.274*r())*(.474+.571*tuft)
      m.makeRotationY(Math.PI*r()).scale(v.set(w,h,w))
      const e=m.elements
      e[1]=dx*e[0]+dz*e[2]
      e[9]=dx*e[8]+dz*e[10]
      m.setPosition(x,y-.053,z)
      mesh.setMatrixAt(mesh.count,m)
      const tone=y<1.26?0x9dbc87:patch>.59?0xe1d6a1:0xbecb93
      mesh.setColorAt(mesh.count++,c.setHex(tone).multiplyScalar(.883+.527*r()))
    }
    if(!mesh.count)return
    mesh.visible=true
    mesh.instanceMatrix.needsUpdate=true
    mesh.instanceColor!.needsUpdate=true
    mesh.computeBoundingSphere()
  }
  // Replant only the strips that enter view. The distant clumps fade
  // away before the player reaches the edge of the two-cell margin.
  let col=Infinity,row=Infinity
  return ([x,z]:P)=>{
    const a=Math.floor(x/edge),b=Math.floor(z/edge)
    if(a===col&&b===row)return
    for(let i=a-2;i<=a+2;i++)for(let j=b-2;j<=b+2;j++){
      if(Math.abs(col-i)>2||Math.abs(row-j)>2)seed(i,j)
    }
    col=a
    row=b
  }
}
