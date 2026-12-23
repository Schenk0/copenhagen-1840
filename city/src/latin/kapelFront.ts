import {along,type Frame,type P} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {outline,sphere} from '../trinity/carving'
import {type Chapel,cream,grey,iron,plaster,rake,sandstone} from './craft'
import {lettering} from './inscriptions'
import {ledge,spring,threshold,wall} from './kapelSite'
import {tau} from './site'

export const brick=0xa36349
const patina=0x8c4f39,stone=0xb99f80
const glassAt=-.184,centre=2.783,rx=.648,ry=1.077

function oval(w:Chapel,f:Frame,x:number,span:number,colour:number){
  const {body,trim,fine}=w
  const p=f.pos
  const red=body.get('red'),lime=body.get('whitewash'),glass=body.get('crownGlass')
  const uv=(a:number):P=>[3+3*Math.sin(a),5+5*Math.cos(a)]
  for(let i=0;i<32;i++){
    const a=tau*i/32,b=tau*(i+1)/32
    const ring=(t:number,d:number,z:number)=>p(x+(rx+d)*Math.sin(t),centre+(ry+d)*Math.cos(t),z)
    const outer=(t:number,z:number)=>{
      const u=Math.sin(t),v=Math.cos(t),m=Math.max(Math.abs(u),Math.abs(v))
      return p(x+span*.5*u/m,(ledge-.064)*.5+(ledge+.064)*.5*v/m,z)
    }
    const a0=ring(a,0,glassAt),b0=ring(b,0,glassAt)
    glass.tri(0xcfdad9,p(x,centre,glassAt),a0,b0,[3,5],uv(a),uv(b))
    w.windows.tri(0xffffff,p(x,centre,glassAt),a0,b0)
    red.quad(colour,ring(a,.085,0),ring(b,.085,0),outer(b,0),outer(a,0))
    lime.quad(plaster,ring(a,.171,-wall),ring(b,.171,-wall),outer(b,-wall),outer(a,-wall))
    red.quad(patina,a0,b0,ring(b,.085,.014),ring(a,.085,.014))
    lime.quad(cream,a0,b0,ring(b,.171,-wall),ring(a,.171,-wall))
    red.quad(patina,ring(a,.083,.013),ring(b,.083,.013),ring(b,.224,.016),ring(a,.224,.016))
    if(i%4===0)rod(fine.get('red'),0x99553c,ring(a,.089,.028),ring(a,.226,.03),.011,5)
  }
  for(let i=-6;i<=6;i++){
    const u=i/7,v=i/5,cut=i===0?.023:.007
    const b=i===0?trim.iron:fine.iron
    const width=rx*Math.sqrt(1-u*u)
    rod(b,iron,p(x-width,centre+u*ry,glassAt),p(x+width,centre+u*ry,glassAt),cut,4)
    if(Math.abs(v)<1){
      const size=ry*Math.sqrt(1-v*v)
      rod(b,iron,p(x+v*rx,centre-size,glassAt),p(x+v*rx,centre+size,glassAt),cut,4)
    }
  }
  for(const s of sides){
    rod(trim.iron,iron,p(x+s*.36,centre-.932,glassAt+.048),p(x+s*.36,centre+.932,glassAt+.048),.015,5)
    body.get('red').box(patina,f,x+s*.732,.947,.044,.114,1.121,.089)
    trim.get('red').box(patina,f,x+s*.469,1.423,.04,.449,.126,.112)
    body.stone.box(stone,f,x+s*.776,centre,.081,.249,.174,.196)
  }
  bead(trim.get('red'),patina,archFace(f,x,1.393,.291,.153),.003,.009,.093,10)
  trim.iron.box(iron,f,x,.231,.028,.444,.187,.117)
  for(const u of [-.13,0,.13])trim.stone.box(grey,f,x+u,.228,.088,.022,.184,.038)
  trim.stone.box(stone,f,x,centre+ry+.151,.089,.157,.225,.173)
}

