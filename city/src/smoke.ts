import {parkFires} from './parkvej/plan'
import {fladerneFires} from './fladerne/site'
import {lakebankFires} from './lakebank/site'
import {pitchFires} from './krudtloeb/site'
import {strandgadeFires} from './strandgade/site'
import {kalvebodFires} from './kalvebod/site'
import {steamStack} from './vestervold/site'
import {orlogFires} from './orlog/site'
import {nyboderFires} from './nyboder/site'
import {wildersFires} from './wilders/site'
import {millChimney} from './christiansvold/mills'
import {schoolFlues} from './rasphus/school/site'
import {stacks as worksFlues} from './christianshavn/site'
import {ironworksFlues} from './holmen/yard/routes'
import * as T from 'three'
import {hasPots,roofline} from './attics'
import {roofForm} from './roofs'
import {designs} from './designs'
import {houses} from './world'
import {random, type V} from './geometry'
import type {reflectedLight} from './bounce'
import {daylight} from './sun'

type Light = ReturnType<typeof reflectedLight>['uniforms']

// Independent channels of low frequency turbulence and fine soot. The
// volume wraps, so puffs can drift through it without a visible reset.
function turbulence(){
  const n=64,rand=random(44297)
  const data=new Uint8Array(4*n*n*n)
  const noise=Float32Array.from({length:16**3*3},()=>rand())
  function sample(x:number,y:number,z:number){
    return 3*((x&15)+16*((y&15)+16*(z&15)))
  }
  const ease=[0,.15625,.5,.84375]
  for(let z=0,j=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const dx=ease[x&3],dy=ease[y&3],dz=ease[z&3]
    for(let i=0;i<3;i++){
      let total=0
      for(let k=0;k<8;k++){
        const a=k&1,b=k>>1&1,c=k>>2
        total+=noise[sample((x>>2)+a,(y>>2)+b,(z>>2)+c)+i]*
          (a?dx:1-dx)*(b?dy:1-dy)*(c?dz:1-dz)
      }
      data[j++]=total*255
    }
    data[j++]=rand()*255
  }
  const t=new T.Data3DTexture(data,n,n,n)
  t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
  t.minFilter=t.magFilter=T.LinearFilter
  t.needsUpdate=true
  return t
}

type Hearth={start:V;size:number;power:number;phase:number;length:number;height:number;heading:number;distance:number}
function flues(){
  const hearths:Hearth[]=[]
  for(const [i,front] of designs.entries()){
    if(front.madeByHand)continue
    const {seed,address,face,high}=front
    const rand=random((seed*54893+8923)>>>0)
    // A few working kitchens frame the view between the two corners.
    const lot=address?.lot
    const kitchen=lot===118||lot===119||lot===113||lot===110||lot===106||lot===98
    if(!kitchen && rand()>.239)continue
    const form=roofForm(front,houses[i][1])
    const {stacks}=roofline(front,form)
    if(!stacks.length)continue
    const j=lot===118?1:lot===113?0:Math.floor(rand()*stacks.length)
    const {x,size,height}=stacks[j]
    const {u,foot}=form.chimney(x)
    const pots=hasPots(front,j)
    const w=pots?.125:Math.min(.267,size*.223)
    const start=face.pos(u+(pots?.225*size:0),foot+height+(pots?.408:.126),-high)
    hearths.push({
      start,size:w,power:kitchen&&lot!==119?1.14:.479+.467*rand(),
      phase:rand(),length:12+rand()*6.67,height:4.24+rand()*4.28,
      heading:-.306+(rand()-.5)*.352,distance:0
    })
  }
  const kitchens=hearths.length
  for(const [i,start] of [...ironworksFlues,...worksFlues,...schoolFlues,millChimney,steamStack].entries()){
    const chimney=i<2||i>=ironworksFlues.length
    hearths.push({
      start,size:chimney?.463:.321,power:chimney?1.39:1.04,
      phase:(i*.473+.213)%1,length:chimney?21.34:17.2,height:chimney?10.43:7.39,
      heading:-.309+.037*i,distance:0
    })
  }
  for(const fire of [...wildersFires,...nyboderFires,...orlogFires,...kalvebodFires,...lakebankFires,...strandgadeFires,...pitchFires,...fladerneFires,...parkFires])hearths.push({...fire,distance:0})
  return {hearths,kitchens}
}

