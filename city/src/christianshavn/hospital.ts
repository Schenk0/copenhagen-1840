import {along,dist,type Frame} from '../geometry'
import {arch,archFace,sides,shifted,type Work} from '../mason'
import {rod,course,raised} from '../moulding'
import {front,buildWing,type Exterior,type YardWork} from '../wing'
import {mansard} from '../mansard'
import {hospital,sickWing,porter,backHouse,gallery,type Range} from './site'

const ash=0xb6aea1,stone=0xd4c9b5,lead=0x5d5a55
const bays=19
function mainWing(work:YardWork,r:Range,red:boolean){
  const n=red?4683:4153
  const {w,p,face:f}=r
  const h=red?8.943:9.487
  const face:Exterior={family:red?'red':'render',colour:red?0xa2583f:0xe9c687,bays,
    rows:[[2.226,4.413],[5.901,8.327]],cellar:true,cap:stone,sash:0xe0dcd2,
    wood:0x435047,door:red?[4,14]:undefined}
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4]
    const profile=i===0?face:{...face,bays:i===2?bays:4,door:i===2?[2,9,16]:undefined}
    front(work,along(a,b),dist(a,b),h,profile,n+i*143)
  }
  const span=w/bays
  const attic=[1,3,4,5,6,7,11,12,13,14,15,17].map(i=>span*(i+.5))
  const plain=[1,3,5,7,9,11,13,15,17].map(i=>span*(i+.5))
  const {body,trim}=work
  mansard(body,trim,[p[1],p[2],p[3],p[0]],h,red?5.466:5.93,red?0x9a4935:lead,
    [[],plain,[],red?plain:attic],[.064,.31,.581,.852,.96],false)
  for(const i of [0,1,2,3,6,8,11,13,16,17,18,19]){
    const x=i===0?.437:i===19?w-.437:span*i
    if(red&&i%3)continue
    body.stone.box(red?0xb38060:ash,f,x,h*.53,.107,.678,h*.94,.232)
    trim.stone.box(ash,f,x,.447,.174,.824,.894,.415)
    trim.stone.box(stone,f,x,1.361,.153,.751,.12,.366)
    course(trim.stone,stone,f,x-.455,x+.455,h-.693,[[0,.087],[.041,.234],[.126,.285],[.217,.294],[.234,.373],[.345,.381],[.388,.113]])
  }
  if(!red)trophy(work,f,w,h,span*1.52)
}

// Segmental fronton with a relief of crossed naval trophies. Return
// the metal hood into the mansard, including the cheeks above the eaves.
function trophy({body,trim}:YardWork,f:Frame,w:number,h:number,r:number){
  const x=w/2,v=h+.041
  const rim=archFace(f,x,v,r,3.151),centre=f.pos(x,h,.286)
  for(let i=0;i<36;i++){
    const a=i/36*Math.PI,b=(i+1)/36*Math.PI
    body.stone.tri(stone,centre,rim(a,.029,.286),rim(b,.029,.286))
    body.get('sheet').quad(lead,rim(a,.422,.727),rim(b,.422,.727),rim(b,.422,-2.36),rim(a,.422,-2.36))
  }
  arch(body.stone,ash,rim,0,.303,.056,.442,23)
  arch(trim.stone,stone,rim,.294,.141,.184,.491,23,1)
  for(const s of sides){
    for(let i=0;i<4;i++){
      const end=x+s*(1.576+.322*i)
      const y=v+2.262-.294*i
      rod(trim.stone,0xc3b5a2,f.pos(x-s*.346,v+.226,.36),f.pos(end,y,.36),i===3?.16:.056,8)
      if(i===3)continue
      trim.stone.tri(ash,f.pos(end,y,.378),f.pos(end+s*.692,y-.223,.391),f.pos(end-s*.563,y-.786,.339))
    }
    for(let i=0;i<6;i++)rod(trim.stone,ash,
      f.pos(x+s*(i*.46+.573),v+.366,.312),f.pos(x+s*(i*.46+.921),v+.621+.099*i,.366),.086)
  }
  const shield=archFace(f,x,v+1.251,.644,.732)
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10
    trim.stone.tri(0xdacdb9,shield(a,0,.435),shield(a+Math.PI/10,0,.435),f.pos(x,v+1.251,.86))
  }
  rod(trim.stone,0xc0ad95,f.pos(x,v+1.957,.39),f.pos(x,v+2.547,.39),.104)
  for(const s of sides)rod(trim.stone,ash,f.pos(x,v+1.965,.398),f.pos(x+s*.551,v+2.301,.413),.153)
}

// Two coach gates on the quay. The first is open to the courtyard.
function entry(b:Work,f:Frame,x:number,span:number,closed=false){
  const taupe=0xb5a58b
  const top=3.588,rise=1.637
  const inner=span*.5-.655
  for(const s of sides){
    const u=x+s*(inner+.335)
    b.get('straw').box(0xdcbc86,f,u,3.059,-.236,.703,6.118,.886)
    for(let j=0;j<7;j++)raised(b.stone,taupe,f,u,j*.513+.259,.259,.772,.506,.173,.035)
    b.stone.box(stone,f,u,top,.017,.821,.218,.992)
  }
  const at=archFace(f,x,top,inner,rise)
  arch(b.stone,taupe,at,0,.462,-.671,.995,13)
  for(let i=0;i<20;i++){
    const a=i*Math.PI/20,d=a+Math.PI/20
    const l=at(a,.419,.107),r=at(d,.419,.107)
    b.get('render').quad(0xcda875,l,r,[r[0],6.114,r[2]],[l[0],6.114,l[2]])
    if(closed)b.wood.tri(0x454738,at(a,0,-.214),at(d,0,-.214),f.pos(x,top,-.214))
  }
  b.stone.box(ash,f,x,6.134,-.318,span+.214,.275,1.323)
  b.roof.box(0x824035,f,x,6.347,-.293,span+.428,.163,1.447)
  if(closed)b.wood.box(0x423e32,f,x,top*.5,-.233,inner*2,top,.102)
}

export function infirmary(w:YardWork){
  mainWing(w,hospital,false)
  mainWing(w,sickWing,true)
  const port:Exterior={family:'render',colour:0xe4cda2,sash:0xc2ceb7,wood:0x46534a,
    rows:[[1.263,3.363]],bays:5,door:[2],cap:stone}
  buildWing(w,porter,{front:port,back:port,roof:{high:4.052,rise:3.072,tile:0xa65337,stacks:[.41]}},6672)
  const g={...port,colour:0xddbf95,bays:13,door:[2,8],shutter:[1,6,7,10]}
  buildWing(w,backHouse,{front:g,back:g,roof:{high:4.38,rise:4.85,tile:0xb35843,stacks:[.237,.727],dormers:[4.55,14.18,26.37]}},6118)
  const walk={...g,bays:22,door:[2,12,20]}
  buildWing(w,gallery,{front:walk,back:walk,roof:{high:4.061,rise:2.842,tile:0xa44732,stacks:[.128,.53,.88]}},6544)
  const f=hospital.face
  entry(w.body,shifted(f,0,-.097),-3.817,7.743)
  entry(w.body,f,hospital.w+3.685,7.369,true)
}
