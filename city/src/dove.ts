import * as T from 'three'
import {random, type V} from './geometry'
import {paint} from './materials'

const {sin,cos,PI}=Math
const body=0,neck=1,head=2,left=3,right=4
// Cap, breast, coverts, flight feathers, wing bars and throat.
type Plumage=[number,number,number,number,number,number]
const colours:Plumage[]=[
  [0x434752,0x818797,0x99a3ae,0x3e414a,0x252631,0x354854],
  [0x585352,0x9c958e,0xb7ada2,0x62544c,0x624f49,0x584344],
  [0x383740,0x4f505b,0x60616b,0x302d36,0x272735,0x303038],
  [0x696b73,0xcccec9,0xe5e2d7,0x555662,0x8c8987,0x767475],
  [0x444c57,0x73788a,0x858e99,0x373a40,0x24252a,0x2d3e48],
]

type Ring=[station:number,centre:number,radius:number,depth:number,colour:number]
type Joint=[index:number,other?:number,weight?:number]

function plumage(variant:number){
  const [cap,chest,wing,flight,bar,throat]=colours[variant]
  const xyz:number[]=[],rgb:number[]=[],triangles:number[]=[],bones:number[]=[],weights:number[]=[],plumes:number[]=[]
  const ink=new T.Color(),light=new T.Color()
  const rnd=random(1293+variant)
  function vertex(x:number,y:number,z:number,[bone,other=bone,mix=0]:Joint,iridescent=0,u=0,v=0){
    xyz.push(x,y,z)
    rgb.push(ink.r,ink.g,ink.b)
    bones.push(bone,other,0,0)
    weights.push(1-mix,mix,0,0)
    plumes.push(iridescent,u,v)
  }
  function skin(n:number,i:number,j:number){
    if(i===0||j===0)return
    const a=xyz.length/3-1,b=a-n-1
    triangles.push(b-1,b,a,b-1,a,a-1)
  }
  function ellipsoid([x,y,z]:V,[w,h,d]:V,c:number,bone:number){
    ink.setHex(c)
    for(let i=0;i<=6;i++){
      const lat=(i/6-.5)*PI
      for(let j=0;j<=10;j++){
        const a=j*.2*PI
        vertex(x+w*cos(a)*cos(lat),y+h*sin(a)*cos(lat),z+d*sin(lat),[bone])
        skin(10,i,j)
      }
    }
  }
  function bodyRings(rings:Ring[],bone:number){
    for(const [i,[z,y,r,h,c]] of rings.entries())for(let j=0;j<=20;j++){
      const a=j*PI*.1-PI*.5
      ink.setHex(c).multiplyScalar((.921+.079*sin(a))*(.968+.064*rnd()))
      if(bone===body)ink.lerp(light.setHex(flight),T.MathUtils.smoothstep(z,-.016,.13)*.537)
      vertex(r*cos(a),y+h*sin(a),z,[bone],0,(z+.1)*3.801,bone===body?j*.19:0)
      skin(20,i,j)
    }
  }
  bodyRings([
    [-.103,.121,0,.001,chest],[-.094,.12,.028,.034,chest],
    [-.069,.113,.048,.052,chest],[-.027,.108,.056,.058,chest],
    [.018,.104,.056,.056,chest],[.059,.103,.047,.049,wing],
    [.102,.101,.034,.033,wing],[.141,.088,.022,.015,wing],[.156,.084,.002,.001,flight],
  ],body)
  // Blend a tapered, flexible neck into the breast and rounded crown.
  const rings:[...Ring,joint:Joint,gloss:number][]=[
    [.096,-.046,.044,.048,chest,[body],0],
    [.119,-.048,.047,.055,chest,[body,neck,.159],.08],
    [.135,-.051,.045,.051,chest,[body,neck,.337],.142],
    [.148,-.055,.041,.046,throat,[body,neck,.611],.74],
    [.163,-.059,.036,.035,throat,[body,neck,.924],1],
    [.186,-.062,.026,.027,throat,[neck,head,.135],.82],
    [.201,-.067,.024,.029,cap,[neck,head,.553],.16],
    [.211,-.073,.026,.032,cap,[head],.01],
    [.224,-.075,.024,.029,cap,[head],0],
    [.235,-.073,.018,.021,cap,[head],0],
    [.241,-.071,.009,.012,cap,[head],0],
    [.242,-.071,0,.001,cap,[head],0],
  ]
  for(const [i,[y,z,r,d,c,joint,gloss]] of rings.entries())for(let j=0;j<=20;j++){
    const a=j*PI*.1+PI
    ink.setHex(c).multiplyScalar(.934+.126*rnd())
    vertex(r*cos(a),y,z-d*sin(a),joint,gloss*(variant===3?.17:1),(y-.097)*5.516,j*.119)
    skin(20,i,j)
  }
  bodyRings([
    [-.132,.199,.001,.001,0x312629],[-.127,.204,.0045,.004,0x392b2c],
    [-.114,.206,.006,.0051,0x4a3733],[-.097,.209,.011,.008,0x4f403e],
  ],head)
  ellipsoid([0,.213,-.106],[.009,.005,.009],0xc6bcb2,head)

  for(const side of [-1,1]){
    ellipsoid([side*.0235,.219,-.0851],[.0034,.0048,.0049],0xaf602a,head)
    ellipsoid([side*.0262,.2198,-.086],[.0018,.0032,.0033],0x12141c,head)
    ellipsoid([side*.0273,.221,-.087],[.0009,.001,.001],0xfff0cc,head)

    // The greater coverts overlap two dark bars on the folded wing.
    for(let i=0;i<=40;i++)for(let j=0;j<=20;j++){
      const u=i/40,a=j*PI/10-PI
      const span=sin(PI*u**.742)**.784
      const z=-.055+.246*(u-.091*sin(a)*span)
      const y=.141-.059*u+.0457*span*sin(a)
      const x=.004+.033*span+.024*span*cos(a)-.024*Math.max(sin(a),0)*span
      const shade=.968+.073*rnd()
      const band=u+.013*span*(rnd()-.5)
      const dark=band>.439&&band<.518||band>.588&&band<.671
      ink.setHex(u>.731?flight:dark?bar:wing)
      if(!dark&&u<.592){
        const scale=.078+.026*sin(a)
        const covert=1-Math.abs(2*((u/scale)%1)-1)
        const fleck=variant===2?.37:variant===3?.13:.087
        ink.lerp(light.setHex(flight),(.113+fleck*covert)*(.21+.79*rnd()))
      }
      ink.multiplyScalar(shade*(.872+.128*sin(a)))
      vertex(side*x,y,z,[body],-.29,u,j*.171)
      skin(20,i,j)
    }
    const leg=side<0?left:right
    const x=side*.018
    // Foot joints translate independently of the breast at each step.
    const shin:[number,number,number,number][]=[
      [.004,-.009,.0034,1],[.035,.007,.0037,.61],
      [.044,.009,.0047,.54],[.06,-.002,.007,.297],[.085,-.012,.011,0],
    ]
    for(const [i,[y,z,r,w]] of shin.entries())for(let j=0;j<=8;j++){
      const a=j*PI/4
      ink.setHex(i<3?0xb15342:chest)
      vertex(x+r*cos(a),y,z-r*sin(a),[body,leg,w])
      skin(8,i,j)
    }
    for(const angle of [-.65,.03,.69,3.271]){
      const len=angle>2?.022:.032
      for(let i=0;i<=3;i++)for(let j=0;j<=6;j++){
        const t=i/3,a=j*PI/3,r=i===3?.0007:.0026
        ink.setHex(i===3?0x4d3025:0xb25747)
        vertex(x+sin(angle)*t*len+r*cos(angle)*cos(a),.0042-.003*t*t+r*sin(a),
          -.009-cos(angle)*t*len+r*sin(angle)*cos(a),[leg])
        skin(6,i,j)
      }
    }
  }
  for(let i=0;i<=20;i++)for(let j=0;j<=5;j++){
    const s=i/10-1,t=j/5
    ink.setHex(j===3||j===4?bar:flight).multiplyScalar(i%2?.91:1)
    vertex(.033*s*(.761+.357*t),.103-.043*t+.003*s*s,
      .075+t*(.14-.017*s*s+.004*(i%2)),[body])
    skin(5,i,j)
  }

  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4))
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  geo.setAttribute('plumes',new T.Float32BufferAttribute(plumes,3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  return geo
}

function feathers(){
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=m.userData.actor=true
  m.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 plumes; varying vec3 feather;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n feather=plumes;')
    shader.fragmentShader=`
      varying vec3 feather;
      float fleck(vec2 p){
        vec3 q=fract(p.xyx*vec3(.109,.138,.227));
        q+=dot(q,q.yzx+19.317);
        return fract((q.x+q.y)*q.z);
      }
    `+shader.fragmentShader
      .replace('#include <normal_fragment_begin>',`
        #include <normal_fragment_begin>
        float viewAngle=abs(dot(normal,normalize(vViewPosition)));
        vec3 hue=mix(vec3(.041,.003,.035),vec3(.003,.051,.036),smoothstep(.476,.889,viewAngle));
        vec2 st=feather.yz*vec2(9.7,8.243);
        st.x+=.113*sin(st.y*2.731);
        st.y+=.49*floor(st.x)+.43*sin(st.x*1.193);
        float curl=2.16*pow(abs(fract(st.y)-.5),1.6);
        float ridge=smoothstep(.713,1.,fract(st.x+curl));
        float tuft=fleck(floor(st));
        float fine=fleck(floor(st*vec2(4.,15.)));
        float detail=1.-smoothstep(.214,1.43,max(fwidth(st.x),fwidth(st.y)));
        float contrast=feather.x<0.?.314:.17;
        float fluff=1.+(.178-.546*ridge+.447*(tuft-.5)+.252*(fine-.5))*contrast;
        float visible=step(.01,feather.z);
        diffuseColor.rgb+=hue*max(0.,feather.x);
        diffuseColor.rgb*=mix(1.,fluff,detail*visible);
      `)
  }
  return m
}

