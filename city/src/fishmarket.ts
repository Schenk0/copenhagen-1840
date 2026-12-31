import * as T from 'three'
import {Batch, type Frame, type P} from './geometry'
import {fishWalk,strand} from './landing'
import {dress} from './models'
import {prop} from './world'
import {rectangle} from './placement'
import {resident} from './crowd'
import {stand} from './produce'
import {runoff} from './traffic'
import {brine} from './shoal'
import {canvas} from './shop'
import {Work} from './mason'
import {fishBoard,landingBoards} from './fishBoards'
import {catchAt,eelSellers,seine,netTub,weighStation} from './strandGear'

type Market=ReturnType<typeof stand>
type Catch='cod'|'eel'|'bream'|'perch'|'plaice'

// A pair of fish follows the circumference inside each stave tub.
// Keep all the water surfaces on one mesh for each stretch of quay.
export function catchTub(liquid:Batch,f:Frame,kind:Catch,x:number,y:number,n:number,k=1,angle=0,tint=0xffffff){
  const at=dress(f),p=f.point(x,n),r=.344*k,h=y+.347*k
  at('washTub',x,y-.003,n,angle,k,0,0,tint)
  const ring=(i:number):P=>[Math.sin(i*Math.PI/21),Math.cos(i*Math.PI/21)]
  for(let i=0;i<42;i++){
    const a=ring(i),b=ring(i+1)
    liquid.tri(0xffffff,[p[0],h,p[1]],[p[0]+a[0]*r,h,p[1]+a[1]*r],[p[0]+b[0]*r,h,p[1]+b[1]*r],[0,0],a,b)
  }
  const start=angle+p[1]*3.11
  if(kind==='plaice'){
    at(kind,x-.053*k,y+.062*k,n+.056*k,start,.991*k)
    at(kind,x+.037*k,y+.118*k,n-.034*k,start+Math.PI*.71,1.173*k)
    return
  }
  at(kind,x,y+.239*k,n,start,k)
  at(kind,x,y+.166*k,n,start+Math.PI,k)
  if(kind==='eel')at(kind,x,y+.118*k,n,start+.346,k*.645)
}

function tubs(liquid:Batch,{f,obstacle}:Market){
  return (x:number,z:number,kind:Catch,k=1,angle=0)=>{
    catchTub(liquid,f,kind,x,0,-z,k,angle)
    obstacle(x,z,.366*k)
  }
}

function fishwife(liquid:Batch,p:P,heading:number,suit:number,boards?:{gear:Work,cloth:Batch}){
  const fish=catchAt(...p)
  const stall=stand(p,heading)
  const {obstacle,item,f,person}=stall
  item('trestle',0,0,0,1)
  resident(p,heading,suit,'net')
  obstacle(0,.162,.312,.426)
  const fill=tubs(liquid,stall)
  fill(...netTub,fish,1.187,.97)
  fill(1.116,.69,fish==='eel'?'cod':'eel',.981,-.661)
  item('wicker',.926,-.161,.186,1.113)
  item('waterPail',-.853,.319,.161)
  item('washTub',-.936,1.063,.621,.953)
  obstacle(-.936,1.063,.363)
  if(boards)fishBoard(boards.gear,boards.cloth,f,suit)
  else{
    stall.at('board',-.936,.391,-1.061,.123,[1.887,1.11,1.413])
    item('plaice',-1.024,1.054,.096,1.07,.437)
    stall.at('plaice',-.884,.458,-1.003,2.953,.908,.135,-.083)
    item('knife',-.827,1.173,.133,1.18,.437)
  }
  resident(f.point(.158,-2.273),heading+3.285,fish==='eel'?10:7,'browse')
  person(-1.26,2.184,fish==='eel'?3:5,2.616)
  runoff([f.point(0,-1.216),f.point(-.464,-.912),f.point(-.738,-.392),f.point(-.568,.916)])
}

function soldByWeight(liquid:Batch,p:P,heading:number,attendant:number,active=false){
  const stall=stand(p,heading)
  const {item,person,obstacle}=stall
  if(active)resident(stall.f.point(0,-.268),heading,attendant,'weigh')
  else person(0,0,attendant,0)
  const fill=tubs(liquid,stall)
  fill(.863,.849,'cod',1.22,-.843)
  item('case',-.136,.927,.246)
  item('case',-.156,.996,.177,.976,.347)
  obstacle(-.097,.947,.43,.237)
  if(!active){
    item('balance',-.087,.99,.179,.927,.689)
    // The beam dips to the right. Nest the fish inside that pan's chains.
    item('plaice',.178,.902,.98,.479,.773)
  }
  item('case',-1.071,.829,-.202,1.113)
  obstacle(-1.071,.829,.426,.239)
  item('herring',-.944,.821,-.037,.98,.394)
  item('plaice',-1.325,.917,-1.381,.957,.388)
  item('pail',-1.721,.897,1.237)
  item('wicker',.926,-.014,-.311)
  person(-.568,1.964,8,2.776)
  person(.645,2.129,11,3.267)
}

function saltFish(p:P,a:number,vendor:number,buyer:number){
  const {item,person,display,obstacle}=stand(p,a)
  person(0,0,vendor,0)
  item('cask',.709,.598,.096,.864)
  item('smoked',.714,.592,.347,.978,.753)
  obstacle(.718,.584,.324)
  item('smoked',-.134,.886,-.096,1.046,.478)
  item('stand',-.133,.899)
  obstacle(-.126,.872,.286)
  display('eggs',-.864,.744,.173,1.096)
  item('wicker',-1.076,.125,.141)
  item('sack',1.204,.402,-.423)
  item('pail',.497,-.286,.667)
  person(.098,1.991,buyer,3.042)
}