// Convex envelope around a rising stream. Local Z follows the wind, Y
// is the direction of buoyancy perpendicular to it. Clip the translucent
// ray to the envelope instead of drawing a series of facing discs.
function funnel(){
  const geo=new T.BufferGeometry()
  const positions:number[]=[],triangles:number[]=[]
  for(let j=0;j<=2;j++){
    positions.push(-1,-1,j,1,-1,j,1,1,j,-1,1,j)
    if(j===2)break
    for(let k=0;k<4;k++){
      const a=j*4+k,b=j*4+(k+1)%4
      triangles.push(a,b,b+4,a,b+4,a+4)
    }
  }
  triangles.push(0,2,1,0,3,2,8,9,10,8,10,11)
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setIndex(triangles)
  return geo
}

const vary=`
  varying vec3 local, eye, params, worldRay;
  varying vec2 direction;
  const float spread=.354;
  const float bend=1.74;
  const float crown=2.42;
`

const vertex=vary+`
  void main(){
    vec3 anchor=instanceMatrix[3].xyz;
    float length0=length(instanceMatrix[2].xyz);
    float n=position.z;
    float z=n<.5?0.:n<1.5?crown/bend:length0;
    float width=instanceColor.r*2.35+z*spread;
    float y=position.y>0.?width+min(crown,z*bend):-width+z*.081;
    local=vec3(position.x*width,y,z);
    mat3 basis=mat3(instanceMatrix);
    basis[2]/=length0;
    eye=(cameraPosition-anchor)*basis;
    params=vec3(length0,instanceColor.r,instanceColor.b);
    direction=vec2(instanceColor.g,length(cameraPosition-anchor));
    vec3 world=anchor+basis*local;
    worldRay=world-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`

// Both views advect the same centreline, including the initial turn
// out of the pot, so a wisp crosses the transition without jumping.
const wind=`
  uniform float clock;
  float drift(float z,float seed){return z-clock*(1.37+.66*seed);}
  vec2 plume(float tick,float seed,float width,float lag){
    vec2 shift=vec2(sin(tick*1.117+seed*47.),sin(tick*.763-seed*34.));
    float gust=cos(tick*.49+seed*21.);
    return vec2(.236*gust,2.073+.182*gust)*lag+shift*width*.467*lag;
  }
`

const volume=vary+wind+`
  uniform highp sampler3D currents;
  uniform vec3 sunDirection;
  uniform mat4 sunSpace;
  uniform sampler2DShadow sunlight;

  float marchEnd(vec3 p,vec3 d){
    float z=d.z>0.?(params.x-p.z)/d.z:-p.z/min(-.00001,d.z);
    float w=params.y*2.35+spread*p.z, grow=spread*d.z;
    vec4 room=vec4(w-p.x,w+p.x,w+p.y-.081*p.z,w-p.y+crown);
    vec4 speed=vec4(d.x,-d.x,-d.y+.081*d.z,d.y)-grow;
    vec4 limit=mix(vec4(1e4),room/max(speed,.00001),greaterThan(speed,vec4(.00001)));
    z=min(z,min(min(limit.x,limit.y),min(limit.z,limit.w)));
    float outTop=d.y-grow-bend*d.z;
    return outTop>.00001?min(z,(w-p.y+bend*p.z)/outTop):z;
  }

  float density(vec3 p){
    float z=p.z;
    float width=params.y+z*.168;
    float percent=z/params.x;
    float tick=drift(z,params.z);
    float lag=1.-exp(-z*.861);
    vec2 centre=plume(tick,params.z,width,lag);
    vec2 delta=p.xy-centre;
    vec3 uvw=vec3(delta,tick)*vec3(.078,.078,.061)+params.z*13.2;
    vec4 swirl=texture(currents,uvw);
    vec4 detail=texture(currents,uvw*2.417+.088*swirl.xyz+vec3(0.,-.073*clock,0.));
    vec2 waft=delta/width+lag*((swirl.xy-.5)*1.592+(detail.xy-.5)*.635);
    float r=dot(waft,waft);
    float eddy=.558*swirl.z+.314*detail.z+.128*detail.w;
    float smoke=mix(.823,.076+.914*smoothstep(.19,.835,eddy),lag);
    float draft=.918+.284*sin(tick*.584+params.z*62.);
    float attenuation=draft*(1.-smoothstep(.021,1.,percent))/(1.+.341*z);
    return exp2(-r*1.84)*smoke*attenuation;
  }

  void main(){
    vec3 ray=normalize(local-eye);
    float end=marchEnd(local,ray);
    if(end<.0001)discard;
    vec3 look=normalize(worldRay);
    float distance=length(local-eye);
    float ds=end/17.;
    vec3 stepRay=ray*ds;
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    seed=.379+.244*seed;
    vec3 at=local+stepRay*seed;
    float sum=0.;
    float depth=0.;
    for(int i=0;i<17;i++){
      float rho=density(at);
      sum+=rho;
      depth+=(float(i)+seed)*rho;
      at+=stepRay;
    }
    if(sum<=.00001)discard;
    vec3 world=cameraPosition+look*(distance+ds*depth/sum);
    vec3 toSun=(sunSpace*vec4(world,1.)).xyz*.5+.5;
    float visibility=texture(sunlight,toSun);
    float phase=max(0.,dot(look,sunDirection));
    float path=sum*ds*direction.x;
    float light=visibility*exp(-path*.27);
    vec3 colour=vec3(.062,.076,.114)+light*vec3(1.,.86,.673)*(.125+4.16*pow(phase,8.94));
    float fade=1.-smoothstep(113.,165.,direction.y);
    float alpha=(1.-exp(-path*2.64))*fade;
    gl_FragColor=vec4(colour,alpha);
  }`

