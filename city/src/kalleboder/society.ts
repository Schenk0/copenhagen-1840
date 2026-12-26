import type {Group} from 'three'
import {panes} from '../broend/joinery'
import type {Frame} from '../geometry'
import {house,face} from '../holmen/yard/plan'
import {Work,cornice,sides,shifted,arch,archFace} from '../mason'
import {course,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {turnings,sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {benches,deep,hall as g,half,high} from './site'

const pearl=0xe6dcc5,ivory=0xf2e5ce,ochre=0xc9ac75,blue=0x8e9b90
const stove=0x46382b,walnut=0x613923,brass=0xc0995a
const h=house(g.point(-half,0),g.point(half,0),deep)
const mid=deep*.5
const {PI,sin,cos}=Math

function panel(w:YardWork,f:Frame,width:number,cut:boolean){
  const n=-.336
  for(const s of sides){
    const gap=cut?1.32:0
    const l=width/2-gap
    const x=width/2+s*(gap+l/2)
    w.body.wood.box(blue,f,x,.728,n,l,1.49,.082)
    const count=Math.floor(l/1.003)
    for(let i=0;i<count;i++){
      const u=x-l*.5+(i+.5)*l/count
      w.trim.wood.box(0xb9b5a1,f,u,.74,n-.033,l/count-.122,1.086,.092)
    }
    for(const y of [.161,1.316,1.463])w.trim.wood.box(y<.3?stove:0xbdb7a5,f,x,y,n-.076,l,.086,.093)
  }
}

// The Danish Royal Library photograph shows soft valances across the
// long lights, projecting panelling and very plain plank benches.
function light(w:YardWork,f:Frame,o:Hole,i:number){
  const {x,y,h}=o
  panes(w,f,o,-.149,ivory,4,8)
  const inner=w.trim.get('whitewash')
  for(let j=0;j<20;j++){
    const hem=(k:number,r:number)=>{
      const u=k/20
      const d=.124*sin(u*PI)+.061*sin(i+18.4*u)
      return f.pos(x+(u-.5)*(o.w+.223),y+h+.254-(.669+d)*r,-.413-.027*cos(k*2.824)-.047*r)
    }
    inner.quad(j%2?0xdfd5bd:ivory,hem(j,0),hem(j+1,0),hem(j+1,1),hem(j,1),.124,.727)
  }
  w.body.wood.box(0xbda577,f,x,y+h+.262,-.421,o.w+.338,.097,.171)
  w.body.stone.box(0xb0a68d,f,x,y-.078,-.084,o.w+.353,.154,.611)
}

function walls(w:YardWork){
  const {body,trim}=w
  for(let j=0;j<4;j++){
    const {w:width,f}=face(h,j)
    const lights:Hole[]=[]
    if(j%2===0){
      for(const k of [-2,-1,0,1,2]){
        const x=width*.5+k*3.497
        if(!k&&!j)lights.push({x,y:-.131,w:2.508,h:3.298},{x,y:3.787,w:2.508,h:2.026})
        else lights.push({x,y:1.591,w:2.327,h:4.216})
      }
    }
    pierced(body.get('render'),f,width,ochre,high,lights)
    pierced(body.get('whitewash'),shifted(f,0,-.286),width,ivory,high,lights)
    for(const [i,o] of lights.entries()){
      recess(body.stone,f,o,pearl,.286)
      if(o.y>0)light(w,f,o,i)
      else{
        for(const s of sides){
          body.wood.box(stove,f,o.x+s*1.323,1.562,-.081,.167,3.291,.64)
          body.wood.box(0x456053,f,o.x+s*1.944,1.567,.134,1.118,3.13,.124)
          for(const y of [.778,2.284]){
            trim.wood.box(blue,f,o.x+s*1.944,y,.216,.878,1.281,.073)
            trim.wood.box(0x4c5a51,f,o.x+s*1.944,y,.247,.791,1.186,.042)
          }
        }
        body.wood.box(stove,f,o.x,3.218,-.103,2.816,.214,.673)
        body.stone.box(pearl,f,o.x,3.436,.132,3.204,.269,.51)
      }
    }
    panel(w,f,width,!j)
    cornice(body,f,width,high-.014,pearl)
    for(const y of [6.453,6.627,6.886])body.wood.box(pearl,f,width/2,y,-.398,width,.118,.282+(y-6.453)*.77)
  }
  // The pane above the entry is outlined against the deep lintel.
  const p=g.pos
  body.get('floorboards').quad(0xc69e70,p(-half,.042,0),p(half,.042,0),
    p(half,.042,-deep),p(-half,.042,-deep),8.47,4.683)
  body.get('whitewash').quad(ivory,p(-half,high,-deep),p(half,high,-deep),
    p(half,high,0),p(-half,high,0),7.65,4.381)
  for(const x of [-4.6,0,4.6])body.wood.box(pearl,g,x,high-.082,-mid,.142,.181,deep)
  pitched(body,h.p,high,5.092,0x944127,.23)
}

function balcony(w:YardWork,s:number){
  const {body,trim}=w
  const x=s*7.069
  for(const d of [3.854,7.921]){
    turnings(body.wood,pearl,g,x,-d,[[0,.165],[.335,.165],[.351,.121],[.448,.142],
      [.491,.116],[2.841,.097],[2.99,.146],[3.081,.19],[3.164,.191]],10)
    body.wood.box(blue,g,x,3.162,-d,.416,.113,.414)
  }
  body.wood.box(0xc4bda9,g,s*8.179,3.391,-mid,2.696,.272,deep-.549)
  body.wood.box(blue,g,s*6.86,3.513,-mid,.108,.071,deep-.549)
  for(const y of [3.623,4.376])body.wood.box(pearl,g,s*6.856,y,-mid,.154,.131,deep-.701)
  for(let i=0;i<34;i++){
    const d=mid+(i-16.5)*.318
    turnings(trim.wood,0xe0d4bc,g,s*6.86,-d,[[3.642,.083],[3.76,.083],[3.89,.051],[4.116,.079],
      [4.261,.047],[4.344,.092]],6)
  }
  // Cabinet doors and open timber slats along the back of the loft.
  for(let i=0;i<7;i++){
    const d=mid+(i-3)*1.422
    body.wood.box(0x776655,g,s*9.234,5.146,-d,.102,2.86,1.401)
    for(let k=-2;k<=2;k++)trim.wood.box(0x4d453a,g,s*9.166,5.211,-d+k*.214,.089,2.263,.132)
    trim.wood.box(pearl,g,s*9.112,5.211,-d+.704,.151,2.734,.071)
  }
}

function pews({body,trim}:YardWork){
  for(const s of sides)for(const d of benches){
    const x=3.381*s
    body.wood.box(0xcdbaa0,g,x,.494,-d-.091,4.083,.062,.409)
    for(const t of [-1,0,1]){
      const u=x+t*1.922
      for(const dy of [-.261,.087])body.wood.box(pearl,g,u,dy>0?.555:.249,-d+dy,.079,dy>0?1.018:.427,.078)
      body.wood.box(pearl,g,u,.363,-d-.086,.084,.144,.432)
    }
    for(const y of [.654,1.014])body.wood.box(ivory,g,x,y,.078-d,4.063,.092,.057)
    for(let i=-13;i<=13;i++)trim.wood.box(pearl,g,x+i*.142,.827,.078-d,.039,.334,.036)
  }
}

function readingDesk({body,trim}:YardWork){
  const d=deep-1.144,b=body.wood
  for(let i=0;i<5;i++){
    const x=2.287-i*.318,h=(i+1)*.172
    b.box(walnut,g,x,h/2,-d,.351,h,1.073)
    b.box(stove,g,x,h,-d,.364,.074,1.152)
  }
  b.box(walnut,g,-.441,.774,-d,2.617,1.464,1.43)
  for(const y of [.231,1.451,1.616])b.box(stove,g,-.441,y,-d,2.741,.117,1.527)
  for(let i=0;i<4;i++){
    const x=-1.426+i*.661
    trim.wood.box(0x88573a,g,x,.875,.733-d,.596,.923,.064)
    trim.wood.box(0x543329,g,x,.875,.776-d,.493,.811,.054)
  }
  const shade=archFace(g,-.462,3.317,1.097,.387)
  b.box(pearl,g,-.462,2.403,.507-deep,2.188,1.805,.188)
  for(const s of sides)b.box(blue,g,-.462+s*1.094,2.473,.598-deep,.084,1.739,.103)
  arch(trim.wood,blue,shade,0,.101,.47-deep,.674-deep)
  course(b,ivory,g,-1.781,.857,3.246,[[-.072,.41-deep],[-.045,.72-deep],[.081,.736-deep]])
  b.box(0x412f29,g,-.341,1.734,.474-d,.609,.098,.456)
  b.box(pearl,g,-.341,1.786,.474-d,.598,.034,.427)
}

export function buildSociety(parent:Group){
  const body=new Work(),trim=new Work(),w={body,trim}
  walls(w)
  for(const s of sides)balcony(w,s)
  pews(w)
  readingDesk(w)
  for(const x of [-4.6,0,4.6]){
    rod(trim.iron,stove,g.pos(x,high,-mid),g.pos(x,4.964,-mid),.013)
    turnings(trim.iron,brass,g,x,-mid,[[4.606,.302],[4.674,.273],[4.853,.146],[5.181,.085]],12)
    sphere(trim.wood,ivory,g,x,4.578,-mid,.163)
  }
  body.finish(parent,'Brødremenighedens Sal',g.point(0,-mid),221)
  trim.finish(parent,'Stormgade · Salen',g.point(0,-mid),103)
}