function byThePump(liquid:Batch){
  // The June paper lists herring and salmon from Christiansø and Rønne
  // at Høibro. Locations of the sellers in the painting are approximate.
  saltFish([74.922,-26.581],-2.773,17,5)
  soldByWeight(liquid,[80.334,-24.731],-2.834,3)
  {
    const {sit,person,item,display}=stand([85.084,-23.533],-2.681)
    sit(16)
    display('eggs',-.292,.962,.111,1.16,true)
    display('roots',.529,.891,.194,1.149)
    item('radishes',.554,.261,-.446)
    item('wicker',-1.041,.481,-.385)
    person(-.797,2.01,8,2.838)
    person(.494,2.002,4,3.206)
  }
  fishwife(liquid,[90.186,-22.437],-2.902,14)
  {
    const {person,item}=stand([92.846,-25.038],-.841)
    person(0,0,18,0)
    person(.426,1.094,3,3.539)
    item('pail',.434,.003,-1.07)
    item('waterPail',-.303,-.224,-.674)
  }
  {
    const {sit,person,display,item}=stand([102.764,-21.42],-2.312)
    sit(15)
    display('roots',-.411,.914,.127,.957,true)
    display('potatoes',.478,1.055,-.613)
    display('eggs',1.127,.659,.187,.865)
    item('wicker',.746,-.055,.623)
    person(-.574,2.133,6,2.716)
    person(.698,2.084,11,3.469)
  }
  resident([107.877,-21.288],1.636,8,'talk')
  resident([109.423,-21.219],-1.391,5,'watch')
}

// Petersen shows open stretches of quay between small groups, with
// goods on tubs and baskets at the feet of the seated sellers.
function gammelStrand(liquid:Batch,cloth:Batch,gear:Work){
  const boards={gear,cloth}
  const at=strand.point
  // Leave the edge clear to get between both flights. Tubs can be
  // brought up from the boat wells and rested against the inner wall.
  const quay=dress(strand)
  const y=fishWalk.deck
  for(const u of [25.491,41.711]){
    quay('washTub',u,y,-.643,-.43,1.128)
    quay('waterPail',u-.761,y,-.555,.102)
    quay('nested',u+1.543,y,-.76,.302,.924)
    prop(rectangle(strand,u-.239,-.6,1.487,.767))
    prop(rectangle(strand,u+1.543,-.76,.803,.843))
  }
  quay('hawser',30.537,y,-.619,.064,.786)
  quay('board',25.491,y+.461,-.643,-.227,[2.12,1,1.701])
  quay('herring',25.304,y+.503,-.672,-.155)
  quay('herring',25.662,y+.503,-.592,2.941,.943)
  quay('case',37.369,y,-.57,-.186)
  quay('wicker',37.427,y+.341,-.583,-.23)
  prop(rectangle(strand,37.369,-.57,.832,.48))
  resident(at(28.432,-1.194),2.461,4,'watch')
  resident(at(34.918,-.76),-1.947,3,'talk')
  resident(at(33.692,-1.177),1.37,17,'talk')
  const road=Math.atan2(strand.dz,-strand.dx)
  saltFish(at(13.612,1.981),road-.119,8,2)
  soldByWeight(liquid,weighStation.stall,weighStation.heading,17,true)
  fishwife(liquid,eelSellers[0],road-.082,14,boards)
  {
    const {sit,person,item,obstacle,display}=stand(at(32.749,1.981),road+.248)
    sit(15)
    item('cask',-.184,1.187,.307,.779)
    item('smoked',-.184,1.179,.227,.871,.675)
    obstacle(-.183,1.184,.289)
    display('wicker',.732,.911,.281,1.117)
    item('pail',-.753,.663)
    item('nested',-.874,-.1,-.682,.838)
    person(-.233,2.147,5,3.165)
  }
  fishwife(liquid,at(39.178,1.758),road+.207,15,boards)
  soldByWeight(liquid,at(43.554,1.715),road-.073,18)
  saltFish(at(51.333,1.257),road+.107,4,7)
  // Mortensen described this landmark to customers in January.
  catchTub(liquid,strand,'cod',49.556,0,2.411,1.297,.114,0x4ab584)
  prop(rectangle(strand,49.556,2.411,.931,.931))
  const stall=stand(at(55.697,1.518),road-.36)
  const fill=tubs(liquid,stall)
  stall.sit(14)
  fill(.248,1.079,'eel',1.1,.204)
  stall.item('wicker',-.478,.811,.686)
  stall.item('waterPail',1.029,.873,.464)
  stall.person(1.617,.818,10,4.118)
  fishwife(liquid,eelSellers[1],road-.461,16,boards)
  {
    const {person,item}=stand(at(17.372,2.794),road-.81)
    person(0,0,3,0)
    person(.46,1.299,8,3.53)
    item('waterPail',.286,-.332,.217)
    item('tub',-.519,.263,-.673)
  }
  const standBy=stand(at(35.711,4.706),road-.83)
  standBy.person(0,0,9,0)
  standBy.person(.123,1.293,2,3.26)
  const other=stand(at(61.817,3.246),road-.011)
  other.person(0,0,5,0)
  other.person(-.498,1.137,6,2.984)
}

export function fishmarket(){
  const g=new T.Group()
  g.name='Fisketorvet'
  const water=brine()
  const gear=new Work(),cloth=new Batch()
  seine(gear.wood)
  landingBoards(gear,cloth)
  for(const market of [gammelStrand,byThePump]){
    const b=new Batch()
    market(b,cloth,gear)
    b.mesh(g,water,false)
  }
  cloth.mesh(gear.group,canvas)
  gear.finish(g,'Fiskegarn',strand.point(34,0),54)
  return g
}
