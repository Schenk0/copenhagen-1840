import {buildHauser} from './hauser/build'
import {buildFishWagons} from './fisk/wagons'
import {fishStops} from './fisk/site'
import {slotsTraffic} from './slotstrafik/build'
import {soapCellar} from './saebe/build'
import {towardsCellar} from './saebe/site'
import {buildHvideSvane} from './hvidesvane/build'
import {buildRodhoppe} from './rodhoppe/build'
import {buildSilkegade} from './silkegade/build'
import {buildBlegdamme} from './blegdamme/build'
import {buildOstergade} from './ostergade/build'
import {buildAmagerbier} from './amagerbier/build'
import {buildGrocer} from './teglgaard/build'
import {buildHolmensgade} from './holmensgade/build'
import {buildStrandfront} from './strandfront/build'
import {buildKultorv} from './kultorv/build'
import {interior as hotelInterior} from './hotel/house'
import {hotelGuest} from './hotel/salon-guest'
import {sleeper} from './silver/sleeper'
import {buildBlegedam} from './blegedam/build'
import {buildBredgade} from './bredgade/build'
import {marketCamera} from './silver/market'
import {daguerreotype} from './silver/plate'
import {buildKladebo} from './kladebo/build'
import {buildStorkene} from './storkene/build'
import {buildVestersoe} from './vestersoe/build'
import {buildKalvebodsti} from './kalvebodsti/build'
import {buildParkvej} from './parkvej/build'
import {buildSundsti} from './sundsti/build'
import {overgadeActivity} from './overgade/activity'
import {buildOvergade} from './overgade/build'
import {buildOesterbroegade} from './oesterbroegade/build'
import {buildFrimand} from './frimand/build'
import {nyboActivity} from './nyboder/activity'
import {buildArsenalstrand} from './arsenalstrand/build'
import {buildOptik} from './optik/build'
import {eyepiece} from './eyepiece'
import {buildPeblinge} from './peblinge/build'
import {buildLys} from './lys/build'
import {buildReformert} from './reformert/build'
import {buildSadel} from './sadel/build'
import {buildTutein} from './tutein/build'
import {buildLier} from './lier/build'
import {buildHjorter} from './hjorter/build'
import {buildPistol,pistolResidents} from './pistol/build'
import {buildSypose} from './sypose/build'
import {buildParasol} from './parasol/build'
import {smallRoomAt} from './indoorLight'
import {buildKobbertryk} from './kobbertryk/build'
import {buildParyk} from './paryk/build'
import {buildSvane} from './svane/build'
import {noticeAt,readingSpots} from './notices/plan'
import {bindPaper} from './notices/read'
import {buildSophiegade} from './sophiegade/build'
import {buildBookshop} from './wahl/build'
import {buildTavern} from './vaertshuus/build'
import {workshop} from './skomager/build'
import {buildBakery} from './bager/build'
import {continueDownloads,stage} from './delivery'
import {buildGadeliv} from './gadeliv/build'
import {buildFarimags} from './farimags/build'
import {buildFladerne} from './fladerne/build'
import {ridingSchool} from './mounted/build'
import {amagerPost} from './mounted/plan'
import {arrival} from './mounted/arrival'
import {entry} from './mounted/bridle'
import {gullsAtGate} from './flight'
import {buildLakebank} from './lakebank/build'
import {buildStrandvej} from './strandvej/build'
import {buildRanden} from './randen/build'
import {graphics} from './graphics'
import {buildEnghave} from './enghave/build'
import {buildFaelled} from './faelled/build'
import {buildUdenfor} from './udenfor/build'
import {buildStadsgrav} from './stadsgrav/build'
import {comeAlongside,pierAt,stages} from './hyre/stages'
import {landings} from './hyre/landing'
import {hireBoat} from './hyre/rowing'
import {buildFladen,updateFladen} from './fladen/build'
import {buildPatrouille,updatePatrouille} from './patrouille/build'
import {buildExercits,updateExercits} from './exercits/build'
import {buildKalleboder} from './kalleboder/build'
import {buildBorgergade,updateBorgergade} from './borgergade/build'
import {buildHospital} from './hospital/build'
import {buildBackyards,updateBackyards} from './backyards/build'
import {buildBroend} from './broend/build'
import {buildNordervold} from './nordervold/build'
import {buildLangelinie} from './langelinie/build'
import {buildStrandgade,updateStrandgade} from './strandgade/build'
import {buildGarnison} from './garnison/build'
import {buildKrudtloeb} from './krudtloeb/build'
import {harbourFerry} from './trangraven/build'
import {ferryHeading,tender} from './trangraven/canal'
import {buildBatteri,updateBatteri} from './batteri/build'
import {brogadeQuay} from './brogade/build'
import {buildStrand70} from './strand70/build'
import {buildKingsGarden} from './garden/build'
import {buildKalvebod} from './kalvebod/build'
import {growCrops} from './glacis/crops'
import {countryWalks} from './glacis/traffic'
import {buildOestervold} from './oestervold/build'
import {buildVestervold} from './vestervold/build'
import {pier} from './glacis/landing'
import {flaxFields} from './glacis/bleaching'
import {farms} from './glacis/cottages'
import {buildQuintus} from './quintus/build'
import {buildSoelvgade} from './soelvgade/build'
import {buildVestre} from './vestre/build'
import {grazing,loadGrazers} from './grazing/build'
import {buildToldbod} from './toldbod/build'
import {buildToldvejen} from './toldvejen/build'
import {buildExercise} from './exercise/build'
import {buildGammelholm,updateGammelholm} from './gammelholm/build'
import {buildDokplads} from './dokplads/build'
import {buildShipwrights} from './wildersvaerft/build'
import {buildToejhus} from './toejhus/build'
import {neighboursAtWork} from './thresholds'
import {buildPorte} from './porte/build'
import {buildOrlog} from './orlog/build'
import {buildFrederiksstad} from './frederiksstad/build'
import {buildKastellet} from './kastellet/build'
import {buildGulePalae} from './gulepalae/build'
import {buildAmalienborg,updateAmalienborg} from './amalienborg/build'
import {loadSaly} from './amalienborg/bronze'
import {buildNyboder} from './nyboder/build'
import {buildDock} from './dokken/build'
import {buildAsiatic} from './asiatisk/build'
import {buildWilders} from './wilders/build'
import {buildChristians} from './christians/build'
import {buildSouthWall} from './christiansvold/build'
import {buildBomhus} from './ravelin/build'
import {buildPortgade} from './portgade/build'
import {loadMonument} from './kongens/monument'
import {buildSmallMarkets} from './smaahandel/build'
import {buildKongens,animateKongens} from './kongens/build'
import {buildRasphus} from './rasphus/build'
import {buildChristianshavn} from './christianshavn/build'
import {loadCasts} from './nyhavn/academy/casts'
import {buildGates} from './gates/build'
import {buildFrelsers} from './frelsers/build'
import {buildNytorv} from './nytorv/build'
import {buildTorvekod} from './torvekod/build'
import {buildHoejbrotorv} from './hoejbrotorv/build'
import {buildGroennelade} from './groennelade/build'
import {gronlandRoad} from './husargaard/build'
import {buildNorrevej} from './norrevej/build'
import {collectBorder} from './nyhavn/garden/border'
import {buildDefence} from './defence/build'
import {buildSpirit} from './spirit/build'
import {collectLions} from './rosenborg/lions'
import {collectPlants} from './rosenborg/plants'
import { breeze } from './breeze'
import script from '../assets/papers/HerrVonMuellerhoff-Regular.ttf'
import fraktur from '../assets/papers/UnifrakturMaguntia-Book.ttf'
import {hallLevel,auctionFloor,roomCoords,hallStart,auctionStart,auctionEnd,bureau,rampLevel} from './boursePlan'
import {watchhouse} from './watchhouse'
import {nationalBank} from './bank'
import {portTrade} from './stockyard'
import {exchange} from './exchange'
import {canalHouses} from './vedStranden'
import {weighYard} from './customs'
import * as T from 'three'
import { type P, clamp, dist, releasePages } from './geometry'
import {paceLimit} from './steps'
import {under} from './contact'
import {landing,waterline} from './landing'
import {canals} from './sea'
import { fishmarket } from './fishmarket'
import { quayside } from './quayside'
import { loadStock,loadWagons,finishStock,arrangeStock } from './models'
import { loadSurfaces } from './surfaces'
import { moveGround } from './paving'
import {buildGarden} from './trees'
import { terrain } from './terrain'
import { postOffice } from './post'
import { breweryYard } from './brewery'
import { updateCraft,skyline } from './mason'
import { backGates } from './passage'
import { reflectedLight } from './bounce'
import {daylight} from './sun'
import {outerRoadstead} from './reden'
import { morningSky, sky, streetView } from './light'
import { streetWork } from './yard'
import { square } from './square'
import { designs, fittings } from './designs'
import { updateHouses } from './buildings'
import { createLandmarks } from './landmarks'
import { buildBoats,harbour,harbourView } from './harbour'
import { footsteps } from './sound'
import { createPerson } from './people'
import {teams,clearance} from './teams'
import {makeHound,marketHound} from './hound'
import {buildChapel} from './palace/chapel'
import {buildGallery} from './palace/gallery'
import {buildRidebane} from './ridebane/build'
import {buildVogngaard} from './vogngaard/build'
import {liveHorses} from './ridebane/horses'
import {buildCastle,palaceVisitors} from './palace/castle'
import {buildTrinity} from './trinity/build'
import {buildLatin} from './latin/build'
import {animateNyhavn,buildNyhavn} from './nyhavn/build'
import {buildRosenborg} from './rosenborg/build'
import {buildNikolaj} from './nikolaj/build'
import {buildHolmen} from './holmen/build'
import {makeHorses} from './draught'
import {neighbours} from './crowd'
import {makeCostumes,finishCostumes,refreshPortraits} from './costume'
import {detour,directions, join, morning, walks, type Walk} from './walks'
import {printPlan} from './cartography'
import { bindMap, el, updateMini } from './map'
import {bookmark,destination,placeLink,walkLink,type Go} from './atlas'
import { bindLook } from './look'
import {introduce,showPictures} from './fieldNotes'
import {
  boom,
  footing,
  bridge,
  namedSites,
  move,
  route,
  stops,
  viewpoints,
} from './world'

