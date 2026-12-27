import type {Group} from 'three'
import {finishDomestic,leafy,plot,rose} from '../backyards/domesticPlants'
import {along,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {shifted,sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {overheadGate,prop} from '../world'
import {axis as f,basin,child,gate,opposite,point} from './elephant'
import {box} from './site'

const {PI,sin,cos}=Math
const oak=0x875b3f,umber=0x59402f,green=0x476259
const put=dress(f),set=stand(f),p=f.pos

function gardenGate(w:Work){
  const {wood}=w,{x,d,half}=gate
  const rng=random(1290)
  for(const s of sides){
    const u=x+s*half,v=s<0?-6.488:10.282,span=v-u
    const count=Math.ceil(Math.abs(span)/.198)
    for(let i=0;i<count;i++){
      const a=u+span*(i+.5)/count,h=1.278+.114*rng()
      wood.box([0x775442,0x775f4d,0x785643][i%3],f,a,h/2,-d,Math.abs(span)/count-.014,h,.051)
    }
    const posts=Math.ceil(Math.abs(span)/2.413)
    for(let i=0;i<=posts;i++){
      const a=u+span*i/posts,h=i===0?1.633:1.482
      wood.box(i===0?green:umber,f,a,h*.5,-d,.134,h,.134)
      wood.box(oak,f,a,h,-d,.159,.048,.161)
    }
    for(const h of [.236,1.116])wood.box(umber,f,u+span*.5,h,-d-.053,Math.abs(span),.093,.052)
    prop(box(f,u-s*.063,v+s*.063,-d-.091,-d+.067))
    // The hinges are on the near side. Leave both halves folded clear
    // of the drinking-water pails and of the path under the roses.
    const leaf=along(point(u,d-.103),point(u+s,d-.337))
    for(let i=0;i<7;i++)wood.box(green,leaf,.073+i*.141,.659,0,.131,1.215-.021*i,.049)
    for(const h of [.238,1.046]){
      wood.box(0x5b7365,leaf,.492,h,.042,.973,.091,.042)
      w.iron.box(0x493531,leaf,.233,h,-.037,.475,.038,.023)
    }
    rod(wood,green,leaf.pos(.063,.283,.043),leaf.pos(.932,1.003,.043),.047,4)
    prop(box(leaf,-.037,.997,-.061,.071))
  }
  plot(w,shifted(f,x-2.248,-d-.011),4.496,2.073,2,188)
  overheadGate(box(f,x-1,x+1,-d-1.071,-d-1.773),2.266)
}

function tub(w:Work){
  const {x,d,y,r}=basin
  const edge=(i:number,r:number)=>point(x+r*cos(PI*i/12),d+r*sin(PI*i/12))
  put('washTub',x,.002,-d,-.126,1.38)
  w.get('water').surface(0xffffff,Array.from({length:24},(_,i)=>edge(i,r-.024)),()=>y,
    ([u,v])=>[.5+(u-x)*.78,.5+(v-d)*.411])
  prop(Array.from({length:12},(_,i)=>edge(i*2,r+.012)))
  prop(rectangle(child,0,-.015,.423,.389))
  set('waterPail',x-.963,-d+.747,.537)
  set('case',x+.591,-d-.961,-.045)
  put('rugs',x+.624,.354,-d-.973,.192,.852)
  set('wicker',x-.204,-d-1.019,.113)
  set('pail',-3.313,-10.143,.211)
}

function laundry(w:Work){
  const l=-6.107,span=7.067,n=-gate.d+.253
  const h=(t:number)=>2.489-.32*sin(PI*t),a=(t:number)=>p(l+t*span,h(t),n)
  for(const t of [0,1])w.wood.post(umber,f.point(l+span*t,n),0,2.636,.067,.053,7)
  for(let i=0;i<12;i++)rod(w.wood,oak,a(i/12),a((i+1)/12),.009,4)
  for(const [i,t] of [.112,.319,.533,.719,.893].entries()){
    const x=l+t*span,y=h(t),narrow=i===3||i===4
    put(narrow?'towel':'sheet',x,y,n,0,[.89,1.056-.067*(i%3),1.179],0,-.14*cos(PI*t),
      [0xecdcb6,0xc0caca,0xfaedd6,0x91634e,0xe9d2a3][i])
    for(const s of sides){
      const offset=s*(narrow?.359:.549)
      w.wood.box(0xc39660,f,x+offset,h(t+offset/span),n,.028,.118,.043)
    }
  }
  prop(box(f,l-.069,l+span+.069,n-.109,n+.118))
}

function street(){
  // A small doorstep trade. Keep the curb and the street crossings free.
  const seller=point(4.781,-.669),buyer=point(5.185,-2.894)
  set('stool',4.781,.669,.138)
  onDuty(seller,buyer,16,'sell')
  set('table',4.926,1.919)
  for(let i=0;i<3;i++)put('plaice',4.655,.803,1.704+.207*i,-.133+i*.117,.977)
  put('herring',5.145,.803,1.778)
  put('leeks',5.169,.804,2.085,-.067,.823)
  set('greens',4.02,1.891,-.173,.936)
  set('wicker',5.904,1.839,.223)
  put('cabbage',5.941,.219,1.828,.3,.954)
  onDuty(buyer,point(5.166,-2.013),3,'browse')
  onDuty(point(3.897,-2.789),seller,7,'talk')

  const a=opposite.point(-1.705,1.898),b=opposite.point(-2.875,.729)
  onDuty(a,b,4,'talk')
  onDuty(b,a,8,'watch')
  const parcels=stand(opposite)
  parcels('chest',-3.867,.544,PI*.5)
  dress(opposite)('bundle',-3.923,.468,.581,.231)
  parcels('wicker',-3.462,1.865,-.126)
}

export function yard(parent:Group){
  const w=new Work()
  gardenGate(w)
  laundry(w)
  tub(w)
  plot(w,shifted(f,-6.719,-8.331),3.211,2.591,1,103)
  plot(w,shifted(f,6.11,-8.437),4.227,3.682,5,109)
  plot(w,shifted(f,-3.816,-12.598),4.388,2.607,0,131)
  onDuty(point(-1.597,14.137),point(-.729,14.469),8,'stoop')
  for(const [x,d,k] of [[1.141,8.589,1.142],[1.536,8.579,.841],[2.114,8.655,1.381],[3.157,11.838,1.237]]){
    set('plantpot',x,-d,0,k)
    leafy(w,f,x,-d,.184*k,.518*k,.483*k)
    for(let j=0;j<5;j++){
      const a=j*2.39,u=x+.131*k*cos(a),v=-d+.113*k*sin(a),h=k*(.536+.077*sin(5*a))
      rod(w.wood,0x617343,p(x,k*.213,-d),p(u,h,v),.006,4)
      rose(w,f,u,v,h,k*.053,j%3?0xba4033:0xf7deba)
    }
  }
  finishDomestic(w)
  w.finish(parent,'Elephantgade · Kaalhave',point(2,12),84)
  street()
}
