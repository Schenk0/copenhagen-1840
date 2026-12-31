import {InstancedMesh,Matrix4,Mesh,Vector3} from 'three'
import anchorKit from '../../assets/anker77/anker.glb'
import {promenade} from '../company'
import {playing,read} from '../delivery'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress,loadModel} from '../models'
import {rod} from '../moulding'
import {at,bank} from '../orlog/site'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {wares} from '../ware'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {splicing} from './loft'

const pitch=0x392d25,tar=0x2d2722,oak=0x805536,fir=0xb3814c,rope=0x997552,iron=0x423930
const rig=at(bank,362.41,34.41,.138)
const mast=at(bank,355.17,44.36,-.219)
const teaching=at(bank,329.316,52.897,.182)
const bench=.926

function footprint(f:Frame,x:number,n:number,w:number,d:number){
  prop(rectangle(f,x,n,w,d))
  groundContact(f.point(x,n),Math.atan2(f.dz,f.dx),w,d)
}

// Cross sleepers carry the shank high enough for the projecting palm to
// clear the cobbles. Keep the two rows apart at the bridge and school.
function fleet({body,trim}:YardWork){
  const anchors:Matrix4[]=[]
  for(const [x,n,k] of [[288,32.4,.91],[293.52,32.53,.85],[299.64,32.48,1.07],
    [305.86,32.26,1],[310.29,31.28,.721],[351.19,32.67,1.21],[370.34,32.81,1.183],
    [388.49,31.36,.812],[393.46,31.724,.981],[399.53,31.263,1.099],[403.974,31.47,.74]]){
    const f=at(bank,x,n,Math.sin(x)*.064)
    const forward=new Vector3(f.dx,0,f.dz)
    const side=new Vector3(f.dz,0,-f.dx)
    const mount=new Matrix4().makeBasis(side,forward,new Vector3(0,-1,0))
    anchors.push(mount.scale(new Vector3(k,k,k)).setPosition(...f.pos(-2.307*k,.493*k,0)))
    for(const s of sides)body.wood.box(pitch,f,0,.104*k,s*.578*k,4.561*k,.213*k,.24*k)
    for(const [u,z,d] of [[-2.125,.282,2.38],[1.319,.293,1.776]]){
      body.wood.box(oak,f,u*k,z*k,0,.335*k,(2*z-.419)*k,d*k)
      for(const s of sides)trim.wood.box(fir,f,u*k,(2*z-.145)*k,s*.184*k,.23*k,.149*k,.101*k)
    }
    footprint(f,0,0,4.614*k,1.74*k)
    prop(rectangle(f,-1.23*k,0,1.48*k,3.124*k))
  }
  // Decoded only after play begins like the fittings of Christian VIII.
  playing.then(()=>read(anchorKit,'low')).then(bytes=>loadModel(bytes)).then(kit=>{
    const surface=wares()
    function place(name:string,poses:Matrix4[]){
      const model=kit.getObjectByName(name)
      if(!(model instanceof Mesh))throw new Error('Missing ironwork '+name)
      const mesh=new InstancedMesh(model.geometry,surface,poses.length)
      mesh.name='Ankerøen · '+name
      mesh.castShadow=mesh.receiveShadow=true
      poses.forEach((m,i)=>mesh.setMatrixAt(i,m))
      trim.group.add(mesh)
    }
    place('anker',anchors)
    place('skolefregat',[new Matrix4().makeRotationY(-Math.atan2(teaching.dz,teaching.dx))
      .setPosition(...teaching.pos(0,bench,0))])
    place('stokanker',[new Matrix4().makeRotationY(.573-Math.atan2(rig.dz,rig.dx))
      .setPosition(...rig.pos(0,.394,0))])
  }).catch(error=>console.warn('Could not load the fleet anchors',error))
}

