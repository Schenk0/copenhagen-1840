import {along,dist,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {type Chapel,grey,pier,plaster,rake} from '../latin/craft'
import {ashlar,bay,drab,infill,naveLight,oil,red,shadow} from './lights'
import {
  at,choir,eastLine,eastRidge,eave,inner,nave,northWall,outer,pierAt,porch,pt,ridge,
  row,shoulder,side,southWall,tower,wall,west,westDoor,western,westWall,
} from './site'

function abutment(w:Chapel,f:Frame,u:number,width=.891,depth=.888){
  const {body,trim}=w
  const b=body.get('render'),p=f.pos
  const a=u-width*.5,d=u+width*.5
  const h=eave-2.067
  pier(b,oil,f,a,d,-.059,h,depth*.421,depth*1.139)
  pier(b,drab,f,a,d,h,eave-.831,depth*.388,depth*.987)
  b.box(shadow,f,u,eave-1.715,depth*.452,width+.063,.102,depth+.046)
  body.stone.quad(ashlar,p(a-.072,h-.041,depth+.067),p(d+.072,h-.041,depth+.067),p(d+.072,h+.082,.229),p(a-.072,h+.082,.229))
  const y=eave-.936
  for(const s of sides){
    const x=u+s*width*.5
    b.tri(shadow,p(x,y,.887*depth),p(x,y+.639,-.016),p(x,y,-.021))
  }
  body.stone.quad(grey,p(a-.062,y,.968*depth),p(d+.062,y,.968*depth),p(d+.062,y+.706,-.117),p(a-.062,y+.706,-.117))
  body.stone.box(0x907760,f,u,.091,depth*.447,width+.217,.341,depth+.243)
  trim.stone.box(ashlar,f,u,.272,depth*.462,width+.198,.084,depth+.219)
}

function eaves(w:Chapel,f:Frame,a:number,b:number){
  const front=w.body.stone
  course(front,ashlar,f,a,b,eave,[
    [-.682,-.174],[-.654,.108],[-.566,.139],[-.401,.112],[-.339,.243],[-.223,.317],[-.174,.391],
    [-.061,.406],[.019,.499],[.061,.556],[.114,-.216]
  ])
  rod(w.trim.iron,0x645343,f.pos(a,eave+.087,.453),f.pos(b,eave+.087,.453),.079,8)
}
function plinth(w:Chapel,f:Frame,a:number,b:number){
  pier(w.body.get('render'),shadow,f,a,b,-.083,1.301,-.016,.156)
  course(w.trim.stone,ashlar,f,a,b,1.309,[[-.079,-.04],[-.044,.093],[.001,.103],[.046,.023]])
  pier(w.body.stone,0x8e7762,f,a,b,-.067,.226,-.025,.244)
}

function longWalls(w:Chapel){
  const end=29.402
  const spans=[0,...pierAt.slice(0,5),nave]
  for(let j=1;j<spans.length;j++){
    const a=spans[j-1],b=spans[j],u=(a+b)*.5
    if(j===1)infill(w,northWall,0,spans[1],-.069,eave+.563,wall)
    else if(j===5)infill(w,northWall,a,end,-.069,eave+.332,wall)
    else if(j<=4){
      bay(w,northWall,a,b,naveLight(u,2.472,wall))
      plinth(w,northWall,a,b)
    }
    if(j===5){
      const half=1.351
      bay(w,southWall,-b,-a,naveLight(-porch,10.053,wall),half)
    }else if(j===1){
      bay(w,southWall,-b,-a,naveLight(-western,6.32,wall),westDoor)
      for(const s of sides){
        const x=-western+s*westDoor,v=s>0?-a:-b
        plinth(w,southWall,Math.min(x,v),Math.max(x,v))
      }
    }else{
      bay(w,southWall,-b,-a,naveLight(-u,2.47,wall))
      plinth(w,southWall,-b,-a)
      if(j<5){
        const l=w.trim
        l.iron.box(0x352c28,southWall,-u,1.222,.094,.971,.494,.071)
        l.stone.box(grey,southWall,-u,1.461,.143,1.117,.079,.218)
        for(let i=-2;i<=2;i++)l.iron.box(0x947d61,southWall,-u+i*.148,1.212,.139,.043,.464,.036)
      }
    }
  }
  for(const x of pierAt.slice(0,5)){
    abutment(w,southWall,-x)
    if(x>7.091&&x<24)abutment(w,northWall,x)
  }
  abutment(w,southWall,-(nave-.452))
  eaves(w,southWall,-nave-.207,.201)
  eaves(w,northWall,-.102,end+.123)

  // The tower blocks the final northern bay. The long wall carries
  // the lunar dial and the large painting over the choir stalls.
  const [x,v,a]=tower
  infill(w,side(x,0,0,1),a,outer,-.018,eave+.303,1.26)
  infill(w,side(0,a+1.068,1,0),x-.081,v,-.113,eave+.303,1.068)
  infill(w,side(0,inner+1.248,1,0),end,nave,eave-.311,eave+.233,1.14)
  infill(w,side(nave,0,0,-1),-outer,-row+.55,-.076,eave+.383,1.091)
  infill(w,side(nave,0,0,-1),row-.518,outer,-.076,eave+.383,1.091)
  eaves(w,side(nave,0,0,-1),shoulder,outer+.199)
}

function westEnd(w:Chapel){
  const f=westWall
  const spans=[-outer,-row,row,outer]
  for(let i=1;i<4;i++){
    const a=spans[i-1],b=spans[i]
    bay(w,f,a,b,naveLight((a+b)*.5,i===2?3.14:2.646,west))
    plinth(w,f,a,b)
  }
  for(const s of sides){
    abutment(w,f,s*row,1.003)
    abutment(w,f,s*(outer-.521),.971,.739)
  }
  eaves(w,f,-outer-.226,outer+.226)
}

function sanctuary(w:Chapel){
  const depth=shoulder-choir
  for(let i=1;i<eastLine.length;i++){
    const a=pt(...eastLine[i-1]),b=pt(...eastLine[i]),f=along(a,b)
    const span=dist(a,b),long=span>7,pad=.509
    const bays=long?2:1
    for(let j=0;j<bays;j++){
      const l=j*span/bays,d=(j+1)*span/bays
      const blind=i===3||i===1&&j===0
      const r=long?1.194:1.074
      bay(w,f,l-(j===0?pad:0),d+(j+1===bays?pad:0),naveLight((l+d)*.5,4.827,depth,blind,r))
      if(j)abutment(w,f,l,.84,.937)
    }
    eaves(w,f,-.263,span+.271)
    plinth(w,f,-.087,span+.057)
    if(i>1){
      const h=along(pt(...eastLine[i-2]),a),dx=f.dx+h.dx,dz=f.dz+h.dz
      abutment(w,along(a,[a[0]+dx,a[1]+dz]),0,1.056,1.017)
    }
  }
}

function roofs(w:Chapel){
  const {body}=w
  const clay=body.roof
  for(const s of sides){
    const f=s<0?westWall:side(nave,0,0,-1)
    const p=f.pos
    const h=eave-.12
    body.get('render').tri(oil,p(-outer,h,0),p(0,ridge+.229,0),p(outer,h,0))
    body.get('whitewash').tri(plaster,p(-outer,h,-.427),p(0,ridge,-.427),p(outer,h,-.427))
    const profile:P[]=[[-.169,-.501],[-.157,.041],[-.07,.116],[.103,.133],[.211,.219],[.299,-.453]]
    rake(body.stone,drab,f,[-outer-.316,eave-.079],[0,ridge+.133],profile)
    rake(body.stone,drab,f,[0,ridge+.133],[outer+.316,eave-.079],profile)
    const d=s*(outer+.417),a=at(.075,eave+.131,d),b=at(nave-.081,eave+.131,d)
    clay.quad(red,a,at(.075,ridge,0),at(nave-.081,ridge,0),b,nave/2.407,6.411)
    const wide=(shoulder+.447)*s
    clay.quad(red,at(nave-.313,eave+.13,wide),at(nave-.313,eastRidge,0),at(46.119,eastRidge,0),at(48.651,eave+.13,wide),5.557,3.396)
    const top=at(46.119,eastRidge,0),x=at(48.651,eave+.13,wide),y=at(52.557,eave+.13,s*2.452)
    clay.tri(red,x,top,y,[0,0],[.711,3.271],[2.5,0])
    rod(body.get('red'),0x8a472f,x,top,.131)
    rod(body.get('red'),0x8a472f,y,top,.113)
  }
  clay.tri(red,at(52.557,eave+.13,-2.452),at(46.119,eastRidge,0),at(52.557,eave+.13,2.452),[0,0],[1.021,3.511],[2.043,0])
  rod(body.get('red'),0x854731,at(0,ridge+.034,0),at(nave,ridge+.034,0),.143,8)
  rod(body.get('red'),0x854731,at(nave,eastRidge+.034,0),at(46.119,eastRidge+.034,0),.127,8)
}

export function shell(w:Chapel){
  longWalls(w)
  westEnd(w)
  sanctuary(w)
  roofs(w)
}
