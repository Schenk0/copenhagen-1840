import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {dado,panel} from '../joinery'
import {arch,archFace,shifted,sides,type Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {beam,ring} from '../timbers'
import {ceiling,counter,depth,entry,f,floor,pt,shelves,thickness as d,w} from './plan'
import {washstand} from './roomDetails'

const green=0x375850,field=0x688577,shade=0x283d37,oak=0xab713f,walnut=0x664127
const iron=0x453934,brass=0xc99652,lime=0xf7dfb4
const back=shifted(f,0,-depth),left=along(pt(d,0),pt(d,-depth))
const right=along(pt(w-d,-depth),pt(w-d,0))

// The shop is documented. The fittings and this shut inner door are staged.
// Take the brick arch through the whole depth of the recess.
function innerDoor(b:Work){
  const {wood,iron:metal}=b
  const plaster=b.get('whitewash'),brick=b.get('red')
  const x=2.4,half=.535,spring=floor+1.635,rise=.282
  const arc=archFace(back,x,spring,half,rise)
  const {pos:p}=back
  for(const s of sides){
    const l=s<0?0:x+half,r=s<0?x-half:w
    plaster.box(lime,back,(l+r)/2,(ceiling+floor)/2,-d/2,r-l,ceiling-floor,d)
    brick.box(0xd6a579,back,x+s*(half+.068),(floor+spring)/2,-.048,.136,spring-floor,.186)
    wood.box(walnut,back,x+s*(half-.019),(floor+spring)/2,-.115,.046,spring-floor,.086)
  }
  // The face bricks turn with the arch. A recessed bed of mortar closes
  // the fine gaps between them all the way round the reveal.
  arch(b.stone,0xb09376,arc,0,.136,-.15,.189,13,1)
  const fired=[0xa4583c,0x964a34,0xb36a48,0x9f543b,0x8e472f]
  for(let i=0;i<21;i++){
    const a=(i+.043)*Math.PI/21,z=(i+.957)*Math.PI/21
    const c=fired[i%5],n=.047+.002*Math.sin(i*9.13)
    b.stone.quad(c,arc(a,0,n),arc(z,0,n),arc(z,.136,n),arc(a,.136,n))
    b.stone.quad(c,arc(a,0,n),arc(a,-.003,-.129),arc(z,-.003,-.129),arc(z,0,n))
  }
  b.stone.box(0xb19478,back,x,floor-.031,-.084,2*half,.062,.168)
  wood.box(0x28231e,back,x,(floor+ceiling)/2,-.184,2*half,ceiling-floor,.037)
  const count=9,step=half*2/count
  const head=(u:number)=>spring+rise*Math.sqrt(Math.max(0,1-((u-x)/half)**2))
  for(let i=0;i<count;i++){
    const u=x-half+i*step,l=u+.002,r=u+step-.002
    wood.quad(i%3?green:0x416357,p(l,floor,-.131),p(l,head(l),-.131),p(r,head(r),-.131),p(r,floor,-.131))
    // Close the spandrels above the planks with limewashed brick.
    const a=arc(i*Math.PI/count,.038,0),z=arc((i+1)*Math.PI/count,.038,0)
    plaster.quad(lime,a,[a[0],ceiling,a[2]],[z[0],ceiling,z[2]],z)
  }
  for(const h of [.292,1.399]){
    const y=floor+h
    metal.box(iron,back,x-.288,y,-.113,.49,.063,.029)
    metal.box(iron,back,x-.489,y,-.083,.062,.141,.032)
    for(const a of [.086,.24,.397])metal.box(0x9a784f,back,x-a,y,-.096,.021,.022,.011)
  }
  const u=x+.375,y=floor+.903
  metal.box(iron,back,u,y,-.103,.094,.192,.057)
  rod(metal,brass,p(u,y,-.087),p(u,y,-.017),.017)
  ring(metal,brass,back,u,y-.055,-.014,.055,.009)
}

function shell(b:Work){
  const {wood}=b,plaster=b.get('whitewash'),brick=b.get('red')
  const t=entry.throat,length=depth-t,n=-(depth+t)/2
  for(const x of [d/2,w-d/2])plaster.box(lime,f,x,(floor+ceiling)/2,n,d,ceiling-floor,length)
  plaster.box(0xffefd0,f,w/2,ceiling+.053,n,w,.106,length)
  // Lay a border of worn flags against the foot of the walls.
  const pad=.181,p=f.pos
  brick.quad(0xe4ac81,p(d+pad,floor,-depth+pad),p(w-d-pad,floor,-depth+pad),
    p(w-d-pad,floor,-t-pad),p(d+pad,floor,-t-pad))
  for(const s of sides){
    const x=w/2+s*(w/2-d-pad/2)
    b.stone.box(0xb19478,f,x,floor-.031,n,pad,.062,length)
    b.stone.box(0xc0a482,f,w/2,floor-.031,n+s*(length-pad)/2,w-2*(d+pad),.062,pad)
  }
  innerDoor(b)
  // The door from the street opens into the unpanelled first bay.
  for(const [a,z] of [[1.625,2.673],[5.379,depth]])dado(b,b,left,a,z,floor,.811,field,false)
  for(const [a,z] of [[d,1.728],[3.072,w-d]]){
    dado(b,b,back,a,z,floor,.811,field,false)
    const count=Math.round((z-a)/.19),pitch=(z-a)/count
    const plank=(u:number,v:number)=>back.pos(u,floor+v,.026)
    for(let i=1;i<count;i++){
      const u=a+i*pitch
      wood.quad(0x466459,plank(u-.004,.151),plank(u-.004,.757),plank(u,.757),plank(u,.151))
      wood.quad(0x8b9b80,plank(u,.151),plank(u,.757),plank(u+.004,.757),plank(u+.004,.151))
    }
  }
  for(const [a,z] of [[0,depth+shelves.a],[depth+shelves.b,length]])dado(b,b,right,a,z,floor,.811,field,false)
  // A shallow first joist clears the swinging door. At the opposite
  // wall, house the ends behind the cornice of the high shelves.
  wood.box(walnut,f,d+.039,ceiling-.064,-(depth+1.625)/2,.126,.128,depth-1.625)
  for(let i=0;i<6;i++){
    const v=-.841-i*1.084,h=i?.163:.073
    beam(wood,i%2?0x926443:0x855536,p(d,ceiling-h/2,v),p(shelves.l,ceiling-h/2,v),.172,h)
    beam(wood,oak,p(shelves.l,ceiling-.049,v),p(w-d,ceiling-.049,v),.172,.099)
  }
}

// All three visible sides have framed panels. The oak edge is rounded
// back into the case to leave the full top free for the scale and stock.
function counterCase({wood,iron:metal}:Work){
  const {l,r,a,b,top}=counter,span=b-a,width=r-l
  const u=(l+r)/2,n=(a+b)/2
  const face=along(pt(l,a),pt(l,b)),inside=along(pt(r,b),pt(r,a))
  wood.box(shade,f,u-.012,floor+.46,n,width-.185,.71,span-.161)
  wood.box(walnut,f,u-.047,floor+.074,n,width-.183,.148,span-.09)
  for(let i=0;i<3;i++){
    const x=l+(i+.5)*width/3
    beam(wood,[0xcf9557,0xd4a164,0xc38d54][i],f.pos(x,top-.026,a),f.pos(x,top-.026,b),width/3-.001,.052,.005)
  }
  const panels=(frame:Frame,width:number,count:number)=>{
    const step=(width-.125)/count
    for(let i=0;i<count;i++){
      const x=.0625+(i+.5)*step
      panel(wood,frame,x,floor+.439,-.087,step-.017,.55,green,field)
    }
    const l=.052,r=width-l
    course(wood,green,frame,l,r,floor,[
      [.055,-.089],[.055,-.029],[.137,-.029],[.151,-.016],[.169,-.016],[.173,-.084]
    ])
    course(wood,green,frame,l,r,top,[
      [-.17,-.094],[-.145,-.038],[-.125,-.036],[-.118,-.026],[-.072,-.026],[-.062,-.01],[-.051,-.01]
    ])
    wood.box(0xc19a58,frame,width/2,top-.081,-.023,r-l,.011,.013)
  }
  panels(face,span,5)
  panels(shifted(f,l,b),width,1)
  panels(along(pt(r,a),pt(l,a)),width,1)
  for(const x of [l+.067,r-.068])for(const v of [a+.069,b-.069]){
    wood.box(green,f,x,floor+.474,v,.074,.681,.083)
  }
  // The keeper's drawers and cupboard doors stop short of her apron.
  const step=(span-.238)/6
  for(let i=0;i<6;i++){
    const x=.119+(i+.5)*step
    raised(wood,green,inside,x,top-.155,-.112,step-.009,.178,.044,.009)
    raised(wood,0x597369,inside,x,floor+.374,-.109,step-.014,.427,.036,.014)
    metal.box(brass,inside,x,top-.154,-.062,.137,.037,.019)
    rod(metal,walnut,inside.pos(x-.059,top-.154,-.049),inside.pos(x+.059,top-.154,-.049),.011)
  }
}

function shelving({wood,iron:metal}:Work){
  const {l,r,a,b,boards}=shelves
  const front=along(pt(r,a),pt(r,b)),length=b-a,depth=r-l
  const y=ceiling-floor
  // The dry joints open in a shallow V. A dark ground keeps the lime
  // behind them from showing white between the boards.
  wood.box(walnut,front,length/2,(ceiling+floor)/2,.002,length,y,.004)
  const step=length/21
  for(let i=0;i<21;i++){
    const u=(i+.5)*step
    beam(wood,[0xd3c494,0xc0b48d,0xcbbb93,0xb8a887][i%4],front.pos(u,floor,.015),
      front.pos(u,ceiling,.015),.024,step-.002,.004,front)
  }
  for(const u of [.024,length-.024]){
    wood.box(green,front,u,(ceiling+floor)/2,depth/2,.048,y,depth)
    wood.box(field,front,u,(ceiling+floor)/2,depth-.011,.021,y,.025)
  }
  wood.box(shade,front,length/2,floor+.085,depth/2,length-.094,.17,depth-.071)
  for(const level of boards){
    const top=floor+level
    wood.box(green,front,length/2,top-.0235,depth/2,length-.096,.047,depth)
    course(wood,oak,front,.048,length-.048,top,[
      [-.037,depth-.001],[-.031,depth+.005],[-.014,depth+.005],[-.008,depth+.001]
    ])
    course(wood,0xe3b66b,front,.048,length-.048,top,[[-.008,depth+.001],[-.003,depth]])
  }
  // Two narrow stiles support the loaded shelves from the front edge.
  // They stop under the top board so its full width stays open.
  const high=boards[3]
  for(const x of [-4.144-a,-2.316-a]){
    beam(wood,green,front.pos(x,floor,depth+.021),front.pos(x,floor+high,depth+.021),.042,.05,.006,front)
    for(const level of boards){
      metal.box(brass,front,x,floor+level-.023,depth+.042,.016,.016,.007)
    }
  }
  wood.box(green,front,length/2,ceiling-.053,depth-.032,length,.106,.064)
  course(wood,field,front,.014,length-.014,ceiling,[
    [-.117,depth-.056],[-.117,depth+.005],[-.094,depth+.015],[-.051,depth+.015],[-.024,depth+.031],[0,depth+.031]
  ])
}

export function cellarRoom(group:Group,b:Work){
  shell(b)
  counterCase(b)
  shelving(b)
  washstand(group,b)
}
