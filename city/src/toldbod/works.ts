import {resident} from '../crowd'
import type {Frame} from '../geometry'
import {iron} from '../holmen/stonework'
import {ash,clay,gabled,onDuty,tar} from '../holmen/yard/exterior'
import {hull,lines} from '../holmen/yard/hull'
import {rig} from '../holmen/yard/rig'
import {windlass} from '../holmen/yard/winch'
import {MarketCloth} from '../marketCloth'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam,Docks,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {columns,cranes,dock,scale,way} from './site'

const oak=0x705038,fir=0x966d41,hemp=0xa28559

export function buildingBerth(w:YardWork){
  const {body,trim}=w
  const boards=new Docks()
  const {f,bow,length,edge,shore,water,bed}=way
  const p=f.pos
  groundContact(f.point(18,0),Math.atan2(f.dz,f.dx),37,edge*2,.871)
  for(const s of sides){
    for(const n of [s*2.311,s*(edge-.391)])beam(boards.pine,tar,p(0,bed(0),n),p(shore,bed(shore),n),.297,.257)
    const n=(edge-.763)*s
    for(let i=0;i<10;i++){
      const u=3.651+i*3.481
      body.wood.box(tar,f,u,3.126,n,.224,6.192,.224)
      if(!i)continue
      body.wood.box(fir,f,u-1.74,4.809,n,3.478,.143,1.391)
      beam(boards.pine,oak,p(u-3.481,4.769,n),p(u,1.25,n),.172,.152)
      rod(trim.wood,tar,p(u-3.481,5.84,n),p(u,5.84,n),.032)
    }
    resident(f.point(s>0?22.39:14.03,n-.13*s),Math.atan2(-f.dz*s,f.dx*s),3,s>0?'watch':'stoop',4.881)
  }
  for(let u=0;u<shore;u+=1.237){
    body.wood.box(oak,f,u,bed(u),0,.446,.223,2*edge)
    for(const n of [-edge+.339,0,edge-.339])body.wood.box(tar,f,u,bed(u)*.5,n,.331,bed(u),.436)
  }
  for(let u=shore;u<water;u+=1.61)body.wood.box(tar,f,u,.05,0,.416,.121,5.048)
  const point=lines(way)
  for(let i=1;i<8;i++){
    const u=bow+length*i/8
    for(const s of sides)beam(boards.pine,oak,p(u,bed(u),s*(edge-.304)),point(i/8,.526,s),.221,.237)
  }
  hull(w,way,boards.pine)
  rig(w,way,boards.pine)
  windlass(w,f,0,bed(.69)+.118)
  boards.finish(body.group)
}

// Timber jib cranes turn on a built-up foot. Vary their slewing angles,
// including a purchase with a sling still above the edge of the wharf.
export function crane(w:YardWork,index:number){
  const {body,trim}=w
  const [x,y]=cranes[index]
  const f=at(dock,x,-y,[.79,-.415,1.29,.87,-.912][index])
  const p=f.pos
  groundContact(f.point(0,0),0,2.38,2.38)
  body.stone.post(0x887863,f.point(0,0),-.07,.295,1.243,1.183,10)
  body.wood.post(oak,f.point(0,0),.25,8.35,.392,.216,10)
  for(const h of [.65,2.297,5.288,7.99])body.iron.post(iron,f.point(0,0),h,h+.185,.438-.024*h)
  beam(body.wood,oak,p(0,3.7,.12),p(0,6.221,-5.736),.353,.429)
  beam(body.wood,fir,p(0,2.286,-.13),p(0,5.317,-3.747),.229,.317)
  for(const s of sides){
    rod(body.iron,iron,p(.131*s,8.092,0),p(.131*s,6.446,-5.342),.029)
    rod(body.wood,hemp,p(.262*s,6.328,-5.33),p(.262*s,3.321,-5.33),.033)
    rod(body.wood,hemp,p(.286*s,1.192,.565),p(.288*s,7.871,.173),.03)
    rod(body.wood,hemp,p(.288*s,7.871,.173),p(.263*s,6.328,-5.33),.03)
  }
  body.wood.box(tar,f,0,3.297,-5.33,.58,.612,.362)
  ring(trim.iron,iron,f,0,2.917,-5.33,.168,.044)
  windlass(w,f,.417,.218)
  stand(f)('hawser',-2.534,.214,.39)
  onDuty(f.point(1.93,.74),f.point(.4,.371),3,index%2?'watch':'tend')
}

