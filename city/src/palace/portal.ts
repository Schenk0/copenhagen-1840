import {type Frame} from '../geometry'
import {arch, archFace, bead, shifted, sides} from '../mason'
import {dress} from '../models'
import {course, raised, rod} from '../moulding'
import {balustrade} from '../order'
import type {YardWork} from '../wing'
import {ash,beds,casement,lead,pale,pediment,pierced,sandstone,type Hole} from './masonry'
import {ceiling,cordon,eaves,lime,marble,portland,stringCourse} from './elevation'
import {mid,palace} from './castlePlan'
import {axis} from './plan'

const {portico:half,nose,gate:r}=palace
const {PI,cos,sin}=Math
const pitch=palace.nichePitch
const width=half*2
const portal=axis(mid,nose)
const square=axis(mid-half,nose)
export const gateSpring=6.063

// Sandstone recesses awaiting the four bronze figures. Cut both
// cylinder and conch into the front so the sun reaches the bottom sill.
function niche({body,trim}:YardWork,f:Frame,o:Hole){
  const {x,y,h,w}=o,r=w*.5, spring=y+h-r
  const p=(a:number,height:number,k=0)=>f.pos(x+r*cos(a)*cos(k),height+r*sin(k),-r*sin(a)*cos(k))
  const arc=archFace(f,x,spring,r,r)
  for(let i=0;i<24;i++){
    const a=PI*i/24,b=PI*(i+1)/24
    body.stone.tri(ash,f.pos(x,y,0),p(a,y),p(b,y))
    body.stone.quad(0xb19478,p(a,y),p(a,spring),p(b,spring),p(b,y))
    const cap=(u:number,k:number)=>p(u,spring,k*PI/16)
    for(let j=0;j<8;j++)body.stone.quad(0xb59b81,cap(a,j),cap(b,j),cap(b,j+1),cap(a,j+1))
    const q=p(a,spring),v=p(b,spring)
    body.stone.quad(portland,q,v,[v[0],y+h,v[2]],[q[0],y+h,q[2]])
  }
  arch(trim.stone,0xd1b795,arc,-.015,.329,-.034,.073,9)
  bead(trim.stone,sandstone,arc,.005,.034,.048)
  body.stone.box(pale,f,x,y-.067,.059,w+.254,.142,.318)
}

function face(work:YardWork){
  const {body,trim}=work
  const cuts:Hole[]=[{x:half,w:r*2,h:gateSpring+r+.094,y:-.094}]
  const models=['fortitude','health','justice','wisdom'] as const
  let start=0
  for(let j=0;j<4;j++){
    const col=j<2?j-2:j-1
    const o={x:half+col*pitch,y:2.477,h:4.639,w:1.824}
    cuts.push(o)
    niche(work,square,o)
    const side=col<0?-1:1
    const pad=side<0?0:half+r
    const x=Math.max(start,pad)
    if(j===2)impost(work,start,half-r)
    impost(work,x,o.x-o.w/2)
    start=o.x+o.w/2
    const u=o.x
    const y=9.955
    dress(square)(models[j],u,y,.009,0,1.027)
    for(let i=0;i<52;i++){
      const a=i/52*PI*2,b=(i+1)/52*PI*2
      const ring=(angle:number,w:number,n:number)=>square.pos(u+w*cos(angle),y+w*sin(angle),n)
      body.stone.quad(0xcbb499,ring(a,.726,.098),ring(b,.726,.098),ring(b,.832,.04),ring(a,.832,.04))
      body.stone.quad(pale,ring(a,.832,.04),ring(b,.832,.04),ring(b,.853,0),ring(a,.853,0))
    }
  }
  impost(work,start,width)
  pierced(body.stone,square,width,0xd4b89a,cordon,cuts)
  beds(work,square,width,cuts,.385,.514,23)
  for(let row=0;row<22;row++){
    const h=.389+.514*row
    for(let j=(row%2)*.739+1.01;j<width;j+=1.479){
      if(cuts.some(o=>Math.abs(j-o.x)<o.w/2+.011&&h+.514>=o.y&&h<=o.y+o.h))continue
      trim.stone.box(0xa58e74,square,j,h+.267,.003,.012,.51,.008)
    }
  }
  const arc=archFace(portal,0,gateSpring,r,r)
  for(let i=0;i<34;i++){
    const a=arc(i*PI/34,0,0),b=arc((i+1)*PI/34,0,0)
    body.stone.quad(sandstone,a,b,[b[0],gateSpring+r,b[2]],[a[0],gateSpring+r,a[2]])
  }
  arch(body.stone,marble,arc,-.015,.266,-.064,.156,17)
  bead(trim.stone,pale,arc,.218,.088,.081,34)
  for(const s of sides){
    body.stone.box(0xc7ac90,portal,s*(r+.126),gateSpring/2,.016,.249,gateSpring,.119)
    const first=s<0?0:half+r
    const last=s<0?half-r:width
    course(body.stone,ash,square,first,last,.391,[[-.446,-.011],[-.446,.134],[-.047,.139],[.029,.101],[.047,-.027]])
    const u=half*s
    body.stone.quad(portland,portal.pos(u,-.064,0),portal.pos(u,cordon,0),
      portal.pos(u,cordon,-nose-1.071),portal.pos(u,-.064,-nose-1.071))
    for(let j=1;j<24;j++){
      const y=.381+.514*j
      rod(trim.stone,0x94836e,portal.pos(u,y,.006),portal.pos(u,y,-nose-1.027),.014,4)
    }
  }
  stringCourse(work,square,width,cordon,0)
  // The plaque is clear on the photograph, its lettering is not.
  raised(body.stone,marble,portal,0,9.943,.003,4.114,1.458,.13,.048)
  raised(trim.stone,portland,portal,0,9.942,.126,3.892,1.235,.028,.022)
}

