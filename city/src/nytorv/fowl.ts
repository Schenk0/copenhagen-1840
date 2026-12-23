import * as T from 'three'
import {frame,type Frame,type V} from '../geometry'
import {Figure,Studio} from '../latin/studio'
import {sides,Work} from '../mason'
import {waterTime} from '../materials'

// Closed wings taper in overlapping rows. The longest primaries meet
// above the tail while the breast hides the inner end of each feather.
function wing(f:Figure,s:number,colour:number,light:number,goose:boolean){
  const k=goose?1:.681
  for(let j=0;j<2;j++)for(let i=0;i<8;i++){
    const u=i/7,front=.073-j*.066
    const base=.287+.024*j,drop=.083-j*.017
    const c=j===1?i%3?colour:light:i%3===0?colour:light
    f.patch(c,4,5,(t,v)=>{
      const w=(t-.5)*Math.sqrt(1-v*v)*.039
      const x=.139-.024*(2*u-1)**2+.008*Math.sin(t*Math.PI)-.012*j
      const y=base+.052*u-u*u*.031+w-v*drop*(1-u*.648)
      return [k*s*(x-.101*v*v),k*y,k*(front-.112*u-(.183+j*.068+u*.068)*v)]
    })
  }
}
function feet(f:Figure,goose:boolean){
  const k=goose?1:.684,c=goose?0xcb632d:0xc78740
  for(const s of sides){
    const x=s*k*.052,z=.013*s
    f.curve(c,[[x,.152*k,0,.026*k],[x,.088*k,-.024+z,.012*k],[x,.014*k,z,.012*k]])
    for(const i of [-1,0,1])f.bar(c,[x,.014*k,z],[x+k*i*.038,.007*k,z+k*(i?.067:.09)],.009*k,.004*k)
    if(goose)for(const d of sides)f.triangle(c,[x,.013,z],[x+d*.038,.006,z+.067],[x,.006,z+.09])
  }
}

function goose(f:Figure){
  const cream=0xf2e9db,shade=0xd0c8b9
  feet(f,true)
  f.oval(shade,[0,.228,-.028],.136,.116,.242,16)
  f.oval(cream,[0,.241,.077],.122,.094,.164,14)
  f.rings(cream,[[0,.208,.157,.087,.07],[0,.284,.138,.093,.09],
    [0,.342,.143,.067,.068],[0,.439,.158,.044,.052],[0,.506,.127,.035,.041],
    [0,.576,.134,.034,.037],[0,.633,.169,.034,.037]],14)
  f.oval(cream,[0,.648,.174],.046,.055,.067,14)
  f.oval(0xe67b36,[0,.635,.252],.033,.021,.065,11)
  f.oval(0xaa4b2d,[0,.624,.261],.032,.009,.052,10)
  f.oval(0xec884a,[0,.616,.258],.029,.008,.047,10)
  f.oval(0xf5c09b,[0,.626,.311],.024,.012,.014)
  for(const s of sides){
    f.oval(0x5b4530,[s*.023,.647,.269],.004,.003,.01,6)
    f.oval(0xbe7b59,[s*.044,.655,.193],.005,.011,.011)
    f.oval(0x211c18,[s*.048,.656,.193],.004,.008,.008)
    f.oval(0xffffea,[s*.051,.657,.197],.002,.002,.003,5)
    f.oval(shade,[s*.093,.248,-.061],.055,.084,.173,14)
    wing(f,s,cream,shade,true)
    f.curve(shade,[[s*.064,.281,-.122,.067],[s*.049,.293,-.227,.047],[s*.027,.316,-.308,.006]])
  }
}
function hen(f:Figure){
  const ochre=0xc68a4a,russet=0xa05832,dusk=0x5c362a,red=0xb73e2e
  feet(f,false)
  f.oval(russet,[0,.167,.011],.095,.097,.167,14)
  f.oval(ochre,[0,.172,.078],.091,.085,.089,12)
  f.rings(ochre,[[0,.177,.071,.074,.083],[0,.228,.088,.057,.063],
    [0,.29,.097,.041,.046],[0,.331,.121,.027,.041]],12)
  f.oval(0xddac68,[0,.344,.12],.039,.042,.042,12)
  f.curve(0xd9a549,[[0,.341,.148,.016],[0,.341,.18,.011],[0,.335,.203,.002]],9)
  f.oval(red,[0,.308,.162],.01,.021,.008)
  for(let j=0;j<5;j++)f.oval(red,[0,.381+.008*Math.sin(j*.83),.086+.015*j],.007,.02,.012,6)
  for(const s of sides){
    f.oval(red,[s*.027,.341,.139],.009,.017,.024)
    f.oval(0xe29d3f,[s*.036,.346,.139],.005,.009,.009)
    f.oval(0x22190f,[s*.041,.347,.139],.002,.006,.006)
    f.oval(0xffffe6,[s*.044,.348,.142],.001,.002,.002)
    f.oval(russet,[s*.061,.17,-.034],.042,.061,.118,12)
    wing(f,s,russet,dusk,false)
    for(let i=0;i<6;i++)f.curve(i%2?dusk:0x403930,[[s*.034,.194,-.079,.023],
      [s*.046,.201+i*.011,-.173,.019],[s*(.047-.006*i),.207+i*.02,-.26+.011*i,.005]])
  }
}

