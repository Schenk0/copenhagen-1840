import {along,dist,type Frame,type P} from '../geometry'
import {mansard} from '../mansard'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {morning} from '../nyhavn/academy/casements'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam} from '../timbers'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {basement,entrance} from './stairs'
import {bay,front,length,parcel} from './plan'

const sand=0xd4a978,chalk=0xefe1c3,stone=0xd5c4a0,joinery=0xf0e5cd,green=0x405e4d
const eave=10.677,plinth=1.472,belt=4.633,attic=eave+2.736,oak=0x764633
const rows=[[2.24,1.869],[5.386,1.712],[8.156,1.648]]
const line:P[]=[[-.091,-.045],[-.089,.046],[-.019,.113],[.012,.179],[.089,.179],[.093,-.035]]

function corner({body}:YardWork,f:Frame,x:number){
  const high=eave-.303
  body.stone.box(0xe4c89e,f,x,(high+plinth)*.5,.04,.642,high-plinth,.141)
  for(const [a,b] of [[plinth,.237],[high-.236,.136],[high,.271]]){
    body.stone.box(stone,f,x,a+b*.5,.073,.787,b,.202)
    course(body.stone,chalk,f,x-.41,x+.41,a+b,line)
  }
}

function consoleBlock({body,trim}:YardWork,f:Frame,x:number,y:number){
  body.stone.box(stone,f,x,y-.176,.061,.161,.309,.173)
  for(const d of [-.045,0,.045]){
    trim.stone.box(0x9b7c55,f,x+d,y-.179,.149,.019,.204,.014)
  }
  trim.stone.box(chalk,f,x,y-.321,.082,.198,.051,.157)
}

function face(work:YardWork,f:Frame,w:number,first:number,count:number,project=false){
  const {body,trim}=work,side=first<0
  const holes:Hole[]=[]
  for(let i=0;i<count;i++){
    const index=i+first
    const x=side?w*.5+(i-1.5)*2.179:bay(index)-(project?(length-w)*.5:first?length-w:0)
    const door=!side&&(index===3||index===7)
    if(!door)holes.push(basement(work,f,x,!side&&[2,5,8].includes(index)))
    for(const [level,[y,h]] of rows.entries()){
      if(door&&!level){
        holes.push(entrance(work,f,x))
        continue
      }
      const o={x,y,h,w:1.168},id=1912+(side?41:0)+index*3+level
      holes.push(o)
      if(!project&&((level===1&&i===2)||(level===0&&i===1&&!side))){
        recess(body.stone,f,o,0xb7a07d,.223)
        morning(work,f,o,id,joinery)
        body.stone.box(stone,f,x,y-.059,0,o.w+.186,.134,.388)
      }else{
        sash(body,trim,f,{x,y,h,id,width:o.w,frame:joinery,trim:project?chalk:undefined})
      }
      if(project&&level)for(const s of sides)consoleBlock(work,f,x+s*.599,y-.141)
    }
  }
  pierced(body.stone,f,w,0x645e55,plinth,holes)
  pierced(body.get('render'),f,w,sand,project?eave-.059:eave,holes,plinth)
  let a=0
  for(const o of holes){
    if(o.y>=plinth||o.y+o.h<=plinth)continue
    course(body.wood,0x44392b,f,a,o.x-o.w*.5,plinth,line)
    a=o.x+o.w*.5
  }
  course(body.wood,0x44392b,f,a,w,plinth,line)
  course(body.wood,0x795742,f,0,w,belt,line)
  if(!project)cornice(body,f,w,eave,chalk)
  else{
    course(body.stone,chalk,f,0,w,eave,[[-.209,0],[-.156,.204],[.107,.203],[.134,.361],[.225,.369],[.242,-.023]])
    for(let i=0;i<=3;i++)consoleBlock(work,f,w*.5+2.12*(i-1.5),eave-.138)
    for(let i=0;i<46;i++)trim.stone.box(stone,f,(i+.5)*w/46,eave-.024,.209,.035,.191,.013)
  }
}

