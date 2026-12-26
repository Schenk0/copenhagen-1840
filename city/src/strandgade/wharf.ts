import {rice} from '../christianshavn/site'
import {axis,rect} from '../frelsers/site'
import {along,Batch,dist,type Frame,random} from '../geometry'
import {plank} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {legend,sash,shifted,shutters,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {mechanisms} from './foundry'
import {biscuit,hoarding,sacks,shears,spot,sunning,watch} from './site'

const tar=0x49352a,oak=0x77573b,spar=0x9c714a,iron=0x433a32,line=0xb08c5b,hemp=0x8e704e
const {PI,sin,cos}=Math
export const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)

// Open, walk-through shelters. Only the posts and the goods count
// against the walker. Each length of cloth hangs between its own ties.
function canopy(w:YardWork,cloth:MarketCloth,f:Frame,length:number,width:number,frames:number,colour:number,band:number){
  const {body,trim}=w
  const p=f.pos,half=width*.5,step=length/(frames-1),high=3.913,eave=2.761
  for(let i=0;i<frames;i++){
    const u=i*step-length*.5
    body.wood.box(tar,f,u,eave-.066,0,.138,.163,width+.272)
    body.wood.box(oak,f,u,(eave+high)*.5,0,.172,high-eave,.157)
    for(const s of sides){
      const n=s*half
      body.wood.box(oak,f,u,eave*.5,n,.222,eave,.197)
      body.stone.box(0x706252,f,u,.198,n,.278,.391,.261)
      beam(body.wood,tar,p(u,1.959,n),p(u,2.724,n-.916*s),.114,.144)
      beam(body.wood,oak,p(u,eave-.023,n+.293*s),p(u,high,0),.128,.117)
      if(i<frames-1)beam(trim.wood,tar,p(u,2.055,n),p(u+.921,2.671,n),.106,.108)
      if(i>0)beam(trim.wood,tar,p(u,2.055,n),p(u-.921,2.671,n),.106,.108)
      for(const y of [.387,2.111,2.639])trim.iron.box(iron,f,u,y,n,.246,.047,.236)
      groundContact(f.point(u,n),heading(f),.588,.614,.688)
    }
  }
  body.wood.box(oak,f,0,high,0,length+.672,.166,.171)
  for(const s of sides){
    body.wood.box(oak,f,0,eave-.029,s*half,length+.764,.161,.152)
    const field=colour,trim=band,braid=1
    for(let i=0;i<frames-1;i++){
      const left=i*step-length*.5
      const extra=i===0?-.273:0
      const wide=step+(i===frames-2?.284:0)-extra
      const clothEdge=(u:number,v:number,drop=0)=>{
        const x=left+extra+wide*u,slack=sin(PI*u)
        const sag=.146*slack+.102*sin(v*PI)+.061*slack*sin(u*21.731+v*1.94)
        const y=high+.13-1.242*v-sag-drop
        return {p:p(x,y,s*(v*(half+.338)+.067*drop)),grain:[u*wide,v*(half+.506)+drop]as [number,number],
          slack:v*(.287*slack+drop*1.629),hem:.279-drop}
      }
      cloth.patch(18,8,wide,{field,trim,braid},clothEdge)
      cloth.patch(26,3,wide,{field,trim,braid},(u,v)=>clothEdge(u,1,(.231+.038*sin(u*46.79))*v))
    }
  }
}

