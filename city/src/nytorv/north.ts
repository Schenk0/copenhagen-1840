import type {Group} from 'three'
import type {Wing} from '../courts'
import {along,dist} from '../geometry'
import {Chapel,gable} from '../latin/craft'
import {mansard} from '../mansard'
import {MarketCloth} from '../marketCloth'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {course} from '../moulding'
import {attic} from '../spirit/facade'
import {buildWing} from '../wing'
import {bachmannRows,porticoFront,roundedBays} from './bachmann'
import {house,rhythm,stringCourse,type Storeys} from './houses'
import {hood} from './lights'
import {grocer,bachmannEast,bachmannWall,cornerHouse,cornerStores,
  holm,holmEast,holmRear,holmShed,holmWall,ironmonger,smithy,still,storeRoom,
  tavern,tavernEast,tavernRear} from './northPlan'
import {frontage} from './parcel'
import {pt} from './site'
import {courtyards} from './courtyards'
import {board,shears} from './trade'

const buff=0xd3b783,ash=0xc6b59b,edge=0xefe3c9
const slate=0x665954,tile=0xa8583d
const yardRows:Storeys=[[1.278,3.126],[4.542,6.593],[7.914,9.689],[11.047,12.673]]

function yard(w:Chapel,p:Wing,bays:number,count:number,high:number,id:number,shade:number,
  door?:number,rows=yardRows.slice(0,count)){
  const face={rows,bays,colour:shade,door:door===undefined?undefined:[door],family:'render' as const,
    cap:0xe1cc9f,sash:id%2===0?0x554937:0xe6d7b6,cellar:rows[0][0]>1.016}
  const roof={tile:id%3?tile:slate,high,rise:Math.min(3.21,dist(p.p[1],p.p[2])*.487),
    stacks:bays>3?[.243,.811]:[.539],hip:.071}
  buildWing(w,p,{front:face,roof},id*103)
  if(door!==undefined){
    const {f,l}=frontage(p),x=l/bays*(door+.5)
    const rise=face.cellar?.414:.182
    const width=Math.min(1.913,.682*l/bays+.136)
    const count=face.cellar?3:1
    for(let i=0;i<count;i++){
      const h=rise*(1-i/count)
      w.trim.stone.box(i%2?0xa2937f:0x9b9080,f,x,h*.5,.074+i*.244,width,h,.286)
    }
  }
}

function partyWall(w:Chapel,p:Wing,h:number){
  for(const [i,a] of p.p.entries()){
    const b=p.p[(i+1)%4]
    const f=along(a,b),l=dist(a,b)
    w.body.get('render').box(0xb19c79,f,l*.5,h*.5,-.137,l,h,.278)
    w.body.wood.box(0x794736,f,l*.5,h,-.127,l,.17,.437)
  }
}

function atNørregade(w:Chapel){
  // The earlier view still shows the shallow central pediment on No. 1.
  const {f,l}=house(w,cornerHouse,{
    id:1,bays:5,rows:[[1.754,3.816],[5.143,7.248],[8.431,10.196]],high:11.097,
    sash:0xe1dfd0,paint:0x54583e,shade:0xd9c699,door:4,basementDoor:1,return:4,
    shop:i=>i===0?'glass':i===1?'spirits':undefined,
    roof:{tile:0x884735,rise:4.877,hip:.267,stacks:[.243,.906]},
  })
  gable(w.body,f,l*.5,11.114,.176,3.157,1.768,0xe9dbc2,1.11)
  const p=f.pos
  for(const s of sides)w.body.stone.tri(0xdac6a0,p(l*.5+s*3.152,11.104,.097),
    p(l*.5,12.873,.14),p(l*.5,12.873,-3.36))
  w.trim.iron.box(0x59483c,f,l*.5,11.724,.205,.41,.569,.053)
  for(const s of sides)w.trim.stone.box(edge,f,l*.5+s*.229,11.717,.224,.064,.697,.103)
  stringCourse(w,f,0,l,4.251,edge)
  board(w,f,l*.201,4.523,3.713,'RESTAURATION',0x58402f,.346)
  dress(f)('oil',l-.217,3.273,.071)
  yard(w,cornerStores,2,3,11.097,81,0xd7c29a,1)
  const side=along(cornerStores.p[0],cornerStores.p[1])
  w.trim.drain(side,dist(cornerStores.p[0],cornerStores.p[1]),-1,705)
}