function impost(work:YardWork,l:number,r:number){
  course(work.body.stone,portland,square,l,r,gateSpring,[
    [-.379,-.015],[-.376,.116],[-.163,.118],[-.094,.212],[-.037,.261],[.052,.259],[.081,-.021]
  ])
}

function order(work:YardWork){
  const {body,trim}=work
  const start=cordon+.037,top=25.444, capital=top-1.813
  const base=start+.977
  const n=-1.477
  const cap=shifted(portal,0,.032)
  for(let i=0;i<6;i++){
    const x=pitch*(i-2.5)
    const centre=cap.point(x,n)
    body.stone.box(marble,cap,x,start+.178,n,2.117,.379,2.117)
    const levels=[[.354,.935],[.41,.954],[.492,.976],[.564,.947],[.591,.843],[.619,.862],
      [.676,.857],[.733,.828],[.767,.871],[.817,.909],[.863,.902],[.946,.834],[.984,.8]]
    body.stone.post(portland,centre,start+.278,base,.912,.795,32)
    for(let k=1;k<levels.length;k++){
      const [y,a]=levels[k-1],[t,b]=levels[k]
      trim.stone.post(marble,centre,start+y,start+t,a,b,40)
    }
    const shaft=(a:number)=>.808-.109*a+.028*sin(PI*a)
    for(let k=0;k<8;k++){
      const step=(capital-base)/8
      body.stone.post(0xd6c6a9,centre,base+step*k,base+step*(k+1),shaft(k/8),shaft((k+1)/8),48)
    }
    dress(cap)('corinthian',x,capital,n,0,1.851)
    body.stone.post(portland,centre,capital-.021,top,.669,.886,32)
    body.stone.box(portland,cap,x,top-.12,n,2.182,.272,2.184)
  }
  const cornice=shifted(portal,0,-.179)
  const h=eaves-top
  body.stone.box(marble,cornice,0,(top+eaves)/2,-1.813,2*half,h,3.626)
  course(body.stone,marble,cornice,-half,half,top,[
    [-.067,-.213],[-.067,.049],[.341,.077],[.375,.138],[.497,.145],[.512,.231],[.591,.289],[.726,.307],[.828,.387],[.829,-.02]
  ])
  for(let i=0;i<44;i++)trim.stone.box(pale,cornice,(i-21.5)*.564,top+.553,.269,.23,.108,.107)
  ceiling(work,shifted(cornice,-half,.008),width,eaves,true)
  pediment(work,shifted(cornice,0,.187),0,eaves+.128,width+1.045,4.451,11.541,marble)
  for(const s of sides){
    const from=cornice.pos(half*s,eaves+.176,.383),end=cornice.pos(0,eaves+4.613,.383)
    rod(body.stone,pale,from,end,.213,5)
    for(let i=1;i<17;i++){
      const t=i/17
      trim.stone.box(pale,cornice,s*half*(1-t),eaves-.136+t*4.47,.373,.247,.25,.484)
    }
  }
}

export function portico(work:YardWork){
  face(work)
  const f=axis(mid-half,-.958)
  const holes:Hole[]=[]
  for(let i=0;i<5;i++){
    const x=half+(i-2)*pitch
    const low={x,w:2.141,y:12.67,h:4.956}
    const high={x,w:2.072,y:20.21,h:3.553}
    holes.push(low,high)
    casement(work,f,low,1501+2*i,'plain')
    casement(work,f,high,1502+2*i,'plain')
    balustrade(work.body,work.trim,f,x,2.337,.379,12.377,pale)
  }
  pierced(work.body.get('render'),f,width,lime,eaves,holes,cordon)
  order(work)
}