// A fixed quay derrick with a hauling line through the head and a pair
// of turning blocks. Travel stays over the water, clear of the street.
function hoist(w:YardWork,f:Frame,width:number,phase:number){
  const {body,trim}=w
  const p=f.pos,h=7.788,run=width+2.335
  prop(rect(f,-1.276,1.276,-.922,.874))
  body.stone.box(0x756051,f,0,.308,0,2.59,.633,1.73)
  body.wood.box(tar,f,0,h*.5+.217,0,.627,h+.388,.538)
  for(const y of [.862,1.871,5.553,6.818,7.781,8.118])body.iron.box(iron,f,0,y,0,.664,.133,.576)
  for(const s of sides){
    beam(body.wood,oak,p(s*1.143,.424,-.601),p(s*.143,3.713,-.144),.286,.279)
    beam(body.wood,oak,p(s*.317,2.036,0),p(s*.106,h-.65,run-.239),.198,.232)
    rod(body.wood,hemp,p(s*.156,h+.094,.139),p(s*.138,h-.449,run),.056,7)
    body.wood.box(0x775436,f,s*.682,1.171,-.679,.211,1.226,.267)
    body.wood.box(tar,f,s*.719,h-.488,0,.131,.148,1.288)
    beam(body.wood,tar,p(s*.187,h-1.276,0),p(s*.721,h-.458,0),.152,.152)
  }
  body.wood.box(spar,f,0,h-.541,run*.5-.251,.307,.326,run+1.673)
  rod(body.wood,tar,p(-1.301,1.476,-.689),p(1.301,1.476,-.689),.172,11)
  for(const x of [-1.122,1.122]){
    const u=at(f,x,-.689,PI/2)
    ring(trim.wood,oak,u,0,1.476,0,.652,.079,0,18)
    for(let i=0;i<6;i++){
      const a=i*PI/3
      rod(trim.wood,spar,u.pos(0,1.476,0),u.pos(cos(a)*.753,1.476+sin(a)*.753,0),.048)
    }
  }
  rod(trim.wood,hemp,p(.307,1.577,-.832),p(.307,h-.138,-.562),.032)
  rod(trim.wood,hemp,p(.307,h-.138,-.562),p(.153,h-.296,run),.032)
  const hook=h-.955
  rod(body.iron,iron,p(-.164,hook,run),p(.164,hook,run),.231,11)
  const lift=new Batch(),lines=new Batch()
  const fork=1.644
  for(const s of sides){
    rod(lines,line,p(s*.081,0,run),p(s*.081,-1,run),.033)
    rod(lift,hemp,p(0,fork,run),p(s*.763,.077,run),.036)
    lift.box(tar,f,s*.199,fork+.036,run,.113,.431,.309)
    ring(lift,iron,f,s*.586,.343,run,.342,.038,0,12)
  }
  for(const u of [-.576,0,.576])lift.box(tar,f,u,.077,run,.203,.144,1.272)
  for(const v of [-.462,0,.462])lift.box(spar,f,0,.216,run+v,1.848,.129,.428)
  for(let i=0;i<8;i++){
    const x=(i%2-.5)*.712,y=.453+Math.floor(i/4)*.367,n=run+((i>>1)%2-.5)*.594
    lift.box(i%3?0xb3976c:0x9d7347,f,x,y,n,.696,.356,.588)
    for(const z of [-.18,.18])lift.box(0x624a2f,f,x+z,y,n,.051,.365,.599)
  }
  const lower=lift.mesh(trim.group,timber)!,fall=lines.mesh(trim.group,timber)!
  fall.position.y=hook
  mechanisms.push(t=>{
    if(!trim.group.visible)return
    const a=phase+t*.269
    const y=2.143+2.046*Math.tanh(1.459*Math.sin(a))
    lower.position.y=y
    fall.scale.y=hook-y-fork
  })
}

// Stacks in the contemporary view are horizontal, with wedges to stop
// the half-empty rows rolling away. Use the same coopered cask as at sea.
export function barrels(w:YardWork,f:Frame,count:number,rows:number){
  const rng=random(Math.abs(936*f.x)),put=dress(f)
  const pitch=.826,len=1.043,depth=rows*len,width=count*pitch
  for(let k=0;k<rows;k++){
    const n=k*len
    for(const s of sides){
      w.body.wood.box(0x59432b,f,0,.046,n+.268*s,width+.291,.096,.156)
      w.trim.wood.box(0x856844,f,s*width*.499,.174,n,.138,.202,.701)
    }
    for(let j=0;j<count;j++){
      const x=(j-(count-1)*.5)*pitch
      const yaw=rng()*.078-.039
      put('cask',x,.481,n+.453,yaw,1.038,PI/2,0,0xf4dcc4)
      if(j<count-1&&(k>0||j>0&&j!==3))put('cask',x+.409,1.143,n+.459,yaw+.01,1.021,PI/2)
    }
  }
  prop(rect(f,-width*.512,width*.512,-len*.5,depth-len*.5))
  groundContact(f.point(0,(rows-1)*len*.5),heading(f),width,depth,.853)
}

function openEnd(w:YardWork,i:number,paint:number,colour:number){
  const {body,trim}=w
  const r=rice[i]
  const f=along(r.p[1],r.p[2]),length=dist(r.p[1],r.p[2]),x=length*.5
  const door=shifted(f,0,.211)
  plank(w,door,{x,y:.068,w:2.271,h:2.687,tone:paint},.007)
  for(const s of sides){
    body.wood.box(0x5c4232,f,x+s*1.198,1.402,.117,.161,2.763,.241)
    beam(trim.wood,tar,f.pos(x+s*1.216,2.147,.103),f.pos(x+s*1.216,2.978,1.243),.096,.132)
    if(length<8.028)continue
    const u=x+s*3.247
    sash(body,trim,door,{x:u,y:1.034,width:1.211,h:1.565,id:741+i,frame:0xd9caaa,arch:true,trim:0xbaa890})
    shutters(trim,door,u,1.034,1.211,1.565,paint)
  }
  body.wood.box(0x513927,f,x,2.823,.197,2.827,.189,.281)
  body.roof.quad(colour,f.pos(x-1.764,3.492,.027),f.pos(x-1.764,2.937,1.482),
    f.pos(x+1.764,2.937,1.482),f.pos(x+1.764,3.492,.027),1.724,.846)
  body.wood.box(0x6a462f,f,x,2.911,1.463,3.548,.122,.163)
  dress(f)('lantern',x-1.188,2.274,1.129,.234,.921)
}

