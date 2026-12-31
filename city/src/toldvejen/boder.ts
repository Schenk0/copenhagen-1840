import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import type {MarketCloth} from '../marketCloth'
import {legend,plankDoor,sash,sides,wall} from '../mason'
import {dimensions,dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {front} from './site'

const tar=0x493729,ash=0xb69b77
const {sin,PI}=Math

// Six shops on a strip of the garden. Each tenant has cut a different
// hatch through the boarding. The second keeps a little loft above it.
const divisions=[13.42,19.86,25.61,32.185,38.52,45.643,51.57]
const paints=[0x887556,0xc3b298,0x966546,0xa48d6d,0xc2a575,0x927057]
const leaves=[0x455448,0x4c4940,0x713a2a,0x4c655b,0x4a5157,0x683f31]

function booth({body,trim}:YardWork,linen:MarketCloth,i:number){
  const r=random(2367+i),l=divisions[i],x=(l+divisions[i+1])*.5,b=x-l
  const depth=[3.467,3.126,3.285,3.721,3.619,3.538][i],eaves=[2.96,3.603,2.77,3.011,3.276,2.843][i]
  const f=at(front,x,depth),p=f.pos,tone=paints[i],paint=leaves[i]
  const high=4.061+.14*r(),u=i%2?.593:-.592
  const louvre=at(f,u,0)
  const lft=u-1.228,rgt=u+1.228
  // The cut boards show dark seams over a backing of tarred pine.
  const boards=(a:number,b:number,low:number,top:number)=>{
    wall(body.wood,tar,f,a,b,low,top,-.046)
    const count=Math.ceil((b-a)/.198),dx=(b-a)/count
    for(let j=0;j<count;j++){
      const left=a+j*dx
      wall(body.wood,tone,f,left,left+dx-.012,low,top,.008*r())
    }
  }
  boards(-b,lft,.013,eaves)
  boards(rgt,b,.013,eaves)
  boards(lft,rgt,.013,.88)
  boards(lft,rgt,2.307,eaves)
  wall(body.wood,0x39271e,f,-b,b,.004,high,-depth+.37)
  body.stone.box(0x5d5143,f,0,.097,0,2*b,.205,.135)
  body.wood.box(tar,f,0,eaves-.035,.013,2*b,.142,.206)
  body.roof.quad(i%2?0x794635:0x674737,p(-b,eaves-.019,.236),p(-b,high,-depth+.066),
    p(b,high,-depth+.066),p(b,eaves-.019,.236),b,depth*.53)
  for(const s of sides){
    const end=s*(b-.065)
    body.wood.quad(tone,p(end,.006,-depth),p(end,.006,0),p(end,eaves,0),p(end,high,-depth))
    beam(body.wood,tar,p(end,high,-depth),p(end,eaves-.042,.249),.128,.142)
    beam(body.wood,tar,p(end,.247,-depth),p(end,eaves-.261,0),.132,.144)
    body.wood.box(tar,f,end,eaves*.5,.014,.134,eaves,.147)
    body.wood.box(ash,louvre,s*1.222,1.562,.05,.102,1.495,.129)
    prop(rectangle(f,end,-depth*.5,.123,depth))
  }
  for(const h of [.88,2.331])body.wood.box(ash,louvre,0,h,.046,2.716,.125,.133)
  body.wood.box(0x805436,louvre,0,.907,.122,2.787,.077,.693)
  for(const side of sides){
    const a=side*1.113
    beam(trim.wood,tar,louvre.pos(a,.556,.016),louvre.pos(a,.893,.432),.069,.072)
    trim.iron.box(0x362b25,louvre,a,2.447,.101,.063,.288,.046)
  }
  plankDoor(trim,f,u>0?-b+.912:b-.899,1.114,.105,2.112,paint)
  if(i===1){
    body.wood.box(0x312c29,f,.137,2.945,.061,.974,.774,.125)
    sash(body,trim,at(f,0,.346),{x:.137,y:2.667,width:.761,h:.563,id:146,frame:ash})
  }
  if(i===0||i===3)linen.awning(body.wood,trim.iron,louvre,.12,3.856,eaves-.115,i===0?18:25)
  if(i===4)legend(trim,louvre,0,2.682,.098,2.789,.391,['SKIBS PROVIANT'])
  if(i===2)legend(trim,louvre,0,2.541,.099,2.153,.304,['BRÆNDEVIIN'])
  prop(rectangle(f,0,.152,b*2,.437))
  groundContact(f.point(0,.176),Math.atan2(f.dz,f.dx),2*b,.875,.59)
  return louvre
}

// The illustration shows three balls hanging over the street. Treat
// these as a projecting shop sign without assigning a particular trade.
function sign({body,trim}:YardWork,f:Frame){
  const p=f.pos
  rod(body.iron,tar,p(0,3.424,.04),p(0,3.424,1.679),.034)
  rod(body.iron,tar,p(0,2.723,.076),p(0,3.427,1.189),.029)
  for(const n of [.626,1.038,1.453]){
    rod(trim.iron,tar,p(0,3.412,n),p(0,3.03,n),.012)
    sphere(body.iron,0x976932,f,0,2.957,n,.174,10)
  }
}

// Pin the shelves just behind the seller. The counter alone would
// leave an unbroken dark recess along the full length of the row.
function rack(w:YardWork,f:Frame){
  const put=dress(f)
  const width=3.423
  w.body.wood.box(0xb4946f,f,0,1.395,-1.558,width,1.972,.061)
  for(const s of sides)w.body.wood.box(tar,f,s*width*.5,1.451,-1.327,.095,1.896,.508)
  for(const h of [1.029,1.67])w.body.wood.box(0x86583b,f,0,h-.031,-1.316,width,.062,.524)
  return (name:keyof typeof dimensions,x:number,upper=false,k=1)=>put(name,x,upper?1.67:1.029,-1.303,.143*sin(x*18),k)
}

function hang(w:YardWork,f:Frame,x:number,item:'links'|'gammon'|'lantern'|'oilskin'|'shawl'){
  const p=f.pos
  rod(w.trim.iron,tar,p(x,2.284,.036),p(x,2.241,.346),.014,6)
  // The oilskin hangs from its loop. The other meshes sit on their bases.
  dress(f)(item,x,2.245-(item==='oilskin'?0:dimensions[item][1]),.307,.084)
}

function coils(w:YardWork,f:Frame){
  const p=f.pos
  for(const s of sides){
    const x=s*.943
    rod(w.body.wood,tar,p(x,2.191,-.25),p(x,2.231,.236),.035)
    for(let i=0;i<5;i++){
      const point=(a:number)=>{
        const v=1-Math.cos(a)
        return p(x+.118*sin(a)+s*.017*v,2.237-(s>0?.322:.247)*v,.036*i-.103+.02*sin(a*2+i))
      }
      for(let j=0;j<20;j++)rod(w.trim.wood,i%2?0xa47648:0xb6915e,
        point(j*PI/10),point((j+1)*PI/10),.021,5)
    }
  }
}

function spars(w:YardWork,f:Frame){
  const p=f.pos,put=dress(f)
  for(let i=0;i<8;i++){
    const x=-1.876+.133*i
    const a=p(x-.16,.015,1.052+.072*sin(i)),b=p(x+.286,2.664+.277*sin(2*i),.161)
    rod(w.body.wood,i%3?0xba8450:tar,a,b,.052,7)
  }
  prop(rectangle(f,-1.47,.767,1.477,.786))
  put('hawser',.45,.95,.135,-.238,.824)
  put('lantern',-.732,.951,.103,-.131)
  stand(f)('nested',1.871,.719)
  stand(f)('hawser',.951,1.443,-.13)
  onDuty(f.point(-.136,-.604),f.point(-.164,1.232),3,'tend')
  onDuty(f.point(-.137,1.146),f.point(-.125,-.418),5,'talk')
}

export function counters(w:YardWork,linen:MarketCloth){
  const [spar,fish,spirit,tack,bread,oil]=paints.map((_,i)=>booth(w,linen,i))
  spars(w,spar)
  coils(w,spar)
  const rope=rack(w,spar)
  for(const s of sides){
    rope('hawser',s*.811,false,.719)
    rope('lantern',s*.928,true)
    rope('pail',s*.551,true,.776)
  }
  sign(w,at(fish,-2.631,0))
  const pickle=rack(w,fish)
  pickle('case',-.717)
  pickle('pail',.726)
  pickle('pot',.073,true)
  pickle('ewer',.843,true)
  const catchFish=dress(fish)
  catchFish('smoked',.518,.952,.114,.092)
  catchFish('board',-.413,.952,.081,-.147)
  stand(fish)('washTub',1.157,.954,.137)
  stand(fish)('case',.764,1.747,.067)
  catchFish('smoked',.741,.348,1.722,.067)
  onDuty(fish.point(.146,-.603),fish.point(.41,1.1),8,'watch')
  const bottles=rack(w,spirit)
  for(let i=-6;i<=6;i++)bottles(i%3?'flagon':'decanter',.208*i,true,.928+.188*sin(i))
  for(const s of sides)bottles('pitcher',s*.736)
  const drink=dress(spirit)
  for(let j=0;j<6;j++)drink('flagon',.226+.14*j,.948,.033+.117*sin(j),j,.861+.267*sin(j*.718))
  drink('pitcher',-.73,.951,.131)
  stand(spirit)('cask',-1.635,.847,.267)
  stand(spirit)('cask',-1.618,1.683,.617)
  drink('ewer',-1.681,.875,.831,.226)
  onDuty(spirit.point(-.161,-.597),spirit.point(.041,1.182),9,'tend')
  onDuty(spirit.point(.108,1.133),spirit.point(-.21,-.307),3,'talk')
  const lines=dress(tack)
  lines('rugs',-.613,.951,.136,.021)
  lines('rugs',-.593,1.09,.164,.079,.929)
  hang(w,tack,.879,'oilskin')
  hang(w,tack,-.859,'shawl')
  const bolts=rack(w,tack)
  for(const s of sides){
    bolts('bundle',s*.84)
    bolts('rugs',s*.716,true)
  }
  lines('hawser',.528,.948,.141,.205,.722)
  stand(tack)('chest',1.466,.813,1.63)
  stand(tack)('bundle',2.338,.945,.063)
  const food=dress(bread)
  hang(w,bread,.906,'gammon')
  hang(w,bread,-.749,'links')
  hang(w,bread,-.994,'links')
  const victuals=rack(w,bread)
  for(const s of sides){
    victuals('sack',s*.917)
    victuals('rye',s*.663,true)
    victuals('cheese',s*1.126,true)
  }
  food('rye',-.583,.945,.119,.021)
  food('cheese',.501,.946,.165,-.26)
  food('board',.073,.949,.171,.098)
  stand(bread)('case',-1.683,.757,-.183)
  food('sack',-1.711,.352,.726,.691,1.214)
  onDuty(bread.point(.336,-.592),bread.point(.213,1.034),4,'watch')
  stand(oil)('cask',1.519,.796,-.056)
  hang(w,oil,-.944,'lantern')
  const light=rack(w,oil)
  light('pail',.765)
  light('pot',-.921)
  onDuty(oil.point(-.111,-.601),oil.point(1.69,.713),5,'watch')
  for(const s of sides){
    dress(oil)('lantern',s*.777,.951,.166,.373*s)
    dress(oil)('candles',s*.234,.951,.126)
  }
}
