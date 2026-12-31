import {along,dist,type Frame,type P} from '../geometry'
import {archFace,legend,shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {pediment,pierced,type Hole} from '../palace/masonry'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {door,downpipe,elevation,level,plinth,string} from './facade'
import {corner,grocer,low,neighbor,tinker,wing} from './plan'
import {cellar,display} from './cellars'
import {chalk,dormer,hip,lead,roof,stack} from './roof'

function slope(work:YardWork,f:Frame,width:number,top:number,rise:number,c:number){
  const {body}=work
  const p=(x:number,y:number,n:number)=>f.pos(x+width*.5,top+y,n)
  body.get('render').tri(c,p(-width*.5,-.141,0),p(0,rise,0),p(width*.5,-.141,0))
  for(const s of sides){
    rod(body.stone,chalk,p(s*(width*.5+.167),-.153,.083),p(0,rise+.047,.083),.118,5)
    rod(body.iron,lead,p(s*(width*.5+.277),-.181,.116),p(0,rise+.188,.116),.071)
  }
}

// On the low corner the ridge ran back from Store Kongensgade. The small
// three-window gable belongs on the Gothersgade slope, behind the horse.
export function oldCorner(work:YardWork){
  const {body}=work,[a,b,c,,e,g,k]=low,[,h,i,j]=wing,high=7.787,rise=6.563
  const front=along(a,b),side=along(c,h),bw=dist(a,b),len=dist(c,h)
  const colour=0xc6ad82,paint=0x9d8e74
  const q={top:high,colour,rows:[[1.46,2.073],[4.963,1.941]] as P[],frame:0xe4dabf}
  const cuts:Hole[]=[]
  for(let n=0;n<7;n++){
    const x=(n+.5)*bw/7
    if(n===1)door(work,front,cuts,x,.303,1.144,2.802,0x584439,.377)
    else level(work,front,cuts,x,1.46,1.045,2.073,317+n)
  }
  elevation(work,front,{...q,id:220,rows:q.rows.slice(1),bays:7,width:bw,cuts})
  elevation(work,along(b,c),{...q,id:332,bays:1,width:dist(b,c)})
  plinth(work,along(b,c),dist(b,c),.889)
  const openings:Hole[]=[]
  for(let n=0;n<9;n++){
    const x=(n+.5)*len/9
    if(n===8)door(work,side,openings,x,.279,.985,2.835,0x4c4940,.362)
    else level(work,side,openings,x,1.46,.867,2.073,409+n)
  }
  elevation(work,side,{...q,id:309,rows:q.rows.slice(1),bays:9,width:len,cuts:openings})
  for(const [x,w] of [[front,bw],[side,len]] as const){
    string(work,x,w,4.039)
    downpipe(work,x,.178,high)
    wall(body.stone,0x8c7d68,x,0,w,-.143,.224,.029)
  }
  // The cut corner under the old gable is retained in the street plan.
  const eave=front.point(15.181,0),base=front.point(4.729,0),s=along(base,eave)
  body.stone.tri(paint,[b[0],high,b[1]],[c[0],high,c[1]],[eave[0],high,eave[1]])
  body.stone.box(chalk,front,14.18,high-.087,.05,2.414,.239,.323)
  const w=dist(base,eave),ra=front.point(9.955,.263),rb=front.point(9.955,-14.971)
  slope(work,s,w,high,rise,colour)
  slope(work,along(h,i),dist(h,i),high,rise,paint)
  const w2=4.644,little=shifted(side,(len-w2)*.5,.018)
  const panels:Hole[]=[]
  for(let z=0;z<3;z++)level(work,little,panels,w2*(z+.5)/3,8.314,1.018,1.553,170+z)
  pierced(body.get('render'),little,w2,colour,10.479,panels,high-.047)
  for(const v of sides){
    const u=w2*(v+1)*.5
    body.get('render').tri(paint,little.pos(u,high,0),little.pos(u,10.569,0),little.pos(u,10.569,-2.631))
  }
  pediment(work,little,w2*.5,10.453,w2,2.775,4.793,chalk)
  sphere(body.iron,lead,little,w2*.5,11.548,.041,.273,12)
  roof(body,[front.point(15.478,.263),front.point(15.474,-14.971),front.point(4.428,-14.971),
    front.point(4.466,.263)],ra,rb,high,rise,0x413b39,true)
  // Two casements and a small attic light in the tall gable.
  const win:Hole[]=[]
  for(const v of sides)level(work,shifted(s,0,.187),win,w*.5+v*1.061,8.719,1.061,1.447,182+v)
  level(work,shifted(s,0,.187),win,w*.5,11.072,.833,1.061,192)
  // Window reveals are placed proud of the triangular wall in a separate
  // plaster facing below the rake.
  for(const {x,y,w,h} of win)for(const v of sides)
    body.stone.box(colour,s,x+v*(w*.5+.046),y+h*.5,.093,.092,h,.187)
  stack(body,side,6.943,-5.24,high+rise,.886,.991)
  // Low side range and the rear step in the party wall.
  const path=[h,i,j,e,g,k,a]
  for(let v=1;v<path.length;v++){
    const l=path[v-1],r=path[v],size=dist(l,r)
    elevation(work,along(l,r),{...q,id:v*17,width:size,bays:Math.max(1,Math.floor(size/2)),plain:true})
  }
  hip(body,front,5.031,11.438,high,2.767,1.069,1.373,0x685148)
  hip(body,along(e,g),dist(e,g),2.749,high-.013,.853,.547,.438,0x615145)
  dormer(work,front,2.599,high,469)
}

function cartouche({body,trim}:YardWork,f:Frame,x:number,high:number){
  const r=2.495,h=1.782,c=0xdfc79e,at=archFace(f,x,high,r,h),p=f.pos
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,b=a+Math.PI/24
    body.stone.tri(0xc3aa83,p(x,high,.279),at(a,0,.279),at(b,0,.279))
    body.stone.quad(c,at(a,0,.286),at(b,0,.286),at(b,0,-2.879),at(a,0,-2.879))
    for(const k of [.134,.227])rod(body.stone,c,at(a,k,.357),at(b,k,.357),.107)
  }
  // The relief follows the light and shadow of the painted tympanum.
  for(const s of sides){
    for(let i=0;i<=7;i++){
      const t=i/7,dx=.334+1.638*t,z=.387+.687*Math.sin(1.38*t*Math.PI+.247)*(1-t)
      sphere(trim.stone,c,f,x+s*dx,high+z,.321,.171,7,.261-.111*t)
      rod(trim.stone,c,p(x+s*dx,high+z,.372),p(x+s*(dx+.229),high+.207,.395),.067)
    }
  }
  sphere(body.stone,chalk,f,x,high+.774,.339,.441,10,.597)
  sphere(trim.stone,0xb79c75,f,x,high+.771,.424,.374,10,.516)
}

