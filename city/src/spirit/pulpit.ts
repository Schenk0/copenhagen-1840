import {type Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {Figure,Studio} from '../latin/studio'
import {dove} from './doors'
import {gold,nero,porphyry,rays,scroll,vase,verde} from './ornament'
import {putto} from './putti'
import {axis,base,loft,pulpit as x,side,tau} from './site'

const n=3.277,seat=loft+.066,top=seat+1.141,hood=top+1.034
const front=side(x,n,-1,0)
const platform=(a:number,r:number)=>side(x+r*Math.sin(a),n-r*Math.cos(a),-Math.cos(a),-Math.sin(a))

function basket(w:Chapel,f:Frame,crest:boolean){
  const {body,trim,fine}=w,p=f.pos
  body.stone.box(porphyry,f,0,seat+.508,-.067,.871,1.121,.132)
  raised(trim.stone,nero,f,0,seat+.509,.012,.807,.918,.071,.047)
  raised(trim.stone,0xbca387,f,0,seat+.509,.082,.727,.831,.027,.017)
  for(const s of sides){
    const u=s*.404
    trim.stone.post(verde,f.point(u,.113),seat,top,.048,.045,7)
    for(const y of [seat+.087,top-.153])trim.iron.post(gold,f.point(u,.123),y,y+.077,.091,.091,8)
    if(crest){
      scroll(w,f,0,seat+.323,.127,s*.303,.361)
      scroll(w,f,0,seat+.857,.173,s*.227,-.224)
    }else{
      const k=s===1?.193:.171
      scroll(w,f,0,seat+.47,.141,s*.257,.23)
      scroll(w,f,0,seat+.25,.153,s*.194,.144)
      rod(trim.iron,brass,p(-s*k,seat+.237,.13),p(s*k,seat+.827,.13),.017)
      for(let j=0;j<5;j++){
        const h=seat+.487+.058*j,u=s*(j-1)*.047
        fine.iron.tri(gilt,p(u-.062*s,h-.016,.143),p(u,h+.134,.179),p(u+.072*s,h+.021,.141))
      }
    }
  }
  if(crest){
    outline(trim.iron,gold,f,0,seat+.56,.173,.242,.287,.026,15)
    lettering(trim.iron,gilt,f,0,seat+.493,.196,'C VI',.132,.41)
    trim.iron.box(brass,f,0,seat+.872,.183,.233,.029,.054)
    for(let i=-1;i<=1;i++)sphere(fine.iron,gilt,f,i*.084,seat+.926,.188,.049,7,.069)
  }
}

function passage(w:Chapel){
  const {body,trim}=w
  const balustrade=(f:Frame,len:number)=>{
    body.stone.box(verde,f,len*.5,seat+.432,-.054,len,.96,.092)
    for(const y of [seat-.032,seat+.927])body.stone.box(porphyry,f,len*.5,y,0,len+.097,.093,.173)
    for(let i=0;i<Math.round(len);i++){
      const d=len/Math.round(len)
      raised(trim.stone,cream,f,d*(i+.5),seat+.431,0,d-.046,.792,.064,.031)
    }
  }
  body.wood.box(nero,axis,16.381,seat-.19,6.287,2.788,.392,1.106)
  body.wood.box(nero,axis,17.392,seat-.189,4.647,1.015,.377,2.478)
  balustrade(side(15.047,6.823,1,0),2.581)
  balustrade(side(16.928,5.762,-1,0),1.87)
  balustrade(side(16.895,3.319,0,1),2.47)
  balustrade(side(17.872,6.794,0,-1),1.334)
  rod(trim.wood,nero,axis.pos(17.371,2.547,4.694),axis.pos(17.106,seat-.304,5.806),.092)
}

// Friderich Ehbisch's castle pulpit. The rise, octagonal plan, pedestal
// and tumbling figures follow Thurah's engraving published in 1746.
export function pulpit(w:Chapel){
  const {body,trim}=w
  const angels=new Studio()
  passage(w)
  turnings(body.stone,verde,axis,x,n,[
    [base,.433],[base+.123,.466],[base+.179,.388],[.579,.336],[.63,.285],
    [.709,.197],[1.022,.148],[1.663,.237],[1.901,.204],[2.133,.118],[2.241,.214],
    [2.351,.313],[2.444,.358],[2.522,.291],[2.677,.372],[3.059,.726],[3.33,.827],[3.58,.961],[seat,1.068],[seat,0],
  ],8,Math.PI/8)
  const ring=(y:number,r:number,c:number)=>turnings(body.stone,c,axis,x,n,[
    [y-.099,r-.123],[y-.061,r],[y+.033,r],[y+.081,r-.037],[y+.117,r-.158]
  ],8,Math.PI/8)
  for(const [h,r,c] of [[seat-.092,1.222,porphyry],[top-.047,1.228,nero],[hood,1.527,porphyry]])ring(h,r,c)
  turnings(body.stone,verde,axis,x,n,[
    [hood-.089,0],[hood-.089,1.461],[hood+.041,1.443],[hood+.179,1.262],
    [hood+.333,.757],[hood+.461,.631],[hood+.538,.439],[hood+.591,0]
  ],8,Math.PI/8)
  for(const h of [seat-.079,top-.027,hood])turnings(trim.iron,gold,axis,x,n,[[h-.043,h===hood?1.555:1.249],[h+.018,h===hood?1.555:1.249]],8,Math.PI/8)
  turnings(body.stone,porphyry,axis,x,n+1.027,[[seat,.611],[seat+.117,.657],[hood-.301,.621],[hood,.839]],8,Math.PI/8)
  for(let j=-2;j<=2;j++){
    const a=j*tau/8
    basket(w,platform(a,1.036),j===0)
    const g=platform(a,1.197)
    vase(w,g,0,hood+.121,0,.558,gold,true)
    const billow=new Figure(angels,g,seat-1.144,1)
    for(let i=0;i<8;i++){
      const a=i/7,dx=.233+.077*Math.sin(j*1.939+i*2.347)
      const u=(i%2?.162:-.189)+.116*Math.sin(j*1.414+i)
      const y=.112+a*.846+.061*Math.cos(j*2.829+i)
      billow.oval(i%3?0xd4c4ae:0xf2e5d6,[u,y,-.669+.337*a],dx,.153,dx,10)
    }
    const p=platform(a+Math.PI/8,1.131)
    putto(new Figure(angels,p,seat-.181,.501,0,.271,.133*j),true,j%2?-1:1)
    putto(new Figure(angels,g,seat-1.003+.164*Math.cos(j*2.08),.632,0,-.123,.351*Math.cos(j*3.1)),true,j%2?1:-1)
  }
  dove(w,front,0,hood-.199,.253,.534,cream)
  for(let i=0;i<24;i++){
    const a=i*tau/24,r=i%2?.58:.844
    const p=(u:number,t:number)=>front.pos(u*Math.cos(a+t),hood-.107,u*Math.sin(a+t))
    trim.iron.tri(gilt,p(.069,-.331),p(.079,.337),p(r,0))
  }
  const cloud=hood+1.132
  for(const s of sides){
    putto(new Figure(angels,front,hood+.197,.672,.731*s,.033,.356*s),false,s)
    for(let i=0;i<4;i++)sphere(trim.stone,cream,front,s*(.441-.084*i),cloud+.138*i,-.041,.281-.026*i,9,.189)
    scroll(w,front,0,hood+.521,.338,s*.532,-.287)
    putto(new Figure(angels,front,cloud-.247,.572,s*.327,.234,-.265*s),true,s)
  }
  rays(w,front,0,cloud+.274,-.049,1.329,48)
  turnings(trim.iron,gold,front,0,0,[[hood+.449,.118],[cloud,.09],[cloud+.154,.157]],9)
  putto(new Figure(angels,front,cloud+.189,.517,0,.223),true,-1)
  angels.finish(w.trim,'Helliggeistes · prædikestol',0xf3dcad)
}
