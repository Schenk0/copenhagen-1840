import {DoubleSide,MeshStandardMaterial} from 'three'
import {counter,shadeCounters} from '../display'
import {Batch,random,type Frame,type P} from '../geometry'
import {panel} from '../joinery'
import {MarketCloth} from '../marketCloth'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {cityPlan} from '../traders'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {outline,sphere,turnings} from '../trinity/carving'
import {tau} from './site'

type Goods='books'|'silk'|'gold'
const vellum=[0xdac498,0xeca991,0xe9e5be,0xc0ad9e,0xd7d8ec]
const dye=[0xe8c5a5,0xf6efda,0xc0e2e8,0xdae2b2,0xecdee9]
const shelf=.927

function cabinet(w:Chapel,f:Frame,d:number,c:number,bowed:boolean){
  const {body,trim,fine}=w
  const p=f.pos
  const low=.81,top=3.271
  const span=2*d
  const z=(v:number)=>.063+(bowed?.337*(1-v*v):0)
  const back=0x594132
  body.wood.box(0x30271f,f,0,(low+top)*.5,-.726,span,top-low+.237,.106)
  body.wood.box(back,f,0,top-.036,-.358,span,.139,.777)
  body.wood.box(0x674231,f,0,low+.02,-.347,span,.181,.772)
  for(const s of sides){
    body.wood.box(back,f,s*d,2.01,-.344,.083,2.522,.818)
    body.wood.box(c,f,s*d,1.951,.044,.126,2.74,.151)
    trim.wood.box(c,f,s*(d+.064),1.966,.109,.067,2.739,.103)
    trim.wood.box(c,f,s*d,top-.108,.084,.257,.231,.277)
    trim.wood.box(c,f,s*d,low,.067,.216,.122,.311)
  }
  const r=bowed?4:3
  const a=(i:number)=>2*i/r-1
  const h=top-.081
  const y=low+.083
  for(let i=0;i<r;i++){
    const u=a(i),v=a(i+1)
    const outer=z(u),inner=z(v)
    const q=(t:number,l:number,offset=0)=>p(t*d,l,z(t)+offset)
    body.get('crownGlass').quad(0xc3bba4,q(u,y),q(u,h),q(v,h),q(v,y),1,5)
    body.wood.quad(c,q(u,.247),q(u,y),q(v,y),q(v,.247))
    body.stone.quad(0x8e7962,q(u,.038),q(u,.253),q(v,.253),q(v,.038))
    body.wood.quad(c,q(u,h),q(u,top+.036),q(v,top+.036),q(v,h))
    // Both horizontal reveals follow the segmented curve of the bow.
    const deck=(t:number,y:number)=>p(t*d,y,-.619)
    body.wood.quad(back,q(u,shelf,-.016),q(v,shelf,-.016),deck(v,shelf),deck(u,shelf))
    body.wood.quad(c,q(u,top+.036),q(v,top+.036),deck(v,top+.036),deck(u,top+.036))
    body.wood.quad(back,q(u,h),q(v,h),deck(v,h),deck(u,h))
    trim.wood.quad(c,q(u,shelf,-.016),q(v,shelf,-.016),q(v,y),q(u,y))
    for(const k of [.241,.849,h]){
      body.wood.quad(c,q(u,k-.04,.073),q(u,k+.039,.073),q(v,k+.039,.073),q(v,k-.04,.073))
      trim.wood.quad(c,q(u,k+.039,.073),q(v,k+.039,.073),q(v,k+.039,-.111),q(u,k+.039,-.111))
      trim.wood.quad(c,q(u,k-.04,.073),q(v,k-.04,.073),q(v,k-.04,-.111),q(u,k-.04,-.111))
    }
    const stile=bowed?.043:.034
    if(i>0)trim.wood.box(c,f,d*u,1.721,z(u)+.016,stile,2.892,.067)
    for(let j=1;j<5;j++){
      const level=y+(h-y)*j/5
      const t=j===3?.036:.021
      rod(trim.wood,c,p(d*u,level,outer+.012),p(d*v,level,inner+.012),t,5)
    }
    if(bowed){
      const inlay=(t:number,y:number)=>p((u+(v-u)*t)*d,y,outer+(inner-outer)*t+.023)
      for(const s of sides){
        const h=s>0?.719:.354
        rod(fine.wood,0x776047,inlay(.112,h),inlay(.885,h),.014,5)
        rod(fine.wood,0x776047,inlay(s>0?.112:.885,.354),inlay(s>0?.112:.885,.719),.014,5)
      }
    }
  }
}

function bookstall(w:Chapel,f:Frame,shadow:Batch,d:number,k:number){
  const r=random(1821+k)
  const put=dress(f)
  const main=counter(shadow,f,shelf,-.052)
  for(const i of [-1,0,1]){
    const x=i*.481
    const id=k%2&&i?'books':'volumes'
    main(id,x,(r()-.47)*.043,.044-r()*.102,.849,vellum[(i+k+6)%5])
    if(k%2===0&&i!==1)put('stationery',x,shelf+.191,-.067,.041,.75)
  }
  const atlas=k===1
  for(let j=0;j<(atlas?1:3);j++){
    const y=shelf+.399+j*.448
    w.trim.wood.box(0x6a4830,f,0,y-.034,-.456,2*d,.067,.361)
    const row=counter(shadow,f,y,-.487)
    for(const i of [-1,0,1]){
      const x=i*.491
      const id=r()<.397?'calf':'volumes'
      row(id,x,r()*.039,-.031+r()*.082,.875+r()*.023,dye[Math.floor(r()*5)])
    }
  }
  if(atlas)cityPlan(w.trim,f,0,2.361,-.439,1.283)
}

