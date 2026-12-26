import {leafy,occupy} from '../backyards/domesticPlants'
import {trade} from '../backyards/trades'
import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {path,pt,spot} from './site'
import {airing,angle,arbour,chat,garden,leaf,pine,plank,put,seat,set,tea} from './yard'

const {PI,sin,cos}=Math

function lemonTrees(w:YardWork,f:Frame){
  const put=dress(f)
  for(const u of [-2.471,0,2.471]){
    const p=f.pos
    stand(f)('washTub',u,0,0,.986)
    w.trim.stone.post(0x443328,f.point(u,0),.253,.356,.313,.349,12)
    rod(w.trim.wood,pine,p(u,.311,0),p(u,1.395,0),.035,7)
    for(let i=0;i<8;i++){
      const n=.391*sin(i*2.39),x=u+.417*cos(i*2.39),y=1.162+.069*i
      rod(w.trim.wood,pine,p(u,.785+i*.071,0),p(x,y+.133,n),.016,4)
      leafy(w.trim,f,x,n,y-.171,.885,.719,0xbdd392)
      if(i%2===0)put('lemon',x,y+.076,n,.781*i,1.211)
    }
  }
}

function counter(w:YardWork,f:Frame){
  const place=dress(f),set=stand(f),s=w.trim.wood
  const p=f.pos
  place('table',0,0,0,0,[2.451,1.05,1.328])
  occupy(f,0,0,2.741,.931)
  for(const sign of sides){
    const u=1.397*sign
    s.box(leaf,f,u,1.279,-.388,.098,2.566,.113)
    rod(s,pine,p(u,2.436,-.481),p(u,2.188,1.09),.056,4)
    rod(s,leaf,p(u,1.465,-.388),p(u,2.254,.918),.044,4)
  }
  for(let i=0;i<13;i++){
    const u=(i-6)*.234,c=i%2?0xede0c4:0x9b513c
    const l=u-.117,r=u+.117
    s.quad(c,p(l,2.471,-.467),p(r,2.471,-.467),p(r,2.226,1.139),p(l,2.226,1.139))
    s.quad(c,p(l,2.228,1.138),p(r,2.228,1.138),p(r,2.092,1.137),p(l,2.092,1.137))
    s.tri(c,p(l,2.098,1.137),p(r,2.098,1.137),p(u,2.025,1.138))
  }
  for(const [i,name]of (['greens','roots','radishes','sorrel'] as const).entries()){
    const x=(i-1.5)*.686
    place('case',x,.842,0,0,.754)
    place(name,x,1.057,.029,.03*i,.797)
  }
  set('hamper',-1.962,.121,.378)
  set('pail',1.939,-.153,.519)
  set('basket',2.281,.486,1.163)
  onDuty(f.point(-.378,-.716),f.point(-.218,0),7,'talk')
  onDuty(f.point(-.736,.921),f.point(-.603,-.686),11,'browse')
  onDuty(f.point(.631,1.114),f.point(.39,-.324),14,'watch')
}

