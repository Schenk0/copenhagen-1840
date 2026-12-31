import {errands} from '../errands'
import {block,hemp,iron,light,line,oak,pine,red,tar} from '../fladen/kit'
import {random,type Batch} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {deck,end,half,plank,walk as f} from './land'

const {cos,sin,PI}=Math
const stations=[-end,-18.54,-15.31,-12.09,-8.12,-4.21,0,4.21,8.12,12.09,15.31,18.54,end]
const p=f.pos

function plankway({body,trim}:YardWork){
  const b=body.wood,r=random(18403)
  const tones=[pine,0x875f3d,0x976f4d,0x78583a,0x9f805b]
  // Match each ramp break to a sleeper so the loads bear on the posts.
  for(const [i,x] of stations.entries()){
    const top=plank(x)
    const bottom=top-.439
    const a=stations[i-1]
    b.box(tar,f,x,bottom,0,.252,.237,3.669)
    for(const s of sides){
      const n=half*s
      beam(b,tar,p(x,-.088,n),p(x,top+1.031,n),.179,.199,.015,f)
      b.box(i%3?oak:red,f,x,top+.881,n,.186,.121,.212)
      if(!i)continue
      const y=plank(a)
      if(i>2&&i<stations.length-2){
        beam(b,oak,p(a,.109,n+.151*s),p(x,bottom,n+.151*s),.153,.192)
        beam(b,oak,p(x,.109,n-.151*s),p(a,y-.447,n-.151*s),.153,.192)
      }
      beam(b,oak,p(a,y-.225,n*.83),p(x,top-.225,n*.83),.211,.244)
      // Slight natural sag between the handline's fastening points.
      line(b,hemp,p(a,y+.865,n),p(x,top+.865,n),.039,.176)
      trim.iron.box(iron,f,x,top+.805,n,.201,.054,.21)
    }
    if(!i)continue
    beam(b,oak,p(a,plank(a)-.218,0),p(x,top-.218,0),.226,.229)
    const count=Math.ceil((x-a)/.326),gap=(x-a)/count
    for(let j=0;j<count;j++){
      const u=a+(j+.5)*gap,y=plank(u)
      const reach=half-.031-r()*.058
      b.box(tones[Math.floor(tones.length*r())],f,u,y-.062,0,gap-.008,.132,2*reach)
      for(const s of sides)trim.iron.post(iron,f.point(u,s*1.339),y-.01,y+.012,.018,.021,5)
    }
  }
}

// The rope runs in the gap between the cheeks. Close the end grain and
// carry the load on an iron pin through each sheave.
function sheave(wood:Batch,metal:Batch,h:number,n:number,span:number,r:number){
  rod(wood,oak,p(-span,h,n),p(span,h,n),r,16)
  for(const s of sides){
    const x=s*span,pin=x+s*.047
    const rim=(i:number)=>p(x,h+r*sin(i*PI/8),n+r*cos(i*PI/8))
    for(let i=0;i<16;i++)wood.tri(tar,rim(i),rim(i+1),p(x,h,n))
    metal.box(iron,f,pin,h,n,.097,.117,.117)
  }
}

