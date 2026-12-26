import * as T from 'three'
import {Batch,along,type Frame,type P,random} from '../geometry'
import {rod} from '../moulding'
import {sides,wall,Work} from '../mason'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {texture} from '../surfaces'
import thatch from '../../assets/defence/thatch.webp'
import reed from '../../assets/defence/thatch-n.webp'
import {marketCart} from '../farm'
import {barrow} from '../carts'
import {resident} from '../crowd'
import {stand} from '../placement'
import {type Farm,properties,strips,point,estate} from './lots'

const straw=new T.MeshStandardMaterial({map:texture(thatch,true),normalMap:texture(reed),
  side:T.DoubleSide,roughness:.962,vertexColors:true,normalScale:new T.Vector2(.831,.831)})
straw.userData.outdoors=true
const plaster=[0xead6a9,0xc3ac78,0xe3ce9c,0xcfac68,0xe3d6c3,0xe6d6b2,0xe1b875]
const doors=[0x36554a,0x6f3c2a,0x465964,0x795332,0x543329,0x395244,0x874934]
const tar=0x463526,birch=0x7d6548,ash=0x897456

// Shelters for the sheds and bleaching yards have a lower reed skirt
// and a comb held against the wind by pairs of crossed oak poles.
function shed({body,trim}:YardWork,roof:Batch,{f,w,d,tone,kind}:Farm){
  const high=kind==='barn'?3.071:2.477
  const peak=high+d*.389,h=w*.5,b=d*.5
  const wood=[0x694633,0x69553b,0x684d37,0x8c4f34][tone%4]
  const plastered=tone%4===0
  for(const s of sides){
    const g=along(f.point(-s*h,s*b),f.point(s*h,s*b))
    if(plastered)wall(body.get('render'),0xd6c6a9,g,0,w,-.029,high)
    else body.wood.box(wood,g,h,high/2,0,w,high,.27)
    for(const y of [.23,high-.134])body.wood.box(tar,g,h,y,.154,w+.204,.214,.121)
    const bays=Math.round(w/2.39),step=w/bays
    for(let i=0;i<=bays;i++){
      const x=step*i
      body.wood.box(tar,g,x,high/2,.157,.182,high,.182)
      if(!plastered)for(let k=1;k<11&&i<bays;k++)
        trim.wood.box(birch,g,x+k*step/11,high/2,.132,.029,high-.27,.047)
      if(i===bays)continue
      if(i===1||i===bays-1)rod(trim.wood,tar,g.pos(x,.25,.203),g.pos(x+step-.11,high-.112,.203),.078,5)
    }
    const half=s<0?.816:Math.min(1.47,w*.135)
    const head=high-.271
    body.wood.box(0x2d241d,g,h,head*.5,.252,2*half+.093,head,.135)
    for(let k=0;k<16;k++){
      const x=h-half+(k+.5)*half/8
      trim.wood.box(k%3?wood:0x684735,g,x,head*.5,.316,half/8-.012,head,.051)
    }
    for(const sign of sides){
      const x=h+sign*half*.509
      for(const y of [.39,head-.38]){
        trim.wood.box(0x54402e,g,x,y,.361,half-.053,.158,.083)
        trim.iron.box(0x463d31,g,x+sign*.324*half,y,.402,half*.556,.062,.032)
      }
      rod(trim.wood,wood,g.pos(h+sign*.162,.41,.38),g.pos(h+sign*(half-.138),head-.37,.38),.082,5)
    }
    const end=along(f.point(s*h,s*b),f.point(s*h,-s*b))
    body.wood.box(wood,end,b,high*.5,0,d,high,.213)
    body.wood.tri(wood,end.pos(0,high,0),end.pos(b,peak,0),end.pos(d,high,0),[0,0],[1,.8],[2,0])
    body.wood.box(tar,end,b,high,.127,d,.183,.182)
    for(let k=1;k<11;k++){
      const x=d*k/11,top=high+(peak-high)*(1-Math.abs(x/b-1))
      trim.wood.box(birch,end,x,top*.5,.107,.041,top,.048)
    }
    body.wood.box(0x37291b,end,b,high*.637,.16,1.016,.724,.092)
    for(const y of [high*.637-.402,high*.637+.398])trim.wood.box(ash,end,b,y,.24,1.341,.095,.15)
    for(let k=-2;k<=2;k++)trim.wood.box(tar,end,b+k*.231,high*.637,.22,.036,.735,.06)
    const eave=(x:number,y:number)=>f.pos(x,y,(b+.546)*s)
    const ridge=(x:number)=>f.pos(x,peak+.19,0)
    const length=h+.431
    const a=eave(-length,high-.217),b0=eave(length,high-.217),c=ridge(length),e=ridge(-length)
    const u=w/2.163,v=d/3.3
    roof.tri(0xc9b982,a,e,c,[0,0],[0,v],[u,v])
    roof.tri(0xceb987,a,c,b0,[0,0],[u,v],[u,0])
    rod(body.wood,0x746044,a,b0,.182,7)
    for(let k=0;k<w;k++){
      const x=k-h+.47
      rod(trim.wood,birch,f.pos(x,peak-.496,1.083*s),f.pos(x,peak+.641,-.389*s),.051,5)
    }
  }
  rod(body.wood,0x89714a,f.pos(-h-.395,peak+.187,0),f.pos(h+.395,peak+.187,0),.226,9)
}
function house(work:YardWork,h:Farm){
  const {w,d,kind,tone,f}=h
  const inn=kind==='inn',small=kind==='lodge'
  const colour=plaster[tone%plaster.length]
  const ink=doors[tone%doors.length]
  const bays=Math.round(w/2.2)
  const rows:Exterior['rows']=inn?[[.733,2.642],[3.489,5.156]]:[[.724,small?2.395:2.276]]
  const front:Exterior={family:'render',colour,wood:ink,sash:tone%3?0xddcfab:ink,
    rows,bays,door:[Math.floor(bays*.5)],shutter:small?[0,bays-1]:[0,1,bays-1]}
  const high=inn?5.828:small?3.114:2.89
  buildWing(work,h,{front,back:{...front,door:[1]},end:{...front,bays:2,door:[],shutter:[1]},
    otherEnd:{...front,bays:2,door:[],shutter:[0]},roof:{high,rise:d*.411,
      stacks:inn?[.163,.797]:[.294],tile:[0xaa5834,0x9a4930,0x8a472f,0x694838][tone%4],
      dormers:inn?[.321,.652]:small?[.45]:[],hip:small?.362:.194}},1846+tone*73)
  if(inn||tone%4===1)return
  for(const s of sides){
    const side=along(f.point(-s*w/2,s*d/2),f.point(s*w/2,s*d/2))
    for(const y of [.371,high-.249])
      work.body.wood.box(tar,side,w/2,y,.037,w+.141,.127,.135)
    for(let j=0;j<=bays;j++){
      const x=w*j/bays
      work.body.wood.box(tar,side,x,(high+.173)/2,.045,.112,high-.433,.12)
    }
  }
}
export function hamlet(parent:T.Group,name:string,houses:Farm[],at:P){
  const body=new Work(),trim=new Work(),roof=new Batch()
  for(const h of houses){
    if(h.kind==='barn'||h.kind==='store')shed({body,trim},roof,h)
    else house({body,trim},h)
  }
  roof.mesh(body.group,straw)
  body.finish(parent,name,at,641)
  trim.finish(parent,name+' · tømmer',at,123)
}

