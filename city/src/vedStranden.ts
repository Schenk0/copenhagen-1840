import {plot as royalPlot} from './hotel/site'
import * as T from 'three'
import {Batch,along,type P,dist} from './geometry'
import {shifted,Work,wall} from './mason'
import {dormer} from './pitched'
import {hip} from './hip'
import {type Frontage,type Elevation,townhouse} from './palazzi'
import {front} from './wing'
import {houses} from './world'
import {atVedStranden} from './designs'
import {canvas} from './shop'
import {glass} from './windows'
import {course,rod,raised} from './moulding'
import {pediment} from './order'
import {square} from './hoejbrofront/square'
import {bills,cellars,hallander,royalOrder,sunshades} from './hoejbrofront/canal'

// A single cadastral number can own more than one front or rear wing.
// Use the original outline for collision and for each street corner.
function footprint(n:number){
  const [a,b]=houses.filter(([key,p])=>key==='Øster:'+n && atVedStranden(key,p[0])).map(([,p])=>p)
  if(n===47)return [...a.slice(0,3),...b.slice(1,3),a[4],...a.slice(5)]
  return a
}

const ploug:Frontage={
  id:47,pigment:0xc99673,base:0xa86c4d,trim:0xf3d397,sash:0xeeebdf,
  levels:[[1.491,3.825],[5.143,7.646],[8.741,10.994],[11.873,13.358]],roof:14.93,tile:0x393a42
}
const royal:Frontage={
  id:152,pigment:0xe0c486,base:0xd3be96,trim:0xe2d5b9,sash:0x5d5b4b,
  levels:[[1.484,3.589],[5.019,7.521],[8.783,11.636]],roof:13.448,tile:0x373a40
}
const hansen:Frontage={
  id:153,pigment:0xd89a5c,base:0xc5844e,trim:0xe5d3b3,sash:0x736047,
  levels:[[1.773,3.891],[5.281,7.889],[9.403,11.978]],roof:13.186,tile:0x613a31
}
const gustmeyer:Frontage={
  id:154,pigment:0xedd4a7,base:0xdbc699,trim:0xe7d8bd,sash:0xeee9db,
  levels:[[2.302,4.542],[5.977,8.514],[9.925,12.112],[13.149,13.85]],roof:15.107,tile:0x5c6358
}
const solle:Frontage={
  id:155,pigment:0xe5bc74,base:0xb88e55,trim:0xe8dbc2,sash:0xede6d9,
  levels:[[1.689,3.728],[5.076,7.417],[8.944,10.987]],roof:12.474,tile:0x76513f
}
const sundorph:Frontage={
  id:156,pigment:0xbd775e,base:0xa15d43,trim:0xe4ccae,sash:0xe9e5d6,
  levels:[[1.693,3.775],[5.088,7.538],[8.998,11.104]],roof:12.659,tile:0x8c4a34
}

function rear(work:Elevation,p:P[],h:Frontage,from:number,lights:number[]){
  for(let i=from;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length]
    const w=dist(a,b),f=along(a,b)
    if(lights.includes(i)){
      const count=Math.round(w/2.453)
      // The stair at the Royal has its own windows between storeys.
      const offset=h===royal&&i===7?w/count:0
      const bays=offset?count-1:count
      front(work,offset?shifted(f,offset,0):f,w-offset,h.roof,{family:'render',colour:h.pigment,rows:h.levels,bays},h.id*13+i+(offset?4:0))
    }else{
      wall(work.body.get('render'),h.pigment,f,.0,w,-.092,h.roof,-.011)
      work.body.wood.box(0x714735,f,w/2,h.roof-.077,.063,w,.164,.338)
    }
  }
}

function merchant(work:Elevation){
  const {body}=work
  const p=footprint(47)
  const [a,b,c,d]=p
  const canal=townhouse(work,a,b,ploug,{bays:7,style:'hallander',gate:1,lamp:3.31})
  const corner=townhouse(work,b,c,ploug,{bays:1,style:'hallander',corner:true})
  const square=townhouse(work,c,d,ploug,{bays:6,style:'hallander',lamp:1.034})
  bills(work,square,canal)
  cellars(body,canal,dist(a,b),7,1,1.031,1.403)
  cellars(body,square,dist(c,d),6,-1,1.031,1.403)
  hallander(work,canal,dist(a,b),7)
  hallander(work,square,dist(c,d),6)
  pediment(body,corner,dist(b,c)*.5,7.931,.156,1.128,.437,ploug.trim)
  const h=ploug.roof
  const stack=hip(body,p,[[120.482,-50.525],[104.241,-46.707],[102.249,-55.837]],[0,1,1,2,2,1,0,0,0,0],
    h,4.872,ploug.tile)
  stack(0,.271,1.321,.991);stack(0,.688,1.101,.806);stack(1,.644,1.272,.968)
  for(const x of [6.244,11.026,15.557])dormer(body,canal,x,h,-.434,921+Math.round(x),true,ploug.tile)
  for(const x of [5.801,10.862])dormer(body,square,x,h,-.46,376+Math.round(x),true,ploug.tile)
  rear(work,p,ploug,3,[4,5])
}