// The balcony atop the centre had already given way to a shallow hip by
// 1804. Repeat the three-light dormer in timber on the yard side.
function crown(work:YardWork,f:Frame,street:boolean){
  const {body,trim}=work,w=6.688,base=eave-.059
  const p=f.pos
  const holes=[-1,0,1].map(s=>({x:w*.5+s*2.12,y:eave+.937,h:1.318,w:1.054}))
  pierced(body.get('render'),f,w,street?sand:0xd19a78,attic,holes,base)
  for(const [i,o] of holes.entries()){
    sash(body,trim,f,{...o,width:o.w,id:2180+i,frame:street?joinery:green,small:false})
    if(!street)continue
    raised(body.stone,stone,f,o.x,eave+.515,.001,1.651,.486,.074,.021)
    for(let j=-7;j<=7;j++)trim.stone.box(0xb09976,f,o.x+j*.098,eave+.515,.076,.029,.371,.008)
  }
  for(const x of [0,w]){
    body.get('render').quad(sand,p(x,base,0),p(x,attic,0),p(x,attic,-2.14),p(x,base,-2.14))
    if(street)body.get('render').quad(sand,p(x,0,0),p(x,base,0),p(x,base,-.19),p(x,0,-.19))
  }
  if(!street)for(let i=0;i<=3;i++)body.wood.box(oak,f,w*i/3,(attic+base)*.5,.024,.142,attic-base,.104)
  cornice(body,f,w,attic,chalk)
  const l=p(-.263,attic,.299),r=p(w+.263,attic,.299)
  const tip=p(w*.5,attic+1.473,-2.865)
  body.roof.tri(0xaf583b,l,tip,r,[0,0],[1.726,1.741],[3.451,0])
  for(const a of [l,r]){
    rod(body.wood,0x9f4f37,a,tip,.069,7)
    body.roof.tri(0x9d5032,a,tip,[a[0]-f.dz*3.493,attic,a[2]+f.dx*3.493],[0,0],[1.84,1.79],[0,1.79])
  }
}

function timbered(work:YardWork,f:Frame,w:number,back:boolean){
  const {body}=work,n=back?11:4
  const step=w/n,holes:Hole[]=[]
  for(let i=0;i<n;i++)for(const [level,[y,h]] of rows.entries()){
    const x=step*(i+.5)
    if(back&&x>w-10.86&&level<2)continue
    const o={x,y,h,w:1.153},p=f.pos
    holes.push(o)
    recess(body.wood,f,o,oak,.126)
    glass(body.panes,green,311+i+level*15,p(x-o.w*.5,y,-.101),p(x-o.w*.5,y+h,-.101),
      p(x+o.w*.5,y+h,-.101),p(x+o.w*.5,y,-.101),level? -1:mezzanine,true)
    body.wood.box(green,f,x,y-.032,-.009,1.311,.088,.294)
  }
  pierced(body.get('render'),f,w,0xd39878,eave,holes)
  for(let i=0;i<=n;i++)body.wood.box(oak,f,i*step,eave*.5,.015,.129,eave,.121)
  for(const y of [.137,1.441,2.127,4.217,4.672,5.307,7.175,7.684,8.038,9.918,eave-.13])
    body.wood.box(oak,f,w*.5,y,.023,w,.129,.117)
  for(const x of [0,w-step])for(const y of [1.507,4.741,7.756]){
    beam(body.wood,oak,f.pos(x+.068,y,.019),f.pos(x+.464,y+2.384,.019),.109,.117,.006)
  }
  cornice(body,f,w,eave,chalk)
}

export function house(work:YardWork){
  const {body,trim}=work,{a,j,k,d}=parcel
  const side=along(d,a),rear=along(k,d),span=dist(k,d),deep=dist(d,a)
  const half=3.344,end=length*.5-half
  const centre=shifted(front,end,.174)
  // Allow for the outsize corner piers. The doors in bays 4 and 8
  // immediately adjoin the three projecting bays.
  for(const i of [0,7]){
    const f=shifted(front,i?length-end:0,0)
    face(work,f,end,i,4)
  }
  face(work,centre,half*2,4,3,true)
  face(work,side,deep,-1,4)
  for(const f of [front,side])for(const s of sides)corner(work,f,s<0?.342:(f===front?length:deep)-.342)
  timbered(work,rear,span,true)
  timbered(work,along(j,k),dist(j,k),false)
  mansard(body,trim,[d,a,j,k],eave,4.831,0xa85439,[
    [deep*.5],[bay(1),bay(2),bay(8),bay(9)],[],[bay(1),bay(9)]
  ],[.193,.807],false)
  crown(work,centre,true)
  crown(work,shifted(rear,span*.5-half,.063),false)
}
