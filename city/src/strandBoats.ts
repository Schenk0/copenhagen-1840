import * as T from 'three'
import type {V} from './geometry'
import {propModel} from './models'

const {sin,cos,PI}=Math
const flax=0xefe1c0,hemp=0xb48c59,tar=0x503624,ash=0xb8824b
// UV1 material numbers from boats.py, in the same frame as the hull.
// The painted strip takes its worn finish and colour from the vessel.
const paint=1,wood=3,metal=4,rope=5,sail=6
type Article='wicker'|'herring'|'washTub'|'hawser'|'dipnet'|'nested'
class Gear {
  private xyz:number[]=[]
  private rgb:number[]=[]
  private uv:number[]=[]
  private role:number[]=[]
  private indices:number[]=[]

  panel(cols:number,rows:number,dye:number,kind:number,w:number,h:number,point:(u:number,v:number)=>V){
    for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
      const u=i/cols,v=j/rows
      const a=this.xyz.length/3,b=a+rows+1
      if(i<cols&&j<rows)this.indices.push(a,a+1,b,b,a+1,b+1)
      this.xyz.push(...point(u,v))
      this.rgb.push(dye>>16,dye>>8&255,dye&255,255)
      this.uv.push(u*w,v*h)
      this.role.push(kind===sail?.065*sin(PI*u)*sin(PI*v):0,(kind+.5)/128)
    }
  }

  line(a:V,b:V,r:number,c=hemp,kind=rope,sides=5){
    const first=this.xyz.length/3
    const d=new T.Vector3().fromArray(b).sub(new T.Vector3(...a))
    const across=new T.Vector3(-d.z,0,d.x)
    if(!across.lengthSq())across.x=1
    across.setLength(r)
    const up=new T.Vector3().crossVectors(d,across).setLength(r)
    this.panel(sides,1,c,kind,2*PI*r,d.length(),(u,v)=>{
      const x=cos(2*PI*u),y=sin(2*PI*u)
      return [a[0]+d.x*v+x*across.x+y*up.x,a[1]+d.y*v+x*across.y+y*up.y,a[2]+d.z*v+x*across.z+y*up.z]
    })
    if(kind===wood)for(let i=1;i<sides-1;i++){
      const j=first+2*i
      this.indices.push(first,j,j+2,first+1,j+3,j+1)
    }
  }

  // Reuse the market's lighter meshes. Recode the wood, hoops and
  // fibres into the boat shader so the whole load rides in one draw.
  stow(name:Article,at:V,scale:number,yaw=0,roll=0,pitch=0){
    const mesh=propModel(name,true)
    if(!(mesh instanceof T.Mesh))return
    const geometry:T.BufferGeometry=mesh.geometry
    const {position,color,uv,uv1}=geometry.attributes
    const start=this.xyz.length/3
    const turn=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ'))
    const p=new T.Vector3()
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i).multiplyScalar(scale).applyQuaternion(turn)
      this.xyz.push(at[0]+p.x,at[1]+p.y,at[2]+p.z)
      this.rgb.push(color.getX(i)*255,color.getY(i)*255,color.getZ(i)*255,255)
      this.uv.push(uv.getX(i),uv.getY(i))
      const code=Math.floor(uv1.getY(i)*128)
      const kind=code===1||code===26?rope:code===6||code===10?metal:wood
      this.role.push(0,(kind+.5)/128)
    }
    const index=geometry.index!
    for(let i=0;i<index.count;i++)this.indices.push(start+index.getX(i))
  }

  finish(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('color',new T.Uint8BufferAttribute(this.rgb,4,true))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setAttribute('uv1',new T.Float32BufferAttribute(this.role,2))
    g.setIndex(this.indices)
    g.computeVertexNormals()
    return g
  }
}

// Follow the sheer and flare of the clinker planks just below the
// rubbing strake. Stop short of the stem irons at each end.
function stripe(g:Gear){
  for(const s of [-1,1])g.panel(44,1,0xcda872,paint,6.17,.094,(u,v)=>{
    const t=(u-.5)*1.932,q=.706+.098*v
    const sheer=.432+.182*t*t+.076*t**4+.032*t
    const keel=-.429+(.162+.043*t)*t**4
    const end=t<0?.049:.024
    const half=.987*(end+(1-end)*(1-(t*t)**1.23)**.8338)*(1-.055*t)
    const flare=(1-(1-q)**2.63)**.815*(1-.325*t*t*(1-q)**1.17)
    return [3.19*t*(1-(.064+.017*t)*(1-q)*Math.abs(t)**3),keel+(sheer-keel)*q,s*(.055+(half-.027)*flare)]
  })
}

