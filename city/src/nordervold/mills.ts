import type {Group} from 'three'
import {bankLevel} from '../defence/bank'
import {along,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {rectangle} from '../placement'
import {front,pt} from '../rosenborg/site'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {grain} from './hoist'
import {millHomes} from './street'

const iron=0x392f2a,rope=0xb19665,pine=0x967047,oak=0x604328
const height=(p:P)=>bankLevel(p)??0
const surface=(f:Frame,x:number,n:number)=>height(f.point(x,n))

function homes(parent:Group){
  for(const [i,h] of millHomes.entries()){
    const w={body:new Work(),trim:new Work()}
    const c=[0xc3ac77,0xc79969,0xb19771][i]
    const wood=i===2?0x804332:0x455448
    const base:Exterior={family:i===2?'straw':'render',colour:c,sash:0xd9cdae,cap:0xd2c198,wood,
      bays:i===1?7:5,rows:[[.959,2.553]]}
    const eave=i===1?3.815:3.231
    buildWing(w,h,{
      front:{...base,door:[i===1?3:2],shutter:[0,1,4]},back:{...base,door:i===0?[3]:[]},
      end:{...base,bays:3,blind:[1]},otherEnd:{...base,bays:2},
      roof:{high:eave,rise:h.d*.447,hip:i? .335:.081,tile:i===1?0x9d5037:0x854637,
        stacks:[.282,.86],dormers:i===1?[4.819,10.772]:[h.w*.5]}
    },1804+23*i)
    const y=Math.max(...h.p.map(height),surface(h.axis,0,0))+.038
    w.body.stone.box(0x736658,h.axis,0,-.249,0,h.w+.218,1.072,h.d+.224)
    for(let j=0;j<3;j++){
      w.body.stone.box(j===2?0xa38f76:0x877862,h.axis,0,.097-.218*j,h.d/2+.188+.235*j,
        2.094+j*.18,.287,.381)
    }
    const at=h.axis.point(0,0)
    w.body.finish(parent,'Møllerbolig',at,367)
    w.trim.finish(parent,'Møllerbolig · træværk',at,138)
    for(const piece of [w.body,w.trim]){
      piece.group.position.y=y
      piece.group.updateMatrix()
    }
  }
}

function millstone(w:YardWork,f:Frame,x:number,y:number,n:number,r:number){
  const at=(a:number,h:number,t:number)=>f.pos(x+Math.cos(a)*r*t,y+h*r,n+Math.sin(a)*r*t)
  const stone=w.body.get('honed')
  for(let i=0;i<36;i++){
    const a=2*Math.PI*i/36,b=a+.174533
    const colour=i%3?0xc2b7a2:0xb6ab95
    stone.quad(colour,at(a,0,1),at(a,.452,1),at(b,.452,1),at(b,0,1))
    stone.quad(0x847a69,at(a,0,.182),at(a,.452,.182),at(b,.452,.182),at(b,0,.182))
    const y=i%3?.452:.429
    for(const [low,high,t] of [[.171,.511,.155],[.511,1,.352]]){
      const offset=low===.171?0:.155
      const brush=.175/(i%3?1:1.142)
      stone.quad(i%3?colour:0xa99a83,at(a+offset,y,low),at(a+t,.452,high),
        at(a+t+brush,.452,high),at(a+offset+brush,.452,low))
    }
    if(i%3===0)w.trim.stone.quad(0x756955,at(a,.434,.187),at(a+.354,.451,.984),
      at(a+.377,.451,.984),at(a+.051,.434,.187))
  }
}

function stock(w:YardWork,f:Frame,count:number){
  const put=dress(f)
  for(let i=0;i<count;i++){
    const x=(i%3)*.65-.638,n=Math.floor(i/3)*.611
    put(i%5===1?'bundle':'sack',x,surface(f,x,n)-.042,n,i*.952,1.236)
  }
  const span=Math.ceil(count/3)*.611
  prop(rectangle(f,0,(span-.611)*.5,2.017,span))
  const x=1.583
  put('cask',x,surface(f,x,0)-.027,0,.341,1.146)
  prop(rectangle(f,x,0,.788,.788))
}

function stoneDressing(w:YardWork){
  const f=front(-108.41,542.17,26)
  const d=surface(f,0,0),b=w.body.wood
  const p=f.pos
  for(const s of sides){
    const x=s*1.182
    for(const t of sides){
      const n=t*.744
      beam(b,oak,p(x,surface(f,x,n)-.111,n),p(.833*s,d+3.412,0),.171,.144)
    }
    b.box(pine,f,s*.526,d+.344,0,.204,.697,1.362)
    b.box(oak,f,0,d+.272,.483*s,1.771,.241,.179)
  }
  b.box(oak,f,0,d+3.342,0,2.762,.172,.177)
  millstone(w,f,0,d+.672,0,.761)
  const pulley=d+2.17
  rod(w.body.iron,iron,p(-.214,d+3.372,-.176),p(-.135,pulley,0),.016,6)
  rod(w.body.wood,rope,p(.162,d+3.41,0),p(.119,pulley,0),.023)
  ring(w.trim.iron,iron,f,0,pulley-.129,0,.196,.035,0,16)
  for(const s of sides){
    beam(w.body.iron,iron,p(0,pulley-.264,0),p(s*.827,d+1.123,0),.066,.054,0)
    beam(w.body.iron,iron,p(s*.827,d+1.133,0),p(s*.786,d+.784,0),.079,.07,0)
    rod(w.body.iron,iron,p(s*.721,d+.812,0),p(s*.832,d+.812,0),.052)
  }
  prop(rectangle(f,0,0,2.77,1.696))
  const m=surface(f,2.262,.277)
  millstone(w,f,2.262,m-.042,.277,.777)
  millstone(w,f,2.262,m+.295,.277,.75)
  prop(rectangle(f,2.262,.277,1.521,1.511))
  const tools=dress(f)
  tools('axe',-.263,d+1.042,.388,.427)
  tools('waterPail',-2.27,surface(f,-2.27,.325),.325,.157)
  tools('ladder',1.281,surface(f,1.281,-.898),-.898,1.435,1.179)
  onDuty(f.point(.067,1.279),f.point(-.31,.202),3,'browse')
  onDuty(f.point(-1.178,1.688),f.point(-.004,.448),24,'watch')
  stock(w,front(-97.416,535.311,57),7)
}

function sailmakers(w:YardWork){
  const f=front(-148.146,306.508,29)
  const b=w.body.wood,h=surface(f,0,0),c=new MarketCloth(),put=dress(f)
  const wide=8.779
  for(const x of [-wide/2,wide/2]){
    b.box(oak,f,x,h+1.71,0,.13,4.717,.141)
    beam(b,pine,f.pos(x,surface(f,x,-1.13),-1.13),f.pos(x,h+1.878,0),.082,.114)
    b.box(pine,f,x,h+.651,0,.092,.872,.084)
    prop(rectangle(f,x,-.526,.174,1.257))
  }
  const point=(u:number,v:number)=>{
    const x=(u-.5)*wide,edge=Math.sin(Math.PI*u)
    const wave=Math.cos(37.15*u+v)+.47*Math.cos(21.54*u-v)
    const y=h+3.788-.386*edge-(2.096+.346*u)*v-.041*wave*edge
    const z=.469*edge*Math.sin(Math.PI*v*.872)+.093*wave*edge*v
    return f.pos(x,y,z)
  }
  c.patch(54,16,wide,{field:0xdbcbac,trim:0x95513a,braid:.058},(u,v)=>({
    p:point(u,v),grain:[u*wide,v*2.39],slack:Math.sin(Math.PI*u)*(.09+v*.63),hem:2.33*(1-v)
  }))
  for(let i=0;i<24;i++)rod(w.body.wood,rope,point(i/24,0),point((i+1)/24,0),.032,5)
  c.mesh(w.body.group)
  const y=h+.956
  for(const x of [-1.486,1.376])for(const s of sides){
    const n=1.512+s*.371
    b.box(oak,f,x,h+.379,n,.127,1.016,.138)
  }
  for(const n of [1.216,1.524,1.832])b.box(pine,f,0,y,n,3.789,.087,.302)
  prop(rectangle(f,0,1.524,3.794,.989))
  put('bolts',-.831,y+.038,1.471,.131,.817)
  put('knife',.232,y+.038,1.614,.147)
  put('hawser',1.163,y+.036,1.453,.271,.283)
  onDuty(f.point(.168,2.412),f.point(.231,1.551),5,'browse')
  onDuty(f.point(1.224,2.631),f.point(.259,2.017),3,'talk')
  stock(w,front(-163.064,286.676,12),6)
}

// A pair of lookouts into the ditch. On a continuous sloping surface
// each timber platform needs its own datum to keep the gun trucks level.
function sentries(w:YardWork,north:boolean){
  for(const [u,n,angle] of [
    [-201.323,6.287,147],[-208.314,14.31,147],
    [-145.3,559.543,163],[-147.22,565.9,157],[-148.428,573.18,169]
  ]){
    if((n>300)!==north)continue
    const f=front(u,n,angle)
    const h=Math.max(...rectangle(f,0,0,3.5,2.656).map(height),height([f.x,f.z]))+.158
    w.body.wood.box(0x473b2b,f,0,h-.437,0,3.339,.652,2.602)
    for(let i=0;i<10;i++)w.body.wood.box(i%2?oak:0x826648,f,(i-4.5)*.331,h-.068,0,.318,.142,2.667)
    carriage(w,f,h)
    prop(rectangle(f,0,0,3.398,2.625))
  }
  for(const [u,n,x,z] of [[-196.143,9.638,-207,14],[-140.164,570.4,-149,573]]){
    if((n>300)===north)onDuty(pt(u,n),pt(x,z),12,'sentry')
  }
  if(north)onDuty(pt(-138.203,569.542),pt(-140.164,570.4),13,'talk')
}

function loading(w:YardWork){
  const f=front(-166.259,-248.396,-39.611)
  const h=surface(f,0,0)
  // The poles support an open lean-to. Leave the long side clear
  // so a visitor can step out from behind the tied stacks of corn.
  const b=w.body.wood
  for(const x of [-3.569,0,3.569]){
    for(const side of sides){
      const n=side*1.643,y=h+3.121-.481*side
      const foot=surface(f,x,n)-.11
      b.box(oak,f,x,(foot+y)*.5,n,.184,y-foot,.187)
      beam(b,pine,f.pos(x,y-.768,n),f.pos(x,y,n-.863*side),.093,.134)
      prop(rectangle(f,x,n,.185,.185))
      if(x)beam(b,oak,f.pos(x,y-.941,n),f.pos(x-.621*Math.sign(x),y,n),.106,.102)
    }
    beam(b,pine,f.pos(x,h+3.724,-2.013),f.pos(x,h+2.483,2.083),.155,.145)
  }
  for(const s of sides)b.box(oak,f,0,h+3.122-.483*s,s*1.643,7.483,.172,.182)
  for(let i=0;i<24;i++){
    const x=(i-11.5)*.327
    beam(b,i%2?0x6a5241:0x5f4636,f.pos(x,h+3.833,-2.013),f.pos(x,h+2.587,2.09),.325,.113,0)
  }
  stock(w,front(-165.882,-248.983,-39.611),8)
  const put=dress(f)
  for(let i=0;i<4;i++){
    const x=-2.643+.071*i
    put('case',x,h+.35*i,-1.011,.033*i,1.021)
  }
  prop(rectangle(f,-2.54,-1.013,1.044,.656))
  onDuty(f.point(-2.611,.067),f.point(-2.544,-1.021),5,'browse')
  onDuty(f.point(-1.866,1.181),f.point(-2.517,.04),4,'haul')
}

function millers(w:YardWork){
  const f=front(-4.153,806.459,-32.411)
  const b=w.body.wood,h=surface(f,0,0),p=f.pos,put=dress(f)
  for(const n of [-2.343,2.343]){
    const y=surface(f,0,n)
    for(const x of [-1.18,1.18])for(const k of [-.326,.326]){
      b.box(oak,f,x,y+.398,n+k,.102,.818,.131)
    }
    b.box(pine,f,0,y+.87,n,3.347,.157,1.031)
    prop(rectangle(f,0,n,3.34,1.04))
    put('pitcher',.438,y+.951,n,.32)
    put('tub',1.033,y+.949,n,.04,.961)
    put('cheese',-.739,y+.951,n,.223,.88)
    put('rye',-.226,y+.96,n-.194,.234)
    onDuty(f.point(-1.009,n+Math.sign(n)*.931),f.point(-.82,n),n>0?4:9,n>0?'browse':'watch')
  }
  const arch=new MarketCloth()
  for(const x of [-2.88,2.88]){
    b.post(oak,f.point(x,0),h-.384,h+4.719,.096,.073,7)
    prop(rectangle(f,x,0,.146,.146))
    for(const s of sides)rod(w.trim.wood,rope,p(x,h+4.571,0),p(x,h+.56,s*3.657),.018)
  }
  for(const s of sides){
    const y=h+2.789,n=s*3.818
    b.box(oak,f,0,y,n,5.942,.106,.112)
    for(const x of [-2.828,2.828]){
      b.post(pine,f.point(x,n),surface(f,x,n)-.11,y,.066,.059,6)
      prop(rectangle(f,x,n,.139,.139))
    }
    arch.patch(18,9,5.854,{field:0xe6d7b6,trim:0x913d2f,braid:.088},(u,v)=>{
      const sag=Math.sin(Math.PI*u)*Math.sin(Math.PI*v)
      return {p:p((u-.5)*5.854,h+4.563-1.728*v-.303*sag,v*n),
        grain:[5.854*u,3.817*v],slack:.276*sag,hem:(1-v)*3.81}
    })
  }
  arch.mesh(w.body.group)
  onDuty(f.point(.94,-.042),f.point(.181,.579),2,'talk')
  onDuty(f.point(.181,.579),f.point(.94,-.042),10,'watch')
  // At the smaller post mill a set of wooden teeth is being cut.
  const g=front(8.463,842.719,17.114)
  const y=surface(g,0,0)
  turnings(b,pine,g,0,0,[[y-.111,.889],[y+.285,.887],[y+.315,.724]],23)
  b.post(oak,g.point(0,0),y+.305,y+.316,.75,.75,17)
  for(let i=0;i<26;i++){
    const a=i*Math.PI/13,x=.871*Math.cos(a),n=.871*Math.sin(a)
    const tang=along(g.point(x,n),g.point(x-Math.sin(a),n+Math.cos(a)))
    b.box(i%3?0xbc9567:0xa88155,tang,0,y+.313,0,.109,.384,.118)
  }
  prop(rectangle(g,0,0,1.796,1.796))
  onDuty(g.point(1.253,.187),g.point(.716,.112),5,'stoop')
  dress(g)('axe',.228,y+.318,.123,.561)
}

function work(parent:Group,name:string,p:P,fn:(w:YardWork)=>void){
  const w={body:new Work(),trim:new Work()}
  fn(w)
  w.body.finish(parent,name,p,264)
  w.trim.finish(parent,name+' · jern',p,151)
}

export function mills(parent:Group){
  homes(parent)
  work(parent,'Kornloftet',pt(-166,-248),loading)
  work(parent,'Kanonskansen',pt(-204,11),w=>sentries(w,false))
  work(parent,'Batteriet ved Stokhuset',pt(-144,566),w=>sentries(w,true))
  work(parent,'Sejlmagerne',pt(-148,305),sailmakers)
  work(parent,'Kværnsten',pt(-106,541),stoneDressing)
  work(parent,'Møllerens lysthus',pt(-4,807),millers)
  const w={body:new Work(),trim:new Work()}
  const lift=grain(w,parent)
  w.body.finish(parent,'Rosenborg Mølle · losning',pt(-165,8),229)
  w.trim.finish(parent,'Rosenborg Mølle · krog',pt(-165,8),98)
  return lift
}