export function tværgade(w:YardWork){
  const {bed,bloom,home,herb,finish}=garden(w,612)
  // The turning into the garden is framed by two covered ranges.
  bed(28.061,43.156,35.061,48.254)
  bloom(28.846,47.274,34.162,47.274,1.157)
  herb(28.523,43.341,34.632,46.046,6)
  seat(w,31.144,49.243,PI)
  chat(31.87,50.625,6,9)
  set('basket',32.928,-50.693)
  home(39.674,57.112,3,PI/2)
  plank(w,25.681,53.725,25.691,63.192)
  set('deals',26.947,-61.717,PI/2,.774)
  set('waterPail',35.12,-53.777,.443)
  seat(w,35.382,63.529,PI/2)
  set('pump',42.571,-51.036,PI)
  set('tub',43.832,-51.154)
  onDuty(pt(42.917,52.208),pt(42.512,51.363),9,'tend')
  set('pail',43.59,-52.131,.756)
  barrow(pt(36.438,55.601),angle(.244),'food')
  counter(w,spot(43.582,62.346,PI/2))
  marketCart(pt(38.291,67.912),angle(-.086),1,'greens')
  set('wicker',36.486,-66.321,.944)
  set('sack',37.381,-66.348,.475)
  set('sack',36.699,-65.599,.658)
  onDuty(pt(41.47,66.277),pt(41.188,67.704),3,'watch')
  for(let i=0;i<5;i++){
    set('cask',41.274,-78.616-i*1.027,i*.21,1.06)
    set('case',42.214,-78.621-i*.662,.166)
  }
  set('ladder',53.941,-78.159,PI/2)
  set('broom',54.417,-80.699,.36)
  home(49.677,84.982,2,PI)
  bed(47.808,56.431,50.024,66.375)
  bloom(48.482,56.953,48.947,65.48,.63)
  set('plantpot',53.407,-58.838,.771,1.576)
  put('daisies',53.407,.329,-58.838,.047,.831)
  seat(w,53.763,70.276,-PI/2)
  errands(path([34.968,51.613],[39.071,53.277],[45.482,55.441],[45.596,59.894],
    [46.377,65.162],[47.823,72.842],[49.243,76.312],[51.79,75.44],[52.284,67.074],
    [51.516,57.689],[48.022,53.717],[42.899,54.226],[36.171,53.481]),[7,6,3,10],.977,[2])

  bed(36.182,20.073,46.519,41.73)
  bloom(36.666,21.599,36.727,39.173,.796)
  bloom(38.433,41.133,45.969,41.017,1.224)
  herb(39.478,22.427,45.946,27.243,0)
  herb(39.514,28.131,45.998,32.926,5)
  herb(39.434,33.985,45.942,38.566,1)
  home(34.443,24.884,1,-PI)
  bed(49.941,24.775,53.739,36.902)
  bloom(50.534,25.386,50.529,36.226,1.032)
  for(let j=0;j<3;j++)herb(50.841,25.615+j*3.431,53.599,29.064+j*3.431,3)
  arbour(w,42.064,20.804,0,8.739)
  set('waterPail',46.91,-31.884,.201)
  onDuty(pt(47.04,30.732),pt(45.158,30.773),3,'stoop')
  seat(w,51.662,40.698)
  chat(54.931,40.485,2,15,.47)
  bed(56.916,12.148,62.537,17.625)
  bloom(57.417,13.414,62.134,13.629,.764)
  seat(w,52.047,12.261,PI)
  home(38.407,23.627,3,PI)
  herb(40.416,10.177,46.861,12.277,6)
  // Colour in the shade of the lean-to. An afternoon seat, a lemon
  // tree in a tub and tiered boards of cuttings under the rafters.
  tea(58.142,35.892,.131)
  set('roseTray',58.476,-34.174)
  lemonTrees(w,spot(56.869,29.732,PI/2))
  home(55.973,26.612,3,-PI/2)
  bloom(60.258,21.832,60.296,36.918,1.812)
  onDuty(pt(58.094,32.436),pt(56.779,32.633),9,'watch')
  herb(55.983,38.786,61.996,41.647,4)
  plank(w,62.507,19.927,62.495,38.199,2.021)
  plank(w,63.833,46.214,63.74,63.881)
  home(66.689,66.237,0)
  bed(65.428,71.728,74.267,75.341)
  bloom(65.896,74.687,72.991,74.889,1.234)
  seat(w,66.344,82.943)
  errands(path([39.539,39.489],[45.112,39.477],[48.064,36.663],[48.281,26.616],
    [48.344,18.833],[53.748,17.878],[54.716,24.327],[54.427,33.879],[53.651,38.634],
    [47.548,39.27],[41.073,41.241]),[8,14,19],.871)
  finish()
}

function lawnBleach(w:YardWork){
  // The lower end of each run is weighted down on the grass.
  const roll=random(1089)
  for(let i=0;i<4;i++){
    const f=spot(114.062,36.287+i*2.27,.094-.065*i),p=f.pos
    const c=[0xe4ddc9,0xc9c5b6,0xe3d8b8,0xdedbc8][i]
    const len=6.9+roll()*3.681
    for(let j=0;j<32;j++){
      const at=(a:number,s:number)=>p(len*a/32,.032+.024*sin(a*1.63+i*s)**2,.627*s)
      w.trim.get('chips').quad(c,at(j,-1),at(j,1),at(j+1,1),at(j+1,-1))
    }
    for(const s of sides)w.trim.stone.post(0x836858,f.point(len-.226,.47*s),.024,.129,.117,.088,6)
  }
}