// Portable sheers. The upper block hangs from the crossed heads, and the
// fall leads down the right leg to a windlass mounted on the same sledge.
function sheers({body,trim}:YardWork){
  const f=rig,p=f.pos,put=dress(f)
  for(const s of sides){
    body.wood.box(pitch,f,s*3.13,.14,0,.472,.292,3.821)
    body.wood.box(oak,f,s*3.13,.363,.203,.56,.201,.982)
    rod(body.wood,oak,p(s*3.13,.369,s*.198),p(-s*.34,8.846,s*.191),.209,10)
    for(const n of sides){
      beam(trim.wood,fir,p(s*3.13,.197,n*1.644),p(s*2.489,1.936,s*.2),.132,.144)
      const x=-s*1.162
      body.wood.post(pitch,f.point(x,n*4.683),-.12,1.084,.159,.158,8)
      for(const a of [-.061,.061])rod(body.wood,tar,p(x,.693+a,n*4.683),p(.066,s*.316+8.078,a),.031)
      for(let j=0;j<4;j++)trim.wood.post(rope,f.point(x,n*4.683),.53+j*.065,.588+j*.065,.191,.191,8)
      footprint(f,x,n*4.351,.542,.979)
    }
    for(const y of [.283,.541,.603,.664,.726]){
      const x=s*(3.13-(y-.369)*.409)
      trim.iron.box(iron,f,x,y,s*.198,.47,.055,.471)
    }
    footprint(f,s*3.13,0,.533,3.799)
  }
  for(let j=0;j<6;j++){
    const y=7.779+j*.073
    ring(trim.wood,j%2?rope:0xb49565,f,0,y,0,.489,.048,Math.PI/2,10)
  }
  for(const y of [5.524,7.144]){
    body.wood.box(fir,f,0,y,0,.468,.553,.316)
    for(const s of sides){
      trim.iron.box(pitch,f,.117*s,y,0,.048,.604,.353)
      trim.wood.box(oak,f,.238*s,y,0,.05,.488,.297)
    }
    rod(trim.iron,iron,p(-.294,y,0),p(.294,y,0),.052)
  }
  for(const s of sides){
    rod(body.wood,pitch,p(s*.16,7.259,0),p(0,7.967,0),.052)
    rod(body.iron,iron,p(s*.14,5.324,0),p(0,4.915,0),.051)
    for(const x of [-.17,0,.17])rod(body.wood,rope,p(x,5.55,s*.191),p(x,7.133,s*.191),.029)
  }
  ring(trim.iron,iron,f,0,4.972,0,.132,.034)
  const x=3.19,n=1.576
  for(const d of sides){
    body.wood.box(oak,f,x+d*.756,.581,n,.16,1.213,.327)
    body.wood.box(pitch,f,x+d*.756,.099,n,.257,.206,1.387)
    beam(trim.wood,oak,p(x+d*.756,.973,n),p(x+d*.756,.151,n+.598),.097,.12)
  }
  rod(body.wood,fir,p(x-1.11,1,n),p(x+1.11,1,n),.194,10)
  rod(trim.wood,rope,p(x-.51,1,n),p(x+.47,1,n),.233,12)
  rod(body.wood,rope,p(-.174,7.271,.211),p(x-.481,1,n+.23),.034)
  const end=at(f,x+1.071,n,Math.PI/2)
  ring(trim.iron,iron,end,0,1,0,.594,.042,0,18)
  for(let i=0;i<4;i++){
    const a=i*Math.PI/4+.316
    rod(trim.wood,oak,end.pos(-.73*Math.cos(a),1-.73*Math.sin(a),0),end.pos(.73*Math.cos(a),1+.73*Math.sin(a),0),.041)
  }
  footprint(f,x,n,2.168,1.468)
  footprint(f,0,0,3.246,.867)
  put('hawser',x-.61,.03,n+1.172,.475,.993)
  onDuty(f.point(x+1.558,n),f.point(x+1,n),4,'tend')
  onDuty(f.point(-1.449,1.163),f.point(-.54,.127),3,'stoop')
  onDuty(f.point(-2.146,2.363),f.point(-.334,1.208),5,'talk')
}

