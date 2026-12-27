import {finishDomestic,leafy,occupy} from '../backyards/domesticPlants'
import {random,type V} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {woodenPump} from '../nytorv/waterpost'
import {stand} from '../placement'
import {front,houses,middle,pump,width} from './plan'

const oak=0x735138,hemp=0xb18a58
const {pos:p}=front

// Match the sag of the cord to the two pins on each piece. The moving
// linen uses the shared cloth meshes, anchored at the upper hem.
function line(trim:Work,l:number,r:number,n:number,y:number){
  const put=dress(front)
  const span=r-l
  const height=(t:number)=>y-1.621*t*(1-t)-.159*t
  for(const i of [0,1]){
    const x=i?r:l,k=height(i)
    trim.wood.box(oak,front,x,k,(-12.012+n)*.5,.098,.109,-n-12.012)
    trim.iron.box(0x443a34,front,x,k-.292,-12.274,.136,.848,.181)
    rod(trim.iron,0x443a34,p(x,k-.681,-12.26),p(x,k,n+.121),.029,6)
    trim.wood.box(oak,front,x,k,n,.126,.136,.157)
  }
  for(let i=0;i<24;i++){
    const a=i/24,b=a+1/24
    rod(trim.wood,hemp,p(l+a*span,height(a),n),p(l+b*span,height(b),n),.012,5)
  }
  const colours=[0xfff7dc,0xcacfc4,0xc1896c,0xecdcbf,0xf5ebd7,0x839ca8,0xf8efd3]
  for(const [i,tone] of colours.entries()){
    const t=(i+.5)/colours.length,x=l+span*t
    const sheet=i%3!==2,w=sheet?1.09:.702,d=w*.5/span
    const a=height(t-d),b=height(t+d)
    put(sheet?'sheet':'towel',x,(a+b)*.5,n,0,[w/(sheet?1.172:.769),i%2?.971:1.248,1.076],0,Math.atan((b-a)/w),tone)
    for(const s of sides)trim.wood.box(0xa98250,front,x+s*w*.463,height(t+s*d),n,.042,.131,.056)
  }
}

// The trellis is close enough to see the folded lips of individual
// flowers. Turn the cups outwards and slightly up into the light.
function bloom(trim:Work,x:number,n:number,y:number,r:number,turn:number){
  const b=trim.get('chips'),core=p(x,y,n)
  const edge=(a:number,size:number,z:number)=>{
    const u=r*size*Math.cos(a),v=r*size*Math.sin(a)
    return p(x+u,y+.89*v+z*r*.43,n+.43*v-z*r*.89)
  }
  for(let i=0;i<5;i++){
    const a=turn+i*Math.PI*.4
    for(const j of [0,1]){
      const mid=a+j*.642,size=1-j*.372
      const l=edge(mid-.737,size*.833,.178+j*.32),h=edge(mid,size,.343+j*.312),q=edge(mid+.737,size*.833,.178+j*.32)
      const tone=j?0xe98a83:i%2?0xc85557:0xd06864
      b.tri(tone,core,l,h)
      b.tri(tone,core,h,q)
    }
    b.tri(0xf4be53,edge(a,.216,.433),edge(a+.4*Math.PI,.216,.433),edge(a,0,.512))
  }
}

function flowers(trim:Work,x:number,high:number){
  const rng=random(Math.round(917*x))
  const n=-12.556
  const put=dress(front)
  put('plantpot',x,.006,n,.149,1.634)
  occupy(front,x,n,.42,.421)
  for(const s of sides){
    rod(trim.wood,oak,p(x+s*.087,.129,n),p(x+s*.29,high,-12.422),.019,6)
  }
  for(let j=0;j<4;j++){
    const y=high*(j+1)/4
    rod(trim.wood,0x946641,p(x-.38,y,n+.096),p(x+.38,y,n+.096),.015,5)
  }
  for(const s of sides){
    let u=x+.051*s
    for(let i=0;i<9;i++){
      const y=.342+i*(high-.378)/9
      const v=x+s*(.164+rng()*.216)
      rod(trim.wood,0x6a6b3a,p(u,y,n),p(v,y+(high-.378)/9,n),.01,5)
      leafy(trim,front,u,n-.058,y,.381,.471,0x96a06a)
      if(i>1&&rng()>.318)for(const d of sides){
        const a=u+d*.077,z=n-.167-.056*rng(),h=y+.117+rng()*.159
        rod(trim.wood,0x748242,p(u,y,n),p(a,h,z),.006,4)
        bloom(trim,a,z,h,.047+rng()*.027,rng()*Math.PI)
      }
      u=v
    }
  }
}

function wash(trim:Work){
  const n=-12.977,put=dress(front),set=stand(front)
  woodenPump(shifted(front,pump,n),3)
  set('waterPail',pump-.529,n,.251)
  const x=pump+1.089
  set('washTub',x,n,.167,1.303)
  const cloth=(i:number,j:number):V=>{
    const v=[.201,.387,.469,.558,.577][i]
    const y=[.574,.618,.724,.577,.233][i]
    return p(x-.202+.043*j,y+.023*Math.sin(j*1.615+i*.331),n-v)
  }
  for(let i=0;i<4;i++)for(let j=0;j<10;j++)
    trim.get('whitewash').quad(j===1||j===8?0x915c54:0xe6e1d6,cloth(i,j),cloth(i+1,j),cloth(i+1,j+1),cloth(i,j+1))
  const water=trim.get('water')
  for(let i=0;i<16;i++){
    const edge=(j:number)=>p(x+.392*Math.cos(Math.PI*j/8),.548,n+.392*Math.sin(Math.PI*j/8))
    water.tri(0x7d9690,p(x,.548,n),edge(i),edge(i+1))
  }
  set('wicker',pump-1.407,n+.175,-.159,.981)
  put('bundle',pump-1.396,.279,n+.175,.161,.724)
}

export function yard(trim:Work){
  // The tub, pail and broom occupied the old generated bay 16.
  const x=16.5*(width/18),put=dress(front),set=stand(front)
  set('tub',x,.535,3*.035)
  put('pail',x-.985,.01,.524,.43,.885)
  put('broom',x-.39,.012,.139,.04,1,0,.147)
  trim.drain(front,width,-1,601)
  for(const h of houses){
    const u=middle(h)
    for(let i=-3;i<=3;i++){
      const a=u+i*.174
      trim.wood.box(i%2?0x8c785f:0x75634f,front,a,.083,1.39,.167,.043,.787)
      for(const s of sides)trim.iron.post(0x443d32,front.point(a,1.39+s*.247),.104,.115,.014,.013,5)
    }
  }
  line(trim,9.038,17.793,-13.253,4.817)
  line(trim,33.821,42.841,-13.702,4.31)
  wash(trim)
  flowers(trim,11.284,2.553)
  flowers(trim,15.683,3.126)
  flowers(trim,34.278,2.811)
  flowers(trim,38.075,3.164)
  finishDomestic(trim)
}
