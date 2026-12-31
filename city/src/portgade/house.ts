import {along,dist,type Frame,type P} from '../geometry'
import {hip} from '../hip'
import {doorLeaf} from '../holmen/stonework'
import {arch,archFace,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised} from '../moulding'
import {pierced} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {glass} from '../windows'
import {front,type YardWork} from '../wing'
import {house,span,street,yard} from './plan'

const butter=0xe0b66f,lime=0xf5ebd7,sash=0xf1eddd,clay=0xac5534,mahogany=0x86462d
const eaves=7.021,head=3.085
const shop=0x3e5047

// The two storeys continue round the chamfers. In the lower roof each
// chamfer has its own pitch, with a triangular dormer facing the corner.
function roof({body}:YardWork){
  const shoulder=house.map((q,i):P=>{
    const f=along(q,house[(i+1)%6]),g=along(house[(i+5)%6],q)
    const inset=1.023/(1+f.dx*g.dx+f.dz*g.dz)
    return [q[0]-(f.dz+g.dz)*inset,q[1]+(f.dx+g.dx)*inset]
  })
  const rise=2.65
  hip(body,house,shoulder,[0,1,2,3,4,5],eaves,rise,clay)
  const ridge=[street.point(2.84,-4.571),street.point(span-2.85,-4.646)]
  const stack=hip(body,shoulder,ridge,[0,1,1,1,0,0],eaves+rise,1.68,0x96462d)
  for(const x of [.086,.847])stack(0,x,1.08,.91,0xdfc7a6)
}

function entrance(work:YardWork,f:Frame,x:number){
  const {body,trim}=work
  doorLeaf(work,f,{x,y:.327,w:1.39,h:head-.327,rise:.397},.198,mahogany)
  arch(trim.stone,lime,archFace(f,x,head-.397,.695,.397),0,.136,0,.097,9,1)
  for(const s of sides)raised(trim.stone,lime,f,x+s*.761,1.43,0,.133,2.52,.083,.012)
  for(let i=0;i<2;i++)body.stone.box(0x958575,f,x,.081*(2-i),.059+.277*i,1.8+i*.131,.166*(2-i),.537)
  dress(f)('oil',x+.979,2.19,.176,.045)
}

// A deep shop window instead of a painting on the wall. The upper panes
// stay in the frame and the two central hatches open on to the counter.
function counter(work:YardWork){
  const f=street,bay=span/9,put=dress(f)
  const {body,trim}=work
  const w=4*bay-.776
  wall(body.wood,0x2d211b,f,.37,w+.4,0,head,-1.318)
  body.wood.box(0x594131,f,bay*2,head-.074,-.57,w,.148,1.428)
  body.stone.box(0x85786b,f,bay*2,.124,-.124,w+.016,.33,.352)
  for(let j=0;j<4;j++){
    const x=bay*(j+.5),a=bay*.5-.392,edge=j===0||j===3
    if(j){
      body.get('render').box(butter,f,x-bay*.5,1.578,-.169,.79,3.012,.338)
      body.stone.box(0x918372,f,x-bay*.5,.373,-.068,.79,.814,.166)
    }
    const l=x-a,r=x+a
    for(const s of sides){
      const u=x+s*(a-.047)
      body.wood.box(shop,f,u,1.602,-.613,.102,2.796,1.334)
      trim.wood.box(0x9b865d,f,u,1.615,.066,.029,2.81,.033)
    }
    body.wood.box(shop,f,x,.627,-.104,2*a,.722,.341)
    raised(trim.wood,0x293d32,f,x,.627,.072,2*a-.213,.513,.046,.023)
    raised(trim.wood,0x455b4d,f,x,.627,.091,2*a-.287,.438,.057,.027)
    body.wood.box(0x725031,f,x,1.019,-.396,2*a+.139,.088,1.434)
    const pane=(y:number,h:number,n:number,id:number)=>{
      glass(body.panes,sash,id,f.pos(l,y,n),f.pos(l,y+h,n),f.pos(r,y+h,n),f.pos(r,y,n))
      trim.wood.box(shop,f,x,y+h*.5,n+.013,.044,h,.051)
    }
    pane(2.292,.689,-.041,773+j)
    for(const h of [2.28,2.991])body.wood.box(shop,f,x,h,.012,2*a,.102,.136)
    if(edge){
      pane(1.063,1.207,-.622,781+j)
      for(const h of [1.459,1.855])trim.wood.box(shop,f,x,h,-.592,2*a,.037,.036)
      put('candles',x-.287,1.064,-.198,.161,1.077)
      put('decanter',x+.136,1.064,-.221,-.248,1.261,0,0,0xb3ba7f)
      put('flagon',x+.279,1.064,-.05,-.161,1.14)
    }else{
      body.wood.box(0x73442a,f,x,1.494,-.996,2*a,.059,.469)
      for(let k=-2;k<=2;k++)put(k%2?'decanter':'flagon',x+k*.179,1.524,-.951,k*.351,1+.11*k)
      put(j===1?'balance':'oranges',x,1.064,-.019,.034)
    }
  }
}

