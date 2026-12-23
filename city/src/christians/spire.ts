import {Batch,type P} from '../geometry'
import {type Chapel} from '../latin/craft'
import {leaf} from '../frelsers/gilding'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {corniceTop,radial} from './belfry'
import {at,axis,centre,tau} from './site'

const oxide=0x5f786d,shade=0x3e544f,patina=0x687d70,night=0x212c2b,gold=0xf2bc44
const halfAngle=tau/16
function sheet(w:Chapel,c:number,line:P[],seams=false){
  const k=1/Math.cos(halfAngle),b=w.body.get('sheet')
  turnings(b,c,axis,0,centre,line.map(([y,r])=>[y,r*k]),8,halfAngle)
  if(!seams)return
  for(let i=0;i<8;i++){
    const a=halfAngle*(2*i+1)
    const p=([y,r]:P)=>at(r*k*Math.cos(a),y,centre+r*k*Math.sin(a))
    for(let j=1;j<line.length;j++)rod(w.body.iron,shade,p(line[j-1]),p(line[j]),.054,5)
  }
}
function vases(w:Chapel,b:Batch){
  for(const s of sides)for(const t of sides){
    const x=s*3.86,n=centre+t*3.86,h=corniceTop
    w.body.iron.box(shade,axis,x,h+.19,n,.862,.413,.832)
    const line:P[]=[[.371,.332],[.479,.341],[.667,.143],[.884,.396],[1.113,.412],[1.247,.354],
      [1.328,.261],[1.437,.427],[1.513,.418],[1.618,.172],[1.793,.073],[1.804,0]]
    turnings(w.body.iron,oxide,axis,x,n,line.map(([y,r])=>[y+h,r]),9)
    sphere(b,gold,axis,x,h+1.746,n,.149,6)
    for(const k of sides){
      const g=radial(s>0?0:4,3.862)
      tongue(w.trim.iron,shade,g,x*t,h+1.31,0,[[k*.309,0],[k*.531,.114],[k*.599,-.026],
        [k*.528,-.102],[k*.385,-.287]],.059)
    }
  }
}

function dome(w:Chapel,b:Batch){
  const {body,trim}=w
  sheet(w,shade,[[45.796,4.274],[45.984,4.339],[46.144,4.06],[46.578,4.06],[46.772,4.187]])
  sheet(w,oxide,[[46.748,4.179],[47.083,4.133],[47.788,4.037],[48.771,3.724],[49.293,3.388],
    [49.857,2.911],[50.272,2.598],[50.643,2.373]],true)
  sheet(w,patina,[[50.577,2.337],[50.681,2.489],[51.348,2.49],[51.437,2.56],[51.54,2.332]])
  for(let i=0;i<8;i+=2){
    const g=radial(i,4.128),p=g.pos
    body.iron.box(shade,g,0,47.817,-.471,2.452,2.152,1.148)
    body.iron.box(night,g,0,47.634,.119,1.936,1.632,.193)
    for(let j=-3;j<=3;j++)trim.iron.box(oxide,g,j*.233,47.62,.242,.067,1.69,.041)
    for(const s of sides){
      const row=p(s*1.52,48.521,.47),top=p(0,49.39,.47)
      body.get('sheet').tri(patina,p(0,48.361,.161),p(0,49.282,.161),p(s*1.496,48.361,.161))
      body.get('sheet').quad(oxide,row,top,p(0,49.39,-1.821),p(s*1.52,48.521,-1.821),1.81,2.291)
      rod(body.iron,shade,row,top,.123,7)
      body.iron.box(oxide,g,s*1.118,47.634,.23,.162,1.804,.202)
    }
    body.iron.box(shade,g,0,48.467,.215,2.921,.193,.49)
    turnings(body.iron,patina,g,0,.231,[[49.266,.23],[49.494,.154],[49.694,.247],[49.931,.188],[50.077,.257],
      [50.121,.158],[50.259,0]],8)
    turnings(b,gold,g,0,.236,[[50.149,.074],[50.281,.135],[50.661,0]],7)
  }
}

function lantern(w:Chapel,b:Batch){
  const {body,trim}=w
  sheet(w,oxide,[[51.386,2.315],[54.042,2.315],[54.202,2.499],[54.271,2.734],
    [54.513,2.731],[54.742,2.413],[54.831,2.43],[55.248,2.374],[55.413,2.482],[55.574,2.328]])
  for(let i=0;i<8;i++){
    const g=radial(i,2.313)
    if(i%2===0){
      const p=g.pos
      for(let j=0;j<20;j++){
        const d=(j:number)=>p(.701*Math.cos(j*tau/20),52.831+.701*Math.sin(j*tau/20),.071)
        body.iron.tri(night,p(0,52.831,.071),d(j),d(j+1))
      }
      outline(body.iron,patina,g,0,52.831,.154,.736,.724,.092,20)
      tongue(trim.iron,oxide,g,0,52.831,.129,[[-.356,0],[0,.526],[.356,0],[0,-.526],[-.356,0]],.069)
      for(const s of sides)tongue(b,gold,g,0,52.831,.244,[[0,.723],[s*.368,.734],[s*.738,.511],[s*.883,.224],[s*.842,-.389]],.047)
    }else{
      body.iron.box(shade,g,0,52.835,.067,1.578,1.971,.132)
      body.iron.box(patina,g,0,52.835,.141,1.34,1.749,.062)
    }
    const a=(j:number)=>g.pos(.938*j/7,55.897+.517*(j/7)**2,.048)
    for(let j=-7;j<7;j++)rod(b,gold,a(j),a(j+1),.061,5)
    sphere(b,gold,g,0,55.86,.043,.115,7)
  }
}
export function spire(w:Chapel){
  const b=new Batch()
  dome(w,b)
  vases(w,b)
  lantern(w,b)
  sheet(w,oxide,[[55.524,2.312],[55.772,2.194],[56.392,1.946],[57.533,1.767],[66.24,.704],
    [66.381,.487],[66.514,.331],[66.801,.181]],true)
  turnings(b,gold,axis,0,centre,[[66.784,.242],[66.892,.129],[67.229,.115]],12)
  sphere(b,gold,axis,0,67.546,centre,.429,12)
  w.body.iron.post(shade,axis.point(0,centre),67.842,69.887,.062,.047,8)
  const g=radial(0,0)
  b.quad(gold,g.pos(-.069,68.583,0),g.pos(-.069,69.246,0),g.pos(-1.272,69.536,.029),g.pos(-1.211,69.081,.029))
  rod(b,gold,g.pos(.552,68.713,.007),g.pos(-1.303,69.281,.007),.037)
  sphere(b,gold,axis,0,69.873,centre,.127,8)
  const gild=b.mesh(w.body.group,leaf())
  if(gild)gild.name='Frederiks · vindfløj'
}