function hotel(work:Elevation){
  const p=royalPlot,[a,b,c,d]=p
  const {body,trim}=work
  const canal=townhouse(work,a,b,royal,{bays:9,style:'hotel',gate:7,lamp:22.3,openGate:true,openUpper:[2,3,4]})
  const corner=townhouse(work,b,c,royal,{bays:1,corner:true,style:'hotel'})
  const lane=townhouse(work,c,d,royal,{bays:9,style:'hotel',gate:6,flat:true,lamp:4.03})
  royalOrder(work,canal,dist(a,b))
  const h=royal.roof
  const stack=hip(body,p,[[149.77,-22.197],[137.731,-40.741],[150.6,-49.493]],[0,1,1,2,2,2,2,1,0],
    h,4.631,royal.tile)
  stack(0,.155);stack(0,.72,1.368,.91);stack(1,.788,1.308,.77)
  for(const x of [6.403,12.523,20.06])dormer(body,canal,x,h,-.501,416+Math.round(x),true,royal.tile)
  for(const x of [5.191,11.307,17.093])dormer(body,lane,x,h,-.496,481+Math.round(x),true,royal.tile)
  // Recessed panel over the cellar. The ornamentation is an interpretation.
  const u=dist(b,c)*.5
  trim.stone.box(0xe4d6b8,corner,u,4.596,.058,1.961,.609,.129)
  for(let i=0;i<5;i++){
    const x=u+(i-2)*.322
    const y=4.552+.091*Math.sin(2.07*i)
    trim.iron.post(0xaa834e,corner.point(x,.144),y-.081,y+.134,.144,.069,11)
  }
  rear(work,p,royal,3,[6,7])
}

function fourBays(work:Elevation){
  const p=footprint(153),{body}=work
  const f=townhouse(work,p[0],p[1],hansen,{bays:4,style:'hansen',gate:3,flat:true,lamp:8.427})
  cellars(body,f,dist(p[0],p[1]),4,3,1.313)
  rear(work,p,hansen,1,[2])
  const h=hansen.roof
  const stack=hip(body,p,[[158.41,-10.574],[152.701,-17.678]],[0,1,1,0],h,4.78,hansen.tile)
  stack(0,.76,1.195,.799)
  // Two adjoining loft lights behind a low pediment.
  const u=dist(p[0],p[1])*.5
  const at=f.pos
  for(const s of [-1,1]){
    const x=u+s*u*.25
    pediment(body,f,x,8.169,.197,.996,.313,0xf5dfb2)
    raised(body.stone,0xecc587,f,x,4.857,-.01,1.523,.42,.134,.043)
  }
  const t=h+1.974
  wall(body.get('render'),hansen.pigment,f,u-2.669,u+2.669,h,t,-.112)
  body.stone.tri(hansen.pigment,at(u-2.7,t,-.112),at(u,t+1.378,-.112),at(u+2.7,t,-.112))
  course(body.stone,hansen.trim,f,u-2.778,u+2.778,t,[[0,-.116],[0,.145],[.149,.192],[.174,-.116]])
  for(const s of [-1,1]){
    const x=u+s*2.675
    body.wood.tri(hansen.pigment,at(x,h,-.11),at(x,t,-.11),at(x,t,-2.682))
    body.roof.quad(hansen.tile,at(u,t+1.462,.151),at(u,t+1.462,-4.47),at(x,t,-2.693),at(x,t,.165),1.643,1.517)
    rod(body.stone,hansen.trim,at(x+.159*s,t+.094,.139),at(u,t+1.508,.139),.133,6)
    const v=u+s*1.153
    body.stone.box(hansen.trim,f,v,h+1.061,-.076,1.391,1.439,.165)
    glass(body.panes,hansen.sash,641+s,at(v-.549,h+.454,.016),at(v-.548,t-.319,.016),
      at(v+.548,t-.319,.016),at(v+.549,h+.454,.016))
  }
}