// Training gear north of the school. In 1840 there is still a practice
// mast with a sliding topmast, before the rig from the brig was installed.
function drill({body,trim}:YardWork){
  const f=mast,p=f.pos
  body.wood.post(fir,f.point(0,0),-.037,10.89,.286,.187,12)
  body.wood.post(fir,f.point(0,.269),8.43,15.28,.124,.068,10)
  for(const [y,r] of [[.031,.312],[.669,.31],[2.116,.291],[4.852,.259],[7.56,.228],[8.741,.223],[10.113,.216]]){
    body.iron.post(tar,f.point(0,0),y,y+.15,r,r,10)
  }
  for(const y of [8.637,10.849])body.wood.box(pitch,f,0,y,.145,.558,.239,.868)
  for(const s of sides){
    body.wood.box(oak,f,.377*s,.207,0,.253,.441,1.961)
    beam(body.wood,pitch,p(.377*s,.374,0),p(.229*s,1.451,0),.202,.193)
    const foot=s*3.754
    body.wood.box(pitch,f,foot,.141,0,.279,.303,2.183)
    footprint(f,foot,0,.436,2.231)
    for(const i of [-1,0,1]){
      const v=i*.885
      rod(body.wood,tar,p(foot,.189,v),p(s*.109,8.515,.206*i),.029)
      for(const y of [.378,.823])rod(trim.wood,oak,p(foot-.042*s,y,v-.11),p(foot-.042*s,y,v+.11),.089,8)
    }
    for(let i=0;i<18;i++){
      const y=1.054+i*.389,w=.911-y*.076
      const x=s*(3.754-(y-.189)*.438)
      rod(trim.wood,rope,p(x,y,-w),p(x,y+.018,w),.017,4)
    }
  }
  footprint(f,0,0,1.053,1.971)
  // Two suspended ropes, a climbing ladder and the sloped balance beam.
  const g=at(bank,352.246,53.263,-Math.PI/2)
  for(const x of [0,2.324,4.713]){
    body.wood.post(oak,g.point(x,0),-.064,5.468,.135,.117,8)
    for(const s of sides)beam(body.wood,pitch,g.pos(x,1.653,0),g.pos(x,.053,s*.898),.109,.147)
    footprint(g,x,0,.355,1.766)
  }
  rod(body.wood,fir,g.pos(-.359,5.187,0),g.pos(5.07,5.187,0),.144,8)
  for(const x of [1.124,3.509]){
    for(const d of sides)rod(trim.wood,rope,g.pos(x+.358*d,5.207,0),g.pos(x+.358*d,.527,.133),.026)
    body.wood.box(oak,g,x,.559,.133,.869,.092,.271)
    footprint(g,x,.133,.905,.297)
  }
  for(const s of sides){
    rod(body.wood,fir,g.pos(-1.938+.419*s,.065,-.562),g.pos(-.009+.348*s,4.968,-.186),.081)
  }
  for(let j=1;j<=13;j++){
    const t=j/14,x=-1.938+1.929*t,y=.065+4.903*t
    rod(trim.wood,oak,g.pos(x-.412,y,-.562+t*.376),g.pos(x+.412,y,-.562+t*.376),.032)
  }
  footprint(g,-1.536,-.502,1.448,.587)
  beam(body.wood,fir,g.pos(4.708,1.453,-.215),g.pos(4.721,.086,-4.91),.286,.249)
  footprint(g,4.714,-2.571,.299,4.71)
  const cloth=new MarketCloth(),[x,y,z]=p(0,15.263,.269)
  for(const s of [0,1]){
    const c=s?0xf0e3c9:0xad2726
    cloth.patch(18,2,3.529,{field:c,trim:c,braid:0},(u,v)=>{
      const t=(s+v)/2
      return {p:[x+3.529*u,y-.282*u-.569*t*(1-u)+.087*u*Math.sin(13*u),z-u+.173*u*Math.cos(13*u)],
        grain:[u,t*.18],slack:u*1.458,hem:.5}
    })
  }
  cloth.mesh(body.group)
  onDuty(f.point(-1,2.183),f.point(-2.493,2.462),2,'talk')
  onDuty(f.point(-2.296,2.772),f.point(-1,2.183),19,'watch')
}

