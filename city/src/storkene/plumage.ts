import * as T from 'three'
import {clamp,type V} from '../geometry'
import {paintFeathers} from '../dove'

const {PI,sin,cos,sqrt}=Math
const black=0x202229,red=0xcd492e,bone=0xf4eee2
type Joint={id:number,bone:T.Bone,rest:T.Vector3}
type Binding=Joint|[from:Joint,to:Joint,weight:number]

// The stork faces +z. A cross section can be attached to a single
// joint or shared between two, as on the flight feathers at the wrist.
export function plumage(){
  const rig:T.Bone[]=[],xyz:number[]=[],rgb:number[]=[],skin:number[]=[],weights:number[]=[]
  const plumes:number[]=[],triangles:number[]=[]
  const tint=new T.Color()
  function joint(x:number,y:number,z:number){
    const bone=new T.Bone()
    bone.position.set(x,y,z)
    return {bone,id:rig.push(bone)-1,rest:bone.position.clone()}
  }
  function point(binding:Binding,p:V,c:number,u=0,v=0,tone=1,sheen=0){
    const [a,b,t]=Array.isArray(binding)?binding:[binding,binding,0]
    xyz.push(...p)
    tint.setHex(c).multiplyScalar(tone)
    rgb.push(tint.r,tint.g,tint.b)
    skin.push(a.id,b.id,0,0)
    weights.push(1-t,t,0,0)
    plumes.push(sheen,u,v)
  }
  function grid(n:number,m:number,emit:(u:number,v:number)=>void){
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
      emit(i/n,j/m)
      if(!i||!j)continue
      const a=xyz.length/3-1,b=a-m-1
      triangles.push(b-1,b,a,b-1,a,a-1)
    }
  }
  function oval(j:Joint,x:number,y:number,z:number,w:number,h:number,d:number,c:number,n=10){
    grid(n/2,n,(u,v)=>{
      const a=PI*(u-.5),r=cos(a),b=2*PI*v
      point(j,[x+w*r*cos(b),y+h*sin(a),z+d*r*sin(b)],c,v,u,.86+.14*u)
    })
  }
  function shaft(j:Joint,from:V,to:V,r:number,r2:number,c:number){
    const a=new T.Vector3(...from),b=new T.Vector3(...to)
    const axis=b.clone().sub(a).normalize()
    const l=new T.Vector3(1,0,0).cross(axis).normalize(),k=axis.clone().cross(l)
    grid(1,8,(u,v)=>{
      const h=2*PI*v,w=r+(r2-r)*u
      const p=a.clone().lerp(b,u).addScaledVector(l,w*cos(h)).addScaledVector(k,w*sin(h))
      point(j,[p.x,p.y,p.z],c)
    })
  }
  const body=joint(0,0,0)
  // Tail fan. The folded black primaries reach just past its white tips.
  grid(24,7,(u,v)=>{
    const x=(u-.5)*(.13+.086*v)
    point(body,[x,.025-.058*v-.67*x*x,-.128-v*(.192-.47*x*x)],bone,u,v,u*12%1?.93:.75)
  })
  const sections=[
    [-.274,.003,.008,.006],[-.213,.014,.047,.031],[-.134,.023,.079,.065],
    [-.064,.028,.102,.093],[.029,.025,.104,.116],[.097,.037,.089,.111],
    [.15,.062,.059,.079],[.17,.085,.016,.029],[.172,.092,.002,.003]
  ]
  grid(sections.length-1,24,(u,v)=>{
    const [z,y,w,h]=sections[Math.round(u*(sections.length-1))]
    const a=v*2*PI
    point(body,[w*sin(a),y+h*cos(a),z],bone,u,v,.871+.118*cos(a))
  })
  // Each cross section of the neck follows the continuous curve in pose.
  const neck=Array.from({length:15},(_,i)=>joint(0,.084+i*.031,.103))
  grid(neck.length-1,16,(u,v)=>{
    const a=2*PI*v,r=.026+.039*(1-u)**3+.009*u**6
    const j=neck[Math.round(u*(neck.length-1))]
    point(j,[r*cos(a),j.rest.y,j.rest.z+r*1.173*sin(a)],bone,v,u,.786+.154*u+.064*sin(a))
  })
  const head=joint(0,.522,.103)
  oval(head,0,.531,.114,.041,.045,.063,bone,20)
  for(const s of [-1,1]){
    oval(head,s*.037,.533,.134,.006,.012,.021,black)
    oval(head,s*.042,.533,.135,.004,.0068,.007,0x151219)
    oval(head,s*.045,.536,.137,.0016,.0016,.0017,0xf6f2de,6)
    shaft(head,[s*.04,.527,.116],[s*.032,.514,.166],.0048,.002,0x323132)
  }
  // Upper and lower mandibles meet at the point, with a dark seam.
  for(const s of [-1,1])grid(7,12,(u,v)=>{
    const r=(1-u)**.861,a=v*2*PI
    point(head,[.021*r*cos(a),.521-.015*u+s*(.0095*r+.0006)+.0094*r*sin(a),.147+.192*u],
      u===1?0x61362a:s===1?0xda5435:0xb43421,u,v,.81+.19*sin(a))
  })
  function wing(side:number){
    const arm=joint(.064*side,.093,.083),wrist=joint(.49*side,.11,.096)
    function feather(x:number,z:number,h:number,c:number,u:number,v:number,shade:number){
      const blend=clamp((x-.365)/.231,0,1)
      point([arm,wrist,blend],[side*x,h,z],c,u,v,shade,c===black?.081:0)
    }
    // Broad white leading surface, shaded and rounded over the elbow.
    const edge=(x:number)=>.13+.036*sin(x*3.47)+.023*sin(x*18-1)
    grid(37,16,(u,v)=>{
      const x=.031+u*.661,t=2*PI*v
      const r=.134-.054*u-.051*u**5
      const fall=.022*sin(u*PI)
      feather(x,edge(x)-r+r*cos(t),.077+fall+(.048-.034*u)*sin(t),bone,u,v,.811+.182*sin(t))
    })
    for(let i=0;i<32;i++){
      const primary=i>=22,v=(i-22)/9
      const x=primary?.542+.145*v:.05+.519*i/22
      const dx=primary?.114+.259*sin(v*1.62):.01+.083*i/22
      const dz=primary?.367-.252*v*v:.359+.026*sin(i*.345)
      const w=primary?.031:.023
      const d=Math.hypot(dx,dz)
      grid(9,4,(t,a)=>{
        const offset=(a*2-1)*w*sqrt(1-t**7)*(primary?1-.44*t:1)
        const z=edge(x)-.038-dz*t+offset*dx/d
        feather(x+t*dx+offset*dz/d,z,.086+.022*sin(PI*t)-.0037*a-.018*t*t+.004*(i%3),
          t<.24?0xeee9df:black,t,a,.814+.15*sin(a*PI)+.066*cos(i))
      })
    }
    return {side,arm,wrist}
  }
  function leg(side:number){
    const x=side*.035
    const thigh=joint(x,0,0),shin=joint(x,-.253,0),foot=joint(x,-.481,0)
    oval(thigh,x,-.042,0,.031,.083,.045,0xefe9de)
    shaft(thigh,[x,-.078,0],[x,-.253,0],.011,.008,red)
    oval(shin,x,-.253,0,.013,.017,.014,0xa13d28)
    shaft(shin,[x,-.253,0],[x,-.481,0],.008,.0065,red)
    oval(foot,x,-.481,0,.011,.009,.017,red)
    for(const a of [-.693,0,.629,PI]){
      const r=a===0?.092:a===PI?.036:.069
      const tip:V=[x+r*sin(a),-.49,r*cos(a)]
      shaft(foot,[x,-.481,0],tip,.0056,.0023,red)
      shaft(foot,tip,[x+(r+.009)*sin(a),-.491,(r+.009)*cos(a)],.0026,.0006,black)
    }
    return {side,thigh,shin,foot}
  }
  const wings=[wing(-1),wing(1)],legs=[leg(-1),leg(1)]
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setAttribute('plumes',new T.Float32BufferAttribute(plumes,3))
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4))
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  const mesh=new T.SkinnedMesh(geo,paintFeathers)
  mesh.add(...rig)
  mesh.updateMatrixWorld()
  mesh.bind(new T.Skeleton(rig))
  mesh.boundingSphere=new T.Sphere(new T.Vector3(),1.242)
  mesh.layers.enable(1)
  mesh.castShadow=mesh.receiveShadow=mesh.userData.moving=true
  return {mesh,body,neck,head,wings,legs}
}
