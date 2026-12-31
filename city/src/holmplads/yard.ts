import {barrow} from '../carts'
import {promenade} from '../company'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {benchTools,block,boards,hands,hemp,line,mooring,oak,pine,tar,truss,yaw} from '../fladen/kit'
import {hull} from '../gammelholm/boatyard'
import {pile} from '../gammelholm/layout'
import {store} from '../gammelholm/timber'
import type {Frame,P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {windlass} from '../holmen/yard/winch'
import {sides} from '../mason'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {carriage} from '../orlog/christian'
import {at,quay} from '../orlog/site'
import type {YardWork} from '../wing'
import {ordnanceBeds} from './beds'
import {colours} from './colours'
import {mastPond,well} from './pond'
import {stacks} from './shot'
import {gate,point} from './site'

const {PI}=Math

function gun(w:YardWork,f:Frame){
  carriage(w,f)
  block(f,.093,0,2.994,1.53)
  for(const s of sides)w.trim.wood.box(tar,f,-.917,.089,s*.686,.172,.177,.221)
}

// A sling, hardwood baulks and running gear under the western crane.
// Leave the landing at the north end free for the ferry.
function wharf(w:YardWork){
  onDuty(quay(3.256,16.371),quay(-.376,20.291),5,'watch')
  const axis=point(-1.949,32.161,-PI/2)
  for(const u of [-19.459,-8.367,1.877,7.236])mooring(w,axis,u,0)
  const drive=point(10.646,55.087,-PI/2)
  windlass(w,drive,0)
  block(drive,0,-.116,3.151,1.219)
  const {man,set}=hands(drive)
  man(1.347,-1.132,1.337,0)
  man(-1.419,-1.129,-1.259,0,4)
  set('hawser',.231,-1.519,.317)
  set('waterPail',-2.139,-.421)
  line(w.body.wood,hemp,drive.pos(.165,1.418,0),axis.pos(-19.459,.727,.092),.038,.386)
  block(point(4.41,53.256,.239),0,0,12.137,.106,.074)
  tally(point(16.527,32.811,2.997))
  for(const [x,v,a,l,d,h] of [[14.531,45.212,-.069,9.948,2.546,1.573],
    [15.067,49.76,.018,10.433,2.492,1.347],[31.181,86.079,.024,21.938,3.774,1.791],
    [109.924,40.272,.059,16.618,3.377,1.274]]){
    const f=point(x,v,a)
    store(w,pile(f,0,0,l,d,h,true))
    block(f,0,0,l,d+.147)
  }
  boards(w,point(16.747,84.899),5.952,3.096,4)
  boards(w,point(34.388,82.105),14.127,2.267,4)
  mooring(w,point(14.057,91.574),0,0)
  mooring(w,point(44.862,91.657),0,0)
  benchTools(w,point(25.832,77.043,-.114),1)
  gun(w,point(18.47,69.424,-2.671))
  gun(w,point(22.479,71.782,-2.861))
  const {man:worker,set:place}=hands(point(20.556,69.619))
  worker(.914,.085,1.808,-1.989,3,'stoop')
  worker(.058,-1.571,-1.671,.044,4,'watch')
  place('tub',-.807,-2.595)
  barrow(quay(16.72,59.488),yaw(point(0,0,.139)),'cargo')
  onDuty(quay(15.174,58.578),quay(16.72,59.488),3,'watch')
}

// Upright sweep oars, cut blades, trestles and a launch under repair.
function boats(w:YardWork){
  const f=point(74.941,134.187,.191)
  hull(w,{f,x:0,n:0,l:11.83,b:2.926,framed:true})
  block(f,0,0,11.67,3.183)
  const {man,set}=hands(f)
  set('pail',-1.519,1.993,.291)
  man(.04,1.932,-.303,.079)
  man(-2.199,2.071,-1.643,1.239,4,'stoop')
  man(4.787,-1.906,4.173,-.492,5,'watch')
  benchTools(w,point(73.235,128.368,.198),2)
  boards(w,point(61.137,133.197,1.619),11.282,2.151,3)
  boards(w,point(71.912,146.568,.128),9.361,2.286,5)
  boards(w,point(65.324,117.887),9.874,2.786,3)
  for(const [x,v] of [[100.559,153.976],[82.524,151.444]]){
    const rack=point(x,v,.115),p=rack.pos
    for(const s of sides)truss(w,rack,1.749*s,1.782,1.462)
    w.body.wood.box(tar,rack,0,1.566,0,4.08,.214,.196)
    for(let i=0;i<8;i++){
      const u=(i-3.5)*.352
      rod(w.body.wood,pine,p(u,.057,-.439),p(u,4.149,.501),.048,7)
      const g=at(rack,u,0,i%3?.012:-.029)
      for(let j=0;j<7;j++){
        const t=(j+.5)/7
        const hue=j===6?tar:j===5?0xc39561:i%3?oak:pine
        w.body.wood.box(hue,g,0,3.809+t*1.173,.428+t*.268,.116+.163*Math.sqrt(t),.177,.066)
      }
    }
    block(rack,0,0,3.951,1.477)
    const {set,man}=hands(rack)
    set('cask',2.738,.591)
    set('bundle',2.641,-.352)
    man(2.678,1.437,2.697,.036,3,'watch')
  }
  const shop=point(76.557,115.265,-.039)
  benchTools(w,shop,3)
  hands(shop).set('cask',3.964,.009)
  barrow(quay(105.137,123.237),yaw(point(0,0,-1.114)),'cloth')
  onDuty(quay(106.442,123.192),quay(105.337,122.791),3,'tend')
}

// Keep the bridge clear between the stacks of shot.
function gatehouse(w:YardWork){
  const beds:[Frame,number,number][]=[]
  for(const s of sides){
    beds.push([at(gate,s*5.746,-6.782),10,6],[at(gate,s*7.535,-1.664),8,5],
      [at(gate,s*8.112,-6.782),8,6])
    gun(w,at(gate,s*11.772,-4.051,-PI/2))
  }
  const cart=point(97.893,66.842,2.283)
  marketCart(cart.point(0,0),yaw(cart),3,'tubs')
  const {man,set}=hands(cart)
  man(2.883,-1.004,2.88,-.171,4,'watch')
  man(-.426,1.439,-.301,.113,3,'tend')
  set('cask',-1.819,1.553)
  set('tub',-1.797,.564)
  gun(w,point(97.927,77.153,-2.587))
  gun(w,point(103.627,78.413,-2.786))
  const {man:gunner,put}=hands(point(97.927,77.153,-2.587))
  gunner(-.916,1.145,-.524,-.317,4,'stoop')
  gunner(.294,-1.233,-.283,.027,3,'tend')
  put('hawser',.171,.015,1.239,.463,.814)
  beds.push([point(100.576,79.494,-.172),7,5],[point(103.297,80.407,.044),8,5],
    [point(97.714,30.386),6,4],[point(66.937,31.827),6,4],[point(18.392,73.822),9,5],
    [point(107.314,31.29),10,5],[point(110.412,31.29),12,6])
  stacks(w,beds)
  tally(point(120.635,98.531,-PI/2))
  onDuty(quay(117.869,98.781),quay(120.635,98.531),12,'sentry')
}

function workers(){
  const path=(p:P[])=>p.map(([x,v])=>quay(x,v))
  errands(path([[120,150],[116,133],[112,122],[110,105],[112,86],[119,71],[122,48],
    [119,30],[96,27.56],[77,28.4],[55,27.65],[41,27],[21,27],[9,30],[7,44],[8.4,51.75],[13.46,53.151],
    [13.31,57.37],[14.932,62.924],[18.742,65.374],[21.52,66.94],[24.339,68.54],[24.435,71.62],[24.435,74.986],[26.156,75.84],[30.13,75.621],
    [45,80.247],[68,80],[83,85],[92,93],[94,119],[90,135],[92,144],[106,148]]),
    [3,4,8,3,7,5,13,3,11,3,4,5,3,4,2,7],1.137,[0,3,7,12])
  errands(path([[127,86],[118,82],[103,73],[92,75],[86,57],[72,43],[55,32.2],[43.24,29.24],
    [37.381,29.96],[37.028,32.617],[37.921,35.88],[38.04,43],[38.04,58.74],[38.04,72.23],[39.21,76.53],
    [49.29,78.89],[57,77.863],[74,79.8],[96,84],[111,89],[121,88]]),
    [4,5,3,7,3,12,4,8,3],1.063,[3,7])
  promenade(path([[45,24],[56,27.4],[68,27.42],[81,27.4],[90.05,27.49],[89.19,16],[89.319,3.218],[81,2.5],
    [73,2.5],[62,2.5],[49.8,3.482],[49.43,17],[47,21],[33,24],[30,27]]),143,[
      {at:11,clothes:[3,4],pause:[37.56,6.14]},{at:62,clothes:[5,13]},{at:93,clothes:[3]}])
}

export function artilleryYard(w:YardWork){
  colours(w,point(85.693,7.625,-.884))
  ordnanceBeds(w)
  mastPond(w)
  well(w)
  wharf(w)
  boats(w)
  gatehouse(w)
  workers()
}