function columns(work:Elevation){
  const p=footprint(154),{body}=work
  const f=townhouse(work,p[0],p[1],gustmeyer,{bays:7,style:'gustmeyer',gate:0})
  cellars(body,f,dist(p[0],p[1]),7,0,1.842,1.372)
  sunshades(work,f,dist(p[0],p[1]))
  rear(work,p,gustmeyer,1,[2])
  const h=gustmeyer.roof
  const stack=hip(body,p,[[170.866,5.641],[158.342,-9.097]],[0,1,1,0],h,3.754,gustmeyer.tile)
  stack(0,.16,.982,.841); stack(0,.913,1.003,.781)
  const w=dist(p[0],p[1])
  body.stone.box(gustmeyer.trim,f,w*.5,h+.456,-.211,w*.489,1.103,.38)
  body.stone.box(0x857a66,f,w*.5,h+.991,-.219,w*.491,.127,.53)
  for(const i of [1,5,6]){
    const v=w*(i+.524)/7
    body.roof.quad(0x444844,f.pos(v-.542,h+1.07,-1.174),f.pos(v-.542,h+1.662,-1.832),
      f.pos(v+.542,h+1.662,-1.832),f.pos(v+.542,h+1.07,-1.174))
  }
}

function nearBoldhusgade(work:Elevation){
  const {body}=work
  let p=footprint(155)
  const short=townhouse(work,p[0],p[1],solle,{bays:4,style:'plain',gate:0,flat:true})
  rear(work,p,solle,1,[2])
  const stack=hip(body,p,[[177.611,11.768],[172.25,6.759]],[0,1,1,0],solle.roof,4.091,solle.tile)
  stack(0,.329,.938,.726)
  const w=dist(p[0],p[1])
  // The shallow hip needs longer dormer cheeks to reach the tiles.
  const loft={...short,pos:(u:number,y:number,n:number)=>short.pos(u,y,n+.25*Math.min(0,n+.185))}
  for(const s of [-1,1])dormer(body,loft,w*(.5+s*.22),solle.roof,-.185,863+s,true,solle.tile)
  raised(body.stone,solle.trim,short,w*.5,8.193,-.026,3.546,.622,.162,.043)
  for(let i=-3;i<=3;i++)raised(work.trim.stone,0xb58a5b,short,w*.5+i*.434,8.193,.123,.264,.316,.132,.093)
  for(let i=0;i<4;i++){
    const u=w*(i+.5)/4
    course(body.stone,solle.trim,short,u-.884,u+.884,7.589,[[-.073,-.015],[-.016,.246],[.086,.278],[.108,-.015]])
  }
  p=footprint(156)
  const main=townhouse(work,p[2],p[3],sundorph,{bays:3,style:'plain',lamp:2.748})
  townhouse(work,p[1],p[2],sundorph,{bays:1,style:'plain',corner:true})
  const side=townhouse(work,p[0],p[1],sundorph,{bays:9,style:'plain',gate:7,flat:true})
  rear(work,p,sundorph,3,[5])
  const high=sundorph.roof
  const pots=hip(body,p,[[188.512,8.295],[181.344,15.159]],[0,1,1,1,1,0,0],high,4.338,sundorph.tile)
  pots(0,.29);pots(0,.833)
  dormer(body,main,dist(p[2],p[3])*.5,high,-.511,871,false,sundorph.tile)
  for(const x of [5.178,7.531,9.884])dormer(body,side,x,high,-.459,893+Math.round(x),false,sundorph.tile)
}

export function canalHouses(){
  const group=new T.Group()
  function district(name:string,centre:P,build:(work:Elevation)=>void){
    const body=new Work(),trim=new Work(),linen=new Batch()
    build({body,trim,linen})
    linen.mesh(body.group,canvas)
    body.finish(group,name,centre)
    trim.finish(group,name+' joinery',centre,59)
  }
  district('Højbro Plads 15–19',[93,-73],square)
  district('Højbro Plads 21',[104,-49],merchant)
  district('Hotel Royal',[139,-34],hotel)
  district('Ved Stranden',[164,-1],work=>{
    fourBays(work)
    columns(work)
    nearBoldhusgade(work)
  })
  return group
}