export const paintFeathers=feathers()
const shade=new T.MeshBasicMaterial({
  transparent:true,depthWrite:false,opacity:.76,map:paint(64,64,c=>{
    const tint=c.createRadialGradient(32,32,1,32,32,31)
    tint.addColorStop(0,'#100500ff')
    tint.addColorStop(1,'#10050000')
    c.fillStyle=tint
    c.fillRect(0,0,64,64)
  }),
})

export function dove(variant:number){
  const root=new T.Group()
  const bones=Array.from({length:5},()=>new T.Bone())
  const [chest,ruff,face,footA,footB]=bones
  root.add(chest,footA,footB)
  chest.add(ruff)
  ruff.add(face)
  chest.position.y=.107
  ruff.position.set(0,.017,-.054)
  face.position.set(0,.087,-.02)
  footA.position.set(-.018,.004,-.009)
  footB.position.set(.018,.004,-.009)
  root.updateMatrixWorld()
  const mesh=new T.SkinnedMesh(plumage(variant),paintFeathers)
  mesh.bind(new T.Skeleton(bones))
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,.116,0),.292)
  mesh.castShadow=mesh.receiveShadow=true
  mesh.layers.enable(1)
  const contact=new T.Mesh(new T.PlaneGeometry(.29,.397),shade)
  contact.rotation.x=-PI*.5
  contact.position.set(0,.014,.026)
  root.add(mesh,contact)

  function pose(clock:number,walk:number,stride:number,peck:number,alert:number,look:number,crouch:number){
    const step=sin(stride*2*PI),balance=cos(stride*2*PI)
    const breath=sin(clock*4.157)
    chest.position.y=.107-.0161*peck-.029*crouch+.0011*breath+walk*.0032*step*step
    chest.rotation.x=-.381*peck-.119*walk+.014*breath+.053*alert
    chest.rotation.z=walk*balance*.044
    ruff.rotation.x=-1.48*peck+.154*alert+walk*(.198*cos(stride*4*PI)-.116)
    face.rotation.x=-.739*peck-chest.rotation.x-ruff.rotation.x+.051*sin(2.61*clock)
    face.rotation.y=look*(1-peck)
    face.rotation.z=.137*look*(1-peck)
    for(const [bone,s] of [[footA,-1],[footB,1]] as const){
      bone.position.z=-.009+.037*walk*balance*s
      bone.position.y=.004+.018*walk*Math.max(0,step*s)
    }
  }
  return {root,pose}
}