const canvas = el('world') as HTMLCanvasElement
const loading = el('load')
const flight=arrival()
let surface:ReturnType<typeof terrain>['surface']|undefined
const audio=footsteps(el('sound'),p=>surface?.(p))
addEventListener('keydown',e=>{
  if(!loading.hidden&&flight.active&&e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)void audio.toggle()
})
introduce(destination(location.hash))
async function start(texture:T.Texture) {
  const renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance' })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene()
  const fog = new T.Fog(0xb8c5c6, 19, 584)
  scene.fog = fog
  const camera = new T.PerspectiveCamera(59, 1, 0.065, 681)
  const dome = sky(scene,renderer,texture)
  const sun = new T.DirectionalLight(0xffe0b1, 9.83)
  const relight = reflectedLight(renderer,scene,sun,daylight,dome.skyUniforms)
  const plate=daguerreotype(camera,renderer,el,audio.slide)
  const view=streetView(renderer,scene,camera,relight.uniforms,plate.render)
  const scope=eyepiece(camera,el('lens'),cut,plate)
  const tide=canals(renderer,scene,camera,view.visibility,dome.skyUniforms)
  const detail=graphics(el('graphics'),el('setting'),view.resize)
  let crowdLift=0, clearFor=2
  function cut(){
    crowdLift=0
    clearFor=2
    detail.transition()
    refreshPortraits()
    view.cut()
  }
  function resize() {
    renderer.setPixelRatio(Math.min(1.65, devicePixelRatio, 2144 / Math.max(1, innerWidth)))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    // Hold the street view near 66 degrees horizontally on a desktop.
    camera.fov = clamp(T.MathUtils.radToDeg(2 * Math.atan(Math.tan(Math.PI * .1833333) / camera.aspect)), 38, 66)
    camera.updateProjectionMatrix()
    detail.fit(canvas.width,canvas.height)
    plate.resize()
  }
  resize()
  addEventListener('resize', resize)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { near: 8, far: 240, left: -36, right: 36, top: 36, bottom: -36 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2304, 2304)
  sun.shadow.camera.layers.set(1)
  sun.shadow.normalBias = 0.014
  sun.shadow.bias = -0.000021
  sun.shadow.radius = .873
  scene.add(sun, sun.target, new T.HemisphereLight(0xb6d5ff, 0xffe6c6, 1.42))
  await stage('Laying out the streets',32)
  const land=terrain()
  surface=land.surface
  const startAt=flight.active?amagerPost.at(entry.chase):route[0]
  const opening=new T.Vector3(startAt[0],1.7,startAt[1])
  // Let the driver link the paving, banks and trees while the stalls
  // are being built. Later passes skip materials already submitted.
  scene.add(land.group)
  view.prime(scene,opening,relight.attach)
  printPlan(land.avenues)
  // Yield between batches so cached models can finish decoding before
  // shader compilation starts competing for the browser's GPU process.
  await stage('Building Ulfeldts Plads',37)
  const bors=exchange()
  scene.add(square(), quayside(), fishmarket(), streetWork(), backGates(),postOffice(),breweryYard(),weighYard(),canalHouses(),bors.group,nationalBank(),watchhouse(),portTrade(),createLandmarks())
  await stage('Building the royal quarter',42)
  view.prime(scene,opening,relight.attach)
  // These districts can be built from their plans while the street kits
  // download. The first builders after the wait need the actual meshes.
  const areas = new T.Group()
  buildChapel(areas)
  buildGallery(areas)
  buildCastle(areas)
  buildRidebane(areas)
  buildVogngaard(areas)
  await stage('Building the churches',45)
  buildTrinity(areas)
  buildHolmen(areas)
  view.prime(areas,opening,relight.attach)
  buildNikolaj(areas)
  buildSpirit(areas)
  buildLatin(areas)
  await stage('Opening the courtyards',49)
  buildBackyards(areas)
  buildHospital(areas)
  buildBroend(areas)
  const gardenGame=buildKingsGarden(areas)
  buildStrandgade(areas)
  view.prime(areas,opening,relight.attach)
  await streetModels
  const updatePalace=palaceVisitors(areas)
  const ships=harbour(scene,audio.strain)
  const roadstead=outerRoadstead(scene)
  const boat=hireBoat(scene,audio.oar)
  liveHorses(areas)
  await stage('Fitting out Nyhavn',52)
  buildNyhavn(areas)
  view.prime(areas,opening,relight.attach)
  await stage('Planting the gardens',54)
  const updateGuard=buildRosenborg(areas)
  const northBank=buildNordervold(areas)
  buildLangelinie(areas)
  buildGarnison(areas)
  await stage('Building the wharves',59)
  buildKalleboder(areas)
  buildBorgergade(areas)
  view.prime(areas,opening,relight.attach)
  await stage('Fitting out the harbour',65)
  landings(areas)
  buildFladen(areas)
  buildPatrouille(areas)
  buildExercits(areas)
  const updateEnghave=buildEnghave(areas)
  const updateLakebank=buildLakebank(areas)
  const updateGadeliv=buildGadeliv(areas)
  const updateFarimags=buildFarimags(areas)
  await wagonModels
  const updateStrandvej=buildStrandvej(areas)
  const updateRanden=buildRanden(areas)
  const updateCommon=buildFaelled(areas)
  const updateAmager=buildUdenfor(areas)
  const updateFladerne=buildFladerne(areas)
  const updateDitch=buildStadsgrav(areas)
  const crossCanal=buildKrudtloeb(areas)
  const rowAcross=harbourFerry(areas,audio.oar)
  view.prime(areas,opening,relight.attach)
  await stage('Building the ramparts',71)
  buildBatteri(areas)
  brogadeQuay(areas)
  const turnMills=buildDefence(areas)
  const turnCitadel=buildKastellet(areas)
  const turnSouth=buildSouthWall(areas)
  buildBomhus(areas)
  buildPortgade(areas)
  buildNytorv(areas)
  const updateTorvekod=buildTorvekod(areas)
  buildFrelsers(areas)
  buildGates(areas)
  buildNyboder(areas)
  await saly
  buildAmalienborg(areas)
  buildGulePalae(areas)
  buildQuintus(areas)
  buildKalvebod(areas)
  buildSoelvgade(areas)
  buildVestre(areas)
  buildOestervold(areas)
  const grind=buildVestervold(areas)
  view.prime(areas,opening,relight.attach)
  await stage('Building the dockyards',76)
  buildToejhus(areas)
  buildToldbod(areas)
  const updateToldvejen=buildToldvejen(areas)
  buildExercise(areas)
  buildGammelholm(areas)
  const caulkLaunch=buildDokplads(areas)
  buildPorte(areas)
  buildFrederiksstad(areas)
  buildOrlog(areas)
  await stage('Building Christianshavn',81)
  buildChristianshavn(areas)
  const pump=buildDock(areas)
  buildAsiatic(areas)
  buildRasphus(areas)
  buildWilders(areas)
  const updateShipwrights=buildShipwrights(areas)
  buildChristians(areas)
  await stage('Finishing the streets',86)
  await laterModels
  const updateSlots=slotsTraffic(areas)
  buildKongens(areas)
  buildSmallMarkets(areas)
  buildBredgade(areas)
  view.prime(areas,opening,relight.attach)
  farms(areas)
  flaxFields(areas)
  countryWalks()
  growCrops(areas)
  const flag=pier(areas)
  const graze=grazing(areas)
  const spires=skyline(areas,flight.active)
  scene.add(areas)
  fittings()
  neighboursAtWork(designs)
  buildBakery(areas)
  buildTavern(areas)
  workshop(areas)
  soapCellar(areas)
  const bindBooks=buildBookshop(areas)
  buildSophiegade(areas)
  const goodbye=buildKladebo(areas)
  const shoeWheel=buildParkvej(areas)
  buildOvergade(areas)
  const castMaking=buildOesterbroegade(areas)
  const playTheatre=buildFrimand(areas)
  const turnDisk=buildOptik(areas)
  const dip=buildLys(areas)
  const stitch=buildSadel(areas)
  const workAtHome=nyboActivity(areas)
  const planeBoard=overgadeActivity(areas)
  const sew=buildSypose(areas)
  buildParasol(areas)
  const printProofs=buildKobbertryk(areas)
  buildParyk(areas)
  buildSvane(areas)
  buildTutein(areas)
  const dredge=buildArsenalstrand(areas)
  buildPeblinge(areas)
  const morningGames=buildSundsti(areas)
  const swing=buildKalvebodsti(areas)
  const garden=buildVestersoe(areas)
  marketCamera(areas)
  const fuelMarket=buildKultorv(areas)
  buildStrandfront(areas)
  const whiteSwan=buildHvideSvane(areas)
  const redMare=buildRodhoppe(areas)
  const boardWagon=buildSilkegade(areas)
  const paperOffice=buildOstergade(areas)
  const grocer=buildGrocer(areas)
  const linenField=buildBlegdamme(areas)
  const orchard=buildAmagerbier(areas)
  const stockingFrame=buildHolmensgade(areas)
  hotelInterior(areas)
  const traveller=hotelGuest(areas)
  const sleepingMan=sleeper(areas)
  const dancers=buildBlegedam(areas)
  const waders=buildStorkene(areas)
  buildReformert(areas)
  const lesson=buildLier(areas)
  const groom=buildHjorter(areas)
  buildPistol(areas)
  buildStrand70(areas)
  pistolResidents()
  const washByPost=buildGroennelade(areas)
  const updateGronland=gronlandRoad(areas)
  buildNorrevej(areas)
  const waitingCarts=buildHauser(areas)
  const todaysFish=buildFishWagons(areas)
  buildHoejbrotorv(areas)
  await stage('Setting out the market',91)
  const updateStock = arrangeStock(scene)
  const player = createPerson(10, 0)
  function addPerson(root:T.Group) {
    under(root,0,0,1.36,.97)
    root.userData.moving=true
    scene.add(root)
  }
  addPerson(player.root)
  const horses=teams(scene)
  const stable=ridingSchool(scene,areas,horses)
  const crowd = neighbours(addPerson,horses,camera)
  scene.add(crowd.distant)
  const dog=marketHound(scene,crowd,horses,camera)
  const animateBreeze=breeze(scene,relight.uniforms,crowd.people,horses.obstacles,audio.flush)
  releasePages()
  const defaultRange = 4.815
  const defaultPitch = -.037
  let firstPerson = false
  let focus = 1
  let onSteps = 0, downhill = 0, indoors = 0
  let trail = morning, nextMark = 1, looking = 0
  let snag=0,around:ReturnType<typeof detour>
  let pos: P = route[0],
    yaw = stops[0].angle,
    pitch = defaultPitch,
    range = defaultRange,
    arm = range
  let overhead = false,
    altitude = 125,
    tilt = 0.99
  let vx = 0,
    vz = 0,
    guide = false,
    progress = 0,
    pan = 0,
    clock = 0,
    miniAt = -1
  const keys = new Set<string>(),
    pad = el('pad'),
    knob = el('knob')
  const stick: P = [0, 0]
  const turn = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))
  const fieldNotes=new Map(viewpoints.map(s=>[s.name,s.detail]))
  // Don't give the street the name of a workbench on the far side of
  // a wall. Inside, let the individual views take over from the plot.
  const stations=viewpoints.map(place=>({place,room:smallRoomAt(place.pos,place.height??0)}))
  const papers=new Set(readingSpots)
  function label() {
    const interior=smallRoomAt(pos,player.root.position.y)
    let title = 'København',
      distance = Infinity
    let text =
      'This reconstruction uses the 1806 property map, checked against Sterm’s 1839–41 plans. Street fronts, courtyards, people and weather are interpretations. Open the map to choose a stop.'
    if(!interior)for (const l of namedSites) {
      const d = dist([l.x, l.z], pos)
      if (d < 95 && d < distance) {
        title = l.name
        distance = d
      }
    }
    for (const {place:s,room} of stations) {
      if(room!==interior)continue
      const d = Math.hypot(dist(s.pos, pos), s.height===undefined?0:s.height-player.root.position.y)
      if (d < 60 && d < distance && (!papers.has(s)||d<5)) {
        title = s.name
        distance = d
      }
    }
    text=fieldNotes.get(title)??text
    if(title==='Den Kongelige Postgaard'){
      text='Step through the carriage arch on Kjøbmagergade. Cross both yards and turn right to reach Løvstræde. The clock dates from 1840. Its installation month and the presence of the kuglepost carriage this morning are unknown.'
    }else if(title==='Bryggergaarden'){
      text='Frimands 123 was a brewery. The February census lists 22 people in three households here. The June newspapers on the wall are genuine. The yard and brewing work are imagined from the trades on this plot.'
    }
    if (pos[0] < 50 && pos[0] > -53 && Math.abs(pos[1] + pos[0] * 0.43 + 6) < 18
        && !(distance<5 && fishStops.some(s=>s.name===title))) {
      title = 'Gammel Strand'
      text =
        'An advertisement on 21 May offered live eels and cod here every morning from seven. Look for the wooden tubs near the steps. Petersen painted the sellers facing customers along this bank in 1839.'
    }
    if (dist(pos,[83.45,-41.37])<13.7) {
      title='Højbro Plads'
      text='Households sent someone to draw water and carry it home. Højbro Plads had two pumps. Sally Henriques painted a woman at work with both hands on the handle in 1844. The pump fittings and individual market scenes here are interpretations.'
    }
    if (hallLevel(pos)!==undefined){
      const [x,n]=roomCoords(pos)
      if(x<hallStart){
        title='Børsen · Forstuen'
        text='The vestibule stood between two small offices. A woman sold fruit and cakes here. In winter she also hired out rush shoes to keep customers’ feet warm.'
      }else if(x<auctionStart){
        title='Børssalen'
        text='The exchange room was dark even in daytime. Eight wooden posts supported the flat ceiling. An 1831 print stands in here for Høyer’s painting of Christian IV visiting Tycho Brahe.'
      }else if(x<auctionEnd && auctionFloor(x,n)){
        title='Auktionssalen'
        text='An 1816 auction of cargo from China inaugurated this room. Its stepped floor, curved row of columns and skylight follow the old plans and a watercolour of the interior.'
      }else if(x<auctionEnd){
        title='Børsen · Gangen'
        text='There were two routes through Børsen. This passage follows the curve of the auction room, bringing you out among the bookstalls.'
      }else if(x<bureau){
        title='Børsen · Boderne'
        text='The 1840 directory identifies these traders and their booth numbers. The position of each shop, the displays and the people you meet here are estimates.'
        if(x>9.717&&x<16.239&&n>0){
          title='Børsen 9 · Schubothes Boghandel'
          text='A new play is out. Today’s Berlingske Tidende advertises Trælternen, translated from the Swedish. The shop notice recreates the announcement. The ledger entries are imagined, and the position of No. 9 is approximate.'
        }else if(x>1.418&&x<7.508&&n>0){
          title='Børsen 4 · H. W. Richter'
          text='Richter sold silk and cloth and handled orders for the Frederiksværk works. The directory also lists a seller of wax candles at this booth. Its position here is approximate.'
        }else if(x>14.572&&x<21.926&&n<0){
          title='Børsen 14 · Hermann Jensen'
          text='Jensen sold furniture and fancy goods here. The displays take their cue from a later drawing of the stalls. His exact position in the room is unknown.'
        }else if(x<-.823){
          text='The committee for Thorvaldsens Museum had a booth here in 1839. An April 1840 advertisement directs buyers of its plaster casts to the widow Antonetti at Østergade 13.'
        }
      }else{
        title='Børsen · Østtrappen'
        text='In 1829 the stairs at this end moved inside. Walk down towards Christianshavn, or go back through the stalls to the palace square.'
      }
    }else if(rampLevel(pos)!==undefined){
      title=stops[5].name
      text=stops[5].detail
    }else if (landing(pos)) {
      title = 'Fiskegangen'
      text = 'Fish sellers came down these steps to boats holding live fish. Excavators found 74 square pine posts in 26 rows under this walkway. The timber dates to the winter of 1822–23. The stairs and water level are estimates.'
    } else if (bridge(pos) && dist(pos,[61,-9])<23) {
      title = 'Højbro'
      text = 'Face west along the canal. You can trace the two leaves of the lifting bridge, the mooring posts and the weigh house in this view from the hotel. Neubourg made his photograph later this summer.'
    }
    if (title === 'København') {
      if (pos[0] < -915 && Math.abs(pos[1] - 150 + (pos[0] + 910) * .53) < 58) {
        title = 'Vesterbroe'
        text = 'The road leads home through the western gate. Follow it away from town, past the obelisk and the tax office, to find the chestnut mare advertised at No. 73.'
      }
      if (dist(pos, [-50, -755]) < 198) title = 'Kongens Have'
      if (dist(pos, [433, -1219]) < 217) title = 'Nyboder'
      if (dist(pos, [937, -1598]) < 204) title = 'Kastellet'
      if (pos[0] > 1160 && pos[1] < -142) title = 'Holmen'
      if (dist(pos, [725, -331]) < 202) title = 'Nyhavn'
      else if (dist(pos, [447, -433]) < 147) title = 'Kongens Nytorv'
      else if (pos[0] > 735 && pos[1] > 75) title = 'Christianshavn'
      else if (pos[0] > 39 && pos[0] < 411 && pos[1] > 49 && pos[1] < 405) title = 'Slotsholmen'
    }
    if(boat.aboard){
      const closest=stages.reduce((a,b)=>dist(pos,a.berth)<dist(pos,b.berth)?a:b)
      const pier=comeAlongside(pos)
      title=boat.guide.to?'Til '+boat.guide.to.place:pier?.place??'Havnen'
      text='Press G to follow or leave a crossing. Use W to go ahead and S to back water. Steer with A and D. Hold Shift for a stronger stroke. Approach a landing marked by the striped pennant and press E to go ashore. The closest landing is '+closest.place+', '+Math.round(dist(closest.berth,pos))+' m away.'
    }
    if(stable.horse){
      const h=stable.horse
      if(h.arriving)title=h.home.place
      else if(h.lap)title=h.home.place+' · '+Math.ceil(h.home.distance-h.progress)+' m'
      text='W to ride, A and D to turn, S to back up. Hold Shift to gallop. Press G to follow the circuit at a walk or a trot, E to dismount or X to return. Your horse waits where you leave it until you choose another place on the map.'
    }
    if (el('place').textContent !== title) el('place').textContent = title
    if (el('copy').textContent !== text) {
      el('copy').textContent = text
      showPictures(title)
      paper.at(title)
      el('note').scrollTop = 0
    }
  }
  function guideLabel() {
    const text = boat.aboard ? boat.prompt(pos) : stable.horse ? (stable.horse.lap?'Take reins':stable.horse.progress?'Ride circuit':'Follow ride') : guide ? 'Leave walk' : join(trail,pos,progress,player.root.position.y) === null ? 'Restart walk' : 'Follow walk'
    if (el('walk').dataset.label !== text) {
      el('walk').innerHTML = '<b>G</b> ' + text
      el('walk').dataset.label = text
    }
  }
  function guiding(state: boolean) {
    guide = state
    snag=0
    around=undefined
    guideLabel()
    el('walk').classList.toggle('accent', state)
    el('walk').title=trail.name
  }
  function bird(active: boolean) {
    scope.close()
    if(overhead!==active)cut()
    focus = 1
    overhead = active
    el('bird').innerHTML = active ? '<b>B</b> Street' : '<b>B</b> Above'
    fog.near = active ? 142 : 32
  }
  const levelPitch=()=>stable.horse?(firstPerson?.181:.08):firstPerson?.012:boat.aboard?.173:defaultPitch
  function toggleView() {
    bird(false)
    const atRest = pitch === levelPitch()
    firstPerson = !firstPerson
    cut()
    if (atRest) pitch = levelPitch()
    el('view').innerHTML = firstPerson ? '<b>V</b> Third person' : '<b>V</b> Eye level'
  }
  function go(p: P, a: number, tilt?:number, height=0) {
    if(stable.horse?.arriving)flight.finish()
    boat.leave()
    stable.reset()
    player.root.visible=true
    bird(false)
    pos = [...p]
    cut()
    yaw = a
    pitch = tilt ?? levelPitch()
    player.root.position.y = footing(p,height)
    range = arm = defaultRange
    onSteps = downhill = 0
    indoors=Number(!!smallRoomAt(pos,player.root.position.y))
    vx = vz = 0
    player.root.rotation.y = Math.PI - yaw
    guiding(false)
    miniAt = -1
    keys.clear()
    label()
  }
  function selectWalk(w:Walk, index?:number) {
    trail=w
    if(w.direct){
      progress=0
      guiding(false)
      el('note').hidden=true
      miniAt=-1
      walk()
      return
    }
    const selected=index===undefined ? undefined : w.stops[index]
    progress=selected?.at ?? 0
    if(selected){
      go(selected.pos,selected.angle,selected.pitch,selected.height)
    }else{
      const start=w.stops[0]
      go(w.path[0],directions(w,0),undefined,start.height)
      el('note').hidden=true
      walk()
    }
  }
  const visit:Go=({pos:p,angle,pitch,height})=>{
    trail=walks.find(w=>w.stops.some(s=>dist(s.pos,p)<.15)) ?? (trail.direct?morning:trail)
    progress=0
    go(p,angle,pitch,height)
  }
  const toggleMap = bindMap(place=>{
    visit(place)
    bookmark(place.name?placeLink(place.name):'')
  },()=>trail,(w,index)=>{
    selectWalk(w,index)
    bookmark(w.direct?'':walkLink(w,index))
  },()=>({p:pos,y:player.root.position.y,foot:!stable.horse&&!boat.aboard}))
  function walk() {
    scope.close()
    if(stable.horse){
      stable.horse.toggle()
      pan=0
      guideLabel()
      return
    }
    if(boat.aboard){
      boat.crossing(pos)
      pan=0
      guideLabel()
      return
    }
    if (guide) {
      guiding(false)
      return
    }
    const from = join(trail,pos,progress,player.root.position.y)
    if (from === null) go(trail.path[0], directions(trail,0),undefined,trail.heights?.[0])
    progress = from ?? 0
    pos = trail.at(progress)
    nextMark=trail.stops.findIndex(s=>s.at>progress+.5)
    looking=0
    guiding(true)
    vx = vz = 0
    pan = 0
  }
  const note = () => {
    scope.close()
    el('note').hidden = !el('note').hidden
  }
  const hide = () => {
    el('hud').hidden = !el('hud').hidden
  }
  el('view').onclick = toggleView
  el('bird').onclick = () => bird(!overhead)
  const paper=bindPaper(toggleMap)
  go(pos, yaw)
  const posting=()=>!boat.aboard&&!stable.horse&&!overhead&&player.root.position.y<1.1?noticeAt(pos):undefined
  const atLens=()=>!overhead&&!boat.aboard&&!stable.horse&&scope.ready(pos,player.root.position.y)
  function embark(){
    const glass=atLens()
    if(scope.using()||glass){
      if(scope.using())scope.close()
      else if(glass){
        guiding(false)
        keys.clear()
        resetStick()
        vx=vz=0
        el('note').hidden=true
        scope.open(glass)
      }
      travelPrompt(false)
      return
    }
    const notice=posting()
    if(notice){
      keys.clear()
      resetStick()
      el('note').hidden=true
      paper.read(notice)
      return
    }
    if(stable.horse){
      const h=stable.horse
      const step=stable.dismount(clock)
      if(!step)return
      pos=step
      bird(false)
      player.root.visible=true
      player.root.rotation.y=Math.PI-h.angle
      pitch=levelPitch()
      range=arm=defaultRange
      miniAt=-1
      vx=vz=0
      keys.clear()
      return
    }
    if(boat.aboard){
      const end=comeAlongside(pos)
      if(end)go(end.pos,end.angle+Math.PI)
      return
    }
    const horse=stable.board(pos)
    if(horse){
      guiding(false)
      bird(false)
      el('note').hidden=true
      pos=horse.pos
      yaw=horse.angle
      player.root.visible=false
      pitch=levelPitch()
      range=arm=6.126
      vx=vz=pan=0
      miniAt=-1
      keys.clear()
      return
    }
    const start=pierAt(pos)
    if(!start)return
    stable.reset()
    guiding(false)
    bird(false)
    el('note').hidden=true
    yaw=boat.board(start)
    player.root.visible=false
    pos=start.berth
    pitch=levelPitch()
    pan=0
    vx=vz=0
    range=arm=defaultRange
    miniAt=-1
    keys.clear()
  }
  function returnToStart(){
    const home=stable.horse?.home.visit
    if(home)go(home.pos,home.angle,home.pitch)
    if(boat.from)go(boat.from.pos,boat.from.angle)
  }
  function travelPrompt(held:boolean){
    const mounted=!!stable.horse
    const waiting=!boat.aboard&&!mounted&&stable.nearby(pos)
    const landing=boat.guide.to?undefined:boat.aboard?comeAlongside(pos):pierAt(pos)
    const b=el('boat')
    const offer=posting()
    const glass=atLens()
    const action=scope.using()?'Step back':glass==='telescope'?'Look through telescope':glass?'Use the camera':offer==='picture'?'Examine the painting':offer?'Read the paper':waiting?'Ride horse':boat.aboard ? 'Land at '+landing?.place:'Hire a boat'
    b.hidden=mounted||(!glass&&!offer&&!waiting&&!landing)
    if(!b.hidden&&b.dataset.label!==action){
      b.dataset.label=action
      b.innerHTML='<b>E</b> '+action
    }
    el('walk').hidden=boat.aboard&&!boat.prompt(pos)
    const mode=stable.horse?.arriving?'arrival':mounted?(stable.horse?.lap?'circuit':'saddle'):boat.aboard?'rowing':'walking'
    const hud=el('hud')
    if(hud.dataset.mode!==mode){
      hud.dataset.mode=mode
      hud.classList.toggle('rowing',mounted||boat.aboard)
      el('walk').title=mounted?'Follow the circuit from the hitching rail':boat.aboard?'Cross the harbour':trail.name
      el('return').hidden=!mounted&&!boat.aboard
      el('return').innerHTML=mounted?'<b>X</b> Return':'<b>X</b> Return to shore'
      el('dismount').hidden=!mounted
      el('movement').innerHTML=mounted?'<b>W S</b> Ride <b>A D</b> Steer':boat.aboard?'<b>W S</b> Row <b>A D</b> Steer':'<b>W A S D</b> Move'
      el('pace').innerHTML=mounted?'<b>Shift</b> '+(mode==='circuit'?'Trot':'Gallop'):boat.aboard?'<b>Shift</b> Pull hard':'<b>Shift</b> Run'
    }
    const warning=el('shallow')
    warning.hidden=mounted?clock>=stable.dismountWarningUntil:!held||!!landing||!boat.aboard
    if(!warning.hidden)warning.textContent=mounted?'Move to open ground to dismount':'Turn towards open water'
  }
  el('dismount').onclick=embark
  el('return').onclick=returnToStart
  el('boat').onclick=embark
  el('stepback').onclick=embark
  el('walk').onclick = walk
  el('info').onclick = note
  el('hide').onclick = hide
  const look = bindLook(canvas, el, (dx, dy) => {
    if(flight.active)flight.finish()
    if(scope.using())return scope.look(dx,dy)
    yaw += dx / camera.zoom
    if (overhead) tilt = clamp(tilt + dy / camera.zoom, 0.56, 1.51)
    else pitch = clamp(pitch + dy / camera.zoom, -1.35, 1.25)
    pan = 2.2
  }, () => {
    // Opera releases pointer lock for a download. Leave the finished
    // plate on screen until the player steps away.
    if(!plate.developed())scope.close()
    keys.clear()
    resetStick()
  })
  addEventListener('keydown', (e) => {
    if (!loading.hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
    if(flight.active&&e.code!=='KeyF'&&e.code!=='Tab'&&!e.code.startsWith('Shift')&&e.code!=='Enter'){
      flight.finish()
      if(e.code==='Escape'||e.code==='Space'){e.preventDefault();return}
    }
    if(paper.dialog.open){
      if(e.code==='Escape'||e.code==='KeyE'){
        e.preventDefault()
        paper.dialog.close()
      }
      return
    }
    if (e.target instanceof HTMLInputElement && e.code !== 'Escape') return
    if (e.code === 'KeyM' || (e.code === 'Escape' && !el('atlas').hidden)) {
      scope.close()
      toggleMap()
      keys.clear()
      return
    }
    if (!el('atlas').hidden) return
    if(plate.key(e.code)){
      e.preventDefault()
      return
    }
    if(e.code==='Escape'){
      scope.close()
      if(look.release())return
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) look.walk()
    keys.add(e.code)
    if (e.code === 'KeyQ') detail.choose()
    if (e.code === 'KeyE') embark()
    if (e.code === 'KeyX') returnToStart()
    if (e.code === 'KeyF') void audio.toggle()
    if (e.code === 'KeyV') toggleView()
    if (e.code === 'KeyB') bird(!overhead)
    if (e.code === 'KeyG') walk()
    if (e.code === 'KeyR') {
      selectWalk(morning,0)
      bookmark(walkLink(morning))
    }
    if (e.code === 'KeyI') note()
    if (e.code === 'KeyH') hide()
    if (e.code === 'Escape') {
      guiding(false)
      el('note').hidden = true
      el('hud').hidden = false
    }
    if (e.code.startsWith('Digit')) {
      const s = stops[Number(e.key) - 1]
      if (s) {
        trail=morning
        progress=0
        go(s.pos,s.angle)
        bookmark(placeLink(s.name))
      }
    }
  })
  addEventListener('keyup', (e) => keys.delete(e.code))
  function resetStick() {
    stick[0] = stick[1] = 0
    knob.style.transform = ''
  }
  canvas.onwheel = (e) => {
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
    if(scope.using())scope.wheel(delta)
    else if (overhead) altitude = clamp(altitude + e.deltaY * 0.12, 72, 206)
    else if (firstPerson) {
      focus=clamp(focus*Math.exp(-delta*.0016),1,2.5)
    }
    else range = clamp(range + e.deltaY * 0.005, 2.2, 9)
  }
  function joystick(e: PointerEvent) {
    const rect = pad.getBoundingClientRect()
    const x = e.clientX - rect.x - rect.width * 0.5,
      y = e.clientY - rect.y - rect.height * 0.5
    const d = Math.max(42, Math.hypot(x, y))
    stick[0] = x / d
    stick[1] = -y / d
    knob.style.transform = 'translate(' + 42 * stick[0] + 'px,' + -42 * stick[1] + 'px)'
  }
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId)
    joystick(e)
  }
  pad.onpointermove = (e) => {
    if (pad.hasPointerCapture(e.pointerId)) joystick(e)
  }
  pad.onlostpointercapture = resetStick
  // Update the visible part of the town once per simulation step. The
  // sun, each reflection face and the street camera share the same pose.
  // Keep the normal Three.js traversal inside each articulated model.
  scene.matrixWorldAutoUpdate=false
  function pose(group:T.Object3D) {
    for(const node of group.children) {
      if(!node.visible)continue
      if(node instanceof T.Group) {
        node.updateWorldMatrix(false,false,true)
        pose(node)
      } else node.updateMatrixWorld(true)
    }
  }
  const key = (name: string) => Number(keys.has(name))
  function update(dt: number) {
    const x = key('KeyD') - key('KeyA') + stick[0],
      z = key('KeyW') - key('KeyS') + key('ArrowUp') - key('ArrowDown') + stick[1]
    if(x||z)scope.close()
    const roll = key('ArrowRight') - key('ArrowLeft')
    if(scope.using())scope.look(roll*dt*.61,0)
    else yaw += roll * dt * 1.86
    if (roll) pan = 2
    pan -= dt
    const crossing=rowAcross(clock,dt,crossCanal(clock,dt,pos))
    if(!boat.aboard&&!stable.horse)pos=crossing
    const before = pos
    const previousHeight = player.root.position.y
    audio.update(clock,pos,yaw,overhead,previousHeight,stable.horse?.speed,flight.active?camera.position:undefined)
    pump(clock,pos)
    horses.update(clock,dt,pos,audio.wheel,audio.rider)
    if (guide && (x || z)) guiding(false)
    const sprint = key('ShiftLeft') || key('ShiftRight')
    const ride=boat.update(clock,dt,pos,clamp(z,-1,1),clamp(x,-1,1),!!sprint,firstPerson&&!overhead)
    const sailing=guide&&tender.way!==0&&tender.level(pos)!==undefined
    const saddle=stable.update(clock,dt,pos,clamp(z,-1,1),clamp(x,-1,1),!!sprint,firstPerson&&!overhead,audio.hoof)
    if(saddle){
      pos=saddle.pos
      if(pan<=0&&(x||z||stable.horse?.lap))yaw+=turn(yaw,saddle.heading)*(1-Math.exp(-dt*5.7))
    }else if(ride){
      pos=ride.pos
      if(pan<=0&&(x||z||boat.guide.to))yaw+=turn(yaw,ride.heading)*(1-Math.exp(-dt*5.2))
    }else if(sailing){
      // Stay planted on deck while the moving boat advances the guide.
      progress=join(trail,pos,progress,previousHeight)??progress
      if(pan<0&&!firstPerson)yaw+=turn(yaw,ferryHeading())*(1-Math.exp(-dt*2.35))
      snag=0
    }else if (guide) {
      const mark=trail.stops[nextMark]
      const end=trail.stops[trail.stops.length-1]
      const speed=paceLimit(pos,sprint ? 4.4 : 1.4,previousHeight)
      // Wait for a cart or a tight doorway rather than cutting across the
      // next corner while the walker is still behind it.
      const close=dist(before,horses.pass(trail.at(progress),before))<1.46
      if(around&&dist(before,around.via)<.21){
        progress=around.at
        around=undefined
        snag=0
      }
      if(looking>0)looking=sprint ? 0 : Math.max(0,looking-dt)
      else if(close&&!around){
        progress=Math.min(trail.length,progress+dt*speed)
        if(mark && progress>=mark.at){
          nextMark++
          if(!sprint && mark!==end && trail!==morning){
            progress=mark.at
            looking=3.25
          }
        }
      }
      const centre=trail.at(progress)
      const desired=around?.via??horses.pass(centre,before)
      const ratio=Math.min(1,dt*(sprint?5.86:2.06)/Math.max(.0001,dist(before,desired)))
      pos=move(before,(desired[0]-before[0])*ratio,(desired[1]-before[1])*ratio,previousHeight)
      if (pan < 0 && progress < trail.length - .5) {
        const view=looking>0 ? trail.stops[nextMark-1] : undefined
        const heading=view?.angle ?? directions(trail,progress)
        yaw+=turn(yaw,heading)*(1-Math.exp(-dt*(view?2.36:4.7)))
        if(trail!==morning){
          const gaze=firstPerson&&!view?waders.gaze(pos,previousHeight,heading):undefined
          const speed=gaze===undefined?2.35:6.42
          pitch+=((view?.pitch??gaze??levelPitch())-pitch)*(1-Math.exp(-dt*speed))
        }
      }
      if (progress >= trail.length && dist(pos,centre)<.68) {
        guiding(false)
        el('note').hidden = false
        yaw = end.angle
        pitch = end.pitch ?? levelPitch()
        player.root.rotation.y = Math.PI - yaw
        label()
      }
    } else {
      const k = paceLimit(pos,sprint ? 4.4 : stick[0] || stick[1] ? 2.8 : 1.4, previousHeight) / Math.max(1, Math.hypot(x, z))
      const mix = 1 - Math.exp(-dt * 14)
      vx += ((x * Math.cos(yaw) + z * Math.sin(yaw)) * k - vx) * mix
      vz += ((x * Math.sin(yaw) - z * Math.cos(yaw)) * k - vz) * mix
      if (Math.abs(vx) + Math.abs(vz) > 0.002) pos = move(pos, vx * dt, vz * dt, previousHeight)
    }
    if(!ride&&!saddle){
      pos=crowd.pass(pos,before,previousHeight)
      if(Math.abs(footing(pos)-previousHeight)<1) pos=horses.separate(pos)
    }
    if(guide&&looking<=0&&!sailing){
      snag=dist(before,pos)<.146*dt?snag+dt:0
      if(snag>1.17){
        const limit=trail.stops[nextMark]?.at??trail.length
        around=detour(trail,progress,limit,pos,previousHeight,q=>horses.obstacles.some(b=>clearance(q,b)<.33))
        snag=0
      }
    }
    const speed=ride||saddle?0:dist(before,pos)/dt
    if (speed > 0.05) {
      const a = Math.atan2(pos[0] - before[0], pos[1] - before[1])
      player.root.rotation.y += turn(player.root.rotation.y, a) * (1 - Math.exp(-dt * 14))
    }
    player.root.position.set(pos[0],ride?waterline:saddle?.ground??footing(pos,previousHeight),pos[1])
    player.acknowledge(crowd.meeting)
    const gait = player.update(clock, speed, dt)
    if (gait.step && !overhead&&!ride&&!saddle) audio.play(pos,true,speed)
    updateCraft(pos)
    bindBooks(clock,pos)
    lesson(clock,pos)
    dredge(clock,pos,audio.millStep)
    groom(clock,pos)
    land.update(pos)
    bors.enter(!overhead&&hallLevel(pos)!==undefined)
    updateStock(pos)
    const dx = -Math.sin(yaw),
      dz = Math.cos(yaw)
    const ground = player.root.position.y
    // A long street camera can see through the landing above a stair.
    // Bring it in on steep flights and look down the run on the descent.
    const tread=gait.stairs
    const approach=towardsCellar(pos,dx,dz)
    const weight=Math.max(approach,tread && tread.depth<.338?tread.weight:0)
    const fall=tread?Math.max(0,-tread.dx*dx-tread.dz*dz)*weight:approach
    onSteps+=(weight-onSteps)*(1-Math.exp(-dt*11))
    downhill+=(fall-downhill)*(1-Math.exp(-dt*12))
    indoors+=(Number(!saddle&&!ride&&!!smallRoomAt(pos,ground))-indoors)*(1-Math.exp(-dt*9))
    // Keep the walker casting a shadow in first person and tight passages.
    player.actor.layers.enable(0)
    if(scope.using()){
      player.actor.layers.disable(0)
      scope.aim()
    }else if (overhead) {
      const offset = altitude / Math.tan(tilt)
      camera.position.set(pos[0] + dx * offset, altitude, pos[1] + dz * offset)
      camera.lookAt(pos[0], ground + 1.3, pos[1])
    } else if(ride){
      // Look over the prow at eye level. In third person an off-centre
      // view gives the passenger and the rowing man distinct silhouettes.
      const seat=firstPerson?1.384:-.77
      const sx=pos[0]+seat*Math.sin(ride.heading),sz=pos[1]-seat*Math.cos(ride.heading)
      const shoulder=firstPerson?0:range*1.556
      const length=shoulder*Math.cos(pitch)
      const lift=Math.max(-.84,shoulder*Math.sin(pitch))
      const y=ground+(firstPerson?1.166+.024*Math.sin(1.311*clock):1.703)+lift
      const side=firstPerson?0:Math.min(2.675,length*.437)
      camera.position.set(sx+dx*length+dz*side,y,sz+dz*length-dx*side)
      const aim=firstPerson?1:length
      camera.lookAt(camera.position.x-dx*aim-dz*side*.77,y-Math.tan(pitch)*aim,camera.position.z-dz*aim+dx*side*.77)
    } else if (firstPerson) {
      player.actor.layers.disable(0)
      camera.position.set(pos[0], ground + (saddle?2.277+saddle.bob:1.62+gait.bob), pos[1])
      if(saddle){
        const seat=.201*saddle.galloping-.081
        camera.position.x+=seat*Math.sin(saddle.heading)
        camera.position.z-=seat*Math.cos(saddle.heading)
        camera.position.y-=.075*saddle.galloping
      }
      camera.lookAt(pos[0] - dx, camera.position.y - Math.tan(pitch), pos[1] - dz)
    } else {
      // Keep pitching up after the boom reaches street level. A tall
      // facade stays in view when changing from shoulder to eye height.
      // In the small street rooms look past the right shoulder at
      // counter distance. Keep the wide framing out in the square.
      const close=indoors*(1-onSteps)
      const reach=range+onSteps*(Math.min(2.773,range)-range)
        +close*(1.953+.408*(range-defaultRange)-range)
      // Rise gently above passing shoulders, staying on the same point
      // on the player's back. Hold through gaps between groups. Return
      // to the low composition at rest or when looking up at the roofs.
      clearFor=speed>.12&&crowd.inCrowd(pos,dx,dz,reach,ground)?0:clearFor+dt
      const elevated=clearFor<(speed>.12?1.69:.38)
      crowdLift+=((elevated?.184:0)-crowdLift)*(1-Math.exp(-dt*(elevated?2.45:1.55)))
      const lift=saddle?0:crowdLift*(1-close)*(1-onSteps)*(1-T.MathUtils.smoothstep(Math.abs(pitch),.078,.34))
      const tilt=pitch+lift+downhill*Math.max(0,.576-pitch)*clamp(1+pitch*1.617,0,1)
      const back=reach*Math.cos(Math.max(-.57,tilt))
      // The guided horses keep to the right of oncoming traffic under
      // the gates. Sight past the left shoulder to clear the jambs.
      const shoulder=saddle?-.716:Math.min(.806+.238*close,back*(.186+.347*close))*(1-.442*onSteps)
      const length = Math.hypot(back, shoulder)
      const ax = (dx * back + dz * shoulder) / length
      const az = (dz * back - dx * shoulder) / length
      const slope=Math.max(-.62,reach*Math.sin(tilt))/length
      const base=saddle?1.937+.36*saddle.bob:1.298+.243*close
      arm = Math.min(horses.arm(pos,ax,az,boom(pos,ax,az,length,slope,ground,base),slope),arm+dt*9)
      if (arm <= (saddle?1.18:1.425)){
        player.actor.layers.disable(0)
        stable.hideRider()
      }
      const eye = ground + base + (saddle?0:.32*(1-T.MathUtils.smoothstep(arm,.245,1.58)))
      camera.position.set(
        pos[0] + ax * arm,
        eye + slope*arm,
        pos[1] + az * arm
      )
      const shift = shoulder * arm / length * (1-.33*close)
      const aim = camera.position.y - Math.tan(tilt)*back*arm/length
      camera.lookAt(pos[0] + dz * shift, aim, pos[1] - dx * shift)
    }
    if(flight.active)flight.frame(camera,stable.horse)
    crowd.update(clock,dt,pos,(p,v)=>{
      if(!overhead)audio.play(p,false,v)
    },audio.splash,audio.hear,audio.greet,stable.body,plate.crowdAt())
    animateNyhavn(clock,pos)
    goodbye(clock,pos)
    shoeWheel(clock,pos)
    castMaking(clock,pos)
    playTheatre(clock,pos)
    turnDisk(clock,pos)
    dip(clock,pos)
    stitch(clock,pos)
    workAtHome(clock,pos,audio.splash)
    washByPost(clock,pos,audio.splash)
    updateGronland(clock,pos)
    planeBoard(clock,pos)
    morningGames(clock,pos)
    swing(clock,pos)
    garden(clock,pos)
    dancers(clock,pos)
    fuelMarket(clock,pos)
    waitingCarts(clock,pos)
    todaysFish(clock,pos)
    whiteSwan(clock,pos)
    redMare(clock,pos)
    boardWagon(clock,pos)
    paperOffice(clock,pos)
    grocer(clock,pos)
    linenField(clock,pos)
    orchard(clock,pos)
    stockingFrame(clock,pos)
    traveller(clock,pos)
    sleepingMan(clock,pos)
    waders.update(clock,dt,pos,audio.wingBeat)
    sew(clock,pos)
    printProofs(clock,pos)
    turnMills(clock)
    turnCitadel(clock)
    updateGammelholm(clock)
    caulkLaunch(clock,pos)
    updateBatteri(clock)
    updateStrandgade(clock)
    updateBackyards(pos,clock,dt)
    updateBorgergade(pos,clock,dt)
    updateFladen(pos,clock,dt)
    updateToldvejen(clock,pos)
    updateShipwrights(pos,clock,dt)
    updateGuard(pos,clock)
    updatePatrouille(pos,clock,dt)
    updateExercits(pos,clock,dt)
    updatePalace(clock,pos)
    const courtDog=updateSlots(clock,pos,dt)
    updateAmalienborg(pos,clock)
    updateCommon(clock,pos,audio.rider)
    updateAmager(clock,pos)
    updateFladerne(clock,pos)
    updateDitch(clock,pos)
    updateEnghave(clock,dt,pos)
    updateLakebank(clock,dt,pos)
    updateGadeliv(clock,dt,pos)
    updateTorvekod(clock,pos)
    updateFarimags(clock,dt,pos)
    updateStrandvej(clock,dt,pos)
    updateRanden(clock,dt,pos)
    gardenGame(clock,pos)
    graze(clock,dt,pos,audio.call)
    flag(clock,pos)
    grind(clock)
    northBank(clock)
    animateKongens(clock,pos)
    turnSouth(clock)
    // From the open quays the eye can follow the harbour to the far bank.
    // Extend the same sight line for the ships and the skyline behind them.
    const aboveRoofs=T.MathUtils.smoothstep(camera.position.y,8.5,34.8)
    const reach=Math.max(aboveRoofs,harbourView(pos))
    const nearbyDog=dog(clock,dt,pos)??courtDog
    crowd.greetHound(nearbyDog)
    animateBreeze(clock,dt,pos,camera,reach,nearbyDog)
    updateHouses(scene,pos,camera.position.y,reach)
    spires.show(reach)
    land.horizon(reach)
    const rangeLimit=681+1512*reach
    const zoom=scope.using()?scope.zoom():overhead||!firstPerson?1:Math.abs(camera.zoom-focus)<.001?focus:
      T.MathUtils.lerp(camera.zoom,focus,1-Math.exp(-dt*12))
    roadstead(clock,pos,reach)
    ships(clock,pos,reach,plate.using()?Math.min(3,zoom):1,zoom)
    if(camera.far!==rangeLimit||camera.zoom!==zoom){
      camera.zoom=zoom
      camera.far=rangeLimit
      camera.updateProjectionMatrix()
      fog.far=584+1416*reach
    }
    moveGround(pos,overhead||player.root.position.y>3.7,camera.position)
    view.adapt(dt,pos,firstPerson||overhead||scope.using()?0:.743*indoors)
    dome.time.value=clock
    // Move both axes at once, keeping a short overlap between cells.
    const prior=sun.target.position
    const shift=Math.max(Math.abs(pos[0]-prior.x),Math.abs(pos[1]-prior.z))>=2.57
    const sx=shift?Math.round(pos[0]/4)*4:prior.x
    const sz=shift?Math.round(pos[1]/4)*4:prior.z
    sun.position.set(sx, 0, sz).add(daylight)
    sun.target.position.set(sx, 0, sz)
    pose(scene)
    const casting=relight.update(pos,clock,camera.position.y)
    const glazing=sun.shadow.map && !overhead && relight.reflect(pos,dt,ground,casting)
    tide(pos,clock,overhead,casting||!!glazing)
    if (clock - miniAt > 0.1) {
      label()
      guideLabel()
      travelPrompt(ride?.held??false)
      updateMini(pos,yaw,trail,ride?boat.guide.course:stable.horse?.home.course,ground)
      miniAt = clock
    }
  }
  let previous = performance.now()
  const gl = canvas.getContext('webgl2')!
  const pending: WebGLSync[] = []
  function frame(now: number) {
    requestAnimationFrame(frame)
    if (!el('atlas').hidden || paper.dialog.open || document.hidden) {
      if(!document.hidden)detail.transition()
      previous = now
      return
    }
    // Let the GPU draw one frame while we prepare the next. Submitting
    // more while both are queued lets uploads block input for long bursts.
    // Poll without waiting and preserve elapsed time across skipped ticks.
    if (pending.length === 2) {
      const oldest = pending[0]
      if (gl.clientWaitSync(oldest, 0, 0) === gl.TIMEOUT_EXPIRED) return
      gl.deleteSync(oldest)
      pending.shift()
    }
    if(!overhead&&!scope.using())detail.measure(now-previous)
    const dt = clamp((now - previous) / 1000, 0.001, 0.1)
    previous = now
    clock += dt
    update(dt)
    view.render()
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    if (fence) pending.push(fence)
  }
  function arrive(link:ReturnType<typeof destination>){
    if(!link&&location.hash!=='#ride'&&!flight.active)return
    if(paper.dialog.open)paper.dialog.close()
    if(!el('atlas').hidden)toggleMap()
    el('note').hidden=true
    if(!link){
      if(firstPerson)toggleView()
      go(amagerPost.visit.pos,amagerPost.visit.angle)
      embark()
      const h=stable.horse!
      h.rideIn()
      pos=h.pos
      yaw=h.angle
      player.root.position.y=h.ground
      gullsAtGate.start=clock
      flight.start()
      return
    }
    flight.finish()
    // Open a shared walk at rest, even when the link opens in a background tab.
    if(link.walk)selectWalk(link.walk,link.index??0)
    else visit(link.place)
  }
  const openingLink=destination(location.hash)
  arrive(openingLink)
  addEventListener('hashchange',()=>arrive(destination(location.hash)))
  await stage(flight.active?'Lighting Amagerport':openingLink?'Lighting the streets':'Lighting Ulfeldts Plads',95)
  await spires.ready
  update(0.001)
  await Promise.all([view.prepare(relight.attach),bodies])
  // Bind the walking-distance costumes before drawing the opening frame.
  update(0.001)
  view.render()
  await stage(flight.active?'Opening the gate':openingLink?'Preparing the view':'Opening the square',99)
  // The first complete shadow map enables the cube of reflected streets.
  // Keep the six initial faces and their one-off uploads out of walking time.
  update(0.001)
  view.render()
  // Do not hand input to the player behind several seconds of queued
  // uploads on a cold driver. Poll so the loading screen stays responsive.
  const ready=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  if(ready){
    gl.flush()
    const deadline=performance.now()+2400
    while(performance.now()<deadline&&!gl.isContextLost()&&gl.clientWaitSync(ready,0,0)===gl.TIMEOUT_EXPIRED)
      await new Promise(resolve=>setTimeout(resolve,12))
    gl.deleteSync(ready)
  }
  previous=performance.now()
  loading.hidden = true
  continueDownloads(renderer)
  requestAnimationFrame(frame)
}

