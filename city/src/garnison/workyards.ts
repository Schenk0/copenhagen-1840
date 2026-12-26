import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {along,dist,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Chapel,brass,cream} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {prop} from '../world'
import {axis,pt,route,turn} from './site'

const angle=Math.atan2(axis.dz,axis.dx),timber=0x684528,pine=0x986945,teal=0x425349

function laundry(w:Chapel,a:P,b:P,count:number){
  const f=along(pt(...a),pt(...b)),length=dist(a,b)
  const colour=[0xe8dbc4,0xfffcf6,0xffedcc,0xf7f0dc,0xacc2c1,0xefe9dc]
  const put=dress(f)
  for(const x of [0,length]){
    w.body.wood.box(timber,f,x,1.941,0,.137,3.951,.144)
    w.body.iron.post(0x413328,f.point(x,0),3.793,3.882,.098)
    prop(rectangle(f,x,0,.156,.156))
  }
  const height=(t:number)=>3.845-1.446*t*(1-t)
  const p=(u:number)=>f.pos(length*u,height(u),0)
  for(let i=0;i<20;i++)rod(w.body.wood,0x624b3a,p(i/20),p((i+1)/20),.013,5)
  for(let j=0;j<count;j++){
    const t=(j+.54)/count,width=length/count*.787,d=width/length*.5
    const sheet=j%4!==2,x=length*t
    const tilt=Math.atan((height(t+d)-height(t-d))/width)
    put(sheet?'sheet':'towel',x,height(t),0,0,[width/(sheet?1.172:.769),sheet?1.416:1.101,1.19],0,tilt,colour[j%6])
    for(const s of sides)w.trim.wood.box(pine,f,x+s*width*.471,height(t+s*d)-.031,0,.047,.142,.077)
  }
  const set=stand(f)
  set('washTub',1.814,1.041,.118,1.381)
  set('nested',2.46,1.689,.712,.948)
  set('hamper',.734,1.24,.816)
  put('bundle',.733,.644,1.24,.461,.752)
  put('waterPail',3.04,.987,.352)
  onDuty(f.point(1.462,1.819),f.point(1.812,1.041),8,'brew')
  onDuty(f.point(3.43,1.399),f.point(1.786,1.185),19,'watch')
}

function nursery(f:Frame){
  const put=dress(f),set=stand(f)
  set('table',0,0,0,1.161)
  put('roseTray',-.297,.931,0,.17,.864)
  put('daisies',.297,.931,-.051,.586,.681)
  set('plantpot',1.297,.323,.119,1.541)
  put('sorrel',1.297,.303,.323,.419,1.389)
  set('case',-1.197,.176,.153)
  put('plantpot',-1.361,.353,.176,.819,.833)
  put('plantpot',-1.083,.353,.163,.203,.674)
  put('pail',-1.051,.031,-.658,.761)
  put('broom',1.814,.039,-.062,.381,1.118,.352)
  onDuty(f.point(.174,-.838),f.point(.193,.022),8,'tend')
}

function joiner(w:Chapel,f:Frame){
  const set=stand(f),put=dress(f)
  set('lumber',0,-2.131,.031)
  set('trestle',-1.551,0,Math.PI/2,1.774)
  set('trestle',1.584,0,Math.PI/2,1.774)
  const h=.756
  for(let j=0;j<4;j++)w.body.wood.box(j%2?pine:0xad804d,f,.14,h,j*.187-.276,4.413,.083,.177)
  prop(rectangle(f,.14,0,4.413,.775))
  for(const s of sides){
    const p=f.pos
    beam(w.body.wood,pine,p(2.039*s,.868,-.311),p(1.724*s,.857,.349),.131,.111)
  }
  put('saw',-.317,h+.056,.128,-.144)
  put('axe',.549,h+.042,-.193,.214)
  put('wheel',.682,.011,-1.47,Math.PI,.78,-.237)
  onDuty(f.point(-.552,.866),f.point(-.318,.134),4,'browse')
  onDuty(f.point(2.966,-.993),f.point(-.552,.866),3,'haul')
}

