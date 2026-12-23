import {along,dist,type Frame} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,iron,pier,sandstone} from './craft'
import {enclosures} from './petriYardPlan'

const old=0x9a583e,deep=0x884a34,salt=0xb87858,granite=0x847465
const clay=0x944d2d

function crest(w:Chapel,f:Frame,a:number,b:number,h:number){
  const red=w.body.get('red')
  course(red,deep,f,a,b,h,[[-.359,-.24],[-.317,.045],[-.198,.043],[-.177,.141],[-.076,.164],[.024,.286],[.05,-.651]])
  if(b-a>.683){
    const count=Math.floor((b-a)/.267)
    for(let i=0;i<count;i++){
      const u=a+(b-a)*(i+.5)/count
      const p=f.pos
      w.trim.get('red').tri(salt,p(u-.124,h-.266,.046),p(u+.121,h-.271,.047),p(u+.083,h-.131,.167))
    }
  }
  for(const s of sides){
    const p=f.pos,d=-.203+s*.531
    w.body.roof.quad(clay,p(a,h+.011,d),p(a,h+.178,-.203),p(b,h+.178,-.203),p(b,h+.011,d),(b-a)/1.978,.321)
    w.body.get('red').box(deep,f,(a+b)*.5,h-.013,d,(b-a),.071,.069)
  }
  rod(w.body.get('red'),0x84452c,f.pos(a,h+.192,-.203),f.pos(b,h+.192,-.203),.068,7)
}

function niche(w:Chapel,f:Frame,x:number,span:number,h:number,tablet?:number){
  const {body,trim}=w
  const red=body.get('red')
  const r=span*.5-.302,u=x+r+.158,y=h-.781
  if(r<.401)return
  const cap=archFace(f,x,y,r,.379)
  const p=f.pos
  red.box(old,f,u,y*.5,-.382,.366,y,.347)
  red.box(deep,f,x-r-.172,y*.5,-.363,.294,y,.272)
  for(let j=0;j<10;j++){
    const a=cap(j*Math.PI/10,0,-.512),b=cap((j+1)*Math.PI/10,0,-.512)
    red.quad(deep,a,[a[0],h+.033,a[2]],[b[0],h+.033,b[2]],b)
    red.quad(0x99563c,a,b,cap((j+1)*Math.PI/10,0,-.263),cap(j*Math.PI/10,0,-.263))
  }
  bead(trim.get('red'),salt,cap,.006,-.571,.084,12)
  if(tablet===undefined||tablet%5!==0)return
  const i=tablet
  const width=Math.min(1.13,span*.594),high=1.419+.157*Math.sin(i)
  const c=i%3===0?0xb7aa9c:0x938577
  raised(body.stone,c,f,x,.529+high*.5,-.422,width+.171,high+.209,.109,.039)
  body.stone.box(0x756759,f,x,.574+high*.5,-.434,width-.093,high-.146,.069)
  for(let j=0;j<6;j++){
    const a=.331-.068*Math.sin(i+j*3.31)
    rod(trim.stone,c,p(x-a,.971+j*.094,-.474),p(x+a,.971+j*.094,-.474),.011,4)
  }
  body.stone.box(grey,f,x,.403,-.509,width+.263,.178,.452)
}

function rail(w:Chapel,f:Frame,span:number,h:number){
  const {body,trim}=w
  const p=f.pos
  for(const y of [.196,.383,h-.226,h+.014])body.iron.box(iron,f,span*.5,y,0,span,.043,.081)
  const bars=Math.ceil(span/.151)
  for(let j=0;j<=bars;j++){
    const u=j*span/bars
    const radius=j===0||j===bars?.032:.019
    body.iron.post(iron,f.point(u,0),.083,h+.108,radius,radius,6)
    trim.iron.post(iron,f.point(u,0),h+.107,h+.293,.059,.003,5)
    if(j%2===0&&j<bars-1)outline(trim.iron,iron,f,u+span/bars,h-.092,0,.117,.086,.013,8)
  }
  for(const y of [.443,h-.111])rod(body.iron,0x443b33,p(0,y,-.066),p(.398,y,-.067),.035)
}