const movableType=Promise.all([new FontFace('Maguntia',fraktur),new FontFace('Muellerhoff',script)]
  .map(font=>font.load().then(face=>document.fonts.add(face)).catch(()=>undefined)))
// Build the ground and square while the first street models download.
// Only the sky, planting and shop type are needed for this pass.
const landscape=Promise.all([morningSky,buildGarden(),collectPlants(),collectBorder(),movableType])
const streetModels=Promise.all([movableType.then(loadStock),makeCostumes(),makeHorses(),buildBoats(),collectLions(),loadCasts()])
// Give the first districts priority on a slow connection. Download the
// wagon kits and remaining models while the main thread builds the city.
// Finish the close costumes alongside the last shader and surface work.
const wagonModels=streetModels.then(()=>{
  loadSurfaces()
  return loadWagons()
})
const saly=streetModels.then(loadSaly)
const laterModels=streetModels.then(()=>Promise.all([finishStock(wagonModels),loadMonument(),loadGrazers(),makeHound()]))
const bodies=streetModels.then(finishCostumes)
Promise.all([landscape.then(([sky])=>start(sky)),wagonModels,saly,laterModels,bodies]).catch((e) => {
  el('arrival-progress').hidden=true
  el('arrival-stage').textContent=canvas.getContext('webgl2')
    ? 'Could not load the city. Check the connection and try again.'
    : 'Open the walk with WebGL 2 and hardware acceleration enabled.'
  el('retry').hidden=false
  console.error(e)
})