function textiles(w:Chapel,f:Frame,t:MarketCloth,s:Batch,d:number,i:number){
  const stock=counter(s,f,shelf,-.226)
  for(const k of [-1,0,1]){
    const col=dye[(i*3+k+6)%dye.length]
    stock(k===1?'bolts':'rugs',k*.48,-.032,k===1?Math.PI*.5:.123*k,.871,col)
  }
  const base=2.888
  rod(w.trim.wood,0x4e3321,f.pos(-d,base,-.433),f.pos(d,base,-.433),.026,6)
  for(let j=0;j<3;j++){
    const x=(j-1)*.477
    t.hanging(f,x,base,-.451,.431,1.089+.167*((i+j)%3),i*3+j)
  }
}

function silverware(b:Batch,f:Frame,x:number,h:number,n:number,s:number,urn:boolean){
  const silver=0xdedbc8
  const profile:P[]=urn?
    [[0,.047],[.019,.052],[.051,.026],[.073,.046],[.112,.061],[.153,.068],[.201,.049],[.234,.026],[.249,.041],[.256,.043],[.268,.038],[.271,0]]:
    [[0,.047],[.009,.053],[.016,.031],[.043,.009],[.068,.011],[.073,.026],[.086,.034],[.196,.057],[.204,.055],[.201,.052],[.171,.048],[.173,0]]
  turnings(b,silver,f,x,n,profile.map(([y,r])=>[h+s*y,s*r]),12)
  if(urn){
    for(const j of sides)outline(b,brass,f,x+j*.064*s,h+.184*s,n,.032*s,.045*s,.009*s,10)
    sphere(b,gilt,f,x,h+.281*s,n,.017*s,7)
  }else{
    outline(b,gilt,f,x,h+.169*s,n,.045*s,.012*s,.004*s,12)
  }
}

function goldsmith(w:Chapel,f:Frame,b:Batch,d:number,k:number){
  const plum=0x702c21
  const deep=0x3e231d
  const y=shelf+.141
  w.trim.wood.box(plum,f,0,y-.073,-.16,d*1.748,.134,.477)
  for(let i=-2;i<=2;i++){
    const x=i*.281
    const size=.816+.119*(3-Math.abs(i))
    silverware(b,f,x,y,-.16,size,(i+k)%2===0)
  }
  // Velvet boards with watches and fine linked chains in the upper light.
  for(const s of sides){
    const x=s*d*.427,n=-.451
    w.trim.wood.box(deep,f,x,1.949,n,d*.713,.816,.106)
    panel(w.fine.wood,f,x,1.949,n+.051,d*.707,.789,0x826145,plum)
    for(const j of sides){
      const xx=x+d*.154*j
      const len=.467+.063*(s+j)
      const z=n+.123
      const p=(u:number,v:number)=>f.pos(xx+u,2.257-v*len,z)
      for(const sign of sides){
        let last=p(sign*.09,0)
        for(let i=1;i<=9;i++){
          const t=i/9,q=p(sign*.09*(1-t*t),t)
          rod(b,gilt,last,q,.004,4)
          last=q
        }
      }
      const y=2.257-len-.051
      outline(b,gilt,f,xx,y,z,.057,.058,.009,14)
      for(let j=0;j<12;j++){
        const point=(k:number)=>f.pos(xx+.057*Math.cos(tau*k/12),y+.057*Math.sin(tau*k/12),z)
        w.fine.stone.tri(cream,f.pos(xx,y,z),point(j),point(j+1))
      }
      for(const angle of [1.73,3.728])rod(w.fine.wood,deep,f.pos(xx,y,z+.003),
        f.pos(xx+.039*Math.cos(angle),y+.041*Math.sin(angle),z+.003),.003,4)
    }
  }
}

export function displays(w:Chapel){
  const t=new MarketCloth(),shadows=new Batch(),precious=new Batch()
  function windows(f:Frame,gap:number,doors:number,goods:Goods[],c:number){
    const d=Math.min(gap*.393,.964)
    for(const [k,item] of goods.entries()){
      if(doors===k)continue
      const g=shifted(f,gap*(k+.5),0)
      const bowed=item!=='silk'
      cabinet(w,g,d,c,bowed)
      if(item==='books')bookstall(w,g,shadows,d,k)
      if(item==='silk')textiles(w,g,t,shadows,d,k)
      if(item==='gold')goldsmith(w,g,precious,d,k)
    }
  }
  function finish(){
    t.mesh(w.trim.group)
    shadeCounters(w.trim.group,shadows)
    precious.mesh(w.fine.group,new MeshStandardMaterial({
      vertexColors:true,metalness:.63,roughness:.236,side:DoubleSide,
    }))
  }
  return {windows,finish,t}
}
