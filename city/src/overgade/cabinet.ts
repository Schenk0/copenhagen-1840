import {type Batch,type Frame} from '../geometry'
import {type Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {chair,desk} from './plan'

const rose=0x8c4126,dark=0x512b1f,maple=0xf5c580,ebony=0x33231e,amber=0xc0753e
const gold=0xe4ae54,brass=0xb98337,velvet=0x275953
export const hinge=.862,pull={x:-.399,y:.468,n:.079}

export function knob(b:Batch,c:number,f:Frame,x:number,y:number,n:number,r:number){
  turnings(b,c,f,x,n,[[y-r,0],[y-r*.61,r*.79],[y,r],[y+r*.61,r*.79],[y+r,0]],8)
}

function edging(b:Batch,c:number,f:Frame,x:number,y:number,n:number,w:number,h:number,t:number){
  for(const s of sides){
    b.box(c,f,x,y+s*h*.5,n,w+t,t,.003)
    b.box(c,f,x+s*w*.5,y,n,t,h,.003)
  }
}

// Two veneers meet along the spine of each point. The whole rose turns
// with the fall, exposing the green writing surface on the reverse.
function rosewood(b:Batch,f:Frame,x:number,y:number,n:number,r:number){
  const at=(i:number,u:number)=>f.pos(x+Math.cos(i*Math.PI/8)*u,y+Math.sin(i*Math.PI/8)*u,n)
  const p=f.pos(x,y,n)
  for(let i=0;i<16;i+=2){
    const l=at(i-1,.338*r),q=at(i+1,.338*r),tip=at(i,i%4?.751*r:r)
    b.tri(maple,p,l,tip)
    b.tri(ebony,p,tip,q)
  }
  for(let i=0;i<32;i++){
    const a=i/2,d=(i+1)/2
    b.quad(i%2?maple:amber,at(a,1.016*r),at(a,1.081*r),at(d,1.081*r),at(d,1.016*r))
  }
}

export function fall(b:Batch,f:Frame){
  const h=.516,w=.996
  b.box(rose,f,0,h*.5,0,w,h,.043)
  for(const s of sides){
    const p=f.pos(s*.407,h/2,.022)
    b.tri(0xbd6337,p,f.pos(s*.194,.065,.022),f.pos(s*.194,h-.065,.022))
    b.tri(ebony,p,f.pos(s*.194,.091,.0224),f.pos(s*.194,h-.091,.0224))
    b.tri(amber,p,f.pos(s*.201,.112,.0228),f.pos(s*.201,h-.112,.0228))
    b.box(gold,f,s*.399,pull.y,.031,.102,.049,.022)
    rod(b,brass,f.pos(s*.399,pull.y,.041),f.pos(s*.399,pull.y,pull.n),.013,7)
    knob(b,gold,f,s*.399,pull.y,pull.n,.021)
  }
  edging(b,maple,f,0,h*.5,.024,.923,.449,.011)
  edging(b,ebony,f,0,h*.5,.024,.891,.415,.006)
  rosewood(b,f,0,h*.5,.024,.182)
  b.box(velvet,f,0,h*.5,-.022,.931,.448,.004)
  edging(b,0xd4a347,f,0,h*.5,-.025,.897,.409,.006)
}

function drawers(w:Work){
  const f=desk,p=f.pos,b=w.wood
  for(let i=0;i<3;i++){
    const y=.271+i*.222
    raised(b,rose,f,0,y,-.041,1.019,.211,.039,.011)
    edging(b,amber,f,0,y,.001,.962,.161,.008)
    for(const s of sides){
      const x=.336*s
      raised(w.iron,brass,f,x,y,.003,.121,.064,.012,.005)
      for(let j=0;j<8;j++){
        const bail=(i:number)=>p(x+.051*Math.cos(i*Math.PI/8),y-.053*Math.sin(i*Math.PI/8),.025+.016*Math.sin(i*Math.PI/8))
        rod(w.iron,gold,bail(j),bail(j+1),.007,5)
      }
    }
    w.iron.box(brass,f,0,y,.004,.041,.067,.013)
    w.wood.box(ebony,f,0,y,.012,.009,.033,.005)
  }
  b.box(amber,f,0,1.121,-.409,1.087,.531,.406)
  // A miniature arcade flanked by ranks of pigeonholes and drawers.
  for(const s of sides){
    const x=s*.322
    for(let i=0;i<4;i++){
      const y=.946+.115*i
      raised(b,i%2?0xe1a05f:0xe9b16c,f,x,y,-.201,.305,.106,.066,.007)
      knob(w.iron,ebony,f,x,y,-.114,.016)
    }
    turnings(b,maple,f,s*.146,-.113,[[.879,.026],[.907,.026],[.923,.018],[1.281,.015],[1.309,.031]],8)
    b.box(dark,f,s*.458,1.124,-.072,.061,.502,.123)
  }
  b.box(ebony,f,0,1.099,-.187,.262,.44,.066)
  for(let i=0;i<14;i++){
    const at=(i:number,r:number)=>p(r*Math.cos(i*Math.PI/14),1.227+r*Math.sin(i*Math.PI/14),-.123)
    b.quad(i%2?maple:amber,at(i,.095),at(i,.146),at(i+1,.146),at(i+1,.095))
  }
  for(const v of [.968,1.027,1.077])b.box(amber,f,0,v,-.102,.22,.018,.101)
}

function casework(w:Work){
  const f=desk,p=f.pos,b=w.wood
  b.box(dark,f,0,.485,-.333,1.191,.694,.583)
  b.box(rose,f,0,1.554,-.314,1.169,.335,.576)
  b.box(ebony,f,0,1.562,-.037,1.039,.271,.041)
  for(const s of sides){
    for(const n of [-.554,-.071]){
      turnings(b,ebony,f,s*.514,n,[[.006,.049],[.017,.053],[.103,.049],[.122,.068],[.148,.074]],8)
    }
    const x=s*.556
    b.box(rose,f,x,1.099,-.321,.111,.604,.588)
    b.box(rose,f,x,1.581,-.025,.098,.337,.067)
    for(const [a,d] of [[.155,.823],[.851,1.391]]){
      turnings(b,ebony,f,x,.017,[[a,.046],[a+.09,.048],[d-.081,.039],[d,.048]],10)
      for(const y of [a+.034,d-.033])w.iron.post(brass,f.point(x,.017),y-.033,y+.033,.055,.057,10)
    }
    raised(b,0xad572f,f,s*.254,1.563,-.016,.494,.238,.029,.012)
    edging(b,maple,f,s*.254,1.563,.017,.452,.196,.007)
    rosewood(b,f,s*.254,1.563,.019,.082)
    b.tri(rose,p(0,1.958,.014),p(0,1.759,.014),p(s*.548,1.759,.014))
    b.tri(dark,p(0,1.958,-.579),p(0,1.759,-.579),p(s*.548,1.759,-.579))
    b.quad(rose,p(0,1.958,.014),p(s*.548,1.759,.014),p(s*.548,1.759,-.579),p(0,1.958,-.579))
    beam(b,dark,p(s*.595,1.742,.028),p(0,1.966,.028),.07,.037,.006)
    rod(w.iron,gold,p(s*.532,1.754,.052),p(0,1.951,.052),.007,5)
  }
  for(const [y,n] of [[.154,.035],[hinge-.027,.022],[1.406,.014],[1.712,.045]])
    b.box(dark,f,0,y,-.293,1.232,.044,.586+2*n)
  course(b,amber,f,-.63,.63,1.741,[[-.024,-.027],[-.016,.033],[.012,.046],[.024,.033],[.025,-.587]])
  for(let i=0;i<19;i++){
    const a=Math.PI*(i+.1)/19,d=a+.127
    const ray=(t:number)=>p(.197*Math.cos(t),1.779+.112*Math.sin(t),.017)
    w.iron.tri(i%2?brass:gold,p(0,1.769,.017),ray(a),ray(d))
  }
  drawers(w)
}

export function lyre(w:Work,f:Frame,y:number,finished:boolean){
  const p=f.pos,b=w.wood,c=finished?dark:0xb07842,light=finished?amber:0xd9a661
  for(const s of sides){
    beam(b,c,p(s*.217,y,-.258),p(s*.192,y+.421,-.175),.043,.044,.006)
    beam(b,c,p(s*.205,y,.212),p(s*.192,y+.42,.174),.039,.048,.005)
    beam(b,c,p(s*.19,y+.407,-.18),p(s*.218,y+.891,-.247),.042,.044,.006)
    b.box(c,f,s*.189,y+.407,0,.041,.082,.384)
    // Two opposed C-scrolls form the sides of the lyre.
    const rib=(j:number)=>{
      const t=j/12
      return p(s*(.087+.038*Math.cos(t*2*Math.PI)-.086*Math.exp(-t*18)),
        y+.502+.303*t,-.19-.047*t)
    }
    for(let i=0;i<12;i++)rod(b,light,rib(i),rib(i+1),.014,6)
    knob(b,c,f,s*.126,y+.812,-.241,.026)
  }
  for(const n of [-.18,.18])b.box(c,f,0,y+.406,n,.408,.082,.042)
  b.box(c,f,0,y+.838,-.245,.456,.064,.054)
  raised(b,light,f,0,y+.876,-.272,.478,.082,.069,.015)
  b.box(c,f,0,y+.496,-.189,.216,.038,.045)
  if(finished){
    b.box(velvet,f,0,y+.446,0,.435,.047,.427)
    raised(b,0x45736a,f,0,y+.459,.205,.425,.036,.012,.008)
    for(let i=-2;i<=2;i++)rod(w.iron,gold,p(i*.021,y+.509,-.194),p(i*.021,y+.809,-.235),.004,4)
  }
}

export function furniture(w:Work){
  casework(w)
  lyre(w,chair,0,true)
}