function leaf(w:Chapel,f:Frame,span:number,outside:boolean){
  const {body,trim,fine}=w
  const colour=outside?0x5c5542:0x625746
  const a=span*.5
  body.wood.box(colour,f,a,1.743,-.025,span,2.973,.071)
  for(const s of sides){
    trim.wood.box(0x73684e,f,a+s*(a-.071),1.693,.024,.117,2.83,.061)
    for(const y of [.487,2.683])fine.iron.box(iron,f,a+s*(a-.239),y,.085,.391,.054,.029)
  }
  raised(trim.wood,0x806e53,f,a,.937,.021,span-.289,.781,.069,.056)
  raised(trim.wood,0x70674e,f,a,2.191,.006,span-.289,1.502,.093,.074)
  const p=f.pos
  for(let j=0;j<20;j++){
    const at=(k:number)=>p(a+.279*Math.cos(k*tau/20),2.174+.514*Math.sin(k*tau/20),.111)
    trim.iron.tri(iron,p(a,2.174,.111),at(j),at(j+1))
  }
  outline(trim.wood,0x928163,f,a,2.174,.142,.289,.526,.039,22)
  for(const y of [1.894,2.181,2.462])rod(fine.iron,0x75624b,p(a-.168,y-.173,.133),p(a+.168,y+.173,.133),.011,5)
  sphere(trim.iron,0xac8748,f,.188,1.446,.159,.044,7)
}

function entrance(w:Chapel,f:Frame,x:number,span:number,half:number){
  const {body,trim}=w
  const p=f.pos
  const clay=body.get('red'),lime=body.get('whitewash'),spring=3.191
  for(const s of sides){
    const u=x+s*(span*.5+half)*.5
    clay.box(brick,f,u,ledge*.5,-wall*.5,span*.5-half,ledge,wall)
    lime.box(plaster,f,u,ledge*.5,-wall,span*.5-half+.001,ledge,.018)
    clay.box(patina,f,x+s*(half+.098),spring*.5,.064,.192,spring,.141)
    trim.stone.box(stone,f,x+s*(half+.106),spring,.094,.341,.134,.219)
    const a=f.point(x+s*(half-.048),-.156),b=f.point(x+s*(half+.084),half-.147)
    leaf(w,along(a,b),half,true)
    leaf(w,along(b,a),half,false)
  }
  const cap=archFace(f,x,spring,half,.795)
  const at=(j:number,n:number)=>cap(j*Math.PI/20,0,n)
  for(let j=0;j<20;j++){
    for(const z of [0,-wall]){
      const a=at(j,z),b=at(j+1,z)
      const batch=z===0?clay:lime
      batch.quad(z===0?brick:plaster,a,[a[0],ledge,a[2]],[b[0],ledge,b[2]],b)
    }
    lime.quad(cream,at(j,0),at(j+1,0),at(j+1,-wall),at(j,-wall))
    body.wood.tri(0x554331,p(x,spring,-.118),at(j,-.118),at(j+1,-.118))
  }
  bead(trim.get('red'),patina,cap,0,.024,.168,19)
  body.wood.box(0x76664c,f,x,spring,-.103,2*half,.142,.143)
  w.windows.quad(0xd9d3bb,p(x-half,threshold,.009),p(x-half,spring,.009),p(x+half,spring,.009),p(x+half,threshold,.009))
  for(let j=0;j<2;j++){
    const h=threshold*(1-j*.5)
    body.stone.box(j===1?grey:stone,f,x,h-.18,.207+j*.429,half*2+.334+j*.307,.363,.461)
  }
  body.stone.box(cream,f,x,threshold-.072,-.247,half*2,.145,.539)
}

function springer(w:Chapel,f:Frame,x:number,n:number,h:number,wide:number,inside:boolean){
  const b=inside?w.body.get('whitewash'):w.body.get('red')
  const c=inside?plaster:brick
  const facing=inside?-1:1
  b.box(c,f,x,h*.5,n,wide,h,inside?.435:.271)
  w.trim.stone.box(inside?cream:stone,f,x,h-.033,n+.017*facing,wide+.132,.131,inside?.523:.386)
  w.trim.stone.box(inside?cream:grey,f,x,.306,n,wide+.084,.459,inside?.483:.368)
}

function blank(w:Chapel,f:Frame,u:number,span:number){
  const clay=w.body.get('red')
  clay.box(brick,f,u,ledge*.5,-wall*.5,span,ledge,wall)
  w.body.get('whitewash').box(plaster,f,u,ledge*.5,-wall,span,ledge,.036)
}

function ornament(w:Chapel,f:Frame,u:number,y:number,n:number,r:number){
  const b=w.trim.stone
  for(const [x,h] of [[u-r*.623,y],[u+r*.623,y],[u,y-r*.623],[u,y+r*.623]]){
    outline(b,stone,f,x,h,n,r*.467,r*.467,.043,10)
  }
}

