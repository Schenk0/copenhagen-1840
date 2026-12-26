import {type Frame,along} from '../geometry'
import {cornice,sides,shifted,wall} from '../mason'
import {course,raised} from '../moulding'
import {dress} from '../models'
import {pilaster} from '../order'
import {beds,casement,lunette,pierced,recess,type Hole} from '../palace/masonry'
import {pitched,dormer} from '../pitched'
import {rainPipe} from '../ridebane/elevation'
import {front,type YardWork,type Exterior} from '../wing'
import {half,width,depth,moltke,type Palace} from './site'

export const cream=0xdcccb1,buff=0xc9b99c,tile=0x47474a,paint=0x463c33
const high=16.247,projection=7.851
const piers=[-7.151,-3.212,-2.061,2.061,3.212,7.151]

function parapet({body,trim}:YardWork,f:Frame,length:number,n:number){
  const count=Math.floor(length/.423)
  for(const [dy,h,d] of [[.126,.252,.531],[1.087,.215,.481],[1.219,.071,.576]]){
    body.stone.box(cream,f,length/2,high+dy,n,length,h,d)
  }
  for(let i=0;i<count;i++){
    const u=(i+.5)*length/count
    body.stone.box(buff,f,u,high+.632,n,.186,.851,.369)
    for(const dy of [.324,.923])trim.stone.box(cream,f,u,high+dy,n,.321,.156,.391)
  }
}

function balcony(work:YardWork,h:Palace){
  const {body,trim}=work
  const f=shifted(h.f,half,.93),put=dress(f)
  for(const x of piers){
    const p=f.point(x,.783)
    body.stone.box(buff,f,x,6.927,.752,1.121,.973,1.225)
    body.stone.box(cream,f,x,7.414,.773,1.208,.182,1.268)
    body.stone.post(cream,p,7.495,7.754,.544,.489,20)
    body.stone.post(cream,p,7.748,14.301,.415,.361,24)
    body.stone.post(buff,p,14.297,15.224,.368,.537,16)
    put('corinthian',x,14.254,.783,0,1.099)
    for(const [y,r] of [[7.595,.571],[7.762,.48],[14.262,.396]])
      trim.stone.post(cream,p,y-.041,y+.041,r,r,24)
    body.stone.box(cream,f,x,15.285,.783,1.167,.183,1.164)
    body.stone.box(buff,f,x,high+.67,.793,1.014,1.338,.964)
  }
  for(const x of [-4.94,0,4.94]){
    const span=x===0?2.978:2.813
    for(const y of [6.595,7.414])body.iron.box(paint,f,x,y,1.207,span,.067,.08)
    for(let i=-9;i<=9;i++)trim.iron.box(paint,f,x+span*i/20,7.013,1.211,.023,.852,.026)
  }
  const b=2*projection
  for(const [y,dy,n] of [[6.257,.264,1.461],[6.416,.164,1.654],[15.644,.579,1.417],[16.093,.326,1.774]])
    body.stone.box(cream,f,0,y,n*.5-.059,b+.537,dy,n+.198)
  parapet(work,shifted(f,-projection,0),b,.852)
  for(const side of sides){
    const close=along(f.point(side*projection,0),f.point(side*projection,-side))
    wall(body.stone,buff,close,Math.min(0,side),Math.max(0,side),-.092,high)
    put(side>0?'mercury':'neptune',side*7.158,high+1.314,.797,Math.PI+side*.357,.917)
    put('festoon',side*1.562,high+1.248,.848,0,[.933,1.435,1.631])
    put('draped',side*2.589,high+1.215,.794,Math.PI+side*.7,1.689)
  }
  // An oval shield under the coronet at the centre of the roof line.
  const at=(i:number,r:number,n:number)=>f.pos(r*1.012*Math.cos(i*Math.PI/12),18.114+r*1.157*Math.sin(i*Math.PI/12),n)
  for(let i=0;i<24;i++){
    body.stone.tri(buff,at(0,0,1.359),at(i,1,1.24),at(i+1,1,1.24))
    body.stone.quad(cream,at(i,1,1.24),at(i,1,.515),at(i+1,1,.515),at(i+1,1,1.24))
  }
  put('shellKey',0,17.713,1.296,0,.733)
  put('giltCrown',0,19.159,1.015,0,1.291)
}

