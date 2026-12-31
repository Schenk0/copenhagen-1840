import * as T from 'three'
import {random, type V} from './geometry'

export type Species='gull'|'swift'|'pigeon'
type Rib=[span:number,leading:number,trailing:number]
// The wrist sits at the bend in the leading edge. Inner secondaries
// follow the upper arm. Long primaries fold back on the recovery stroke.
const profile:Record<Species,{half:number;wrist:number;outline:Rib[]}>={
  gull:{half:.704,wrist:.468,outline:[
    [.052,-.111,.182],[.245,-.146,.149],[.472,-.203,.082],
    [.623,-.184,.079],[.778,-.129,.087],[.909,-.041,.103],
    [.976,.038,.106],[1,.084,.093],
  ]},
  swift:{half:.209,wrist:.314,outline:[
    [.058,-.149,.154],[.182,-.185,.147],[.341,-.205,.133],
    [.536,-.171,.137],[.754,-.078,.162],[.932,.051,.172],[1,.151,.164],
  ]},
  pigeon:{half:.337,wrist:.438,outline:[
    [.057,-.133,.263],[.258,-.188,.24],[.441,-.255,.193],
    [.612,-.243,.169],[.836,-.183,.126],[.968,-.079,.062],[1,-.032,-.006],
  ]},
}

type Section=[z:number,y:number,rx:number,ry:number,above:number,below?:number]
function bird(species:Species){
  const {half,wrist,outline}=profile[species]
  const swift=species==='swift',gull=species==='gull'
  const points:number[]=[],triangles:number[]=[],colour:number[]=[],joints:number[]=[]
  const ink=new T.Color(),light=new T.Color(),rand=random(6234)
  // Faces look along -Z. Joint zero is the rigid body, positive the
  // beating wings and negative the centre of the fanning tail feathers.
  function point(x:number,y:number,z:number,joint:number){
    points.push(x*half,y*half,z*half)
    colour.push(ink.r,ink.g,ink.b)
    joints.push(joint*half)
  }
  function skin(a:number,b:number,flip=false){
    if(flip)triangles.push(a,b,b+1,a,b+1,a+1)
    else triangles.push(a,a+1,b+1,a,b+1,b)
  }
  function loft(shape:Section[],offset:V=[0,0,0],n=12){
    for(const [index,[z,y,r,h,top,base=top]] of shape.entries()){
      for(let i=0;i<=n;i++){
        const a=i/n*2*Math.PI
        ink.setHex(base).lerp(light.setHex(top),T.MathUtils.smoothstep(Math.sin(a),-.614,.665))
        const j=points.length/3
        point(offset[0]+r*Math.cos(a),offset[1]+y+h*Math.sin(a),z+offset[2],0)
        if(index&&i)skin(j-n-2,j-1)
      }
    }
  }
  if(gull)loft([
    [-.466,.029,.001,.005,0xa85624],[-.446,.042,.014,.017,0xeca931],
    [-.397,.046,.023,.02,0xd18e2d],[-.386,.055,.047,.045,0xf4eee2],
    [-.341,.057,.058,.061,0xfffcf4],[-.253,.032,.069,.069,0xfffcf4],
    [-.137,.003,.107,.099,0xdde1e0,0xfffbef],[.005,-.009,.12,.099,0xa9b2b9,0xf4f1e7],
    [.124,-.01,.087,.067,0x8292a8,0xfdf6e8],[.239,0,.041,.035,0xf0f0eb,0xe3dbce],
    [.264,0,.003,.003,0xe8e5df],
  ])
  else if(swift)loft([
    [-.337,.014,.005,.005,0x251916],[-.313,.024,.044,.036,0x382a20,0xa19076],
    [-.26,.025,.089,.079,0x362b26,0x846956],[-.128,-.003,.129,.121,0x332829,0x453731],
    [.02,-.018,.113,.109,0x231e21,0x352922],[.166,-.011,.076,.057,0x302721],
    [.337,0,.012,.014,0x241d19],
  ])
  else loft([
    [-.472,.051,.004,.003,0x261d1e],[-.428,.063,.023,.027,0xd0c3ba,0x756960],
    [-.397,.078,.051,.055,0x383740],[-.352,.083,.086,.084,0x454954,0x37323d],
    [-.293,.061,.084,.083,0x383c46,0x263336],[-.214,.015,.101,.102,0x344247,0x623648],
    [-.103,-.026,.146,.147,0x5b616c,0x74727f],[.016,-.026,.145,.131,0x707785,0xadafb5],
    [.201,0,.082,.062,0xafafb4,0x74717b],[.275,0,.012,.009,0x45434b],
  ])
  const [x,y,z,r]=gull?[.05,.068,-.362,.009]:swift?[.068,.043,-.283,.018]:[.073,.103,-.363,.017]
  for(const s of [-1,1])loft([
    [-r,0,0,0,0x181415],[0,0,r,r,0x181415],[r,0,0,0,0x181415],
  ],[x*s,y,z],6)

  const tips=swift?8:12
  for(let i=0;i<=tips*2;i++){
    const u=i/tips-1
    const width=swift?.159:gull?.139:.213
    const end=(swift?.301+Math.abs(u)*.174:gull?.385-.029*u*u:.517-.077*u*u)+(i%2?.009:0)
    for(let j=0;j<=4;j++){
      const v=[0,.496,.651,.923,1][j]
      ink.setHex(gull?0xf6f5ee:swift?0x2d2726:j>=2?0x36333d:0x858995)
      if(i%2===0)ink.multiplyScalar(.743)
      const k=points.length/3
      point(u*width*(.305+v*.695),.011+.028*v*u*u+.027*v,.129*(1-v)+v*end,-.129)
      if(i&&j)skin(k-6,k-1)
    }
  }

  for(const side of [-1,1]){
    const count=swift?30:gull?48:42
    const chord=gull||swift?[0,.155,.48,.684,.881,1]:[0,.175,.391,.462,.538,.61,.695,.761,.893,1]
    let rib=1
    for(let i=0;i<=count;i++){
      const u=T.MathUtils.lerp(outline[0][0],1,i/count)
      while(outline[rib][0]<u)rib++
      const [x,l,r]=outline[rib-1],[x1,l1,r1]=outline[rib]
      const f=(u-x)/(x1-x)
      const leading=T.MathUtils.lerp(l,l1,f),trailing=T.MathUtils.lerp(r,r1,f)
      const size=trailing-leading
      const inner=i%2===0
      const serration=(inner?-.018:.026+rand()*.023)*(u>.56?1.367:.527)
      for(const [j,v] of chord.entries()){
        const end=v===1
        const part=i/count
        const taper=part*(1-part)*4
        const t=u+(v-.41)*taper*(.024+.174*part)+(end&&u>.721?serration*.176:0)
        const z=leading+size*(v+(end?serration:0))
        const h=.025-t*.021+size*.095*Math.sin(Math.PI*v)+serration*.045*v
        if(swift)ink.setHex(v>.57?0x422f28:0x322723)
        else if(gull){
          const dark=t>.787+.044*v-.027*(inner?1:0)
          ink.setHex(dark?(end&&u>.797||t>.944&&v<.212?0xe7e6dd:0x292b33):v>.856?0xffffff:0xc2cbd3)
        }else{
          const bars=u<.55&&(j===3||j===6)
          ink.setHex(bars?0x292831:v>.822||u>.849?0x625e61:v>.428?0xa9afb8:0xb8c1ca)
        }
        if(inner&&v>.66)ink.multiplyScalar(.794)
        const k=points.length/3
        point(side*t,h,z,wrist)
        if(i&&j)skin(k-1-chord.length,k-1,side<0)
      }
    }
  }

  const model=new T.BufferGeometry()
  model.setAttribute('position',new T.Float32BufferAttribute(points,3))
  model.setAttribute('color',new T.Float32BufferAttribute(colour,3))
  model.setAttribute('joint',new T.Float32BufferAttribute(joints,1))
  model.setIndex(triangles)
  model.computeVertexNormals()
  return model
}