function catchBasket(g:Gear,at:V,size:number,yaw:number){
  g.stow('wicker',at,size,yaw)
  const [x,y,z]=at
  g.stow('herring',[x,y+.082*size,z],size*.93,yaw+.21)
  g.stow('herring',[x,y+.126*size,z],size*.84,yaw+2.96)
  // The light basket mesh has the willow lip but no raised stakes.
  const reed=(a:number,h:number):V=>{
    const k=.731+.297*sin(h/.128*1.83)
    const dx=sin(a)*(.288*k+.003)*size,dz=cos(a)*(.184*k+.003)*size
    return [x+cos(yaw)*dx+sin(yaw)*dz,y+h*size,z+cos(yaw)*dz-sin(yaw)*dx]
  }
  for(let i=0;i<16;i++){
    const a=PI*i/8
    g.line(reed(a,.007),reed(a,.07),.006,0xd59d5a,rope,4)
    g.line(reed(a,.07),reed(a,.128),.006,0xc69051,rope,4)
  }
  for(const height of [.033,.092,.116])
    g.panel(32,1,0x987040,rope,1.52,.009,(u,v)=>reed(2*PI*u,height+.007*v))
}

// A short wet net lifted over the port rail. Loose meshes close up
// against the gunwale and the lead line dips almost to the water.
function nets(g:Gear){
  stripe(g)
  g.stow('nested',[1.929,.133,-.031],.81,.49)
  catchBasket(g,[-1.333,.383,.003],1.128,.318)
  g.stow('washTub',[-.711,.125,.656],.703,.18)
  const pole=(y:number):V=>[-1.012-.167*y,y,-.619-.091*y]
  g.line(pole(.134),pole(1.919),.033,ash,wood,8)
  for(const [h,c] of [[1.406,tar],[1.55,flax],[1.694,0xa2331b],[1.838,flax]]){
    g.line(pole(h),pole(h+.144),.039,c,wood,8)
  }
  g.line(pole(.492),[-1.403,.521,-.816],.018)
  g.line(pole(.524),[-1.314,.403,-.566],.016)
  const knot=(u:number,v:number):V=>{
    const sag=sin(u*PI),top=.574+.919*(1-u)**4+.069*sin(10*u)
    const x=-1.261+2.237*u+.103*v*sag
    const rim=.518+.032*x*x
    const h=v<.66?top+(rim-top)*v/.66:rim-(v-.66)*(.835+.427*sag)
    const z=v<.66?-.753-.503*v:-1.086-.036*sin((v-.66)*8)
    return [x,h,z+.066*x*x*(1-(1-u)**4*(1-v))+.034*sag*cos(22*u+3*v)]
  }
  g.line(knot(1,0),[.869,.507,-.932],.013)
  g.line(pole(1.42),pole(1.46),.046,hemp,rope,8)
  for(let i=0;i<24;i++){
    const u=i/24,w=(i+1)/24
    g.line(knot(u,0),knot(w,0),.014,tar)
    g.line(knot(u,1),knot(w,1),.01,tar)
    if(i%2===0){
      g.line(knot(u,0),knot(w,0),.047,i%6?0xd4a15f:0x9c4527,wood,7)
      g.line(knot(u,0),knot(u+.011,0),.049,flax,wood,7)
    }
    for(let j=0;j<7;j++){
      const v=j/7,t=(j+1)/7
      g.line(knot(u,v),knot(w,t),.005,0x765030,rope,3)
      g.line(knot(w,v),knot(u,t),.005,0x5d462e,rope,3)
    }
  }
}

