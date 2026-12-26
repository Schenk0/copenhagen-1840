import {through} from '../archway'
import {archway,type Wing} from '../courts'
import {along,dist,type Frame} from '../geometry'
import {mansard,plank,stacks} from '../holmen/yard/exterior'
import {legend,sash,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {front,type Exterior,type YardWork} from '../wing'
import {armoury,bay,borre,canalside,eastWall,frontOf,gate,guard,house,irgens,ironGate,machine,mess,
  messWing,officers,rawert,returnRange,south,span,stables,store,sundries,warehouse,waterGate,works} from './site'

const clay=0xa8583c,pine=0x59432e,teal=0x364b42,sand=0xceba97,ochre=0xc99758
const tier:Exterior['rows']=[[1.221,3.271],[4.736,6.689]]
const lodging:Exterior={family:'render',colour:ochre,bays:7,rows:tier,wood:teal,sash:0xd9d3bb}
const yard:Exterior={family:'straw',colour:0xbba77e,bays:6,rows:[[.977,2.844],[4.066,5.78]],wood:pine,sash:0x9e977a}
const shed:Exterior={family:'red',colour:0xa2755b,bays:5,rows:[[1.195,2.916]],wood:teal,sash:0x777262}
const pakhus:Exterior={family:'red',colour:0xa0654b,bays:9,rows:[[1.431,3.02],[4.457,6.099],[7.523,9.102]],wood:teal,sash:0xb9a68a}

type Design={
  high:number;rise:number;tile?:number;cap?:number;mansard?:boolean;chimneys?:number[];attic?:number[]
  face:Exterior;rear?:Exterior;right?:Exterior;left?:Exterior
}
function range(w:YardWork,h:Wing,d:Design){
  const {face,rear,right,left,high,rise,tile=clay}=d
  const {body,trim}=w
  const [a,b,c,e]=h.p
  const f=frontOf(h),width=span(h),depth=dist(a,e),seed=Math.round(a[0]*2)
  const grand=h===guard||h===house||h===rawert
  const spring=grand?2.894:2.536,vault=h===house?1.713:grand?.896:.693
  for(const [i,profile]of [face,right,rear,left].entries()){
    const s=h.p[i],t=h.p[(i+1)%4]
    const opening=i%2===0&&h.gate?archway(h,i===2):undefined
    front(w,along(s,t),dist(s,t),high,profile??{...face,closed:true},seed+i*59,
      opening?{...opening,top:spring+vault}:undefined)
  }
  if(h.gate)through(body,trim,h,spring,vault,grand&&h!==house,face.wood)
  if(d.mansard){
    const s={p:h.p,f,w:width,depth}
    mansard(w,s,high,rise*.604,rise,tile,Math.min(1.397,depth*.145))
    stacks(w,s,high+rise,d.chimneys??[])
  }else{
    const chimney=pitched(body,h.p,high,rise,tile,d.cap)
    for(const x of d.chimneys??[])chimney(x)
  }
  for(const t of d.attic??[]){
    dormer(body,f,width*t,high,d.mansard?.007:-.401,seed+7,false,tile)
    if(rear&&h!==house)dormer(body,along(c,e),dist(c,e)*t,high,d.mansard?.007:-.401,seed+53,true,tile)
  }
}

// The closed fan above the gate sits *inside* the arch, on the lintel.
// Curved ribs converge on the toes of the shell below the keystone.
function shell({body,trim}:YardWork,f:Frame,x:number){
  const reach=house.gate![2]*.5,rise=1.713,base=2.894
  const p=f.pos
  const point=(i:number,q:number)=>{
    const a=Math.PI*i/32
    const n=-.113+.233*q+.077*Math.sin(Math.PI*q)+.045*(i%2)*q
    return p(x+Math.cos(a)*reach*q,base+Math.sin(a)*rise*q,n)
  }
  for(let i=0;i<32;i++){
    for(let j=0;j<4;j++){
      const lo=j*.25,hi=lo+.25
      body.stone.quad(i%2?0xb7a58a:0xd3c2a8,point(i,lo),point(i,hi),point(i+1,hi),point(i+1,lo))
      if(i%2)rod(trim.stone,sand,point(i,lo),point(i,hi),.031,5)
    }
    rod(trim.stone,0x927c65,point(i,1),point(i+1,1),.033,5)
  }
  for(const s of sides){
    const u=x+s*.447
    for(let i=0;i<17;i++){
      const at=(k:number)=>p(u+s*.251*Math.cos(k*.183),base+.245*Math.sin(k*.183),.171)
      rod(trim.stone,0xdfc9a7,at(i),at(i+1),.047,6)
    }
    body.stone.box(0xac9274,f,x+s*2.091,1.56,.092,.153,2.737,.223)
  }
  sphere(trim.stone,0xe3ceb2,f,x,base+.126,.091,.215,10,.237)
  body.stone.box(sand,f,x,base+rise+.196,.121,.406,.564,.292)
  body.stone.box(0xb7a58a,f,x,base+rise+.417,.126,.579,.117,.321)
  for(const [y,h,depth]of [[2.796,.126,.199],[2.872,.068,.271],[2.919,.039,.249]]){
    body.wood.box(0x27463f,f,x,y,.106,reach*2,h,depth)
  }
}

// The exposed west gable retained blind bays in the brickwork. Carry
// the outline above the tile ends and add the small loft windows.
function gable({body,trim}:YardWork,high:number,rise:number){
  const [a,,,d]=house.p
  const f=along(d,a),p=f.pos,width=dist(d,a),top=high+rise
  body.get('red').tri(0x9f6047,p(-.219,high-.09,.343),p(width/2,top+.342,.343),
    p(width+.225,high-.09,.343),[0,0],[width/4,rise/2],[width/2,0])
  for(const s of sides){
    const u=width/2+s*(width*.5+.197)
    beam(body.get('red'),0x985a42,p(u,high,.216),p(width/2,top+.382,.216),.548,.275)
    for(const v of [.423,2.684])body.get('red').box(0x90503d,f,u-s*v,high+.022,.242,.261,.476,.353)
  }
  for(let i=0;i<3;i++){
    const x=(i+.5)*width/5
    for(const [j,[lo,hi]]of brick.rows.entries()){
      if(j===2){
        sash(body,trim,shifted(f,0,.191),{x,width:1.291,y:lo,h:hi-lo,id:816+i,frame:0xe6ddc9})
        continue
      }
      body.get('red').box(0x7d4639,f,x,(lo+hi)/2,.022,1.493,hi-lo+.113,.071)
      body.get('red').box(0xa56853,f,x,(lo+hi)/2,.059,1.268,hi-lo-.062,.06)
      trim.stone.box(0x865747,f,x,lo-.021,.088,1.558,.113,.148)
    }
  }
  for(const [offset,y,h]of [[-1.998,.693,1.416],[2.001,.693,1.416],[0,2.694,1.332],[0,4.526,.641]]){
    sash(body,trim,shifted(f,0,.532),{x:width/2+offset,width:h<1?.553:1.088,y:high+y,h,id:668,frame:0xe9e1d1})
  }
}
const brick:Exterior={family:'red',colour:0xa26045,bays:8,cellar:true,wood:0x345042,sash:0xeadfc9,
  rows:[[1.732,3.981],[5.396,7.752],[9.055,10.815]]}

export function artillery(w:YardWork){
  const corner:Exterior={...lodging,bays:6,cellar:true,rows:[[1.488,3.888],[5.337,7.618]]}
  range(w,irgens,{high:8.613,rise:5.992,face:corner,right:corner,rear:{...corner,door:[1]},cap:.429,
    tile:0x9c5035,chimneys:[.144,.822]})
  for(const f of [frontOf(irgens),along(irgens.p[1],irgens.p[2])]){
    for(let j=0;j<6;j++){
      const x=span(irgens)*(j+.5)/6
      for(const [,top]of corner.rows){
        w.body.stone.box(0xd0a76e,f,x,top+.128,.026,1.733,.212,.089)
        w.body.stone.box(0xe0c194,f,x,top+.171,.088,.226,.312,.093)
      }
    }
  }
  const front:Exterior={...lodging,bays:9,rows:[[.841,2.77],[4.224,6.022],[7.272,8.589]],
    colour:0xc79558,wood:0x484534,shutter:[1,4]}
  range(w,guard,{high:9.571,rise:4.936,face:front,rear:{...front,door:[1,4],shutter:[]},mansard:true,
    tile:0x605349,attic:[.154,.328,.499,.694,.863],chimneys:[.245,.718]})
  legend(w.trim,frontOf(guard),guard.gate![0],4.243,.336,3.993,.564,['ARTILLERIE CASERNE'])
  range(w,armoury,{high:7.888,rise:4.479,face:{...lodging,bays:16,door:[11],shutter:[1,12]},
    rear:{...yard,bays:12,door:[1,3,9]},mansard:true,attic:[.114,.234,.366,.508,.635,.751,.886],chimneys:[.165,.454,.79]})
  range(w,south,{high:7.693,rise:4.541,face:{...lodging,bays:6,door:[1]},
    rear:{...yard,bays:6,door:[3]},right:{...lodging,bays:3},mansard:true,chimneys:[.581],attic:[.189,.421,.658,.813]})
  range(w,mess,{high:6.858,rise:3.806,face:{...yard,bays:8,door:[5]},rear:{...yard,bays:8,door:[1,6],shutter:[3]},
    right:{...yard,bays:2},left:{...yard,bays:2},mansard:true,attic:[.122,.336,.621,.84],chimneys:[.292,.666]})
  range(w,stables,{high:5.023,rise:3.393,face:{...shed,bays:10,door:[1,7]},
    rear:{...shed,bays:11,door:[0,2,5,10],shutter:[1,4,8]},left:{...shed,bays:2},tile:0x8c4c34,cap:.185})
}

export function merchants(w:YardWork){
  const side:Exterior={...brick,bays:5,blind:[0,1,2]}
  range(w,house,{high:11.721,rise:6.365,face:{...brick,centres:[1.951,5.297,8.562,11.859,15.123,19.746,24.127,27.509]},
    rear:{...brick,bays:10,door:[1,3,8],shutter:[2,4]},left:side,
    cap:0,attic:[.118,.274,.434,.591,.745,.886],chimneys:[.132,.79]})
  const f=frontOf(house)
  shell(w,f,house.gate![0])
  for(const y of [2.216,6.661,9.773]){
    for(const x of [17.487,21.982,29.134]){
      w.body.get('red').box(0xb07c5f,f,x,y,.026,.419,1.085,.067)
    }
  }
  for(const [i,[low,top]]of brick.rows.entries()){
    sash(w.body,w.trim,shifted(f,0,.192),{x:31.294,width:1.319,y:low,h:top-low,id:921+i,frame:0xbfb8a4})
  }
  w.body.stone.box(0xa48d6d,f,29.884,5.804,.041,.148,11.555,.152)
  gable(w,11.721,6.365)
  const rear:Exterior={...pakhus,bays:12,door:[1,7],shutter:[3,10],colour:0xaa6951}
  range(w,returnRange,{high:10.273,rise:4.42,face:rear,rear:{...rear,door:[1,9]},
    cap:.256,chimneys:[.177,.765],attic:[.112,.294,.533,.709,.858]})
  range(w,canalside,{high:8.257,rise:5.334,face:{...lodging,bays:20,colour:0xc69c6a,door:[3,8,17],shutter:[1,6,16]},
    rear:{...yard,bays:17,door:[2,7,10,14]},left:{...lodging,bays:4},right:{...yard,bays:4},
    cap:.154,tile:0xac5534,attic:[.124,.244,.367,.479,.601,.731,.871],chimneys:[.16,.479,.856]})
  range(w,bay,{high:8.214,rise:1.63,face:{...lodging,bays:1,door:[0]},rear:{...yard,bays:1}})
  range(w,ironGate,{high:7.138,rise:4.059,face:{...yard,bays:7,sash:0xcebc99,door:[5]},rear:{...yard,bays:7,door:[2,5]},
    left:{...yard,bays:3},attic:[.188,.477,.724],chimneys:[.729]})
}

// Recessed loading shutters run up into an oversailing timber gable.
// One rope remains reeved through a block above each stack.
function hoist(w:YardWork,h:Wing,d:Exterior,id:number,high:number){
  const {body,trim}=w
  const f=frontOf(h),p=f.pos,x=span(h)*(id+.5)/d.bays
  const width=3.149,b=width*.5,e=high+2.302,top=e+1.092
  const tone=h===borre?0x4c4936:teal
  for(const [i,[low,up]]of d.rows.entries()){
    const y=i?low-.446:.164
    if(h.gate&&!i&&Math.abs(h.gate[0]-x)<3.05)continue
    plank(w,f,{x,y,w:i?1.952:2.457,h:up-y+.076,tone},.108)
    body.wood.box(pine,f,x,up+.192,.105,2.396,.207,.253)
    body.stone.box(0xb19c85,f,x,y-.057,.066,2.319,.123,.257)
  }
  body.wood.box(pine,f,x,high+1.061,.239,width,2.521,.847)
  body.wood.tri(pine,p(x-b,e,.667),p(x,top,.667),p(x+b,e,.667))
  plank(w,f,{x,y:high+.067,w:1.911,h:2.117,tone},.776)
  for(const s of sides){
    const u=x+b*s
    body.wood.box(0x665442,f,u,high+1.166,-.871,.189,2.387,3.178)
    body.wood.box(0x382d27,f,u,high+1.163,.718,.178,2.387,.217)
    body.roof.quad(clay,p(u+.226*s,e-.046,1.031),p(x,top,1.031),p(x,top,-3.371),p(u+.226*s,e-.046,-3.371),1.054,2.142)
    beam(body.wood,0x765034,p(u+.243*s,e-.049,1.035),p(x,top,1.035),.183,.162)
    beam(trim.wood,0x4a3825,p(u-.269*s,high-.774,.083),p(u-.269*s,high+.048,.721),.143,.127)
  }
  const y=e+.268
  body.wood.box(0x4d392a,f,x,y,1.864,.216,.263,2.654)
  const pulley=3.043
  rod(trim.iron,0x3e3730,p(x-.185,y-.132,pulley),p(x+.185,y-.132,pulley),.163,12)
  rod(trim.wood,0x968162,p(x,y+.133,pulley-.016),p(x,y+.118,.641),.027)
  const bottom=3.271+id*.282
  rod(body.wood,0x826649,p(x,y-.141,pulley+.101),p(x,bottom,pulley+.101),.037)
  ring(trim.iron,0x352f26,f,x,bottom-.122,pulley+.101,.127,.026,0,9)
}

export function barracks(w:YardWork){
  const {body}=w,f=frontOf(rawert),x=span(rawert)*.5
  const lodging:Exterior={family:'straw',colour:0xceae75,bays:20,sash:0xe3dbc1,wood:teal,cellar:true,
    rows:[[1.667,3.781],[5.109,7.294],[8.574,10.557],[11.489,13.164]]}
  range(w,rawert,{high:14.112,rise:5.562,face:lodging,rear:{...lodging,colour:0xc5ac78,door:[1,5,14,18]},
    cap:.257,chimneys:[.144,.352,.522,.702,.88],attic:[.104,.219,.351,.477,.598,.724,.857]})
  for(const y of [4.522,10.997])body.stone.box(0xccb791,f,x,y,.041,span(rawert),.173,.187)
  legend(w.trim,f,x,4.192,.312,3.987,.486,['2det JYDSKE INFANTERIE REGIMENT'])
  range(w,officers,{high:10.314,rise:2.051,face:{...pakhus,bays:1,door:[0]},rear:{...pakhus,bays:1},right:{...pakhus,bays:4}})
  const red:Exterior={...pakhus,rows:[...pakhus.rows,[10.526,12.213],[13.659,15.148]]}
  range(w,messWing,{high:15.998,rise:3.759,face:{...red,bays:3},right:{...red,bays:6,door:[2,4]},
    rear:{...red,bays:3},cap:.169,chimneys:[.262,.681]})
  const depot:Exterior={...pakhus,colour:0xaf8a69,bays:13,blind:[6],rows:[...pakhus.rows,[10.316,11.895]]}
  range(w,warehouse,{high:12.728,rise:5.076,face:depot,rear:{...depot,blind:[],door:[1,3,10,12],shutter:[2,6]},
    cap:.116,tile:0x924931})
  hoist(w,warehouse,depot,6,12.728)
  range(w,gate,{high:4.068,rise:3.849,face:{...shed,bays:5,colour:0xbf946e},rear:{...shed,bays:5,door:[1]},cap:.128})
  const double:Exterior={...pakhus,bays:12,colour:0xa76852,blind:[3,9],shutter:[1,7,10]}
  range(w,borre,{high:10.214,rise:5.213,face:double,rear:{...pakhus,bays:12,door:[1,5,7]},
    left:{...pakhus,bays:4},mansard:true,tile:0x995238})
  for(const j of [3,9])hoist(w,borre,double,j,10.214)
  range(w,sundries,{high:4.585,rise:2.915,face:{...shed,bays:17,door:[1,6,12,16]},
    rear:{...shed,bays:15,door:[2,6,9,13]},left:{...shed,bays:2},right:{...shed,bays:2},cap:.201})
  range(w,store,{high:4.803,rise:3.872,face:{...shed,family:'straw',colour:0xb6a37e,bays:10,door:[1,8]},
    rear:{...shed,bays:10,door:[0,3,8,9]},tile:0x9b5438,cap:.192})
}

export function smiths(w:YardWork){
  range(w,works,{high:7.364,rise:4.322,face:{...yard,colour:0xb5a179,bays:9,door:[1,7],shutter:[2,6]},
    rear:{...yard,bays:9,door:[1,7]},left:{...yard,bays:3},right:{...yard,bays:3},
    attic:[.181,.415,.726],cap:.242,tile:0x87432d,chimneys:[.276]})
  legend(w.body,frontOf(works),works.gate![0],3.921,.186,4.339,.728,['H. CASPERSEN & SØNNER'])
  range(w,machine,{high:6.483,rise:4.213,face:{...yard,bays:3},right:{...yard,bays:3,door:[1]},left:{...yard,bays:3},
    rear:{...yard,bays:3,door:[1]},tile:0x92432f,cap:.357})
  range(w,eastWall,{high:5.346,rise:2.413,face:{...shed,bays:11,shutter:[3,6,9]},rear:{...shed,bays:11,door:[1,8,10]},
    right:{...shed,bays:2},cap:.079,tile:0x704332})
  range(w,waterGate,{high:4.128,rise:3.537,face:{...shed,bays:3,colour:0x8d5b44},rear:{...shed,bays:3},
    right:{...shed,bays:2},left:{...shed,bays:2},tile:0x804630,cap:.171})
}
