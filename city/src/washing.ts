import * as T from 'three'
import {along, Batch, dist, type P} from './geometry'
import {yard} from './courts'
import {rod} from './moulding'
import {daylight} from './light'
import {texture} from './surfaces'
import linen from '../assets/details/rough_linen.webp'
import twill from '../assets/details/rough_linen-n.webp'

const {sin,cos,hypot}=Math
const flax=0xefe3c9, milk=0xfffaeb, blue=0x607a8d, russet=0x9b513e
type Piece=[at:number,width:number,drop:number,colour:number,cut?:'linen'|'skirt'|'shirt',stripe?:number]
type Span={a:P;b:P;heights:P;sag:number;bracket?:number;yard?:boolean;pieces:Piece[]}

// Two projecting racks, a line between upper windows across the lane,
// and a working yard. Leave the carriage and market streets clear.
const washing:Span[]=[
  {
    a:[-108.225,-333.55],b:[-103.031,-329.515],heights:[7.95,8.17],sag:.63,
    pieces:[
      [.457,1.636,1.472,milk,'linen',1],
      [2.445,.543,.919,blue,'skirt'],
      [3.242,.47,.585,flax,'linen',-1],
      [3.998,.956,.938,milk,'shirt'],
      [5.415,.625,.833,flax,'linen',1],
    ],
  },{
    a:[-140.483,-276.35],b:[-137.65,-280.25],heights:[7.83,7.88],bracket:.811,sag:.297,
    pieces:[
      [.296,1.519,1.291,flax,'linen',-1],
      [2.06,.512,.816,russet,'skirt'],
      [2.926,.997,.93,milk,'shirt'],
    ],
  },{
    a:[-168.55,-243.875],b:[-166.45,-246.225],heights:[8.06,8.11],bracket:.794,sag:.159,
    pieces:[
      [.22,.644,.914,flax,'linen',1],
      [1.01,1.193,1.278,milk],
      [2.403,.511,.677,milk,'linen',1],
    ],
  },{
    a:yard(4.85,17.1),b:yard(13.026,16.3),heights:[4.32,3.83],sag:.531,yard:true,
    pieces:[
      [.573,1.1,1.276,flax,'linen',1],
      [1.852,.634,.916,blue,'skirt'],
      [3.185,1.012,.954,milk,'shirt'],
      [4.9,1.14,1.201,milk],
      [6.24,.551,.82,milk,'linen',-1],
      [6.963,.538,.702,flax,'linen',-1],
    ],
  },
]

function textiles(){
  const m=new T.MeshLambertMaterial({
    side:T.DoubleSide,vertexColors:true,map:texture(linen,true),normalMap:texture(twill),
    normalScale:new T.Vector2(.29,.29),
  })
  m.userData.outdoors=m.userData.actor=true
  // Sunlight diffuses through the reverse of a single layer of linen.
  const transmitted=T.ShaderChunk.lights_lambert_pars_fragment.replace(
    'vec3 irradiance = dotNL * directLight.color;',`
      float back=max(0.,-dot(geometryNormal,directLight.direction));
      float forward=pow(max(0.,-dot(geometryViewDir,directLight.direction)),4.);
      vec3 scatter=vec3(1.,.945,.794)*(.056+back*(.371+.472*forward));
      vec3 irradiance=(dotNL+scatter)*directLight.color;
    `)
  m.onBeforeCompile=shader=>{
    shader.uniforms.sunward={value:daylight.clone().normalize()}
    // Bias toward the sun even when a backlit fold turns inside out.
    const shadow=T.ShaderChunk.shadowmap_vertex.replace(
      'shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias',
      'shadowWorldNormal * sign(dot(shadowWorldNormal,sunward))*.031+sunward*.018',
    )
    shader.vertexShader='uniform vec3 sunward; attribute vec3 border; varying vec3 hem;\n'+shader.vertexShader
      .replace('#include <shadowmap_vertex>',shadow)
      .replace('#include <begin_vertex>','#include <begin_vertex>\nhem=border;')
    shader.fragmentShader='varying vec3 hem;\n'+shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>',transmitted)
      .replace('#include <map_fragment>',`
        vec3 cloth=texture2D(map,vMapUv).rgb;
        float fibres=dot(cloth,vec3(.27,.58,.15));
        float aa=fwidth(hem.y)*.483+.0005;
        float broad=1.-smoothstep(.017-aa,.017+aa,abs(hem.y-.074));
        float narrow=1.-smoothstep(.004-aa,.004+aa,abs(abs(hem.y-.074)-.035));
        float trim=(broad+narrow)*abs(hem.z)*(1.-smoothstep(.018,.063,aa));
        vec3 dye=hem.z>0.?vec3(.63,.126,.086):vec3(.105,.273,.418);
        float seam=1.-smoothstep(.013-aa,.018+aa,min(hem.x,hem.y));
        diffuseColor.rgb*=mix(vec3(1.),dye,trim)*(.533+1.123*fibres)*(1.-.153*seam);
      `)
  }
  return m
}