function sheers({body,trim}:YardWork){
  const b=body.wood
  const head=7.318
  b.box(oak,f,0,head-.275,0,.248,.187,4.144)
  for(const s of sides){
    const v=s*half
    b.box(tar,f,0,head*.5,v,.342,head,.368)
    for(const q of sides){
      beam(b,oak,p(q*4.148,deck-.166,v),p(0,head-.838,v),.237,.236)
      // A long diagonal under the projecting jib takes the fourth seat.
      if(s>0&&q>0)continue
      const reach=q===s?.413:1.324
      beam(b,pine,p(0,head-.266-reach,v),p(0,head-.267,v+q*reach),.177,.172)
    }
    for(const y of [deck+.317,head-1.039,head-.241,head-.102])
      trim.iron.box(iron,f,0,y,v,.358,.078,.389)
    // Paired sheaves on the lifting end and the return to the windlass.
    const n=s<0?-1.954:4.418
    sheave(b,body.iron,head,n,.326,.254)
    b.box(0x885735,f,s*.217,head-.085,1.346,.216,.337,8.069)
  }
  beam(b,oak,p(0,deck+.551,half),p(0,head-.189,3.986),.271,.296)
  b.box(red,f,0,head-.086,5.368,.688,.328,.318)
  line(b,hemp,p(0,head+.268,-1.954),p(0,head+.268,4.418),.038,.109)
  // The barrel and spokes are outside the rail. Keep the centre clear.
  for(const side of sides){
    beam(b,tar,p(side*.63,.128,-2.083),p(side*.63,deck+1.345,-2.083),.199,.204,.016,f)
    b.box(iron,f,side*.63,deck+1.122,-2.083,.243,.291,.266)
  }
  rod(b,pine,p(-.851,deck+1.103,-2.083),p(.854,deck+1.103,-2.083),.208,12)
  for(let i=0;i<11;i++)ring(trim.wood,hemp,at(f,-.381+.066*i,-2.083,PI*.5),0,deck+1.103,0,.218,.033)
  line(b,hemp,p(0,deck+1.103,-2.317),p(0,head,-2.225),.038,.032)
  for(let i=0;i<3;i++){
    const q=(s:number)=>p(-.937,deck+1.103+s*.715*cos(i*PI/3),-2.083+s*.715*sin(i*PI/3))
    rod(b,light,q(-1),q(1),.052)
  }
  block(f,0,-2.07,1.618,.371)
}

function skip({body,trim}:YardWork){
  const b=body.wood,n=4.418
  // Full tub suspended above the shallow cut, iron hoops binding the staves.
  const pt=(a:number,y:number,r:number)=>p(sin(a)*r,y,n+cos(a)*r)
  for(let i=0;i<23;i++){
    const a=i*PI*2/23,z=(i+.985)*PI*2/23
    b.quad(i%3?oak:pine,pt(a,.831,.571),pt(z,.831,.571),pt(z,1.943,.691),pt(a,1.943,.691),.11,.667)
    body.stone.tri(0x574033,pt(a,1.91,.688),pt(z,1.91,.688),p(.163,2.139,n-.059))
  }
  for(const y of [.91,1.113,1.735,1.894])
    ring(body.iron,iron,f,0,y,n,.585+(y-.91)*.109,.046,PI*.5,20)
  for(const s of sides){
    rod(body.iron,iron,p(s*.698,1.552,n),p(s*.051,2.891,n),.049)
    rod(b,hemp,p(0,3.242,n+s*.207),p(0,7.263,n+s*.218),.041)
  }
  ring(trim.iron,iron,f,0,2.988,n,.143,.044)
  sheave(b,body.iron,3.273,n,.147,.219)
  for(const s of sides)
    beam(body.iron,iron,p(s*.165,3.273,n),p(0,3.051,n),.048,.074)
  block(f,0,n,1.463,1.481)
}

export function barrowBridge(w:YardWork){
  plankway(w)
  sheers(w)
  skip(w)
  onDuty(f.point(-1.436,-.941),f.point(-.9,-2.13),1,'tend')
  onDuty(f.point(4.729,.983),f.point(.1,4.411),5,'watch')
  // Barrowmen use the same deck height as the player in both directions.
  errands([f.point(-end-2.07,-.37),f.point(-end,.28),f.point(-9,.34),f.point(2,.287),
    f.point(14,.332),f.point(end,.37),f.point(end+2.227,.397),f.point(end+2.497,-1.459),
    f.point(end,-.387),f.point(11,-.362),f.point(-2,-.304),f.point(-13,-.39),
    f.point(-end,-.438),f.point(-end-1.851,-1.241)],[4,3],.997,[1])
}