export function baroque(work:YardWork){
  const {body}=work,[a,b,c,d,e,g,h]=corner,[j,,k,l,m]=neighbor
  const f=along(a,b),w=dist(a,b),top=12.267,v=along(j,a),u=dist(j,a)
  const colour=0xb68862,light=0xdfcca9,blush=0xd0a489
  const cuts:Hole[]=[],rows:P[]=[[5.883,2.209],[9.727,1.488]]
  for(let i=0;i<7;i++){
    const x=(i+.5)*w/7
    if(i===0||i===6)door(work,f,cuts,x,.918,1.112,3.126,0x564738,1.272)
    else{
      level(work,f,cuts,x,2.327,1.018,1.884,78+i,0xe4d8c2,light)
      if(i===5)cellar(work,cuts,grocer,'S. NYGAARD','EDDIKE')
      else if(i===3||i===4)display(work,f,cuts,x,i===4?'vinegar':'spices')
      else level(work,f,cuts,x,.435,.966,.639,91+i,0xbca887)
    }
  }
  elevation(work,f,{width:w,top,colour,bays:7,rows,id:908,cuts,trimColour:light,formal:true})
  legend(work.trim,f,w*4/7,1.944,.112,3.546,.382,['EDDIKEBRYGGER  ·  URTEKRÆMMER'])
  string(work,f,w,5.154)
  for(const x of [.129,w*2/7,w*5/7,w-.129]){
    for(let i=0;i<15;i++){
      const y=5.363+i*.425
      raised(body.stone,light,f,x,y,.048,i%2?.334:.493,.416,.173,.038)
    }
    body.stone.box(chalk,f,x,11.621,.173,.621,.187,.257)
  }
  cartouche(work,f,w*.5,top)
  const west=along(b,c),distance=dist(b,c)
  elevation(work,west,{width:distance,top,colour,bays:5,rows:[[2.243,1.876],...rows],id:980,trimColour:light})
  plinth(work,west,distance,1.326)
  string(work,west,distance,5.154)
  const pale=11.647
  const doors:Hole[]=[]
  door(work,v,doors,u*.1,.737,1.019,2.812,0x523d2d,1.086)
  for(let i=1;i<5;i++){
    const x=(i+.5)*u/5
    level(work,v,doors,x,i===3?2.16:1.946,1.089,i===3?1.834:2.048,450+i)
    if(i===3)cellar(work,doors,tinker,'J. F. JØRGENSEN','BLIK',false)
    else if(i===2||i===4)display(work,v,doors,x,'brass')
    else level(work,v,doors,x,.387,.965,.73,476+i,0x836452)
  }
  elevation(work,v,{width:u,top:pale,colour:blush,bays:5,rows:[[5.55,2.32],[9.217,1.446]],id:499,cuts:doors})
  downpipe(work,v,.222,pale)
  const bay=shifted(v,u*.207,.047),span=u*.586,panels:Hole[]=[]
  for(let i=0;i<3;i++)level(work,bay,panels,span*(i+.5)/3,12.112,.998,1.203,459+i)
  pierced(body.get('render'),bay,span,blush,13.859,panels,pale-.061)
  for(const x of [0,span])body.get('render').tri(blush,bay.pos(x,pale,0),bay.pos(x,13.841,0),bay.pos(x,13.841,-3.306))
  pediment(work,bay,span*.5,13.817,span,2.499,5.679,chalk)
  const path=[c,d,e,g,h,a,j,m,l,k]
  for(let i=1;i<path.length;i++){
    if(i===6)continue
    const l=path[i-1],r=path[i],width=dist(l,r)
    if(i===5||i===7)wall(body.get('render'),0xb7a58d,along(l,r),0,width,-.084,i===5?top:pale)
    else elevation(work,along(l,r),{width,top:i<6?top:pale,colour:i<6?colour:blush,
      bays:Math.max(1,Math.floor(width/2)),rows:[[1.791,1.791],...rows],id:892+i*13,plain:true})
  }
  hip(body,f,w,10.095,top,3.521,.167,4.805,0x463738)
  roof(body,[f.point(.197,-9.562),f.point(4.417,-9.559),f.point(4.09,-12.471),f.point(.088,-12.737)],
    f.point(1.115,-11.046),f.point(3.116,-10.996),top-.097,1.222,0x63544b)
  roof(body,[v.point(-.31,.327),v.point(u+.336,.328),v.point(u+.729,-12.455),v.point(-.398,-12.418)],
    v.point(0,-6.123),v.point(u+.443,-6.125),pale,4.879,0x58443a)
  stack(body,f,7.621,-5.069,top+3.511,1.018)
  stack(body,v,u-.198,-6.107,pale+4.894,1.136,1.025)
}