function hang(span:Span,group:T.Group,material:T.Material,b:Batch){
  const {a,b:end,heights:[h,k],sag,bracket=0}=span
  const face=along(a,end),{dx,dz,pos}=face
  const width=dist(a,end)
  const height=(u:number)=>h+(k-h)*u/width-4*sag*u/width*(1-u/width)
  const hook=0x342c28
  for(const u of [0,width]){
    const y=height(u),hookEnd=pos(u,y,bracket)
    if(bracket){
      rod(b,hook,pos(u,y,-.066),hookEnd,.026)
      rod(b,hook,pos(u,y-.411,-.066),pos(u,y,bracket*.854),.016)
      rod(b,hook,pos(u,y+.112,.019),pos(u,y-.463,.019),.03)
    }else{
      const out=u===0?1:-1
      rod(b,hook,pos(u-out*.08,y,0),pos(u+out*.152,height(u+out*.152),0),.026)
      rod(b,hook,pos(u,y-.159,0),pos(u,y+.151,0),.031)
    }
  }
  for(let i=0;i<32;i++){
    const u=i*width/32,v=(i+1)*width/32
    rod(b,0x806344,pos(u,height(u),bracket),pos(v,height(v),bracket),.013)
  }

  // A cut pattern is also the rest shape for the warp, weft and bias
  // constraints. Extra width between the clothes pegs forms the folds.
  const xyz:number[]=[],fixed:boolean[]=[],pattern:number[]=[],edges:number[]=[]
  const colour:number[]=[],uv:number[]=[],border:number[]=[],triangles:number[]=[]
  function connect(i:number,j:number,stiffness:number,shorten=0){
    if(fixed[i]&&fixed[j])return
    const rest=hypot(pattern[i*2]-pattern[j*2],pattern[i*2+1]-pattern[j*2+1])
    const weight=stiffness*(fixed[i]||fixed[j]?1:.5)
    edges.push(i*3,j*3,rest*(1-shorten),fixed[i]?0:weight,fixed[j]?0:weight)
  }
  for(const [at,w,drop,dye,cut='linen',stripe=0] of span.pieces){
    const shirt=cut==='shirt',skirt=cut==='skirt'
    const nx=shirt?20:Math.ceil(w/.061),ny=Math.ceil(drop/.062)
    const cuff=Math.floor(ny*.783)
    const cloth=new T.Color(dye)
    const pitch=nx+1
    const crease=22.51+sin(at*4.19)*3.211
    const pluck=shirt?2:0
    const pin=Math.round(nx*(.448+.112*sin(at*7.61)))
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const s=i/nx,t=j/ny
      const edge=Math.min(i,nx-i)
      const peg=j===0&&(edge===pluck||!shirt&&w>1.09&&i===pin)
      const id=xyz.length/3
      const sleeve=shirt&&edge<4
      const side=sleeve&&j>cuff
      const neck=shirt&&j===0&&Math.abs(s-.5)<.079
      const foldOver=j===0&&(shirt?edge>=7:skirt||w>1&&i%5===0)
      const gather=Math.max(0,1-t*6)
      const slack=shirt?.103:skirt?.184+t*.667:.137
      const f=crease*s*w+sin(at*5+t*2.821)*.58
      const fold=sin(f)+.53*sin(f*.672+at+t*1.013)+.182*cos(f*1.83)
      const u=at+s*w,y=height(u)
      const top=shirt?.068:.057*sin(s*7.82+at)**2
      const hem=t*drop+(neck?-.078:0)
      const narrowed=sleeve&&j>=cuff-1
      const x=(s-.5)*w*(1+slack)+t*(.043*sin(at*5.61))
      const taper=narrowed?(i<4?1:-1)*(.029-.027*edge):0
      xyz.push(u,y-hem-(peg?0:top),peg?0:(.049-gather*.039)*fold)
      pattern.push(x+taper,hem+t*.038*sin(u*4.631+at))
      border.push((.5-Math.abs(s-.5))*w,drop-hem,stripe)
      uv.push(s*w*1.38,t*drop*1.38)
      const placket=shirt&&i===nx/2&&j>=1&&j<=7
      const darken=(narrowed||neck?.858:placket?.774:1)*(1-gather*.037)
      colour.push(cloth.r*darken,cloth.g*darken,cloth.b*darken)
      fixed.push(peg||foldOver||side)
      if(peg){
        rod(b,0xc79563,pos(u-.018,y-.082,bracket-.014),pos(u+.01,y+.061,bracket-.009),.014)
        rod(b,0xaa7744,pos(u-.018,y-.082,bracket+.014),pos(u+.01,y+.042,bracket+.009),.009)
      }
      if(side)continue
      // Leave the cut between sleeve and side seam free below the armhole.
      const split=shirt&&j>3
      const left=i>0&&(!split||i!==4&&i!==nx-3)
      if(left)connect(id,id-1,1)
      if(j>0)connect(id,id-pitch,1)
      if(left&&j>0){
        connect(id,id-pitch-1,.69)
        connect(id-1,id-pitch,.69)
        triangles.push(id-pitch-1,id-1,id,id-pitch-1,id,id-pitch)
      }
      if(left&&i>=2&&(!split||i!==5&&i!==nx-2)){
        const crimp=(skirt?.137:.086)+.062*sin(f*1.112+at)
        connect(id,id-2,.131,crimp)
      }
      if(j>=2)connect(id,id-pitch*2,.136,.004)
    }
  }
  const geo=new T.BufferGeometry()
  const points=new T.Float32BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage)
  const p=points.array,prev=p.slice(),links=Float32Array.from(edges)
  geo.setAttribute('position',points)
  geo.setAttribute('color',new T.Float32BufferAttribute(colour,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('border',new T.Float32BufferAttribute(border,3))
  geo.setIndex(triangles)
  const mesh=new T.Mesh(geo,material)
  mesh.position.set(...pos(0,0,bracket))
  mesh.rotation.y=-Math.atan2(dz,dx)
  mesh.layers.enable(1)
  mesh.receiveShadow=mesh.castShadow=true
  group.add(mesh)

  const [x,z]=face.point(width*.5,bracket)
  const step=.021
  // Fixed-step Verlet integration. Alternate constraint order to keep
  // the cloth from gradually twisting towards the last peg.
  function simulate(time:number){
    const phase=time-.309*x+.096*z
    const flow=.52*sin(.82*phase+.86*sin(.069*x+.213*z+.29*time))
      +.35*sin(1.619*phase+h*.188)+.13*cos(3.127*phase+h*.124)
    const gust=.18+.82*T.MathUtils.smoothstep(flow,-.76,.81)
    const cross=-(dz+.31*dx),along=dx-.31*dz
    const ax=(1.386+.557*sin(phase*1.944))*along*gust*step*step
    for(let i=0;i<p.length;i+=3){
      if(fixed[i/3])continue
      const u=p[i],y=p[i+1],n=p[i+2]
      const ripple=sin(u*4.573+y*3.713+4.152*time)+.632*sin(u*8.46-y*6.124-7.231*time)
      const push=gust*(6.412+4.35*ripple)*step*step
      p[i]=u+(u-prev[i])*.955+ax
      p[i+1]=y+(y-prev[i+1])*.955-9.81*step*step+.294*push*ripple
      p[i+2]=n+(n-prev[i+2])*.956+push*cross
      prev[i]=u;prev[i+1]=y;prev[i+2]=n
    }
    for(let iteration=0;iteration<4;iteration++){
      const dir=iteration%2===0?5:-5
      for(let j=dir>0?0:links.length-5;j>=0&&j<links.length;j+=dir){
        const a=links[j]|0,b=links[j+1]|0
        const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2]
        const s=1-links[j+2]/Math.sqrt(x*x+y*y+z*z+1e-10)
        const wa=links[j+3]*s,wb=links[j+4]*s
        p[a]-=wa*x;p[a+1]-=wa*y;p[a+2]-=wa*z
        p[b]+=wb*x;p[b+1]+=wb*y;p[b+2]+=wb*z
      }
    }
  }
  const reach=span.yard?15:55
  let carry=0
  for(let i=-6;i<0;i++)simulate(i*step)
  geo.computeVertexNormals()
  return (time:number,dt:number,eye:P)=>{
    if((x-eye[0])**2+(z-eye[1])**2>reach*reach)return
    carry+=Math.min(.1,dt)
    if(carry<step)return
    while(carry>=step){simulate(time-carry);carry-=step}
    points.needsUpdate=true
    geo.computeVertexNormals()
  }
}

export function lines(scene:T.Scene){
  const group=new T.Group()
  group.name='Linen in the breeze'
  group.userData.moving=true
  scene.add(group)
  const fabric=textiles(),batch=new Batch()
  const update=washing.map(span=>hang(span,group,fabric,batch))
  const fittings=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  fittings.userData.outdoors=true
  batch.mesh(group,fittings)?.layers.enable(1)
  return (time:number,dt:number,pos:P)=>{
    for(const move of update)move(time,dt,pos)
  }
}