export function harbour(w:YardWork){
  const cloth=new MarketCloth()
  canopy(w,cloth,hoarding,17.42,5.334,3,0xe9cb9c,0x793725)
  hoist(w,shears,2.015,.221)
  cloth.mesh(w.body.group)
  spread(w.body.group,'Savpladsen · hjulspor',axis,151,140,126,24,
    [[189,152,23,5],[234,156,22,6],[264,161,22,7],[300,163,28,6],[337,163,19,6],[383,169,17,5]])
}

export function wharf(w:YardWork){
  const cloth=new MarketCloth()
  canopy(w,cloth,sacks,13.43,5.274,3,0xd7b288,0x48576a)
  canopy(w,cloth,biscuit,12.41,4.384,3,0xe5cc9d,0x883b28)
  cloth.mesh(w.body.group)
  hoist(w,spot(297.128,116.771,.095),2.589,2.183)
  for(const [j,paint]of [[0,0x735245],[2,0x435345],[3,0x483e35],[4,0x763e2e],[5,0x505339]])openEnd(w,j,paint,0x965136)
  const office=rice[3].face
  legend(w.trim,office,4.884,3.137,.188,4.856,.692,['J. HAMBRO · RIISMØLLE'])
  const end=along(rice[4].p[1],rice[4].p[2])
  legend(w.trim,end,3.044,3.441,.278,3.761,.497,['SKIBSBRØD'])
  const p=watch.pos
  for(let k=0;k<3;k++){
    const x=k*3.627
    prop(rect(watch,x-.13,x+.13,-.13,.13))
    w.body.wood.box(0x6e5138,watch,x,2.555,0,.233,5.117,.244)
    w.body.wood.box(0x513924,watch,x,4.863,0,.211,.177,1.765)
    beam(w.body.wood,tar,p(x,2.696,0),p(x,4.833,-.793),.175,.179)
    if(k===1){
      rod(w.trim.iron,iron,p(x,4.794,-.711),p(x,3.974,-.711),.039,6)
      dress(watch)('lantern',x,3.149,-.711,.399,1.641)
    }
  }
  w.body.wood.box(oak,watch,3.627,4.612,0,7.71,.221,.214)
  // Cork floats along a bowed fishing net. Keep the low edge above
  // a visitor’s head so the narrow cut can still be followed on foot.
  for(let k=0;k<2;k++){
    const at=(i:number,j:number,n=0)=>{
      const u=i/14,v=j/8
      const sag=sin(u*PI)*(.466+.161*k)
      const h=4.231-1.397*v-sag*(.887+.236*v)+.063*v*sin(i*.713)
      return p(k*3.627+.013+3.591*u,h,n+.236*sag+.157*v*sin(i*.673))
    }
    for(let i=0;i<14;i++){
      rod(w.body.wood,line,at(i,0),at(i+1,0),.044,5)
      rod(w.trim.wood,hemp,at(i,8),at(i+1,8),.032,5)
      if(i%2===1){
        const x=k*3.627+.013+3.591*i/14
        sphere(w.trim.wood,k?0xb37f4e:0xc49153,watch,x,at(i,0)[1],.113,.104,6,.114)
        sphere(w.trim.iron,iron,watch,x,at(i,8)[1],.144*sin(i*.673)+.064,.057,5,.093)
      }
      for(let j=0;j<8;j++){
        const a=at(i,j),b=at(i+1,j+1),c=at(i+1,j),d=at(i,j+1)
        w.trim.wood.quad(0x756047,a,b,[b[0],b[1]+.021,b[2]],[a[0],a[1]+.021,a[2]])
        w.trim.wood.quad(0x665238,c,d,[d[0],d[1]+.021,d[2]],[c[0],c[1]+.021,c[2]])
      }
    }
  }
  spread(w.body.group,'Hambros Plads · losning',axis,248,-38,55,83,
    [[280,102,17,12],[302,103,10,14],[306,79,12,23],[310,46,16,19],[318,13,16,21],
      [328,-11,11,14],[305,-14,22,11],[350,-20,9,7],[344,32,12,11]])
}

export function bank(w:YardWork){
  const cloth=new MarketCloth()
  canopy(w,cloth,sunning,18.922,6.113,4,0xbca887,0x633122)
  cloth.mesh(w.body.group)
  hoist(w,spot(422.744,124.925,.063),2.327,3.107)
  spread(w.body.group,'Østre Plads · ved graven',axis,376,-46,117,91,
    [[391,-13,10,16],[426,-12,28,15],[459,8,37,19],[486,-9,21,10],[538,18,24,8],[571,34,17,13],[541,83,16,23],
      [404,26,18,11],[412,76,19,21],[422,103,17,9],[425,48,21,15]])
}
