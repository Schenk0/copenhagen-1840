import {soapShop} from './saebe/site'
import {hvidesvane} from './hvidesvane/plan'
import {silkegade} from './silkegade/plan'
import {ostergade} from './ostergade/plan'
import {teglgaard} from './teglgaard/plan'
import {holmensgade} from './holmensgade/plan'
import {hotel} from './hotel/plan'
import {overgade} from './overgade/plan'
import {oesterbroegade} from './oesterbroegade/plan'
import {frimand} from './frimand/plan'
import {household,toWheel,toYard} from './nyboder/elephant'
import {optik} from './optik/plan'
import {lys} from './lys/plan'
import {tutein} from './tutein/plan'
import {sadel} from './sadel/plan'
import {pistol,galleryPath} from './pistol/plan'
import {sypose} from './sypose/plan'
import {parasol} from './parasol/plan'
import {kobbertryk} from './kobbertryk/plan'
import {paryk} from './paryk/plan'
import {svane} from './svane/plan'
import {sophiegade} from './sophiegade/plan'
import {bookshop} from './wahl/plan'
import {tavern} from './vaertshuus/plan'
import {cobbler} from './skomager/plan'
import {bakery} from './bager/plan'
import {clamp,type P} from './geometry'
import {visits} from './survey'
import {ring} from './trinity/site'
import {pt as nicolai,watch} from './nikolaj/site'
import {runs} from './nikolaj/stair'
import {ascent} from './frelsers/climb'
import {clockFloor} from './frelsers/landings'
import {point as lodging,entry,room} from './nyhavn/lodging/site'
import {point as academy,stair} from './nyhavn/academy/room'
import {nave} from './garnison/site'
import {brow,run as gangway,ship} from './orlog/gangway'
import {crane} from './orlog/site'
import {flights} from './orlog/ascent'
import {walk as jetty} from './toejhus/jetty'
import {route as royal} from './toejhus/site'
import {westGate} from './porte/approaches'
import {smith} from './randen/site'
import {pt as court} from './nytorv/site'
import {bridge as timber,length as reach} from './gammelholm/staging'
import {home,inside} from './nyboder/site'

// Each line starts on the ordinary street network. Keep the landings
// in order: successive turns can share exactly the same map coordinates.
const paths=new Map<string,P[]>()
function stop(name:string){
  const place=visits.find(v=>v.name===name)
  if(!place)throw new Error('Missing stop on approach to '+name)
  return place
}
function add(name:string,path:P[]){
  paths.set(name,[...path,stop(name).pos])
}