// The projecting centre has three bays. Small windows above the state
// rooms and low grilles in the ashlar base set the scales of the side bays.
function section(work:YardWork,h:Palace,f:Frame,length:number,index:number){
  const {body,trim}=work
  const center=index===1, put=dress(f)
  const windows=center?[projection-4.94,projection,projection+4.94]:
    [2.061,5.448,length-5.448,length-2.061]
  const cuts:Hole[]=[]
  for(const [i,x] of windows.entries()){
    const id=h.number+index*71+i*7
    const entrance=center&&h!==moltke
    const door=entrance?.36:2.078
    const lower={x,w:center?2.134:1.817,y:door,h:(center?4.264:4.901)-door}
    const upper={x,w:center?2.121:1.821,y:center?6.584:7.232,h:center?4.173:3.325}
    cuts.push(lower,upper)
    casement(work,f,lower,id,'plain',entrance?paint:0xe6dfcc)
    casement(work,f,upper,id+1,'plain')
    const lintel={x,w:lower.w,y:lower.y+lower.h,h:center?1.062:.217}
    lunette(work,f,lintel,id+2,buff)
    cuts.push(lintel)
    if(center){
      const arch={x,w:upper.w,y:upper.y+upper.h,h:1.059}
      cuts.push(arch)
      lunette(work,f,arch,id+5,buff)
      put('shellKey',x,12.499,.066,0,[.902,.877,.918])
    }else{
      const little={x,w:1.943,y:13.328,h:1.397}
      cuts.push(little)
      casement(work,f,little,id+2,'plain')
      put('festoon',x,11.44,.037,0,[.647,1.182,.968])
      trim.stone.box(cream,f,x,12.693,.043,2.48,.088,.139)
    }
    if(entrance){
      for(const s of sides){
        raised(body.wood,paint,f,x+s*.53,.876,-.242,1.069,1.06,.153,.065)
        raised(trim.wood,0x625546,f,x+s*.53,.861,-.093,.763,.672,.064,.053)
        trim.iron.box(0xb19454,f,x+s*.122,1.491,-.112,.045,.346,.118)
      }
      body.stone.box(0xa4917a,f,x,.097,.214,2.702,.193,.814)
      body.stone.box(buff,f,x,.274,.14,2.416,.164,.587)
    }else{
      const low={x,w:1.789,y:.369,h:.841}
      cuts.push(low)
      recess(body.stone,f,low,0x938671,.235)
      body.wood.box(0x302a23,f,x,.787,-.218,1.79,.851,.042)
      for(let j=-5;j<=5;j++)trim.iron.box(paint,f,x+j*.157,.795,-.056,.032,.842,.037)
      trim.iron.box(paint,f,x,.811,-.038,1.79,.057,.061)
    }
  }
  const shade=[0xc9bba3,0xd3c6b0,0xcbbb9e,0xc5b69d][h.number%4]
  pierced(body.stone,f,length,shade,high,cuts)
  beds(work,f,length,cuts,.269,.429,14)
  body.stone.box(0x9e8e7c,f,length/2,.132,.022,length,.361,.109)
  if(!center||h===moltke)body.stone.box(buff,f,length/2,1.467,.047,length,.174,.198)
  course(body.stone,cream,f,0,length,6.156,[[-.323,-.017],[-.317,.206],[-.209,.233],[-.153,.363],[.089,.451],[.136,-.014]])
  if(!center){
    cornice(body,f,length,high,cream,true)
    parapet(work,f,length,.187)
    for(const u of [.447,7.413,length-.448]){
      pilaster(body,trim,f,u,6.307,15.45,cream)
      body.stone.box(cream,f,u,high+.63,.166,.95,1.264,.932)
      put('urn',u,high+1.242,.176,0,1.369)
    }
    rainPipe(work,f,index?length-1.032:1.032,high,.358)
  }
}

export function palace(work:YardWork,h:Palace){
  const {body}=work
  const side=half-projection
  section(work,h,h.f,side,0)
  section(work,h,shifted(h.f,side,.93),2*projection,1)
  section(work,h,shifted(h.f,half+projection,0),side,2)
  balcony(work,h)
  const garden:Exterior={family:'render',colour:0xd9c8a9,cellar:true,wood:paint,bays:11,door:[5],
    rows:[[2.069,4.931],[7.132,10.578],[13.336,14.779]],surrounds:true}
  const back=along(h.main.p[2],h.main.p[3])
  front(work,back,width,high,garden,h.number+14)
  for(const i of [1,3]){
    const p=along(h.main.p[i],h.main.p[(i+1)%4])
    front(work,p,depth,high,{...garden,bays:5,door:[],blind:i===1?[0]:[4]},h.number+18*i)
  }
  for(const x of [half-6.49,half-2.118,half+2.118,half+6.49])
    pilaster(work.body,work.trim,back,x,6.369,15.694,cream)
  body.stone.box(cream,back,half,6.227,.079,width,.338,.539)
  body.stone.box(cream,back,half,.209,.266,2.307,.223,.702)
  const stack=pitched(body,h.main.p,high,6.098,tile,.419)
  for(const q of [.05,.284,.499,.718,.955])stack(q,buff,1.033)
  for(const s of sides){
    dormer(body,h.f,half+s*14.284,high+.692,-.773,h.number+9,true,tile)
    dormer(body,h.f,half+s*4.741,high+2.592,-4.133,h.number+7,true,tile)
    dormer(body,back,half+s*9.748,high,-.379,h.number+22,true,tile)
  }
}
