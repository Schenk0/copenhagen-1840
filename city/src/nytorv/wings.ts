import {along,dist,type Frame} from '../geometry'
import {type Chapel,cutArch,gable,iron} from '../latin/craft'
import {sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pitched} from '../pitched'
import {mould,pointed} from '../trinity/carving'
import {breakAt,door,hood,windows} from './lights'
import {ash,basalt,clay,crown,edge,ink,ionic,lead,plinth,roof,seam,sky,stained,wash} from './order'
import {at,box,corner,cornice,court,face,magistrate,pt,side,sideDoor,span} from './site'

function gateway(w:Chapel,x:number){
  const {body,trim,fine}=w
  const f=shifted(court,x,0)
  const r=1.168,spring=3.423
  const high=5.406
  cutArch(body.stone,sky,f,0,.041,r,spring,high,.003,-.419)
  door(w,f,0,.119,r,spring,0x3c3930)
  for(const s of sides){
    const u=s*1.893
    body.stone.box(ash,f,u,.279,.164,.836,.559,.794)
    raised(trim.stone,edge,f,u,.289,.519,.713,.45,.057,.044)
    ionic(w,shifted(f,0,.28),u,.546,5.364,.868)
  }
  body.stone.box(edge,f,0,5.602,.191,4.747,.478,.695)
  course(trim.stone,wash,f,-2.433,2.433,5.34,[
    [0,-.013],[0,.443],[.073,.519],[.149,.593],[.208,.599],[.229,.681],[.271,.661],[.271,-.013],
  ])
  const g=shifted(f,0,.526)
  gable(body,g,0,5.988,.021,2.623,1.159,edge)
  for(let i=-9;i<=9;i++){
    const u=i*.241
    trim.stone.box(ash,f,u,5.848,.537,.132,.181,.272)
    fine.stone.box(wash,f,u,5.916,.621,.171,.056,.211)
  }
}

function front(w:Chapel,s:number){
  const {body}=w
  const l=s>0?11.183:-span,r=s>0?span:-11.183,x=s*sideDoor
  const b=body.get('render')
  breakAt(w,court,l,r,-.041,5.406,[{x,w:2.336}])
  wall(b,sky,court,l,r,5.406,8.739)
  plinth(w,court,l,x-1.177,.306)
  plinth(w,court,x+1.177,r,.306)
  gateway(w,x)
  windows(w,court,l,r,[x-4.044,x,x+4.044],8.739,3.027,1.576,100+s,'main')
  wall(b,sky,court,l,r,11.766,cornice)
  crown(w,court,l,r)
}

// Recessed lower étage with broad joints in the plaster and arched
// relieving grooves above the low rectangular windows.
function lower(w:Chapel,f:Frame,a:number,d:number,xs:number[],h:number,c:number){
  const {body,trim}=w
  const b=body.get('render')
  const y=.887,width=1.437,top=2.86
  plinth(w,f,a,d,.471)
  wall(b,c,f,a,d,.461,y)
  breakAt(w,f,a,d,y,top,xs.map(x=>({x,w:width})),c)
  wall(b,c,f,a,d,top,h)
  course(body.stone,edge,f,a-.044,d+.044,h,[
    [-.124,-.026],[-.092,.099],[.016,.136],[.016,.189],[.118,.197],[.154,-.031],
  ])
  for(const x of xs){
    sash(body,trim,f,{x,y,width,h:top-y,frame:ink,id:233+Math.round(x),small:true})
    const t=pointed(f,x,top,width*.5,width*.5)
    mould(trim.stone,seam,t,[[0,.013],[.028,.013],[.028,-.013]],16)
    trim.stone.box(ash,f,x,top+.033,.018,width,.065,.187)
  }
  for(let i=1;i<=7;i++){
    const high=h-(i-.397)*.457
    let x=a
    for(const v of [...xs].sort((a,b)=>a-b)){
      const radius=width*.5
      const t=high<=top?radius:Math.sqrt(Math.max(0,radius*radius-(high-top)**2))
      if(t<.001||high<y)continue
      trim.stone.box(stained,f,(x+v-t)*.5,high,.006,v-t-x,.016,.014)
      x=v+t
    }
    trim.stone.box(stained,f,(x+d)*.5,high,.006,d-x,.016,.014)
  }
}

function sideRange(w:Chapel,f:Frame,l:number,r:number,xs:number[]){
  const b=w.body.get('render')
  lower(w,f,l,r,xs,3.989,clay)
  wall(b,sky,f,l,r,3.989,5.67)
  windows(w,f,l,r,xs,5.67,2.979,1.457,401,'common')
  wall(b,sky,f,l,r,8.649,10.291)
  windows(w,f,l,r,xs,10.291,2.429,1.457,249,'common')
  wall(b,sky,f,l,r,12.72,cornice)
  crown(w,f,l,r)
}

function wrap(w:Chapel){
  // Kattesundet meets Slutterigade at an oblique angle. Hansen resolves
  // it with a rounded pavilion and a single pedimented opening.
  const a=pt(...corner[0]),b=pt(...corner[5])
  const h=14.739,r=dist(a,b)
  const x=along(b,a),u=r*.5
  const arch=shifted(along(pt(...corner[3]),pt(...corner[2])),dist(corner[3],corner[2])*.5,0)
  for(let j=1;j<corner.length;j++){
    const p=pt(...corner[j-1]),q=pt(...corner[j])
    const f=along(q,p),length=dist(q,p)
    const pane=j%2===1?[length*.5]:[]
    sideRange(w,f,0,length,pane)
  }
  hood(w,arch,0,8.889,2.887,.868)
  w.body.stone.post(clay,x.point(u,-.41),h-.033,h+.28,2.762,2.732,16)
  const center=at(19.111,cornice+2.251,-44.121)
  for(let j=1;j<corner.length;j++)w.body.roof.tri(roof,center,
    at(corner[j][0],cornice,corner[j][1]),
    at(corner[j-1][0],cornice,corner[j-1][1]),[.516,4.119],[0,0],[1.562,0])
}