type Bird='goose'|'hen'
type Placement={matrix:T.Matrix4;colour:T.Color}

// Birds share the two meshes. A feathered bend above the breast leaves
// both feet planted. Independent phases break up repeated silhouettes.
function flock(parent:T.Group,species:Bird,birds:Placement[]){
  if(!birds.length)return
  const studio=new Studio()
  const f=new Figure(studio,frame([0,0],-1,0),0,1)
  if(species==='goose')goose(f)
  else hen(f)
  const w=new Work()
  studio.finish(w,species)
  const m=new T.MeshStandardMaterial({roughness:.839,vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.longNeck={value:species==='goose'?1:0}
    shader.vertexShader='uniform float longNeck,seconds;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        float seed=dot(instanceMatrix[3].xz,vec2(12.32,15.31));
        float t=seconds*(1.+.13*sin(seed))+seed;
        vec3 pivot=mix(vec3(0.,.229,.079),vec3(0.,.314,.14),longNeck);
        float neck=smoothstep(.001,.117,position.y-pivot.y)*smoothstep(-.04,.061,position.z);
        vec3 rel=position-pivot;
        float nod=neck*(.551*pow(.5+.5*sin(2.84*t),11.)+.047*cos(t*4.176));
        float turn=neck*(.593*sin(1.39*t)+.18*cos(5.54*t)*sin(.74*t));
        rel.yz=mat2(cos(nod),sin(nod),-sin(nod),cos(nod))*rel.yz;
        rel.zx=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*rel.zx;
        vec3 transformed=pivot+rel;
        transformed.y+=.003*sin(4.32*t)*smoothstep(.064,.207,position.y);
      `)
  }
  for(const block of w.group.children)if(block instanceof T.Mesh){
    const mesh=new T.InstancedMesh(block.geometry,m,birds.length)
    mesh.name='Fjerkræ · '+species
    birds.forEach(({matrix,colour},i)=>{
      mesh.setMatrixAt(i,matrix)
      mesh.setColorAt(i,colour)
    })
    mesh.receiveShadow=mesh.castShadow=true
    parent.add(mesh)
  }
}

export class Fowl {
  private birds:Record<Bird,Placement[]>={hen:[],goose:[]}
  place(kind:Bird,f:Frame,x:number,y:number,n:number,yaw:number,scale:number,tint:number){
    const at:V=f.pos(x,y,n)
    const matrix=new T.Matrix4().makeRotationY(Math.atan2(f.dz,-f.dx)+yaw)
    matrix.scale(new T.Vector3(scale,scale,scale)).setPosition(...at)
    this.birds[kind].push({matrix,colour:new T.Color(tint)})
  }
  mesh(parent:T.Group){
    flock(parent,'hen',this.birds.hen)
    flock(parent,'goose',this.birds.goose)
  }
}
