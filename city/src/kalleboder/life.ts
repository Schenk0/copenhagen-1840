import {barrow} from '../carts'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {straw} from '../gutter'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand,rectangle} from '../placement'
import {sentryBox} from '../sentry'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {brewery,hall,kongens,north,pt,q,south,storm} from './site'

function watch(w:YardWork,f:Frame){
  sentryBox(w.body,f.point(0,0),Math.atan2(f.dz,-f.dx))
  onDuty(f.point(.071,1.083),f.point(.19,4.369),12,'sentry')
}

function talking(f:Frame,a:number,b:number){
  const p=f.point(-.213,-.546),q=f.point(.213,.546)
  onDuty(p,q,a,'talk')
  onDuty(q,p,b,'watch')
}

function cart(f:Frame,variant:number,goods:Parameters<typeof marketCart>[3]){
  marketCart(f.point(0,0),Math.atan2(f.dz,f.dx),variant,goods)
  onDuty(f.point(.087,1.318),f.point(-.056,0),4,'tend')
}

function casks(f:Frame){
  const put=stand(f)
  put('cask',0,0,-.213,1.18)
  put('cask',.114,.923,.617,1.241)
  put('cask',1.117,.668,.116)
  put('cask',1.028,-.233,.346,.98)
  put('sack',1.917,.017,.577,1.147)
  put('sack',1.713,-.773,-.364)
  dress(f)('flagon',1.02,1.032,-.208,.312)
}

function linen(w:YardWork,f:Frame,length:number){
  const put=dress(f)
  for(const x of [0,length]){
    w.body.wood.box(0x5e412d,f,x,1.94,0,.139,3.98,.139)
    prop(rectangle(f,x,0,.133,.123))
  }
  const point=(u:number)=>f.pos(length*u,3.888-1.742*u*(1-u),0)
  for(let i=0;i<16;i++)rod(w.body.wood,0x563e31,point(i/16),point((i+1)/16),.011,4)
  const count=Math.floor(length/1.316)
  for(let j=0;j<count;j++){
    const a=point((j+.5)/count)
    const lean=(j/count-.488)*3.484/length
    const colour=[0xe7dcbf,0xf3eddd,0xb2c3c4,0xdac5b9,0xeee7d3][j%5]
    put(j%3?'sheet':'towel',length*(j+.5)/count,a[1],0,0,[1.077,1.257,1.324],.01,lean,colour)
  }
  const set=stand(f)
  set('washTub',1.434,1.131,.32,1.44)
  set('nested',2.671,1.687,-.31)
  set('hamper',.613,1.72,.903)
  put('bundle',.583,.656,1.783,.319,.873)
  onDuty(f.point(1.472,2.088),f.point(1.392,1.129),8,'brew')
  onDuty(f.point(3.12,.742),f.point(1.357,1.243),19,'watch')
}

function plants(f:Frame){
  const put=dress(f),set=stand(f)
  set('table',0,0,0,1.162)
  put('roseTray',-.299,.931,0,-.021,.858)
  put('daisies',.329,.931,.042,.426,.841)
  set('case',-1.338,-.171,.227)
  put('plantpot',-1.416,.354,-.116,0,.927)
  put('sorrel',-1.416,.559,-.116,0,1.219)
  for(let j=0;j<3;j++){
    const s=1.317-j*.117
    set('plantpot',1.271+j*.556,-.056,j*.113,s)
    put(j===1?'daisies':'sorrel',1.271+j*.556,s*.202,-.056,j*.514,s)
  }
  set('pail',-1.704,.673,.818)
  onDuty(f.point(.178,-.832),f.point(-.087,0),9,'tend')
}

export function stormLife(w:YardWork){
  const a=Math.atan2(storm.dz,storm.dx)
  const set=stand(storm)
  plants(north(22.437,-35.426,-.021))
  talking(north(41.836,-29.997,1.205),10,6)
  onDuty(pt(24.238,-52.554),pt(21.782,-51.149),8,'stoop')
  barrow(pt(17.943,-62.532),a+.017,'food')
  set('case',18.168,63.968,.22)
  set('pail',26.278,51.354,-.174)
  linen(w,north(39.847,-77.423),14.748)
  cart(north(130.175,-46.282,.011),1,'bundles')
  casks(north(139.398,-47.178,.289))
  onDuty(pt(140.919,-49.178),pt(139.76,-47.708),3,'stoop')
  plants(north(85.782,-65.347,.175))
  barrow(pt(83.946,-36.239),a-.109,'cargo')
  const s=north(96.302,-32.674,.106)
  talking(s,5,3)

  talking(north(42.721,14.611,.918),10,3)
  onDuty(hall.point(-4.344,-9.491),hall.point(-.119,-10.178),5,'wait')
  onDuty(hall.point(5.946,-4.854),hall.point(4.361,-3.449),6,'stoop')
  barrow(pt(39.837,45.254),a-.103,'cloth')
  linen(w,north(54.297,46.301,-.038),9.229)
  set('chest',69.219,-30.599,-.437)
  set('tub',69.281,-31.692,.339)
  set('bundle',70.143,-31.603,-.118)
  onDuty(pt(69.028,29.484),pt(69.223,30.669),4,'stoop')
}