function school(w:Chapel){
  // A blackboard and writing desks in the light court behind Sterm's
  // reading and work school. The route runs past the open end of the desks.
  const f=turn(axis,-257.182,105.712,-1,0)
  const p=f.point,put=dress(f),set=stand(f)
  for(const s of sides){
    w.body.wood.box(timber,f,s*1.261,1.26,0,.136,2.54,.133)
    w.body.wood.box(timber,f,s*1.261,.079,0,.167,.133,1.133)
    beam(w.body.wood,pine,f.pos(s*1.261,.066,-.481),f.pos(s*1.261,.721,0),.077,.094)
  }
  w.body.wood.box(timber,f,0,1.732,0,2.55,1.421,.187)
  w.body.get('whitewash').box(0x263933,f,0,1.732,.064,2.394,1.229,.089)
  w.trim.wood.box(pine,f,0,1.101,.154,2.431,.074,.178)
  for(const [j,t] of ['A B C D E F G','H I J K L M N','1 2 3 4 5 6 7'].entries()){
    lettering(w.trim.stone,cream,f,0,2.051-.338*j,.113,t,.167,2.1)
  }
  prop(rectangle(f,0,0,2.594,.418))
  onDuty(p(1.991,.798),p(-.171,2.764),3,'talk')
  for(let i=0;i<2;i++){
    const x=(i-.5)*1.712
    set('table',x,2.976,.037,1.004)
    put('ledger',x,.809,2.943,.051,.907)
    put('ink',x+.373,.806,2.964,.2)
    if(i===1)set('stool',x-.312,3.898)
    onDuty(p(x+.121,3.628),p(x,2.943),19,'browse')
  }
  put('books',-1.256,.804,2.968,.251,.737)
  set('basket',1.943,3.043,.516)
  onDuty(pt(-251.484,106.24),pt(-252.673,105.427),8,'talk')
  onDuty(pt(-252.673,105.427),pt(-251.484,106.24),3,'watch')
}

function square(w:Chapel){
  const sentry=pt(-311.122,115.654),centre=pt(-299.986,115.66)
  sentryBox(w.body,sentry,Math.atan2(centre[0]-sentry[0],centre[1]-sentry[1]))
  onDuty(pt(-309.916,115.826),centre,12,'sentry')
  onDuty(pt(-310.972,104.155),pt(-294.43,103.3),12,'sentry')
  onDuty(pt(-306.518,129.921),pt(-305.121,129.422),13,'talk')
  onDuty(pt(-305.121,129.422),pt(-306.518,129.921),12,'watch')
  onDuty(pt(-304.533,130.417),pt(-306.518,129.921),12,'watch')
  const wagon=marketCart(pt(-280.364,113.629),angle-Math.PI/2,0,'tubs')
  onDuty(wagon.point(-.157,1.299),wagon.point(0,0),4,'tend')
  barrow(pt(-281.328,84.34),angle-.353,'food')
  onDuty(pt(-279.746,85.314),pt(-282.081,84.743),9,'talk')
  onDuty(pt(-281.317,85.801),pt(-279.746,85.314),5,'watch')
  const put=dress(axis),set=stand(axis)
  set('cask',-282.416,82.607,.759)
  set('hamper',-281.39,82.459,.814,1.291)
  put('cabbage',-281.47,.711,82.41,.648)
  set('stool',-278.68,134.712)
  put('roseTray',-279.341,.014,134.772,.569)
  put('daisies',-279.179,.035,134.037,.448)
  onDuty(pt(-278.68,134.712),pt(-279.386,134.627),9,'flowers')
  onDuty(pt(-280.392,135.173),pt(-278.68,134.712),10,'watch')
  // Stone grave slabs recall the old churchyard rather than a new burial.
  for(let i=0;i<4;i++){
    const x=-345.842+i*2.08,n=123.204
    w.body.stone.box(i%2?0xa9a08c:0x938776,axis,x,.073,n,1.137,.142,2.151)
    for(const s of sides)w.trim.stone.box(0x6a6154,axis,x+s*.493,.144,n,.027,.014,1.969)
    w.trim.iron.box(brass,axis,x,.154,n+.29,.054,.013,.696)
    w.trim.iron.box(brass,axis,x,.154,n+.46,.443,.013,.039)
    prop(rectangle(axis,x,n,1.136,2.131))
  }
  onDuty(pt(-340.393,125.152),pt(-341.262,123.13),10,'watch')
  set('stool',-341.871,129.337,.532)
  onDuty(pt(-341.871,129.337),pt(-326.81,134.691),5,'draw')
}

