import * as T from 'three'
import {windTime} from '../breeze'
import {random} from '../geometry'
import {texture} from '../surfaces'
import clay from '../../assets/details/dirt_floor.webp'
import lumps from '../../assets/details/dirt_floor-n.webp'
import gravel from '../../assets/details/gravelly_sand.webp'
import dust from '../../assets/details/rough_plaster_brick_04-h.jpg'
import {frame,pt} from './plan'

const site=frame(0,0,1,0)

// Lime, splinters and cart ruts in the cobbles. A little softened ground is
// pushed up at the sides of each heap, thinning to gaps in the paving.
function ground(parent:T.Group){
  const pos:number[]=[],uv:number[]=[],indices:number[]=[]
  const apron=(x:number,z:number,r:number,n:number,h:number)=>{
    const nx=Math.ceil(4*r),ny=Math.ceil(4*n)
    const offset=pos.length/3
    for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
      const u=j*2/nx-1,v=i*2/ny-1
      const a=x+r*u,b=z+n*v
      const s=.007*Math.sin(a*3.746+b*.931)+.005*Math.sin(b*5.823+.89*a)
      const hill=Math.max(0,1-u*u-v*v)
      const front=1-.73*Math.max(0,1-Math.abs(a)*.37)
      const height=-.045+(h*front+.06)*hill+s*1.467
      pos.push(...site.pos(a,height,b))
      uv.push(a,b)
      if(!i||!j)continue
      const t=offset+i*(nx+1)+j
      indices.push(t,t-1,t-nx-1,t-nx-1,t-1,t-nx-2)
    }
  }
  apron(-6.34,38.306,6.53,7.92,.109)
  apron(6.141,15.542,6.717,8.167,.135)
  apron(5.551,46.419,5.971,11.337,.039)
  apron(-11.613,54.475,8.361,10.832,.139)
  apron(12.439,53.285,9.112,8.56,.127)
  apron(-13.61,23.179,7.817,26.716,.081)
  apron(12.361,20.545,7.966,23.41,.039)
  apron(-10.073,-1.647,11.181,6.822,.024)
  apron(7.841,-8.332,7.942,10.288,.018)
  apron(13.917,-9.438,9.88,8.992,.025)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const soil=new T.MeshStandardMaterial({map:texture(clay,true),normalMap:texture(lumps),
    roughness:.913,side:T.DoubleSide,normalScale:new T.Vector2(1.37,1.37)})
  soil.userData.outdoors=true
  soil.onBeforeCompile=shader=>{
    shader.uniforms.chip={value:texture(gravel,true)}
    shader.uniforms.dust={value:texture(dust)}
    shader.fragmentShader='uniform sampler2D chip,dust;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        vec2 r=st*.415;
        float soil=texture2D(dust,st*.083).r;
        vec3 grit=texture2D(chip,mat2(.41,.19,-.19,.41)*st).rgb;
        float fine=texture2D(dust,r).r;
        float flake=smoothstep(.43,.64,.41*fine+.52*soil+.193*grit.b);
        vec3 clay=texture2D(map,r).rgb;
        vec3 marl=grit*(vec3(.516,.597,.747)+.287*fine);
        float lime=smoothstep(.55,.756,.27*fine+.533*soil+.2*grit.r);
        diffuseColor.rgb=mix(clay*vec3(.451,.479,.493),marl,.446+flake*.311);
        diffuseColor.rgb*=(.734+.621*soil+.336*(fine-.52));
        diffuseColor.rgb+=vec3(.302,.281,.249)*lime;
      `)
      .replace('#include <normal_fragment_maps>','normal=normalize(tbn*vec3((texture2D(normalMap,r).xy-.5)*2.316,1.));')
  }
  const bank=new T.Mesh(geometry,soil)
  bank.receiveShadow=true
  bank.name='Mortar and spoil'
  parent.add(bank)
}

// Loose lime rises as powder at the foot of the wall. Let the cloud
// drift downwind in a brief pulse, leaving the court clear between gusts.
function powder(parent:T.Group){
  const rnd=random(24091)
  const origins=[[-5.167,38.432,1.103],[5.582,15.317,.72],[11.407,55.178,.927],[-6.49,26.414,.117]]
  const xyz:number[]=[],size:number[]=[],offset:number[]=[]
  for(let i=0;i<origins.length;i++)for(let k=0;k<16;k++){
    const [u,n,h]=origins[i]
    const [x,z]=pt(u+rnd()*1.732-.867,n+rnd()*1.71-.85)
    xyz.push(x,h+.311*rnd(),z)
    size.push(.417+rnd()*.957)
    offset.push(i*.31+k*.005+rnd()*.037)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('size',new T.Float32BufferAttribute(size,1))
  geometry.setAttribute('offset',new T.Float32BufferAttribute(offset,1))
  const powder=new T.ShaderMaterial({
    uniforms:{windTime,motes:{value:texture(dust)}},
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute float size,offset;
      uniform float windTime;
      varying float shade,drift;
      void main(){
        float t=fract(windTime*.117+offset);
        drift=t;
        vec3 pos=position+vec3(3.21,1.924*size,-.819)*t;
        vec4 mv=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(1154.*(.143+t)*size/max(.1,-mv.z),1.,253.);
        shade=.056*smoothstep(1.,4.7,-mv.z)*smoothstep(0.,.157,t)*(1.-smoothstep(.19,.624,t));
      }`,
    fragmentShader:`
      uniform sampler2D motes;
      varying float shade,drift;
      void main(){
        vec2 p=gl_PointCoord;
        float grit=texture2D(motes,.517*p+vec2(.31,-.457)*drift).r;
        float d=distance(p,vec2(.5));
        float a=shade*(1.-smoothstep(.028,.481,d+.107*(grit-.5)));
        gl_FragColor=vec4(.53,.44,.304,a*smoothstep(.087,.627,grit));
      }`
  })
  const plume=new T.Points(geometry,powder)
  plume.name='Lime dust'
  plume.userData.moving=true
  parent.add(plume)
}

export function spoil(parent:T.Group){
  ground(parent)
  powder(parent)
}