// A long spar rests in a fork over the bow thwart. The gathered sail
// hangs in deep folds between the ties, spilling into the boat aft.
function struck(g:Gear){
  stripe(g)
  g.stow('washTub',[-1.891,.173,.013],.865,-.66)
  catchBasket(g,[.008,.363,.01],1.206,-.219)
  g.stow('hawser',[1.911,.179,.03],.73,.468)
  const spar=(u:number):V=>[-2.609+5.33*u,.894+1.371*u,-.128-.069*u]
  g.line(spar(-.032),spar(1.034),.052,ash,wood,10)
  // Both guys leave the bare end of the spar beyond the last fold.
  const [x,y,z]=spar(.896)
  g.line(spar(.917),spar(.934),.061,tar,rope,10)
  for(const side of [-1,1]){
    g.line([x,.487,side*.565],[x,y+.194,z-.082*side],.037,0x91613b,wood,7)
    g.line(spar(.926),[1.255,.49,side*.861],.011,hemp)
    g.line([-2.461,.544,.289*side],spar(.022),.017,tar)
  }
  const ties=[0,.26,.64,1]
  const cloth=(u:number,v:number,binding=0):V=>{
    const [x,y,z]=spar(.018+.854*u)
    const a=2*PI*v
    const i=u<ties[1]?0:u<ties[2]?1:2
    const slack=sin(PI*(u-ties[i])/(ties[i+1]-ties[i]))
    const length=.128+(.054+.287*u)*slack+.047*u
    const crinkle=(.31+.69*slack)*(.018*sin(9*a+6*u)+.03*sin(5*a-4*u)+.024*sin(31*u+3*a))
    const width=.091+.088*slack+crinkle
    return [x-.081*sin(a)*slack,y+.109+(cos(a)-1)*length+crinkle+cos(a)*binding,z+(width+binding)*sin(a)+.082*slack]
  }
  g.panel(50,26,0xe6d4b5,sail,4.552,1.738,cloth)
  for(const u of ties){
    g.panel(1,26,0x795335,rope,.043,.865,(t,v)=>cloth(u+(t-.5)*.009,v,.012))
    const [x,y,z]=cloth(u,.5)
    g.line([x,y,z],[x+.017,y-.057,z+.023],.025,0x866343)
    g.line([x+.017,y-.057,z+.023],[x+.028,y-.153,z+.053],.012,hemp)
  }
}

function furled(g:Gear){
  stripe(g)
  g.stow('washTub',[1.934,.131,.047],.957,-.19)
  g.stow('hawser',[.01,.361,.013],.632,.096)
  const bundle=(u:number,v:number,binding=0):V=>{
    const y=.983+3.606*u,t=2*PI*v
    const radius=.131+.063*(1-u)+.048*sin(PI*4*u)**2+.017*cos(8*t+3*u)+binding
    return [1.367-.047*y+cos(t)*radius,y,.013+sin(t)*radius]
  }
  g.panel(24,18,0xb5764e,sail,3.606,.928,bundle)
  for(let i=0;i<=4;i++)g.panel(1,18,hemp,rope,.045,1.08,(u,v)=>bundle(i/4+(u-.5)*.012,v,.008))
}

function hatch(g:Gear){
  for(const side of [-1,1]){
    const x=side*.662
    g.panel(1,10,0x9f7753,paint,.071,.832,(u,v)=>[x+side*(.04+u*.071+.004*sin(26*v)),.242,v*.832-.416])
    g.panel(1,1,0xd4ac76,paint,1.692,.089,(u,v)=>[(u-.5)*1.692,.045+.089*v,side*.548])
  }
}

function dip(g:Gear){
  hatch(g)
  g.stow('dipnet',[-.562,.26,.192],1.548,.281,-PI/2,PI/2)
  // Damp flax doubled over the narrow board at the near edge.
  const rag=(u:number,v:number):V=>{
    const fold=sin(u*19+.87*v)+.43*sin(35*u-2.7*v)
    const hang=Math.max(0,v-.38)
    return [.003+.344*u+.068*v,.253+.008*fold-.355*hang,.331+Math.min(v,.38)*.625+hang*.031*fold]
  }
  for(const [start,end,colour] of [[0,.78,flax],[.78,.845,0x3d5362],[.845,.903,flax],[.903,.939,0x3d5362],[.939,1,flax]]){
    g.panel(17,start===0?8:1,colour,sail,.344,end-start,(u,v)=>rag(u,start+v*(end-start)))
  }
}

function basket(g:Gear){
  hatch(g)
  catchBasket(g,[-.043,.267,-.048],1.18,.214)
}

function coil(g:Gear){
  hatch(g)
  g.stow('hawser',[.029,.263,-.072],.691,-.247)
}

// The market kit finishes loading after the berths have been assigned.
// Make each load once on approach. Only the sails show across the canal.
function outfit(range:number,stow:(g:Gear)=>void){
  return {range,build(){
    const gear=new Gear()
    stow(gear)
    return gear.finish()
  }}
}

export const strandBoats={
  struck:outfit(92,struck),furled:outfit(92,furled),nets:outfit(49,nets),
  dip:outfit(24,dip),basket:outfit(24,basket),rope:outfit(24,coil)
}
export type Outfit=keyof typeof strandBoats