// A former apprentice remembered frigate models and a rigging board.
// On this morning the lesson has been taken outside the schoolroom.
function seamanship(w:YardWork){
  const {body,trim}=w,f=teaching,p=f.pos
  for(const s of sides){
    const u=s*1.194
    for(const d of sides)beam(body.wood,oak,p(u,.009,d*.531),p(u,bench-.044,d*.28),.134,.132)
    body.wood.box(pitch,f,u,.268,0,.139,.127,1.076)
    body.wood.box(oak,f,u,bench-.119,0,.173,.151,.981)
    beam(trim.wood,fir,p(u,.24,0),p(.579*s,bench-.083,0),.109,.102)
  }
  body.wood.box(pitch,f,0,.319,0,2.697,.147,.162)
  body.wood.box(fir,f,0,bench-.049,0,3.396,.098,1.082)
  footprint(f,0,0,3.319,1.074)
  onDuty(f.point(-2.271,-.838),f.point(1.857,1.134),2,'talk')
  onDuty(f.point(1.944,.887),f.point(-.4,.01),19,'watch')
  onDuty(f.point(2.262,-.343),f.point(.249,.064),5,'watch')
  splicing(w,at(f,-4.246,2.172,Math.PI-.426),0)
  onDuty(f.point(-4.67,1.38),f.point(-3.172,.427),19,'watch')

  // Spare yards laid on trestles, with the old lashings still on.
  const g=at(bank,315.173,56.272,.077)
  for(const s of sides){
    const x=2.589*s
    body.wood.box(oak,g,x,.176,0,.253,.352,1.757)
    for(const n of sides)body.wood.box(pitch,g,x,.581,.734*n,.191,.769,.146)
  }
  for(const [x,y,n,len,r]of [[0,.539,-.41,9.779,.192],[.478,.487,.311,8.452,.138],
    [.114,.526,-.057,10.329,.162],[.686,.786,.209,7.143,.161],[-.747,.84,-.235,7.794,.166]]){
    const a=g.pos(x-len/2,y,n),b=g.pos(x+len/2,y,n+.027)
    rod(body.wood,len>8?fir:0x9a6b45,a,b,r,10)
    for(const d of sides){
      const u=x+d*len*.413
      rod(trim.wood,tar,g.pos(u,y,n+.009),g.pos(u+.142,y,n+.011),r+.019,8)
    }
  }
  footprint(g,0,0,10.481,1.488)
}

// The excavation records pine uprights and raking storm posts at
// about 3.3 m. These cap heights are an estimate above the waterline.
function wharf({body,trim}:YardWork){
  const rng=random(3427)
  const f=at(bank,282.941,29.415,.00922)
  for(const [a,b] of [[.68,93.092],[101.327,123.313]]){
    const w=b-a,bays=Math.round(w/3.3),step=w/bays
    for(const y of [-1.019,-.621,-.223])body.wood.box(y<-.6?pitch:oak,f,(a+b)/2,y,-.149,w,.386,.308)
    body.wood.box(0x916d4e,f,(a+b)/2,.057,.003,w,.165,.33)
    body.wood.box(0x67452e,f,(a+b)/2,-.141,-.391,w,.206,.196)
    for(let j=0;j<=bays;j++){
      const x=a+j*step,h=rng()<.36?.513:.174
      body.wood.box(0x60432f,f,x,h/2-.764,-.434,.261,h+1.528,.253)
      beam(body.wood,pitch,f.pos(x,-1.687,-1.037),f.pos(x,.081,-.566),.263,.253,0)
      trim.iron.box(iron,f,x,h-.115,-.434,.281,.079,.273)
      if(j===bays)continue
      for(let k=1;k<5;k++)trim.wood.box(0x79563b,f,x+k*step/5,-.731,-.386,.178,1.027,.157)
    }
  }
}

export function anchorIsland(w:YardWork){
  wharf(w)
  fleet(w)
  sheers(w)
  drill(w)
  seamanship(w)
  const q=bank.point
  promenade([q(343,49),q(350,49),q(357,49.48),q(363,47),q(368,41.23),q(376,40.5),q(387,38.2),
    q(394,40.5),q(392,45),q(380,49.62),q(368,54.64),q(360,58.74),q(354,61.66),q(347.12,59.9),q(341,53.42)],
    103,[{at:4.29,clothes:[4]},{at:33.564,clothes:[3,19],greets:true},{at:61.83,clothes:[5]}])
}