// Krieger's customs house looked over a working place. Put the weighing
// equipment in a separate open shed and leave space to walk under the beam.
export function balance(work:YardWork){
  const {body,trim}=work
  const {f,w}=scale,p=f.pos
  for(const x of columns){
    for(const n of [0,-8]){
      body.stone.box(ash,f,x,.243,n,.542,.613,.542)
      body.wood.box(tar,f,x,2.302,n,.364,4.615,.364)
      beam(body.wood,oak,p(x,3.295,n),p(x,4.45,n===0?-1.229:-6.77),.219,.221)
    }
    body.wood.box(oak,f,x,4.41,-4,.279,.307,8.581)
  }
  for(const n of [0,-8])body.wood.box(tar,f,w*.5,4.457,n,w+.58,.327,.352)
  gabled(work,scale,4.633,2.297,clay,0xb68b5c)
  legend(body,f,w*.5,4.268,.294,3.517,.658,['VEJERBOD'])
  legend(body,at(f,w,-8,Math.PI),w*.5,4.268,.294,3.517,.658,['VEJERBOD'])
  const x=w*.5,h=3.357
  rod(body.iron,iron,p(x,h,-2.131),p(x,4.37,-2.131),.079)
  ring(body.iron,iron,f,x,3.429,-2.131,.217,.055)
  beam(body.wood,tar,p(x-2.87,h-.109,-2.13),p(x+2.87,h+.109,-2.13),.163,.218)
  for(const s of sides){
    const u=x+2.61*s,y=.566+.106*s
    for(const a of [-.61,.61]){
      for(const b of [-.61,.61])rod(trim.iron,iron,p(u,h+.106*s,-2.13),p(u+a,y,-2.13+b),.023)
      body.wood.box(oak,f,u+a,y-.119,-2.13,.124,.16,1.426)
    }
    for(let j=0;j<6;j++)body.wood.box(fir,f,u,y-.03,-2.13+.23*(j-2.5),1.49,.1,.221)
    if(s>0){
      dress(f)('cask',u,y+.021,-2.13)
      stand(f)('cask',u+.79,-1.19)
    }else{
      for(let j=0;j<3;j++){
        const d=u+(j-1)*.434
        turnings(body.iron,0x514839,f,d,-2.13,[[y,.19],[y+.306,.181],[y+.339,.089],[y+.461,.117]],10)
        ring(trim.iron,iron,f,d,y+.531,-2.13,.096,.027)
      }
    }
    onDuty(f.point(u+1.336*s,-2.11),f.point(u,-2.131),s>0?3:4,s>0?'stoop':'watch')
  }
}

export function ensign(work:YardWork,f:Frame){
  const cloth=new MarketCloth(),h=11.4
  work.body.wood.post(0xdac398,f.point(0,0),-.074,h,.153,.071)
  sphere(work.body.iron,0xd2a257,f,0,h,0,.162)
  for(const [a,b] of [[0,1.22],[1.22,1.61],[1.61,4.28]]){
    for(const [c,d] of [[0,1.22],[1.22,1.61],[1.61,2.83]]){
      const colour=a===1.22||c===1.22?0xeee3cc:0x9b2827
      cloth.patch(8,4,b-a,{field:colour,trim:colour,braid:0},(u,v)=>{
        const x=a+(b-a)*u,y=c+(d-c)*v
        return {p:f.pos(.058+x,h-.25-y-.078*x,.042+x*.091*Math.sin(x*2.417+y*.413)),
          grain:[x,y],slack:x*.206,hem:2.83-y}
      })
    }
  }
  cloth.mesh(work.body.group)
}