function rounds(){
  promenade(route([-437,208],[-419,208],[-407,223],[-396,234],[-392,240],[-388,238],
    [-394,234],[-408,220],[-422,206],[-438,206]),111,[
    {at:3,clothes:[2,8],pause:[48,6.17]},{at:49,clothes:[7]}
  ])
  promenade(route([-365,266],[-355,276],[-351,284],[-360,286],[-361,282],[-358,277],[-369,264],
    [-379,255],[-373,257]),68,[{at:4,clothes:[8],pause:[19,5.87]}])
  promenade(route([-282,277],[-280,268],[-278,254],[-269,244],[-269,223],[-272,219],
    [-273,227],[-272,243],[-282,255],[-284,268]),114,[{at:12,clothes:[3]},{at:65,clothes:[10],pause:[58,5.71]}])
  promenade(route([-226,207],[-226,223],[-228,237],[-240,240],[-246,234],
    [-242,233],[-231,233.5],[-228,230],[-228,209]),83,[{at:9,clothes:[7],pause:[34,7.77]}])
  promenade(route([-179,245.7],[-169,245.7],[-152,245.6],[-134,245],[-117,245],[-109,245],[-106,250],[-106,260],
    [-109,266],[-122,264],[-139,263],[-150,261],[-150,251],[-155,245],[-161,244.88],[-169,244.83],[-179,244.81]),147,[
    {at:17,clothes:[2,8],pause:[67,6.7]},{at:65,clothes:[10]},{at:108,clothes:[11]}
  ])
  promenade(route([-150,208],[-150,223],[-150,238],[-149,241],[-149,226],[-149,208],[-150,205]),
    66,[{at:10,clothes:[14]}])
  promenade(route([-302,87],[-302,113],[-302,139],[-302,153],[-298,159],[-298,137],[-298,91],[-300,83]),
    147,[{at:6,clothes:[12,12]},{at:63,clothes:[13]},{at:119,clothes:[12]}])
  promenade(route([-287,88],[-287,137],[-287,152],[-283,158],[-284,134],[-285,90],[-286,78]),
    148,[{at:0,clothes:[7],pause:[39,5.24]},{at:56,clothes:[10,19]},{at:98,clothes:[3]}])
  promenade(route([-214,158],[-206,161],[-201,168],[-201,176],[-203,172],[-205,165],[-214,162]),
    51,[{at:23,clothes:[2,10]}])
  promenade(route([-203,26],[-203,54],[-203,89],[-205,92],[-208,87],[-207,59],[-206,28]),
    128,[{at:3,clothes:[7]},{at:48,clothes:[3,19]}])
}

export function workyards(parent:Group){
  const w=new Chapel()
  square(w)
  school(w)
  laundry(w,[-252,46],[-237,46],8)
  laundry(w,[-144,62],[-133,62],6)
  laundry(w,[-437,274],[-418,274],10)
  laundry(w,[-92,228],[-77,228],8)
  laundry(w,[-228,294],[-228,304],6)
  joiner(w,turn(axis,-320.176,270.712,.87,-Math.sqrt(1-.87**2)))
  joiner(w,turn(axis,-250.479,33.247,0,1))
  joiner(w,turn(axis,-98.161,148.736,-1,0))
  joiner(w,turn(axis,-351.174,211.017,.77,.638043886))
  nursery(turn(axis,-183.718,48.821,0,-1))
  nursery(turn(axis,-214.642,113.341,-1,0))
  nursery(turn(axis,-372.304,291.881,1,0))
  nursery(turn(axis,-119.44,236.964,-1,0))
  nursery(turn(axis,-345.776,215.772,1,0))
  for(const [x,n] of [[-234,32],[-157,86],[-126,114],[-427,283],[-287,292],[-132,295]]){
    const f=turn(axis,x,n,1,0)
    barrow(f.point(0,0),angle-.141,x%2?'cloth':'cargo')
    onDuty(f.point(.143,1.254),f.point(0,0),5,'browse')
  }
  stand(axis)('wheel',-226.083,48.971,.412)
  stand(axis)('roundwood',-220.673,36.911,.071)
  const provisions=marketCart(pt(-164.294,151.643),angle-.047,3,'greens')
  onDuty(provisions.point(.316,-1.286),provisions.point(.23,.044),5,'watch')
  rounds()
  w.body.finish(parent,'Garnisonens dagligliv',pt(-262,152),302)
  w.trim.finish(parent,'Skolebord og værksteder',pt(-262,152),232)
}