function merchants(w:Chapel){
  const high=12.697
  const {f}=house(w,ironmonger,{
    id:2,rows:[[1.624,3.398],[4.511,6.464],[7.413,9.487],[10.569,11.921]],high,
    bays:[{x:1.757,w:1.72},{x:4.093,w:1.158},{x:6.087,w:1.158},{x:8.294,w:1.72}],
    shop:i=>i===0?'iron':i===1?'tools':undefined,
    gate:{spring:2.488,rise:.902,paint:0x493729},basementDoor:1,shade:0xd2c3a9,sash:0xeeeadb,paint:0x33403b,
  })
  board(w,f,3.638,3.758,5.615,'C. SCHOULUND',0x354341,.433)
  dress(f)('keySign',6.932,3.329,.064,0,1.193)
  const shade=new MarketCloth()
  shade.awning(w.trim.wood,w.trim.iron,shifted(f,1.757,0),.052,2.025,3.213,0)
  shade.mesh(w.trim.group)
  mansard(w.body,w.trim,ironmonger.p,high,4.991,0x765040,[[1.806,5.183,8.231],[],[2.251,7.336],[]],[.197,.811],false)
  const h=13.349
  const p=house(w,grocer,{
    id:3,rows:[[1.748,3.847],[4.927,6.863],[8.056,10.084],[11.225,12.595]],high:h,
    bays:[{x:.742,w:.911},{x:2.086,w:.912},{x:3.471,w:.932}],shade:0xe2d6c1,
    shop:i=>i===0?'spirits':undefined,
    sash:0x605141,paint:0x45473c,door:2,basementDoor:1,
    roof:{tile:slate,rise:5.121,stacks:[.766]},
  })
  board(w,p.f,1.427,4.184,2.426,'HØKER',0x5b4b36,.371)
  attic(w,p.f,p.l*.5,h,1.827,1.954,0xdec6a6,slate,1)
  yard(w,smithy,4,2,7.018,85,0xb7a586,2)
  yard(w,still,2,2,7.109,86,0xc0ad8e,1)
}

function holmHouse(w:Chapel){
  const x=frontage(holm).l,bays=rhythm(5,x,1.401)
  bays[4].x=11.791
  const {f,l}=house(w,holm,{
    id:4,bays,rows:[[2.14,4.356],[5.791,8.249],[9.517,11.483]],high:12.749,cellar:1.869,
    shade:0xb18157,masonry:'straw',sash:0xe2dcca,edge,paint:0x4b4238,formal:true,basementDoor:0,
    shop:i=>i===0?'tea':i===1?'wax':undefined,
    gate:{spring:3.267,rise:1.311,paint:0x444334},
    surround:(i,j)=>j>0&&(i===0||i===4),
    roof:{tile:slate,rise:5.463,stacks:[.129,.863]},
  })
  for(const i of [0,4])hood(w,f,bays[i].x,8.518,2.104,.419)
  for(const y of [5.126,9.227])stringCourse(w,f,0,l,y,edge)
  for(const i of [0,4]){
    const x=bays[i].x
    course(w.trim.stone,edge,f,x-.921,x+.921,11.608,[
      [-.083,-.031],[-.081,.064],[.052,.187],[.097,.22],[.154,-.027],
    ])
  }
  board(w,f,2.741,4.727,4.784,'THEE . SUKKER . VOXLYS',0x624033,.396)
  dress(f)('oil',10.245,3.845,.015)
  yard(w,holmEast,6,3,11.853,87,buff,3)
  yard(w,holmRear,5,2,7.499,88,0xcca15a,2)
  yard(w,holmShed,2,1,3.512,89,0xb3986c,1)
  partyWall(w,holmWall,3.113)
}

function schlegel(w:Chapel){
  const {f,l}=house(w,tavern,{
    id:5,bays:4,rows:[[1.956,4.063],[5.337,7.458],[8.609,10.576],[11.892,13.512]],high:14.374,
    shop:i=>i===1?'cloth':undefined,
    sash:0x654b39,shade:0xc29262,masonry:'straw',paint:0x41402e,basementDoor:3,
    roof:{rise:4.512,tile:tile,stacks:[.771]},
  })
  stringCourse(w,f,0,l,1.597,edge)
  shears(w,f,l*.479,3.956)
  board(w,f,l*.271,4.461,3.262,'SCHLEGEL',0x394040,.386)
  yard(w,tavernEast,6,4,14.247,90,buff,3)
  yard(w,tavernRear,2,2,7.011,91,ash)
}

function courtOfBachmann(w:Chapel){
  porticoFront(w)
  roundedBays(w)
  yard(w,bachmannEast,11,3,14.649,92,0xd8b376,6,bachmannRows)
  courtyards(w)
  yard(w,storeRoom,2,2,8.42,94,0x9d8e74,0)
  partyWall(w,bachmannWall,3.511)
}

export function north(parent:Group){
  const a=new Chapel(),b=new Chapel()
  atNørregade(a)
  merchants(a)
  holmHouse(b)
  schlegel(b)
  courtOfBachmann(b)
  for(const [w,name,p] of [[a,'Høkeren paa Gammel Torv',pt(-143.5,12.071)],
    [b,'Assessor Bachmanns Gaard',pt(-150.973,-18.309)]] as const){
    w.body.finish(parent,name,p,310)
    w.trim.finish(parent,name+' · vinduer',p,109)
    w.fine.finish(parent,name+' · beslag',p,57)
  }
}