export function approaches(){
  if(paths.size)return paths
  // A diagonal shop door can disappear between two rows of street
  // cells. Follow the measured line through the reveals and up the steps.
  const [counter,oven]=bakery.visits
  const steps=bakery.passages[0].slice(0,2)
  add(counter.name,steps)
  add(oven.name,steps)
  const [bar,window]=tavern.visits
  const aisle=tavern.passages[0]
  paths.set(bar.name,aisle)
  paths.set(window.name,aisle.slice(0,-1))
  const [shoes,hides]=cobbler.visits
  const toBench=cobbler.passages[0]
  paths.set(shoes.name,toBench.slice(0,-1))
  paths.set(hides.name,toBench)
  const [,soap,weights,board]=soapShop.visits
  const descent=soapShop.passages[0]
  paths.set(soap.name,descent.slice(0,-1))
  paths.set(weights.name,descent)
  paths.set(board.name,[...descent,...soapShop.passages[1].slice(1,3)])

  paths.set(svane.visits[1].name,svane.passages[0])
  paths.set(paryk.visits[1].name,paryk.passages[0])
  kobbertryk.visits.slice(1).forEach(({name},i)=>paths.set(name,kobbertryk.passages[i]))
  paths.set(pistol.visits[1].name,pistol.passages[1])
  paths.set(pistol.visits[2].name,galleryPath)
  paths.set(parasol.visits[1].name,parasol.passages[0])
  paths.set(sypose.visits[1].name,sypose.passages[0])
  paths.set(tutein.visits[3].name,tutein.passages[0])
  paths.set(sadel.visits[1].name,sadel.passages[0])
  paths.set(lys.visits[1].name,lys.passages[0])
  paths.set(household[1].name,toWheel)
  paths.set(household[2].name,toYard)
  paths.set(optik.visits[1].name,optik.passages[0])
  paths.set(optik.visits[2].name,optik.passages[1])
  paths.set(frimand.visits[1].name,frimand.passages[0])
  paths.set(frimand.visits[2].name,frimand.passages[1])
  // Start at the steps. The view across the street lies beyond the
  // pharmacy and would pull passing walkers back across Østergade.
  paths.set(oesterbroegade.visits[3].name,oesterbroegade.passages[2].slice(1))
  paths.set(overgade.visits[2].name,overgade.passages[0])
  paths.set(hvidesvane.visits[1].name,hvidesvane.passages[0])
  paths.set(silkegade.visits[1].name,silkegade.passages[0])
  paths.set(silkegade.visits[2].name,[...silkegade.passages[0],...silkegade.passages[1].slice(1)])
  const courtyard=[...ostergade.passages[0],...ostergade.passages[1].slice(1)]
  paths.set(ostergade.visits[1].name,ostergade.passages[0])
  paths.set(ostergade.visits[2].name,courtyard)
  paths.set(ostergade.visits[3].name,[...courtyard,...ostergade.passages[2].slice(1)])
  paths.set(holmensgade.visits[1].name,holmensgade.passages[0])
  paths.set(holmensgade.visits[2].name,[...holmensgade.passages[0],...holmensgade.passages[1].slice(1)])
  paths.set(teglgaard.visits[3].name,teglgaard.passages[1])
  paths.set(teglgaard.visits[4].name,[...teglgaard.passages[1],...teglgaard.passages[2].slice(1)])
  paths.set(hotel.visits[1].name,hotel.passages[0])
  paths.set(hotel.visits[2].name,[...hotel.passages[0],...hotel.passages[1].slice(1)])
  paths.set(sophiegade.visits[1].name,sophiegade.passages[0])
  bookshop.visits.forEach(({name},i)=>paths.set(name,bookshop.passages[i]))

  const ramp=[ring(0,11),ring(0,4.1)]
  let turn=0
  function climb(to:number){
    const count=Math.ceil((to-turn)*25)
    for(let i=1;i<=count;i++){
      const a=turn+(to-turn)*i/count
      ramp.push(ring(a,4.1+1.45*clamp((a-8.29)/.151,0,1)))
    }
    turn=to
  }
  climb(4.54)
  add('Sneglegangen',ramp)
  climb(8.65)
  add('Rundetaarn · Observatoriet',[...ramp,ring(.65,6.968),ring(.615,6.968),ring(.58,6.968)])

  add('København fra Rundetaarn',[...ramp,ring(.65,6.968),ring(.69,6.968),ring(.73,6.968)])

  const tower=[nicolai(15.81,0),nicolai(3.77,0)]
  for(const [i,r] of runs.entries()){
    const n=(r.south+r.north)/2
    tower.push(nicolai(r.x-r.sign*(i?.74:1.122),n),nicolai(r.k+r.sign*.74,n))
    if(r.top===watch)add('Taarnvagten',[...tower,nicolai(-3.44,-3.21),nicolai(2.669,-3.21)])
  }
  add('Over St. Nicolai',[...tower,nicolai(-4.74,.61)])

  // Leave the return stair at the clock landing, before the next flight.
  const clock=ascent.findIndex(step=>step.y===clockFloor)
  add('Taarnuhret',ascent.slice(0,clock+2).map(step=>step.p))
  const spire=stop('Vor Frelsers Kirkes Spir')
  add(spire.name,ascent.filter(step=>step.y<spire.height!).map(step=>step.p))

  const floor=[lodging(entry.x,5.55),lodging(6.36,5.55),lodging(6.36,room.door)]
  add('Ved vinduet i Nyhavn',[lodging(entry.x,12.4),...floor,lodging(entry.x,room.door),...floor,
    lodging(room.opening,room.door),lodging(room.opening,3.54)])
  add('Antiksalen',[academy(.35,stair.entry),academy(12.1,stair.entry),academy(12.1,4.62),
    academy(9.95,4.62),academy(9.95,stair.entry),academy(7.53,stair.entry),academy(7.53,8.52)])
  add('Pulpituret',[nave.point(2.31,.1),nave.point(2.31,5.33),nave.point(11.3,5.33)])
  add('Christian VIII',[brow.point(-2.436,0),brow.point(gangway,0),ship.point(48.9,-2.681)])
  add('Over Flaadens Leie',[crane.point(-9,0),...flights.flatMap(({side:s})=>
    [crane.point(-s*3.59,s*1.17),crane.point(s*3.59,s*1.17)])])

  // Cross the quay by its timber steps. Approach the earthworks along
  // their slopes, and the Nyboder cottage through its oblique front door.
  add('Hovedvestibulen',[court(0,-2)])
  add('Tømmerbroen',[timber.point(reach+.25,.82)])
  add('Landingsbroen',[jetty.point(-2,0)])
  add('Kongens Bryghus',royal([-47,132],[-88,132],[-88,102]))
  const w=westGate.f.point
  add('Vesterport · Kirsebærgangen',[w(-2,-7.77),w(-8,-7.77),w(-21,1)])
  add('Vesterport',[w(-1.5,-5)])
  add('Vesterport · Ridehest',[w(0,-69)])
  add('Vestervold',[w(-68,-9)])
  add('Store Kongens Mølle',[w(100,-59)])
  add('Bomhuset ved Langebro',[[187,735]])
  add('Smedien ved Kalvebod',[[241,765],[247,780],smith.point(-5,6)])
  add('Ved Ildstedet',[inside(home.l).point(0,3.98)])
  return paths
}