function workyard(f:Frame,id:number){
  const seed=random(9261+id),put=stand(f)
  for(const [x,n] of [[-5,4],[-6.74,2.32]]){
    put(id%2?'case':'sack',x,n,.9*seed(),1.1)
    put('tub',x-.72,n+.272,.19*seed(),.95)
  }
  put('cask',-7.81,5.132,.134)
  put('basket',-4.183,3.719,.83)
  const person=(x:number,n:number,a:number,k:number)=>{
    resident(f.point(x,n),Math.atan2(f.dx,f.dz)+a,k,k===11?'stoop':'talk')
  }
  person(-3.096,4.173,2.964,11)
  person(-1.27,5.47,.043,9)
  person(-.42,5.53,3.618,4)
}

export function farms(parent:T.Group){
  for(const {id,name,frame,farms} of properties){
    hamlet(parent,name,farms,[frame.x,frame.z])
    if([5,12,16,17,18].includes(id))workyard(id===12?along(frame.point(0,7.636),frame.point(1,7.636)):frame,id)
  }
  for(let i=0;i<strips.length;i+=3){
    const lot=strips.slice(i,i+3)
    hamlet(parent,'Blegdamsvei',lot.flatMap(s=>s.buildings),point(lot[1].u,152))
  }
  for(const [id,x,n,a] of [[16,6.461,6.913,.318],[18,7.044,-1.524,.029],[12,10,7.5,-.14]]){
    const f=estate(id)
    marketCart(f.point(x,n),Math.atan2(f.dz,f.dx)+a,id%4,id%3?'greens':'wicker')
  }
  for(const id of [5,7,13,16,17,18]){
    const f=estate(id),p=id===12?f.point(16,6):f.point(6,-6)
    barrow(p,Math.atan2(f.dz,f.dx)+.476,id%2?'cloth':'food')
  }
}