const pose=`
  attribute vec4 beat;
  attribute float joint;
  vec3 wing(vec3 p,bool normalOnly){
    if(joint<0. && !normalOnly){
      p.x*=mix(1.,beat.w,smoothstep(-joint,2.4*-joint,p.z));
      p.y-=(p.z+joint)*.32*(beat.w-1.);
    }
    if(joint<=0.)return p;

    float side=sign(position.x);
    float span=abs(position.x);
    float shoulder=joint*.126;
    float offset=span-joint;
    float tip=.5*(offset+sqrt(offset*offset+.053*joint*joint));
    float arm=span-tip-shoulder;
    float t=smoothstep(.86*joint,1.27*joint,span);
    if(normalOnly){
      float a=mix(beat.x,beat.y,t)*side;
      p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    }else{
      p.x=side*(shoulder+cos(beat.x)*arm+cos(beat.y)*cos(beat.z)*tip);
      p.y+=sin(beat.x)*arm+sin(beat.y)*tip;
      p.z+=sin(beat.z)*tip;
    }
    return p;
  }
`
function rig(shader:T.WebGLProgramParametersWithUniforms){
  shader.vertexShader=pose+shader.vertexShader
    .replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      objectNormal=wing(objectNormal,true);
    `)
    .replace('#include <begin_vertex>',`
      #include <begin_vertex>
      transformed=wing(transformed,false);
    `)
}

export function flock(group:T.Group,species:Species,count:number){
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.userData.outdoors=material.userData.actor=true
  material.onBeforeCompile=rig
  const model=bird(species)
  const beats=new T.InstancedBufferAttribute(new Float32Array(count*4),4)
  model.setAttribute('beat',beats)
  const mesh=new T.InstancedMesh(model,material,count)
  // The first flock may still be beyond the reach of the opening camera.
  mesh.setColorAt(0,new T.Color())
  mesh.name=species
  mesh.layers.enable(1)
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
  mesh.customDepthMaterial.onBeforeCompile=rig
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=false
  group.add(mesh)

  let size=0
  function add(body:T.Matrix4,tint:T.Color,arm:number,tip:number,sweep:number,tail:number){
    mesh.setMatrixAt(size,body)
    mesh.setColorAt(size,tint)
    beats.setXYZW(size,arm,tip,sweep,tail)
    size++
  }
  function flush(){
    mesh.count=size
    mesh.visible=size>0
    if(size){
      mesh.instanceMatrix.needsUpdate=beats.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    }
    size=0
  }
  return {add,flush}
}
