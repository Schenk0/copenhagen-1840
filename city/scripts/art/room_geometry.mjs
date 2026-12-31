import { build } from 'esbuild'
import {writeFile,readFile} from 'node:fs/promises'

// The authoring pass uses precisely the meshes built for play, without
// a second interior model. Only opaque, fixed surfaces take part.
const name=process.argv[3]??'exchange'
const contents=`
import {Group} from 'three'
import {terrace as holms,rooms} from './src/kalvebod/terrace'
import {guardSchool} from './src/orlog/guardSchool'
import {barracks} from './src/orlog/site'
import {buildSalon} from './src/broend/salon'
import {buildDrill} from './src/broend/drill'
import {buildChurch} from './src/garnison/church'
import {buildSociety} from './src/kalleboder/society'
import {house as svaneHouse} from './src/svane/house'
import {house as parykHouse} from './src/paryk/house'
import {house as kobbertrykHouse} from './src/kobbertryk/house'
import {house as parasolHouse} from './src/parasol/house'
import {house as syposeHouse} from './src/sypose/house'
import {house as sadelHouse} from './src/sadel/house'
import {house as lysHouse} from './src/lys/house'
import {house as optikHouse} from './src/optik/house'
import {house as peblingeHouse} from './src/peblinge/shed'
import {house as nyboHouse} from './src/nyboder/house'
import {house as frimandHouse} from './src/frimand/house'
import {house as oesterbroegadeHouse} from './src/oesterbroegade/house'
import {buildOvergade} from './src/overgade/build'
import {house as parkvejHouse} from './src/parkvej/house'
import {house as teglgaardHouse} from './src/teglgaard/house'
import {house as holmensgadeHouse} from './src/holmensgade/house'
import {house as ostergadeHouse} from './src/ostergade/house'
import {interior as hotelInterior} from './src/hotel/house'
import {house as kladeboHouse} from './src/kladebo/house'
import {house as sophieHouse} from './src/sophiegade/house'
import {bookRoom} from './src/wahl/room'
import {tavernRoom} from './src/vaertshuus/room'
import {cellarShell} from './src/saebe/shell'
import {lip,stair} from './src/saebe/site'
import {shoemakerRoom} from './src/skomager/room'
import {bakeryRoom} from './src/bager/shop'
import {assemblyRoom} from './src/enghave/hall'
import {buildWard} from './src/hospital/ward'
import {buildMuseum} from './src/garnison/museum'
import {buildTheatre} from './src/vestre/theatre'
import {buildMagasin} from './src/oestervold/magasin'
import {buildArsenal} from './src/toejhus/hall'
import {buildPorte} from './src/porte/build'
import {chapel as garrisonChurch} from './src/kastellet/chapel'
import {home} from './src/nyboder/site'
import {terrace} from './src/nyboder/terrace'
import {cottage} from './src/nyboder/home'
import {Batch} from './src/geometry'
import {volumes} from './src/lightSurvey'
import {bends} from './src/ridebane/bends'
import {ridingSchool} from './src/ridebane/exercise'
import {marbleStables} from './src/ridebane/stalls'
import {ranks} from './src/ridebane/ranks'
import {Work} from './src/mason'
import {loadCasts} from './src/nyhavn/academy/casts'
import {buildHolmStore} from './src/christians/holmStore'
import {buildStudy} from './src/kongens/study/build'
import {hallExterior} from './src/nyhavn/academy/palace'
import {front280} from './src/nyhavn/lodging/site'
import {furnish} from './src/nyhavn/lodging/furnish'
import {shell} from './src/nyhavn/lodging/shell'
import {gardenHouses} from './src/nyhavn/gardenside'
import {buildHouse} from './src/nyhavn/street'
import {buildSmithy} from './src/rasphus/build'
import {bench,depth as smithyDepth} from './src/rasphus/school/site'
import {port} from './src/christiansvold/gate'
import {through as gateTunnels} from './src/gates/passage'
import {quarters} from './src/gates/house'
import {buildNytorv} from './src/nytorv/build'
import {buildSpirit} from './src/spirit/build'
import {buildChristiansChurch} from './src/christians/build'
import {buildFrelsersChurch} from './src/frelsers/build'
import {buildWatchTower} from './src/nikolaj/build'
import {buildPetri} from './src/latin/petri'
import {buildVorFrue} from './src/latin/cathedral'
import {buildRidebane} from './src/ridebane/build'
import {marbleBridge} from './src/ridebane/bridge'
import {buildCastle} from './src/palace/castle'
import {exchange} from './src/exchange'
import {nationalBank} from './src/bank'
import {crownGlass,floorboards,whitewash} from './src/interiorMaterials'
import {timber,stone,redBrick} from './src/siding'
import {glazing} from './src/windows'
const triangles=[]
const name=${JSON.stringify(name)}
const {size,origin,bottom=0,contains,frame:{dx,dz,x,z}}=volumes[name]
const [nx,nn,ny]=size
const [u0,n0]=origin
const cells=[]
for(let j=0;j<ny;j++)for(let v=0;v<nn;v++)for(let i=0;i<nx;i++){
  if(contains(u0+i*.5,n0+v*.5,bottom+j*.5+.15))cells.push(i+nx*(v+nn*j))
}
window.lattice={dx,dz,origin,bottom,size,cells}
window.roomGeometry=(async()=>{
const elements=new Group()
function paving(left,right,back,front){
  const c=[.193,.165,.135]
  triangles.push(left,back,-.016,right,back,-.016,left,front,-.016,...c,
    left,front,-.016,right,back,-.016,right,front,-.016,...c)
}
if(name==='bager'){
  bakeryRoom(elements)
  paving(-12,23,-11,11)
  // Reflected light from the box of coals, the opposite limewashed
  // houses and the canvas over the display. Coordinates are shop-local.
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([1.37,-7.725,1.55],[1.37,-7.725,1.733],[2.43,-7.725,1.733],[2.43,-7.725,1.55],[-2.65,-.639,-.104])
  quad([-19,7.88,0],[-19,7.88,10.43],[29,7.88,10.43],[29,7.88,0],[.44,.326,.187])
  quad([2.142,0,3.98],[2.142,1.38,3.01],[7.04,1.38,3.01],[7.04,0,3.98],[.54,.487,.374])
}else if(name==='svane'){
  svaneHouse(elements)
  paving(-12,23,-12,14)
  // Across Østergade the opposite cornice sits just above the dormer sightline.
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-19,11.04,0],[-19,11.04,12.23],[29,11.04,12.23],[29,11.04,0],[.489,.358,.243])
}else if(name==='paryk'){
  parykHouse(elements)
  paving(-14,28,-10,18)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-16,15.2,0],[-16,15.2,12.11],[27,15.2,12.11],[27,15.2,0],[.438,.411,.351])
}else if(name==='kobbertryk'){
  kobbertrykHouse(elements)
  paving(-11,20,-29,12)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-13,8.05,0],[-13,8.05,11.8],[24,8.05,11.8],[24,8.05,0],[.463,.382,.317])
}else if(name==='parasol'){
  parasolHouse(elements)
  paving(-10,22,-18,28)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  // Yard wall by the narrow side casements and booths facing the square.
  quad([-3.4,-13,0],[-3.4,-13,12],[-3.4,0,12],[-3.4,0,0],[.439,.368,.277])
  quad([-9,12.611,0],[-9,12.611,2.4],[19,12.611,2.4],[19,12.611,0],[.235,.173,.108])
}else if(name==='sypose'){
  syposeHouse(elements)
  paving(-6,21,-14,8)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-9,4.87,0],[-9,4.87,10.38],[23,4.87,10.38],[23,4.87,0],[.433,.348,.283])
  quad([14.92,1,0],[14.92,1,9.12],[14.92,-18,9.12],[14.92,-18,0],[.485,.413,.321])
}else if(name==='sadel'){
  sadelHouse(elements)
  paving(-10,22,-18,11)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-12,7.03,0],[-12,7.03,11.3],[24,7.03,11.3],[24,7.03,0],[.458,.378,.281])
}else if(name==='lys'){
  lysHouse(elements)
  paving(-6,13,-16,14)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-9,11.75,0],[-9,11.75,8.52],[13,11.75,8.52],[13,11.75,0],[.495,.418,.359])
}else if(name==='optik'){
  optikHouse(elements)
  paving(-9,33,-29,12)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-10,7.23,0],[-10,7.23,11.67],[32,7.23,11.67],[32,7.23,0],[.462,.398,.303])
  quad([12.31,-13.04,0],[12.31,-13.04,3.1],[11.15,-25.86,3.1],[11.15,-25.86,0],[.401,.326,.248])
  quad([2.12,-24.98,0],[2.12,-24.98,2.85],[14.3,-26.99,2.85],[14.3,-26.99,0],[.387,.319,.242])
}else if(name==='peblinge'){
  peblingeHouse(elements)
  paving(-18,16,-14,14)
}else if(name==='nybo'){
  nyboHouse(elements)
  paving(-16,20,-28,14)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([1.085,-4.55,.692],[1.52,-4.55,.692],[1.52,-3.93,.692],[1.085,-3.93,.692],[-2.65,-.639,-.104])
}else if(name==='frimand'){
  frimandHouse(elements)
  paving(-15,28,-19,20)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-18,12.05,0],[-18,12.05,11.44],[27,12.05,11.44],[27,12.05,0],[.468,.383,.262])
}else if(name==='oesterbroegade'||name==='little'){
  oesterbroegadeHouse(elements)
  paving(-18,37,-65,22)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-16,10.36,0],[-16,10.36,14],[32,10.36,14],[32,10.36,0],[.419,.349,.28])
}else if(name==='overgade'){
  buildOvergade(elements)
  paving(-14,28,-27,15)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-18,9.37,0],[-18,9.37,10.47],[25,9.37,10.47],[25,9.37,0],[.427,.389,.292])
}else if(name==='parkvej'){
  parkvejHouse(elements)
  paving(-18,37,-37,17)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-22,12.41,0],[-22,12.41,10.6],[37,12.41,10.6],[37,12.41,0],[.389,.325,.269])
}else if(name==='teglgaard'){
  teglgaardHouse(elements)
  paving(-8,24,-14,12)
}else if(name==='holmensgade'){
  holmensgadeHouse(elements)
  paving(-8,18,-12,11)
}else if(name==='ostergade'){
  ostergadeHouse(elements)
  paving(-8,26,-18,14)
}else if(name==='hotel'){
  hotelInterior(elements)
  paving(-14,37,-12,15)
}else if(name==='kladebo'){
  kladeboHouse(elements)
  paving(-18,50,-37,17)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-2,8.17,0],[-2,8.17,10.96],[27,10.63,10.96],[27,10.63,0],[.424,.359,.278])
}else if(name==='sophiegade'){
  sophieHouse(elements)
  paving(-11,18,-15,12)
  // The upstairs windows face a row of houses across the narrow street.
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-13,10.9,0],[-13,10.9,10.6],[19,10.9,10.6],[19,10.9,0],[.422,.319,.221])
}else if(name==='wahl'){
  bookRoom(elements)
  paving(-11,24,-11,31)
  // Faces the open square, without a canopy. Model reflected light
  // from the booth fronts beyond the row of sash windows.
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-12,9.24,0],[-12,9.24,2.98],[25,9.24,2.98],[25,9.24,0],[.314,.185,.092])
}else if(name==='saebe'){
  cellarShell(elements)
  // Daylight enters through the two low windows and the open stair.
  // Leave the opening clear all the way down to the flags.
  paving(-11,stair.left,0,lip)
  paving(stair.right,19,0,lip)
  paving(-11,19,lip,22)
}else if(name==='skomager'){
  shoemakerRoom(elements)
  paving(-10,16,-11,11)
  // No awning above these windows. The sunlit wall across the lane
  // reflects light onto the bench and cuts off the lower western sky.
  const a=[-19,7.99,0],b=[-19,7.99,11.06],c=[29,7.99,11.06],d=[29,7.99,0]
  const pigment=[.45,.339,.222]
  triangles.push(...a,...b,...c,...pigment,...c,...d,...a,...pigment)
}else if(name==='vaertshuus'){
  tavernRoom(elements)
  paving(-10,16,-11,11)
  const quad=(a,b,c,d,light)=>triangles.push(...a,...b,...c,...light,...c,...d,...a,...light)
  quad([-19,7.94,0],[-19,7.94,11.06],[29,7.94,11.06],[29,7.94,0],[.44,.339,.251])
  quad([.3,.083,3.49],[.3,1.53,2.46],[3.93,1.53,2.46],[3.93,.083,3.49],[.54,.487,.374])
}else if(name==='society'||name==='enghave'){
  if(name==='society')buildSociety(elements)
  else assemblyRoom(elements)
  paving(u0-10,u0+nx*.5+10,n0-10,n0+nn*.5+10)
}else if(name==='ward'){
  buildWard(elements)
  paving(u0-10,u0+nx*.5+10,n0-10,n0+nn*.5+10)
}else if(name==='garnison'||name==='kunst'){
  if(name==='garnison')buildChurch(elements)
  else buildMuseum(elements)
  paving(u0-10,u0+nx*.5+10,n0-10,n0+nn*.5+10)
}else if(name==='drill'){
  buildDrill(elements)
  paving(26,202,-14,34)
}else if(name==='spring'){
  buildSalon(elements)
  paving(150,315,-21,56)
}else if(name==='magasin'){
  buildMagasin(elements)
  paving(-20,430,-30,37)
}else if(name==='theatre'){
  buildTheatre(elements)
  paving(-21,21,-41,16)
}else if(name==='arsenal'){
  buildArsenal(elements)
  paving(-25,190,-39,39)
}else if(name==='west'||name==='east'){
  buildPorte(elements)
  paving(-26,26,-55,23)
}else if(name==='garrison'){
  garrisonChurch(elements)
  paving(-40,40,-30,30)
}else if(name==='gunsmiths'){
  const w={body:new Work(),trim:new Work()}
  guardSchool(w,barracks)
  w.body.finish(elements,name,[x,z])
  w.trim.finish(elements,name+' fittings',[x,z])
  paving(-14,40,-9,16)
}else if(name==='holms'){
  const w={body:new Work(),trim:new Work()}
  holms(w,0)
  rooms(w)
  w.body.finish(elements,name,[x,z])
  w.trim.finish(elements,name+' fittings',[x,z])
  paving(-17,17,-29,18)
}else if(name==='cottages'){
  const w={body:new Work(),trim:new Work()}
  for(const row of [home.l,home.r]){
    terrace(w,row,new Batch())
    cottage(w,row)
  }
  w.body.finish(elements,name,[x,z])
  w.trim.finish(elements,name+' fittings',[x,z])
  paving(-18,37,-50,21)
}else if(name==='north'||name==='amager'){
  const w={body:new Work(),trim:new Work()}
  if(name==='north'){
    gateTunnels(w)
    quarters(w)
  }else port(w)
  w.body.finish(elements,name,[x,z])
  w.trim.finish(elements,name+' · detaljer',[x,z])
  const c=[.173,.151,.117]
  triangles.push(-26,-55,-.01,26,-55,-.01,26,23,-.01,...c,
    -26,-55,-.01,26,23,-.01,-26,23,-.01,...c)
}else if(name==='school'){
  buildSmithy(elements)
  // Trace the burning core of the live hearth. The other forge is cold.
  const n=-smithyDepth*.5
  const rim=a=>[bench+.482*Math.cos(a),n+.328*Math.sin(a),1.182]
  for(let i=0;i<16;i++){
    triangles.push(bench,n,1.252,...rim(i*Math.PI/8),...rim((i+1)*Math.PI/8),-11.84,-1.92,-.194)
  }
  const floor=[.155,.123,.093]
  triangles.push(-21,-14,.001,21,-14,.001,21,24,.001,...floor,
    -21,-14,.001,21,24,.001,-21,24,.001,...floor)
}else if(name==='domhus'){
  const group=new Group()
  buildNytorv(group)
  const court=group.getObjectByName('Raad- og Domhuset')
  if(!court)throw Error('Missing municipal court')
  elements.add(court)
  const c=[.193,.165,.135]
  triangles.push(-41,-43,-.02,41,-43,-.02,41,38,-.02,...c,
    -41,-43,-.02,41,38,-.02,-41,38,-.02,...c)
}else if(name==='stables'){
  ranks(elements)
  bends(elements)
  ridingSchool(elements)
  marbleStables(elements)
  const c=[.238,.189,.146]
  triangles.push(-90,-67,-.02,-90,81,-.02,90,81,-.02,...c,
    -90,-67,-.02,90,81,-.02,90,-67,-.02,...c)
}else if(name==='spirit'||name==='hospital'){
  const group=new Group()
  buildSpirit(group)
  const label=name==='spirit'?'Helliggeistes Kirke':'Helliggeistes hospital'
  const room=group.getObjectByName(label)
  if(!room)throw Error('Missing '+label)
  elements.add(room)
  const c=[.193,.165,.135]
  triangles.push(-21,-33,-.02,82,-33,-.02,-21,68,-.02,...c,
    -21,68,-.02,82,-33,-.02,82,68,-.02,...c)
}else if(name==='holm'){
  buildHolmStore(elements)
  const c=[.193,.165,.135]
  triangles.push(-17,20,-.02,52,20,-.02,-17,93,-.02,...c,
    -17,93,-.02,52,20,-.02,52,93,-.02,...c)
}else if(name==='study'){
  buildStudy(elements)
  const c=[.193,.165,.135]
  triangles.push(-16,-32,-.02,94,-32,-.02,-16,48,-.02,...c,
    -16,48,-.02,94,-32,-.02,94,48,-.02,...c)
}else if(name==='academy'){
  const w={body:new Work(),trim:new Work()}
  await loadCasts()
  hallExterior(w)
  w.body.finish(elements,'Kunstakademiet',[x,z])
  w.trim.finish(elements,'Kunstakademiet · detaljer',[x,z])
  const c=[.193,.165,.135]
  triangles.push(-54,-52,-.02,52,-52,-.02,-54,51,-.02,...c,
    -54,51,-.02,52,-52,-.02,52,51,-.02,...c)
}else if(name==='lodging'){
  const w={body:new Work(),trim:new Work()}
  buildHouse(w,front280,gardenHouses[280])
  shell(w)
  furnish(w)
  w.body.finish(elements,'logi',[0,0])
  w.trim.finish(elements,'logi detail',[0,0])
  const c=[.193,.165,.135]
  triangles.push(-23,-35,-.02,36,-35,-.02,-23,48,-.02,...c,
    -23,48,-.02,36,-35,-.02,36,48,-.02,...c)
}else if(name==='frelsers'||name==='christians'){
  if(name==='christians')buildChristiansChurch(elements)
  else buildFrelsersChurch(elements)
  const c=[.173,.161,.122]
  triangles.push(-55,-35,-.02,41,-35,-.02,-55,35,-.02,...c,
    -55,35,-.02,41,-35,-.02,41,35,-.02,...c)
}else if(name==='nikolaj'){
  buildWatchTower(elements)
  const c=[.193,.165,.135]
  triangles.push(-26,-26,-.02,26,-26,-.02,-26,26,-.02,...c,
    -26,26,-.02,26,-26,-.02,26,26,-.02,...c)
}else if(name==='petri'||name==='kapel'){
  buildPetri(elements)
  const c=[.194,.164,.133]
  triangles.push(-88,-31,-.02,36,-31,-.02,-88,71,-.02,...c,
    -88,71,-.02,36,-31,-.02,36,71,-.02,...c)
}else if(name==='vorFrue'){
  buildVorFrue(elements)
  const c=[.234,.179,.146]
  triangles.push(-18,-31,-.02,108,-31,-.02,-18,31,-.02,...c,
    -18,31,-.02,108,-31,-.02,108,31,-.02,...c)
}else if(name==='vestibule'){
  buildCastle(elements)
  // Low albedo for the cobbles outside both ends of the passage.
  for (const [a,b] of [[2.411,91],[-87,-26.28]]){
    const c=[.236,.187,.134]
    triangles.push(-55,a,-.02,-55,b,-.02,55,b,-.02,...c,
      -55,a,-.02,55,b,-.02,55,a,-.02,...c)
  }
}else if(name==='pavilions'){
  buildRidebane(elements)
  marbleBridge(elements)
  for(const [a,b] of [[-8,-3.234],[3.234,41]]){
    const c=[.211,.162,.116]
    triangles.push(-43,a,-.018,-43,b,-.018,43,b,-.018,...c,
      -43,a,-.018,43,b,-.018,43,a,-.018,...c)
  }
}else if(name==='exchange'){
  elements.add(exchange().group,nationalBank())
}else throw new Error('Unknown interior '+name)

elements.traverse(obj=>{
  if(!obj.isMesh||(obj.material===crownGlass||obj.material===glazing)&&obj.name!=='Study window'&&obj.name!=='Holm window'&&obj.name!=='Kunst window'&&obj.name!=='Garnisons window')return
  const light=obj.name==='Vor Frue skylight'?1.42:obj.name==='Vor Frue window'?.78:
    (obj.name==='Sankt Petri window'||obj.name==='Sankt Petri kapel window')?.85:
    (obj.name==='Helliggeistes window'||obj.name==='Helliggeistes hospital window')?.82:
    obj.name==='Domhuset window'?.764:obj.name==='Domhuset door'?.38:
    obj.name==='Christians window'?.825:obj.name==='Christians door'?.47:
    obj.name==='Holm window'?.78:obj.name==='Holm door'?.47:
    obj.name==='Study window'?.76:
    obj.name==='Garnisons window'?.84:obj.name==='Kunst window'?.79:
    obj.name==='Vor Frelsers window'?.873:obj.name==='St. Nicolai window'?.79:
    obj.name==='Auktionssalen skylight'||obj.name==='Vestibule transoms'?1:0
  if(!obj.castShadow&&!light)return
  const g=(obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry).attributes
  if(!g.color)return
  const profile=new Map([[floorboards,[.191,.163,.13]],[timber,[.81,.77,.751]],
    [stone,[.77,.793,.843]],[whitewash,[.843,.895,.91]],[redBrick,[.63,.65,.66]]])
  const gain=profile.get(obj.material)??[.79,.81,.82]
  const positions=g.position.array
  for(let i=0;i<positions.length;i+=9){
    const p=[]
    for(let j=i;j<i+9;j+=3){
      const q=positions[j]-x,r=positions[j+2]-z
      p.push(q*dx+r*dz,q*dz-r*dx,positions[j+1])
    }
    if(Math.min(p[2],p[5],p[8])>ny*.5+27)continue
    if((name==='west'||name==='east')&&(Math.min(p[0],p[3],p[6])>41||Math.max(p[0],p[3],p[6])< -41))continue
    if(name==="vestibule"&&(Math.max(p[1],p[4],p[7])< -43||Math.min(p[0],p[3],p[6])>41||Math.max(p[0],p[3],p[6])< -31))continue
    if(Math.max(p[2],p[5],p[8])<bottom-.1)continue
    for(let c=0;c<3;c++)p.push(light?-light:g.color.getComponent(i/3,c)*gain[c])
    triangles.push(...p)
  }
})
const bytes=new Uint8Array(new Float32Array(triangles).buffer)
let output=''
for(let i=0;i<bytes.length;i+=24576)output+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)))
return output
})()
`
const result=await build({stdin:{contents,loader:'js',resolveDir:process.cwd()},loader:{
  '.glb':'empty','.bin':'empty','.hdr':'empty','.png':'empty','.mp3':'empty','.wav':'empty','.jpg':'empty','.webp':'empty'},
  plugins:name!=='academy'?[]:[{name:'casts',setup(api){
    api.onLoad({filter:/casts\.glb$/},async({path})=>({contents:await readFile(path),loader:'binary'}))
  }}],
  bundle:true,format:'iife',target:'es2022',write:false})
await writeFile(process.argv[2],'<script>'+result.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script')+'</script>')