function courtyard(work:YardWork){
  const {body,trim}=work
  const [a,b,,c,d]=yard
  const f=along(a,b),w=dist(a,b)
  const gate={x:4.229,y:.016,w:2.964,h:3.102,rise:.524}
  pierced(body.get('render'),f,w,butter,3.674,[gate])
  doorLeaf(work,f,gate,.182,0x613e28)
  arch(trim.stone,lime,archFace(f,gate.x,gate.h-gate.rise+gate.y,gate.w*.5,gate.rise),0,.169,0,.106)
  body.stone.box(lime,f,w*.5,3.66,-.109,w+.034,.206,.494)
  wall(body.get('render'),butter,f,0,w,-.03,3.593,-.258)
  // The garage along Amagergade came in 1919. Keep a yard wall here,
  // with a small storage range across the back.
  const g=shifted(along(c,b),0,4.49),v=dist(c,b)
  front(work,g,v,3.396,{family:'straw',colour:0xb09466,bays:7,door:[1,3,5],rows:[[1.108,2.762]],sash:mahogany},1898)
  pitched(body,[g.point(0,0),g.point(v,0),b,c],3.385,1.713,0x854633)
  for(const [a,b] of [[yard[1],yard[2]],[yard[2],c],[c,d]]){
    const t=along(a,b),w=dist(a,b)
    body.get('straw').box(0xc3ac7f,t,w*.5,1.765,-.18,w,3.642,.361)
    body.stone.box(0x947d61,t,w*.5,3.572,-.18,w,.146,.451)
  }
  const store=dress(g)
  for(const x of [1.32,2.191,3.092,16.98,17.861])store('cask',x,.006,.98,x)
  for(const x of [7.28,8.48,12.02])store('chest',x,0,.727,1.596)
}

export function schyth(work:YardWork){
  const {body}=work
  const bays=[9,1,3,9,3,1]
  const dormers=[[1,4,7],[0],[1],[1,4,7],[],[0]]
  for(const [i,p] of house.entries()){
    const q=house[(i+1)%house.length],f=along(p,q),w=dist(p,q)
    const gap=i===0?{x:2*w/9,w:4*w/9-.776,top:head}:i===5?{x:w*.5,w:1.39,top:head}:undefined
    front(work,f,w,eaves,{family:'render',colour:butter,sash,cap:lime,bays:bays[i],
      cellar:i===0||i===1,rows:[[1.091,head],[4.249,6.195]],door:i===3?[2]:undefined,wood:mahogany},934+57*i,gap)
    course(body.stone,lime,f,-.046,w+.046,3.735,[[-.128,-.01],[-.108,.066],[-.022,.071],[.041,.122],[.113,.122],[.131,-.011]])
    if(i===5)entrance(work,f,w*.5)
    if(i===3)dress(f)('loftWinch',w*.5,eaves+2.041,.182,0,.881)
    for(const j of dormers[i])dormer(body,f,w*(j+.5)/bays[i],eaves,.178,883+7*i+j,false,clay)
  }
  counter(work)
  courtyard(work)
  roof(work)
}
