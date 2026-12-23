import {dist,type Frame,type P} from '../../geometry'
import {shifted,sides} from '../../mason'
import {course} from '../../moulding'
import {chalk,frame,ivory,leaf,linen,panel} from '../../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../../palace/masonry'
import type {YardWork} from '../../wing'
import {opening} from './plan'
import {back,ceiling,door,entrance,face,floor,front,light,passage,point as p,pos,salon} from './site'

const {near,far}=passage,bar=.753
const blue=0x739299,ochre=0xc6aa79,corridor=0xcec4a4,grey=0x9ca18d
const height=2.946
const entry=(x:number)=>({x,y:floor,w:opening,h:height})

// Keep the passage, entrance and instrument room connected through real
// cuts in the masonry. They share the same old pine boards and joinery.
function floorAndCeiling({body}:YardWork,l:number,r:number,a:number,b:number,end=r){
  const ll=pos(l,floor,a),lr=pos(r,floor,a),bl=pos(l,floor,b),br=pos(end,floor,b)
  body.get('floorboards').quad(0xc9a278,ll,bl,br,lr,(r-l)*.431,(b-a)*.417)
  body.get('whitewash').quad(ivory,pos(l,ceiling,a),pos(r,ceiling,a),pos(end,ceiling,b),pos(l,ceiling,b))
}

function dado(work:YardWork,f:Frame,a:number,b:number){
  const {body,trim}=work
  const w=b-a
  if(w<=.015)return
  body.wood.box(linen,f,(a+b)*.5,floor+.5*bar,.011,w,bar,.026)
  course(body.wood,grey,f,a,b,floor,[
    [0,.013],[0,.077],[.116,.077],[.119,.061],[.137,.052],[.147,.022]
  ])
  course(trim.wood,ivory,f,a,b,floor+bar,[
    [-.073,.018],[-.059,.034],[-.055,.046],[-.036,.047],[-.029,.064],[.005,.071],[.014,.055],[.017,-.008]
  ])
  if(w<.386)return
  const n=Math.max(1,Math.round(w/.938))
  for(let i=0;i<n;i++)panel(work,f,a+(i+.5)*w/n,floor+.409,.022,w/n-.129,.421,chalk)
}

function faceWall(work:YardWork,a:P,b:P,c:number,holes:Hole[]=[],closed?:number){
  const f=face(...a,...b),w=dist(p(...a),p(...b))
  const {body}=work
  const cuts=closed?[...holes,{x:closed,y:floor,w:1.324,h:2.647}]:holes
  pierced(body.get('whitewash'),f,w,c,ceiling,cuts,floor)
  let start=0
  for(const v of cuts){
    if(v.y!==floor)continue
    dado(work,f,start,v.x-v.w/2-.138)
    frame(work,f,v.x,v.y,v.w,v.h)
    start=v.x+v.w/2+.138
    if(v.x===closed){
      leaf(work,shifted(f,v.x-v.w/2,.006),v.w,floor,v.h,grey)
    }
  }
  dado(work,f,start,w)
  course(body.get('whitewash'),ivory,f,0,w,ceiling,[
    [-.212,-.014],[-.21,.042],[-.183,.041],[-.167,.024],[-.129,.032],
    [-.099,.054],[-.069,.077],[-.037,.126],[-.026,.144],[.003,.154]
  ])
}

function doors(work:YardWork,x:number){
  const f=face(x,back,x+1,back)
  recess(work.body.wood,f,{...entry(0),y:floor-.006,h:height+.006},chalk,near-back)
  floorAndCeiling(work,x-opening*.5,x+opening*.5,back,near)
  // Above the leaves a glazed transom lends light to the long passage.
  const y=floor+2.464,n=(back-near)*.5,r=opening*.5
  work.body.wood.box(chalk,f,0,y,n,opening,.104,near-back)
  for(const s of sides){
    const u=s*(r-.048)
    const hinge=face(x+u,back-.089,x+u+s*.846,back-.376)
    leaf(work,hinge,r-.035,floor+.013,2.411,linen,s===1)
  }
  for(const u of [-.451,0,.451])work.body.wood.box(chalk,f,u,y+.237,n,.044,.471,.075)
  const t=floor+height
  work.body.get('crownGlass').quad(0xbfc6bf,f.pos(-r,y,n),f.pos(-r,t,n),f.pos(r,t,n),f.pos(r,y,n),4,1)
}

export function rooms(work:YardWork){
  const {left:a,right:b,opening:u}=entrance
  const {left:l,right:r}=passage
  const {left:t,right:end,door:x}=salon
  const head=end(front),tail=end(back)
  floorAndCeiling(work,a,b,front,back)
  floorAndCeiling(work,t,head,front,back,tail)
  floorAndCeiling(work,l,r,near,far)

  faceWall(work,[b,front],[a,front],ochre,[light(1),door,light(-1)].map(v=>({...v,x:b-v.x})))
  faceWall(work,[a,front],[a,back],ochre)
  faceWall(work,[a,back],[b,back],ochre,[entry(u-a)])
  faceWall(work,[b,back],[b,front],ochre,[],4.61)
  faceWall(work,[r,near],[l,near],corridor,[entry(r-x),entry(r-u)])
  faceWall(work,[l,near],[l,far],corridor)
  faceWall(work,[l,far],[r,far],corridor,[],8.032)
  faceWall(work,[r,far],[r,near],corridor)
  faceWall(work,[head,front],[t,front],blue,[4,5,6,7].map(i=>({...light(i),x:head-light(i).x})))
  faceWall(work,[t,front],[t,back],blue)
  faceWall(work,[t,back],[tail,back],blue,[entry(x-t)])
  faceWall(work,[tail,back],[head,front],blue)
  doors(work,u)
  doors(work,x)
}