function gate(w:Chapel,f:Frame,g:(typeof enclosures)[number]['gates'][number],high:number){
  const {body,trim}=w
  const red=body.get('red')
  const {u,r,type}=g
  const arched=type==='arch'||type==='herb'
  const top=type==='square'?3.787:type==='street'?3.517:high+.281
  for(const s of sides){
    const x=u+s*r
    if(!arched){
      red.box(old,f,x,top*.5,-.223,.657,top,.859)
      body.stone.box(granite,f,x,.207,-.238,.782,.429,.924)
      body.stone.box(grey,f,x,top-.048,-.184,.874,.151,1.103)
      body.stone.box(sandstone,f,x,top+.051,-.219,1.066,.124,1.216)
      turnings(body.stone,sandstone,f,x,-.222,[[top+.074,.434],[top+.21,.327],[top+.25,.241],[top+.332,.193]],10)
      if(type==='square')sphere(body.stone,cream,f,x,top+.544,-.223,.239,11)
      else{
        turnings(body.stone,0xb7a58d,f,x,-.209,[[top+.31,.201],[top+.441,.247],[top+.61,.261],[top+.73,.184],[top+.806,.249],[top+.868,.113]],11)
        sphere(trim.stone,sandstone,f,x,top+.947,-.209,.09)
      }
    }else{
      red.box(old,f,x,high*.5,-.207,.472,high,.764)
      trim.stone.box(grey,f,x,.167,-.215,.549,.421,.834)
      body.get('red').box(salt,f,x,2.284,-.206,.531,.133,.851)
    }
    const a=f.point(x-.346*s,-.376),b=f.point(x-.269*s,-r+.068)
    if(type==='arch')continue
    rail(w,along(a,b),dist(a,b),type==='herb'?2.622:2.793)
    for(const y of [.518,1.956])body.iron.box(iron,f,x,y,-.658,.269,.094,.155)
    const boulder=x+s*.483
    turnings(trim.stone,granite,f,boulder,.394,[[-.103,.183],[.233,.173],[.442,.101],[.462,0]],7)
  }
  if(!arched)return
  const a=archFace(f,u,2.274,r-.204,.626)
  for(let j=0;j<18;j++){
    const t=j*Math.PI/18,d=(j+1)*Math.PI/18
    for(const n of [.091,-.592]){
      const x=a(t,0,n),v=a(d,0,n)
      red.quad(old,x,[x[0],high,x[2]],[v[0],high,v[2]],v)
    }
    red.quad(deep,a(t,0,.097),a(t,0,-.601),a(d,0,-.601),a(d,0,.097))
  }
  bead(red,salt,a,0,.063,.143,17)
  crest(w,f,u-r,u+r,high+(type==='herb'?.411:.02))
  if(type==='herb')red.box(old,f,u,high+.187,-.209,2*r+.308,.441,.731)
}

function seam(w:Chapel,f:Frame,x:number,r:number,y:number){
  const {body,trim}=w
  const arc=archFace(f,x,y,r,.359)
  const red=body.get('red')
  red.box(0xa3674c,f,x,y*.5,.014,r*2,y,.061)
  for(let j=0;j<14;j++)red.tri(0xa3674c,f.pos(x,y,.045),arc(j*Math.PI/14,0,.045),arc((j+1)*Math.PI/14,0,.045))
  bead(trim.get('red'),deep,arc,0,.037,.128,15)
  for(const s of sides)red.box(deep,f,x+s*(r+.062),y*.5,.091,.149,y,.152)
  trim.iron.box(iron,f,x+r,1.982,.174,.198,.071,.168)
}

export function boundary(w:Chapel){
  for(const [i,{f,sections,gates,high,low}] of enclosures.entries()){
    for(const [a,b] of sections){
      const h=low&&a>1?2.379:high
      pier(w.body.get('red'),i%3===1?0x9a5945:old,f,a-.018,b+.018,-.097,h,-.153,.325)
      pier(w.body.stone,granite,f,a-.038,b+.038,-.079,.238,-.189,.511)
      if(!low){
        const oldGarden=i===10&&a>7&&a<20
        const count=oldGarden?10:Math.round((b-a)/3.168)
        for(let j=0;j<count;j++)niche(w,f,a+(j+.5)*(b-a)/count,(b-a)/count,h,oldGarden?undefined:j+3*i)
      }
      crest(w,f,a-.079,b+.079,h)
    }
    for(const g of gates)gate(w,f,g,high)
    if(i===2)seam(w,f,15.491,.892,2.561)
    if(i===0)seam(w,f,21.417,.548,1.961)
    if(i===4)seam(w,f,15.744,.592,2.071)
  }
}