export function pairedWall(w:Chapel,f:Frame,stride:number,count:number,kind:'front'|'east'|'west'|'court'){
  const {body,trim}=w
  const brickwork=body.get('red')
  const main=kind==='front'
  for(let i=0;i<=count;i++){
    const a=i*stride,u=a+stride*.5
    springer(w,f,a,.053,ledge-.323,.423,false)
    springer(w,f,a,-wall-.056,spring,.401,true)
    trim.stone.box(stone,f,a,ledge-.372,.143,.617,.195,.339)
    if(i===count)break
    const exit=kind==='east'&&i===1
    const colour=i%3===0?0xab6d51:brick
    if(exit){
      entrance(w,f,u,stride,1.299)
      bead(trim.get('red'),patina,archFace(f,u,spring,stride*.5-.169,1.543),.061,.012,.124)
    }else{
      for(const s of sides){
        const x=u+stride*.251*s
        const door=main&&i===5&&s===-1
        if(door)entrance(w,f,x,stride*.502,.989)
        else if(kind==='west'&&((i===1&&s>0)||(i===0&&s<0)))blank(w,f,x,stride*.502)
        else oval(w,f,x-s*.001*stride,stride*.501,colour)
        const arc=archFace(f,x,spring,stride*.214,1.269)
        if(!door)bead(trim.get('red'),patina,arc,.019,.058,.176,14)
        bead(trim.get('whitewash'),cream,arc,.029,-wall-.244,.164,14)
      }
      springer(w,f,u,.05,spring,.261,false)
      springer(w,f,u,-wall-.056,spring,.217,true)
      ornament(w,f,u,4.637,.089,.311)
    }
    const arc=archFace(f,u,spring,stride*.461,2.028)
    bead(brickwork,patina,arc,.015,.038,.18,21)
    for(const j of [2,5,8,11,14]){
      const start=(j-.229)*Math.PI/16,stop=(j+.229)*Math.PI/16
      const b=main?trim.stone:brickwork
      b.quad(main?sandstone:0xc2a17a,arc(start,-.02,.244),arc(stop,-.02,.244),arc(stop,.214,.244),arc(start,.214,.244))
    }
    if(!main){
      for(const q of sides){
        const x=u+q*stride*.214
        for(const y of [.76,1.14,4.71,5.111]){
          if(exit&&y<4)continue
          brickwork.box(0xc59b70,f,x,y,.016,stride*.417,.062,.047)
        }
      }
    }
  }
  const length=stride*count
  course(body.stone,stone,f,-.097,length+.097,ledge,[[-.424,-.089],[-.41,.148],[-.211,.148],[-.112,.293],[.02,.307],[.049,-.494]])
}

export function tablet(w:Chapel,f:Frame,x:number){
  const {body,trim}=w
  const y=ledge+.227,a=2.327
  const red=body.get('red')
  red.box(brick,f,x,y+.489,-.061,2*a,1.804,.719)
  const profile:P[]=[[-.113,-.411],[-.128,.33],[-.062,.463],[.067,.503],[.182,.607],[.201,-.418]]
  const cap:P=[x,y+2.271]
  red.tri(brick,f.pos(x-a,y+1.377,.288),f.pos(x+a,y+1.377,.288),f.pos(x,y+2.291,.288))
  rake(body.stone,stone,f,[x-a,y+1.374],cap,profile)
  rake(body.stone,stone,f,cap,[x+a,y+1.374],profile)
  course(body.stone,stone,f,x-a-.151,x+a+.151,y+1.334,profile)
  course(body.stone,grey,f,x-a-.111,x+a+.111,y-.353,profile)
  for(const s of sides){
    const u=x+s*1.038
    body.stone.box(0x635548,f,u,y+.523,.335,1.888,1.272,.164)
    raised(trim.stone,0x473e34,f,u,y+.521,.409,1.736,1.149,.068,.054)
    lettering(trim.iron,0xc39c5d,f,u,y+.524,.482,s<0?'1682':'1739',.214,1.312)
    for(const k of [-1,0,1]){
      const len=.928+.156*Math.sin(k*2.813+s)
      trim.iron.box(0xa58c65,f,u,y+.229+.087*k,.48,len,.018,.012)
    }
    sphere(body.stone,stone,f,x+s*2.284,y+1.712,.039,.159,9)
  }
}
