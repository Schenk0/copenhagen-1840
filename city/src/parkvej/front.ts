import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shutters,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {port} from '../oesterbroegade/portal'
import {pierced,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {a,b,c,d,gate,axis,width} from './plan'
import {wheel} from './rim'

const chalk=0xe6dcc2,crimson=0xc67c68,stone=0xa79a83,iron=0x39362f,green=0x36554f,oak=0x654737
const high=10.926
const {sin,cos}=Math

function pipe({trim}:YardWork,f:Frame,x:number){
  const p=f.pos
  rod(trim.iron,0x64594e,p(x,.29,.117),p(x,high-.194,.117),.058,9)
  rod(trim.iron,0x514b44,p(x,.317,.113),p(x,.146,.364),.067,9)
  for(let y=.4;y<high;y+=1.779)trim.iron.box(iron,f,x,y,.106,.131,.055,.176)
}

function arms({body,trim}:YardWork){
  const f=along(axis.point(4.113,.012),axis.point(4.641,1.349)),p=f.pos
  const y=4.178,n=1.136
  trim.iron.box(iron,axis,4.114,y-.394,.051,.157,1.073,.115)
  rod(body.iron,iron,p(0,y,0),p(1.973,y,0),.042,8)
  rod(body.iron,iron,p(0,y-.786,0),p(.837,y,0),.027,6)
  for(const s of sides){
    const u=n+s*.265
    rod(trim.iron,iron,p(u,y,0),p(u,y-.397,0),.014)
    const curl=(a:number)=>{
      const r=.209-.028*a
      return p(n+s*(.532+r*sin(a)),y-.197+r*cos(a),0)
    }
    for(let i=0;i<18;i++)rod(trim.iron,iron,curl(i*.336),curl((i+1)*.336),.017,5)
  }
  wheel(body.wood,body.iron,(x,h,z)=>p(n+x*1.133,y-1.008+h*1.133,z),true)
  rod(trim.iron,0xd39845,p(n,y-1.008,-.199),p(n,y-1.008,.158),.034,8)
}

function street(work:YardWork,hole:Hole){
  const {body,trim}=work
  const ground:Hole[]=[],upper:Hole[]=[]
  for(let i=0;i<5;i++)ground.push({x:5.372+i*2.744,w:1.324,y:1.243,h:2.069})
  for(let i=0;i<7;i++){
    const x=(i+.5)*width/7
    upper.push({x,y:4.812,w:1.397,h:2.411},{x,y:8.249,w:1.338,h:1.962})
  }
  pierced(body.get('render'),axis,width,0xdccfb2,4.323,[...ground,hole])
  pierced(body.get('render'),axis,width,crimson,high,upper,4.323)
  for(const [i,o] of [...ground,...upper].entries()){
    const low=i<5
    sash(body,trim,axis,{...o,width:o.w,id:3031+i,frame:low?green:chalk,room:low?i:-1,
      trim:!low&&o.y<7?chalk:undefined})
    if(low){
      shutters(trim,axis,o.x,o.y,o.w,o.h,i===3?0x444c41:green)
      body.wood.box(0x302a22,axis,o.x,.613,.023,o.w,.518,.058)
      for(let j=-4;j<=4;j++)trim.iron.box(iron,axis,o.x+j*.147,.604,.086,.027,.492,.043)
      for(const s of sides)trim.stone.box(stone,axis,o.x,.613+s*.274,.058,o.w+.158,.073,.192)
    }
  }
  const l=hole.x+hole.w*.5
  for(const y of [.123,1.075])body.stone.box(stone,axis,(l+width)*.5,y,.04,width-l,y<1?.316:.106,.182)
  for(const y of [4.247,7.823])course(body.stone,chalk,axis,0,width,y,
    [[-.141,0],[-.137,.095],[-.092,.1],[-.042,.174],[-.017,.178],[.009,.279],[.064,.283],[.072,0]])
  for(let i=0;i<7;i++){
    const x=(i+.5)*width/7
    raised(trim.stone,0xd28f78,axis,x,7.567,.009,1.387,.271,.063,.026)
  }
  cornice(body,axis,width,high,chalk)
  pipe(work,axis,width-.132)
  arms(work)
}

function rear(work:YardWork,f:Frame,w:number,hole:Hole){
  const {body,trim}=work
  const lights:Hole[]=[]
  for(let i=0;i<7;i++){
    const x=(i+.5)*w/7
    if(i<5)lights.push({x,y:1.252,w:1.192,h:1.859})
    lights.push({x,y:4.844,w:1.226,h:2.083},{x,y:8.221,w:1.184,h:1.647})
  }
  pierced(body.get('render'),f,w,0xc0a074,high,[...lights,hole])
  for(const [i,o] of lights.entries())
    sash(body,trim,f,{...o,width:o.w,id:751+i,frame:0xd9c899})
  body.stone.box(stone,f,(hole.x-hole.w*.5)*.5,.248,.041,hole.x-hole.w*.5,.575,.094)
  for(let i=0;i<=7;i++){
    const x=.136+(w-.272)*i/7,y=i>5?3.924:0
    body.wood.box(oak,f,x,(high+y)*.5,.022,.129,high-y,.089)
    if(!i||i===7)continue
    for(const h of [4.033,7.484,10.48]){
      const s=i%2?1:-1
      if(h===4.033&&i===6)continue
      beam(body.wood,oak,f.pos(x,h-.616,.034),f.pos(x+s*.553,h,.034),.084,.111)
    }
  }
  for(const h of [4.038,7.467,10.451])body.wood.box(oak,f,w*.5,h,.061,w,.177,.146)
  cornice(body,f,w,high,0xae9374)
  pipe(work,f,.172)
}

export function tenement(work:YardWork){
  const {body}=work
  const cut=port(axis,c,d,gate)
  cut.vault(work,green)
  street(work,cut.near)
  rear(work,cut.rear,cut.len,cut.far)
  for(const [l,r] of [[b,c],[d,a]])
    wall(body.get('render'),0xb7a58d,along(l,r),0,dist(l,r),-.104,high,-.008)
  const stack=pitched(body,[a,b,c,d],high,4.643,0xab5537,.138)
  for(const x of [.183,.759])stack(x,0xad7559,.851)
  for(const i of [1,3,5])dormer(body,axis,width*(i+.5)/7,high,-.369,709+i,false,0x96432f)
}