export function linenYard(w:YardWork){
  const {bed,bloom,herb,home,finish}=garden(w,1214)
  bed(112.716,34.584,125.754,45.511)
  bloom(113.149,45.172,125.211,45.164,.61)
  lawnBleach(w)
  home(109.286,31.624,0,PI/2)
  home(108.192,41.221,2,PI/2)
  set('pump',104.44,-38.01,.172)
  set('waterPail',105.603,-38.417,.941)
  set('washTub',108.08,-38.419,.624,1.331)
  set('tub',109.344,-39.429)
  onDuty(pt(106.654,39.033),pt(108.154,38.66),3,'talk')
  airing(w,spot(110.038,31.578,PI/2),13.936,10,3.342)
  airing(w,spot(125.989,36.254,PI/2),9.884,7)
  set('wicker',112.397,-38.778,.32)
  put('rugs',112.368,.224,-38.769,.471)
  onDuty(pt(113.459,38.826),pt(114.179,38.216),9,'stoop')
  onDuty(pt(121.974,44.528),pt(121.571,42.332),19,'watch')
  home(129.989,38.833,2,PI/2)
  seat(w,137.368,39.267,PI)
  bed(105.035,11.629,122.133,21.557)
  herb(106.367,12.879,113.652,17.966,5)
  herb(115.521,12.931,120.874,17.859,3)
  bloom(106.113,20.671,120.296,20.701,1.267)
  seat(w,127.626,24.638,PI/2)
  home(125.644,15.263,1,PI)
  home(139.568,25.585,2,PI)
  seat(w,133.917,27.517,PI)
  bed(136.341,12.054,140.68,19.356)
  bloom(139.993,12.666,139.76,18.929,1.394)
  plank(w,101.896,12.127,101.927,35.061)
  plank(w,101.795,43.022,101.95,53.836)
  set('cask',104.263,-50.493,.35)
  set('cask',105.361,-50.252,.488)
  barrow(pt(106.315,53.299),angle(-.326),'cloth')
  errands(path([115.953,32.26],[119.266,32.72],[124.123,31.327],[131.23,28.857],
    [136.031,29.621],[140.44,26.286],[140.361,21.584],[135.037,17.716],[128.061,21.757],
    [124.481,24.464],[124.462,30.777],[119.728,31.876]),[6,11,9],1.008)
  trade(w.trim,spot(115.023,65.414,PI/2),4,412)
  set('stand',110.425,-74.642)
  set('cask',111.314,-74.529,.176)
  set('cask',110.453,-73.507,.442)
  plank(w,110.371,56.439,110.383,64.199)
  airing(w,spot(110.355,80.756),8.949,6,2.864)
  set('hamper',110.753,-79.249,.435)
  home(117.161,60.627,0,PI)
  home(127.249,83.764,2,PI)
  bed(122.726,60.268,127.123,74.036)
  herb(122.753,60.309,127.036,64.719,6)
  herb(122.753,64.784,127.036,69.156,1)
  bloom(126.591,70.387,126.322,73.612,.863)
  seat(w,126.318,76.267)
  tea(116.093,75.411,-.184)
  chat(117.758,76.039,6,8,.937)
  barrow(pt(124.763,55.782),angle(.119),'cloth')
  set('stool',127.261,-57.772)
  set('case',128.316,-57.257)
  herb(135.468,55.797,141.973,61.779,0)
  home(141.229,65.031,1,PI/2)
  home(141.089,76.741,2,PI/2)
  seat(w,140.138,83.284,.081)
  plank(w,136.123,71.469,136.226,81.652)
  errands(path([114.741,64.681],[117.724,61.184],[117.889,56.423],[120.706,55.294],
    [121.51,63.747],[120.584,72.449],[120.004,80.173],[116.068,78.641],[113.43,78.281],
    [112.802,74.04],[115.33,71.245]),[5,8,7],.974)
  finish()
}