// Beyond the ray-marched hearths one tapered strip samples the same noise
// field. Concentrate its bends at the pot where the stream turns fastest.
function skyline(){
  const geo=new T.BufferGeometry(),points:number[]=[],faces:number[]=[]
  for(let i=0;i<=12;i++){
    const t=(i/12)**1.51,j=2*i
    points.push(-1,t,0,1,t,0)
    if(i)faces.push(j-2,j-1,j,j,j-1,j+1)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setIndex(faces)
  return geo
}

const haze=`
  varying vec4 wisp, tint;
`
const rise=haze+wind+`
  uniform float range;
  uniform vec3 sunDirection;
  void main(){
    vec3 anchor=instanceMatrix[3].xyz;
    vec3 look=anchor-cameraPosition;
    float d=length(look);
    if(d<=113.||d>=range){
      gl_Position=vec4(0.,0.,-2.,1.);
      return;
    }
    look/=d;
    vec3 side=instanceMatrix[0].xyz,up=instanceMatrix[1].xyz,axis=instanceMatrix[2].xyz;
    float run=length(axis),power=instanceColor.g,seed=instanceColor.b;
    axis/=run;
    float farView=smoothstep(133.,342.,d);
    float fire=smoothstep(.26,.94,fract(127.61*seed));
    float t=position.y,z=t*run*(1.+farView*(-.37+.66*seed+.283*fire));
    float tick=drift(z,seed),lag=1.-exp(-z*.861);
    float width=instanceColor.r+z*(.168+.052*farView);
    vec2 offset=plume(tick,seed,width,lag);
    offset+=farView*lag*width*.334*vec2(sin(tick*.592+seed*34.),cos(tick*.472-seed*78.));
    vec3 centre=anchor+axis*z+side*offset.x+up*offset.y;
    // At distance the solid stack outline stops 17 cm below the pots.
    // Bury only the strip's root so the rest still follows the volume.
    if(t==0.)centre.y-=.19*smoothstep(165.,245.,d);
    vec3 across=normalize(cross(look,axis+up*(1.785*(1.-lag)))+side*.0001);
    float u=position.x*1.94;
    gl_Position=projectionMatrix*viewMatrix*vec4(centre+across*u*width,1.);

    float fade=smoothstep(113.,165.,d)*(1.-smoothstep(.76*range,range,d));
    float draft=.918+.284*sin(tick*.584+seed*62.);
    float path=power*width*draft*(1.-smoothstep(.021,1.,t))/(1.+.341*z);
    // Let a few well-fed fires carry across a valley of much fainter
    // smoke. Intermittent draughts travel with each plume.
    float pulse=.682+.318*sin(tick*.395+seed*91.);
    path*=mix(1.,(.188+.872*fire*fire)*pulse*exp(-d*.000617),farView);
    wisp=vec4(u,tick,seed,lag);
    float sun=max(0.,dot(look,sunDirection));
    vec3 beam=vec3(1.,.86,.673);
    vec3 nearSmoke=vec3(.062,.076,.114)+beam*(.12+4.16*pow(sun,8.94));
    float soot=smoothstep(.57,1.01,power+.13*(seed-.5));
    vec3 air=mix(vec3(.378,.433,.505),vec3(.113,.14,.181),soot)
      +beam*(.062+2.67*pow(sun,11.)+.068*sin(42.*seed));
    tint=vec4(mix(nearSmoke,air,farView),path*fade);
  }`
const wisps=haze+`
  uniform highp sampler3D currents;
  uniform float strength;
  void main(){
    vec3 p=vec3(wisp.x*.039,wisp.y*.061,wisp.y*.027)+wisp.z*13.2;
    vec3 swirl=texture(currents,p).rgb;
    float u=wisp.x+(swirl.x-.5)*1.47*wisp.w;
    float soot=mix(.81,.133+.865*smoothstep(.156,.82,swirl.z),wisp.w);
    float edge=1.-smoothstep(1.34,1.94,abs(wisp.x));
    float density=soot*exp2(-1.84*u*u)*edge;
    float alpha=(1.-exp(-4.1*density*tint.a))*strength;
    gl_FragColor=vec4(tint.rgb*(.776+.449*swirl.y),alpha);
  }`

export function fires(scene:T.Scene, light:Light, clock:{value:number}){
  const shared={clock,sunDirection:{value:daylight.clone().normalize()},currents:{value:turbulence()}}
  const material=new T.ShaderMaterial({
    uniforms:{...light,...shared},
    vertexShader:vertex,fragmentShader:volume,transparent:true,depthWrite:false,
  })
  const {hearths,kitchens}=flues()
  const smoke=new T.InstancedMesh(funnel(),material,hearths.length)
  // Over the moat the first frame can have no nearby hearths. Reserve
  // the colour attribute before Three compiles the size and wind inputs.
  smoke.setColorAt(0,new T.Color())
  smoke.name='Hearth smoke'
  smoke.renderOrder=23
  smoke.userData.moving=true
  smoke.frustumCulled=false
  scene.add(smoke)
  const axis=new T.Vector3(),side=new T.Vector3(),up=new T.Vector3(),vertical=new T.Vector3(0,1,0)
  const model=new T.Matrix4(),ink=new T.Color()
  function place(mesh:T.InstancedMesh,i:number,{start,heading,length,height,size,power,phase}:Hearth){
    axis.set(Math.cos(heading)*length,height,Math.sin(heading)*length)
    side.crossVectors(vertical,axis).normalize()
    up.crossVectors(axis,side).normalize()
    model.makeBasis(side,up,axis).setPosition(...start)
    mesh.setMatrixAt(i,model)
    mesh.setColorAt(i,ink.setRGB(size,power,phase))
  }
  const range={value:0},strength={value:0}
  const distant=new T.InstancedMesh(skyline(),new T.ShaderMaterial({
    uniforms:{...shared,range,strength},vertexShader:rise,fragmentShader:wisps,
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  }),kitchens)
  distant.name='Kitchen smoke above the roofs'
  distant.renderOrder=22
  distant.userData.moving=true
  distant.frustumCulled=false
  for(let i=0;i<kitchens;i++)place(distant,i,hearths[i])
  scene.add(distant)
  const near:Hearth[]=[]
  return (camera:T.PerspectiveCamera,reach:number)=>{
    // The distant roofs and their smoke share the same sight line.
    distant.visible=reach>0
    range.value=287+691*reach
    strength.value=T.MathUtils.smoothstep(reach,0,.19)
    const eye=camera.position
    for(const hearth of hearths){
      const [x,y,z]=hearth.start
      const d=(x-eye.x)**2+(y-eye.y)**2+(z-eye.z)**2
      if(d>165*165)continue
      hearth.distance=d
      near.push(hearth)
    }
    near.sort((a,b)=>b.distance-a.distance)
    smoke.count=near.length
    for(let i=0;i<near.length;i++)place(smoke,i,near[i])
    near.length=0
    smoke.instanceMatrix.needsUpdate=true
    smoke.instanceColor!.needsUpdate=true
  }
}