function magistratesDoor(w:Chapel,f:Frame){
  const {body,trim}=w
  const low=.307,spring=4.133,r=1.251
  cutArch(body.stone,clay,f,0,low,r,spring,7.303,.086,-.367)
  door(w,f,0,low,r,spring)
  body.stone.box(ash,f,0,.092,.414,3.387,.183,.814)
  for(const s of sides)for(let k=0;k<11;k++){
    const y=.479+k*.491
    raised(trim.stone,k%2?edge:ash,f,s*1.647,y,-.023,.761,.479,k%2?.233:.361,.034)
    trim.stone.box(stained,f,s*1.658,y-.191,.265,.796,.08,.428)
  }
  const arc=pointed(f,0,spring,r,r)
  for(let i=-6;i<=6;i++){
    const a=(i-.477)/6.5,b=(i+.477)/6.5
    trim.stone.quad(edge,arc(a,.077,.179),arc(b,.077,.179),arc(b,.712,.277),arc(a,.712,.277))
  }
  body.stone.box(edge,f,0,5.939,.113,4.21,.647,.571)
  gable(body,f,0,6.234,.387,2.174,.993,wash)
  for(let j=-7;j<=7;j++)trim.stone.box(edge,f,.259*j,6.126,.501,.124,.177,.196)
  for(const s of sides)rod(trim.iron,iron,f.pos(1.34*s,.637,.427),f.pos(1.34*s,1.291,.109),.018)
}

function street(w:Chapel){
  const f=side(span,0,0,-1)
  const lights=Array.from({length:11},(_,i)=>1.681+i*4.143)
  sideRange(w,f,-face,44.501,lights)
  const g=side(-span,0,0,1)
  sideRange(w,g,-36.578,face,Array.from({length:9},(_,i)=>-34.268+i*4.131))
  wrap(w)
  const [[x,n],[u,v]]=magistrate
  const l=pt(u,v),r=pt(x,n),d=dist(l,r)
  const rear=along(r,l),m=d*.53
  for(const s of sides){
    const a=s<0?0:m+2.531,b=s<0?m-2.531:d
    const panes=Array.from({length:5},(_,i)=>a+(i+.5)*(b-a)*.2)
    sideRange(w,rear,a,b,panes)
  }
  const edges=[l,pt(-23.19,-56.41),pt(-28.401,-46.955),pt(-span,-36.578)]
  for(let i=1;i<edges.length;i++){
    const a=edges[i-1],b=edges[i],len=dist(a,b)
    const xs=Array.from({length:i===1?4:2},(_,j)=>len*(j+.5)/(i===1?4:2))
    sideRange(w,along(a,b),0,len,xs)
  }
  const h=shifted(rear,m,0)
  const p=w.body.get('render')
  for(const s of sides){
    const a=s<0?-2.531:1.251,b=s<0?-1.251:2.531
    wall(p,sky,h,a,b,.035,7.303)
    plinth(w,h,a,b,.322)
  }
  magistratesDoor(w,h)
  wall(p,sky,h,-2.531,2.531,7.303,10.291)
  windows(w,h,-2.531,2.531,[0],10.291,2.429,1.54,681,'common')
  wall(p,sky,h,-2.531,2.531,12.72,cornice)
  crown(w,h,-2.531,2.531)
}

function roofline(w:Chapel){
  const body=w.body
  const top=cornice+.112
  const ridge=pitched(body,[pt(-span,face),pt(span,face),pt(span,-11.97),pt(-span,-11.97)],top,3.332,roof,.42)
  for(const u of [.097,.272,.741,.913])ridge(u,stained,1.09)
  for(const [x,a,b,d] of [[span,18.947,-4.731,-46.48],[-18.491,-span,-6.431,-47.618]]){
    const ridge=pitched(body,[pt(x,b),pt(x,d),pt(a,d),pt(a,b)],top,3.076,roof,.377)
    for(const u of [.317,.688])ridge(u,ash,.933)
  }
  const g=along(pt(...magistrate[0]),pt(...magistrate[1])),d=dist(magistrate[0],magistrate[1])
  const ridgeB=pitched(body,[g.point(0,0),g.point(d,0),g.point(d,-8.371),g.point(0,-8.371)],top,2.536,roof,.361)
  ridgeB(.187)
  ridgeB(.815)
  pitched(body,[pt(-23.19,-56.41),pt(-21.208,-73.482),pt(-13.246,-69.086),pt(-14.163,-52.894)],top,2.617,roof)
  pitched(body,[pt(-28.401,-46.955),pt(-23.19,-56.41),pt(-14.163,-52.894),pt(-18.47,-42.129)],top,2.885,roof)
  const cap=pitched(body,[pt(-6.147,-10.51),pt(6.147,-10.51),pt(6.147,-50.821),pt(-6.147,-56.98)],top,3.163,roof,.308)
  cap(.291,clay,.888)
  body.stone.surface(basalt,box(-span,span,face,-11.719),()=>cornice-.07)
  body.stone.surface(lead,box(-span,span,-25.938,-29.646),()=>cornice-.3)
}

export function wings(w:Chapel){
  for(const s of sides)front(w,s)
  street(w)
  roofline(w)
}