export function palaceLife(w:YardWork){
  const a=Math.atan2(storm.dz,storm.dx)
  watch(w,north(178.349,34.41,Math.PI*.5))
  watch(w,north(146.232,35.916,Math.PI*.5))
  talking(north(148.597,50.419,.624),2,10)
  cart(north(159.791,54.835,Math.PI-.097),0,'wicker')
  onDuty(pt(154.982,54.721),pt(156.679,54.984),8,'watch')
  onDuty(pt(152.618,33.463),pt(150.244,41.771),5,'watch')
  barrow(pt(112.257,27.292),a+.022,'cargo')
  tally(north(121.323,26.989,-.044))
  casks(north(118.142,61.161,-.238))
  cart(north(115.474,57.295,-.214),2,'greens')
}

export function guardLife(w:YardWork){
  const rng=random(12982)
  const a=Math.atan2(kongens.dz,kongens.dx)
  const set=stand(kongens)
  watch(w,south(140.556,52.669,Math.PI*.5))
  onDuty(q(140.588,60.096),q(146.136,60.009),12,'sentry')
  onDuty(q(67.837,59.828),q(63.778,58.867),12,'watch')
  for(const [x,d] of [[43,53.647],[48,53.334],[63,53.622],[81,59.471],[114,59.361],[109,59.126],[123,59.427]]){
    for(let i=0;i<5;i++)straw(w.trim.get('chips'),kongens,x+rng()*1.108,-d+.707*rng(),2.296,rng)
  }
  barrow(q(81.168,59.751),a+.081,'food')
  onDuty(q(84.921,59.751),q(81.798,59.734),1,'tend')
  set('hawser',42.822,-52.946,.43,1.193)
  set('sack',41.702,-53.182,.243,1.4)
  set('sack',41.607,-53.738,.958)
  set('tub',40.908,-53.213,.35,1.28)
  set('tub',90.438,-53.106,.227)
  set('pail',91.211,-53.441,-.362,1.27)
  talking(south(93.714,53.858,1.328),3,12)
  plants(south(57.759,29.746,-.077))
  onDuty(q(49.118,30.151),q(50.554,31.415),8,'tend')
  set('waterPail',48.622,-31.278)
  linen(w,south(112.074,26.972),12.36)
  set('nested',112.448,-27.614,.101)
  set('chest',85.447,-26.134,.45)
  set('case',83.549,-26.129,.083)
}

function timberWork(f:Frame){
  const set=stand(f),put=dress(f)
  set('lumber',0,0,.01)
  put('saw',-.66,.976,.126,-.17)
  put('axe',.46,.993,-.032,.349)
  set('pail',2.811,-.515,-.239)
  set('case',2.898,.639,.06)
  put('wheel',1.967,.036,-.791,.051,.886,.201)
  onDuty(f.point(-.548,1.123),f.point(-.661,.021),1,'tend')
  onDuty(f.point(2.032,1.312),f.point(.44,.07),3,'watch')
}

export function yardLife(){
  const a=Math.atan2(kongens.dz,kongens.dx)
  const set=stand(kongens)
  barrow(q(113.446,74.146),a-.088,'cargo')
  cart(south(119.784,84.331,.098),2,'bundles')
  plants(south(121.253,74.427,.207))
  onDuty(q(94.901,90.547),q(93.524,91.336),6,'tend')
  talking(south(123.891,101.46,.099),2,7)
  timberWork(south(57.692,88.164,-.113))
  barrow(q(51.332,113.489),a+Math.PI-.019,'empty')
  casks(south(74.182,117.201,.113))
  set('wheel',75.462,-118.433,1.571)
  set('lumber',58.537,-135.958,.013)
  set('lumber',67.391,-135.922,.03)
  tally(south(119.375,142.927,-.22))
  barrow(q(107.526,145.858),a+.076,'empty')
  cart(south(82.115,169.292,-.111),4,'bundles')
  timberWork(south(76.448,150.123,.141))
  timberWork(south(66.114,169.026,3.329))
  casks(south(124.846,145.552,.071))
  set('ladder',63.481,-160.211,1.37)
  set('hawser',62.09,-167.757,.762,1.407)
  set('roundwood',58.511,-165.494,Math.PI*.44)
  cart(south(108.913,204.317,.086),0,'tubs')
  barrow(q(99.126,221.598),a+.361,'food')
  casks(south(99.784,207.529,-.283))
  casks(south(109.154,222.327,.157))
  casks(south(115.18,205.997,-.132))
  talking(south(110.097,219.856,.775),4,3)
  const f=brewery.f
  const p=stand(f)
  for(const x of [6.464,13.191,34.738,41.116,49.776]){
    p('cask',x,1.061,.34,1.102)
    p('cask',x+.917,1.141,-.391)
  }
  onDuty(f.point(28.673,1.296),f.point(28.297,5.548),4,'watch')
  onDuty(f.point(39.327,1.445),f.point(40.943,1.077),1,'stoop')
}
