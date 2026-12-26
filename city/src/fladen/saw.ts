import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {barrow} from '../carts'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {metal} from '../siding'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {tree} from '../wilders/timber'
import type {YardWork} from '../wing'
import {workman} from './crew'
import {benchTools,block,boards,hands,iron,light,localGroup,oak,pine,tar,truss,yaw} from './kit'
import {bench,pit} from './site'

const {PI,sin}=Math
const bed=2.06,top=bed+.371

const blade=component(b=>{
  const p=unit.pos
  b.box(0x756e5f,unit,0,top*.5,0,.129,top,.018)
  for(let i=0;i<57;i++){
    const y=.112+i*.039
    b.tri(0x7d7468,p(.064,y,0),p(.082,y+.035,0),p(.064,y+.039,0))
  }
  for(const y of [0,top]){
    rod(b,oak,p(0,y,-.379),p(0,y,.379),.037,8)
    b.box(iron,unit,0,y,0,.131,.112,.156)
  }
},metal)

function sawyers(w:YardWork){
  const f=bench,b=w.body.wood,p=f.pos
  for(const x of [-5.171,-2.636,2.185,5.277]){
    truss(w,f,x,2.833,bed)
    for(const s of sides)beam(b,x<0?oak:pine,p(x,.22,-s*1.181),p(x,1.816,.83*s),.117,.106)
  }
  for(const s of sides){
    b.box(tar,f,0,.216,s*1.204,12.312,.206,.224)
    for(const d of sides)beam(b,pine,p(5.303*d,.21,1.197*s),p(2.518*d,1.974,.827*s),.133,.137)
    // The thin slot between these two halves admits the working blade.
    b.box(s>0?light:pine,f,-3.411,(bed+top)/2,s*.189,6.927,top-bed,.351)
    w.trim.wood.box(0xc3a377,f,-6.882,(bed+top)/2,s*.183,.024,top-bed,.347)
    b.box(tar,f,4.889,bed+.189,.398*s,.726,.376,.112)
    b.box(oak,f,-5.195,bed+.076,.517*s,.883,.151,.277)
    b.box(oak,f,-3.053,bed+.076,.517*s,.883,.151,.277)
  }
  b.box(0xa88057,f,3.535,(bed+top)/2,0,6.844,top-bed,.731)
  const cut=(s:number)=>p(.117,top+.018,s*.009)
  rod(w.trim.wood,tar,cut(1),p(6.928,top+.018,.025),.012,4)
  groundContact(f.point(0,0),yaw(f),13.397,2.974,.41)
  const ladder=at(f,-4.276,0)
  for(const s of sides)beam(w.trim.wood,oak,ladder.pos(.334*s,0,2.073),ladder.pos(.334*s,2.872,.249),.093,.083)
  for(let i=1;i<=9;i++){
    const y=.293*i
    w.trim.wood.box(light,ladder,0,y,2.073-y*1.824/2.872,.701,.065,.09)
  }
  block(ladder,0,2.041,.787,.568)
  hands(f).put('saw',4.982,top+.001,.053,-.194)
  const rng=random(261)
  for(let i=0;i<134;i++){
    const x=rng()*4.83-2.41,n=(.66+rng()*.603)*(i%2?1:-1)
    w.trim.get('chips').tri(i%3?0xb99365:0xc2a674,p(x,.014,n),p(x+.052,.033,n+.072),p(x+.197,.015,n+.019))
  }

  const root=localGroup(w.trim.group,f)
  const high=workman(root,3,2,-.478,top,0,PI/2)
  const low=workman(root,3,0,.485,0,0,-PI/2)
  const saw=blade(root)
  const point=f.point(0,0)
  return (time:number,dt:number,d:number)=>{
    const phase=time*4.273+.277*sin(time*1.881)
    const stroke=sin(phase)
    const grip=1.361+.309*stroke
    saw.position.y=grip
    high(time,d,.818+.078*stroke,.289-.162*stroke,grip,.478)
    low(time+3.01,d,.819+.076*stroke,.174-.124*stroke,grip,.485)
    if(d<15&&(phase+PI*.5)%(2*PI)<Math.min(.284,dt*4.273))
      tradeCue(time,point,'mooring',.092,1.438+.115*stroke,13)
  }
}

// Carpenters square the next trunk on a low rest beside the stocks.
function hewing(w:YardWork,f:Frame){
  const {man,set,put}=hands(f)
  for(const x of [-3.883,3.883])truss(w,f,x,1.7,.512)
  tree(w.body.wood,tar,f,-5.789,5.422,0,.817,.332)
  block(f,0,0,11.548,1.574)
  w.body.wood.box(0xb2875a,f,-3.028,1.116,0,5.146,.107,.342)
  put('axe',-1.071,1.168,.064,.713)
  man(-1.073,1.058,-1.364,.217,3)
  set('stand',-4.566,1.461)
  set('case',-5.188,1.477)
  set('pail',-5.804,1.205)
  man(-2.436,-1.081,-2.419,0,5,'watch')
}

export function plankYard(w:YardWork){
  const f=pit,g=(x:number,n:number,a=0)=>at(f,x,n,a)
  const {man,set,carry}=hands(f)
  const run=sawyers(w)
  hewing(w,g(-10.116,7.227))
  boards(w,g(-19.813,22.07,.041),18.74,2.546,8)
  boards(w,g(-16.227,18.947,.029),12.78,1.907,6)
  boards(w,g(-16.176,2.142),11.099,2.423,4)
  boards(w,g(23.01,-8.163,.044),12.311,2.516,7)
  boards(w,g(25.681,-12.339),14.347,2.816,6)
  hewing(w,g(23.627,6.071,.019))
  benchTools(w,g(10.941,19.683),4)
  benchTools(w,g(-22.962,-7.327,.13),1)
  set('case',9.984,10.691)
  set('waterPail',9.364,10.892)
  set('cask',16.503,12.493)
  set('ladder',16.838,20.244,PI)
  set('sack',18.262,20.116)
  barrow(f.point(5.213,4.364),yaw(f)-.082,'cargo')
  marketCart(f.point(-24.571,4.475),yaw(f)-2.941,3,'bundles')
  man(2.927,5.364,4.43,8.514,3,'watch')
  man(1.698,5.453,3.217,5.436,5,'talk')
  man(6.483,11.518,4.932,8.376,4,'watch')
  man(-24.44,6.527,-21.882,4.475,3)
  carry([[-5.306,-.523],[2.978,1.731],[12.288,2.461],[16.558,7.241],[13.187,12.827],
    [1.764,12.471],[-9.596,11.563],[-18.689,7.404],[-19.991,4.364],[-16.1,4.247],[-9.082,4.482]],
    [3,5,4,3,1,3],.991,[0,3])
  carry([[19.534,1.619],[31.26,-1.663],[34.301,-11.745],[35.692,-17.563],[31.972,-20.873],
    [22.147,-19.576],[12.837,-13.513],[15.832,-6.455],[15.628,1.256]], [4,3,5],1.145,[0,2])
  return run
}
