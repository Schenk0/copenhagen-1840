import type {Group} from 'three'
import {barrow} from '../carts'
import {blades} from '../defence/sails'
import {postMill} from '../defence/post'
import {deck} from '../defence/topography'
import {plank} from '../defence/undermill'
import {marketCart} from '../farm'
import {along,dist,frame,type Frame} from '../geometry'
import {elevation,onDuty,rows,tar} from '../holmen/yard/exterior'
import {office} from '../holmen/yard/houses'
import {face} from '../holmen/yard/plan'
import {arch,archFace,shifted,sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {annex,cabin,granary,lucie,mill,picket,steam,steamStack,waterHouse} from './site'
import {handrails} from './walk'

const ash=0x8e8070,oak=0x715235,bronze=0x49453b,iron=0x332f2b,ivory=0xe6d6b7

// The centre of a millstone stays open for the grain. Cut the sweeping
// furrows in a ring around it while the stone lies face up on two baulks.
function millstone({body,trim}:YardWork,f:Frame,x:number,n:number,y:number){
  for(const s of sides)body.wood.box(oak,f,x+s*.409,y+.08,n,.191,.17,1.581)
  const a=y+.159,h=a+.251
  turnings(body.stone,0xbfae8a,f,x,n,[[a,.144],[a,.789],[a+.044,.809],[h-.019,.809],
    [h,.771],[h,.156],[h-.02,.141],[a,.144]],28)
  for(let i=0;i<16;i++){
    const u=i*Math.PI/8
    for(let j=0;j<4;j++){
      const r=.181+j*.152
      rod(trim.stone,0x897864,f.pos(x+r*Math.sin(u),h,n+r*Math.cos(u)),
        f.pos(x+.775*Math.sin(u+.319-j*.077),h,n+.775*Math.cos(u+.319-j*.077)),j?.005:.012,4)
    }
  }
  prop(rectangle(f,x,n,1.519,1.519))
}

// The pre-1861 mill is known from a detailed 1775 valuation. Four
// doors open into a sixteen-sided timber store around the cross tree.
function skirt(w:YardWork){
  const {body,trim}=w
  const base=deck+.089,eaves=base+1.846
  for(const [i,a] of granary.entries()){
    const b=granary[(i+1)%16],s=along(a,b),l=dist(a,b)
    body.stone.box(ash,s,l*.5,deck+.067,-.069,l+.08,.176,.261)
    body.wood.box(tar,s,l*.5,base+.934,-.066,l+.03,1.868,.153)
    if(i%4===2)plank(w,shifted(s,l*.5,.014),base+.038,1.049,1.648,0x76513a)
    else for(let j=0;j<7;j++){
      const c=[0x826348,0x7d6146,0x71573f][(j+2*i)%3]
      trim.wood.box(c,s,l*(j+.5)/7,base+.911,.017,l/7-.009,1.795,.069)
    }
    body.wood.box(oak,s,l*.5,eaves-.127,.048,l,.093,.132)
    const p=(j:number,r:number,h:number)=>mill.pos(r*Math.sin(j*Math.PI/8),h,r*Math.cos(j*Math.PI/8))
    const x=i-.5
    for(let j=0;j<5;j++){
      const y=eaves+.113*j,r=3.878-j*.596
      body.wood.quad(j%2?0x553f31:0x49392d,p(x,r,y),p(x+1,r,y),
        p(x+1,r-.631,y+.131),p(x,r-.631,y+.131),l,.821)
      beam(trim.wood,tar,p(x,r,y),p(x+1,r,y),.072,.053,0)
    }
    beam(trim.wood,tar,p(x,3.861,eaves),p(x,.882,eaves+.577),.064,.082)
  }
  body.wood.post(tar,[mill.x,mill.z],eaves+.489,eaves+.584,.988)
}

export function post(parent:Group){
  const w={body:new Work(),trim:new Work()}
  postMill(w,lucie,12)
  skirt(w)
  handrails(w,picket,0xb7af8e,true)
  const f=mill,put=dress(f)
  for(let i=0;i<5;i++){
    const x=-2.367-i*.542
    put('sack',x,deck,-7.76+.08*Math.sin(i),i*1.41,1.292)
    put('sack',x+.134,deck,-8.179,i*.372,1.165)
  }
  prop(rectangle(f,-3.33,-7.954,2.573,.86))
  put('case',-2.37,deck,-5.234,.076)
  put('broom',-1.383,deck,-5.44,-.524,1,-.027,-.267)
  put('bowl',-2.12,deck+.352,-5.29)
  onDuty(f.point(-3.218,-6.84),f.point(-3,-8.23),3,'stoop')
  onDuty(f.point(-2.218,-9.434),f.point(-1.833,-7.676),4,'haul')
  onDuty(f.point(-4.463,-9.831),f.point(-2.218,-9.434),2,'talk')
  millstone(w,cabin.f,2.551,2.306,deck)
  put('ladder',7.828,deck,-3.09,.383,.781,.092)
  const yard=dress(cabin.f)
  yard('cask',12.364,deck,1.103,.196)
  yard('waterPail',11.527,deck,.726,.611)
  yard('stool',10.463,deck,1.267,.64)
  onDuty(cabin.f.point(3.55,3.257),cabin.f.point(2.551,2.306),5,'tend')
  onDuty(cabin.f.point(4.127,2.529),cabin.f.point(3.55,3.257),19,'watch')
  onDuty(cabin.f.point(9.124,1.379),cabin.f.point(7.614,2.212),7,'greet')
  w.body.finish(parent,lucie.name,[f.x,f.z],1565)
  w.trim.finish(parent,'Lucie Mølle · gærde og sten',[f.x,f.z],164)

  const house={body:new Work(),trim:new Work()}
  office(house,cabin,{bays:7,paint:0xe6cb95,eave:3.492,rise:3.172,one:true,door:3,
    roof:0x8a4434,chimney:[.224,.723]})
  office(house,waterHouse,{bays:3,paint:0xc2aa7e,eave:3.071,rise:2.334,one:true,wood:true,
    door:1,roof:0x704234,chimney:[]})
  house.body.finish(parent,'Møllerbolig ved Lavendelstræde',cabin.p[0],547)
  house.trim.finish(parent,'Møllerbolig · træværk',cabin.p[0],123)
  for(const b of [house.body,house.trim]){
    b.group.position.y=deck
    b.group.updateMatrix()
  }
  return blades(parent,lucie,12)
}

function engineHouse(w:YardWork){
  const {body,trim}=w
  const cream=0xdfcfaf,pale=0xe9deca,grey=0x9a8b7a
  const high=13.671,eave=10.496
  for(const [h,main] of [[steam,true],[annex,false]] as const){
    const y=main?high:eave
    for(let i=0;i<4;i++){
      if(!main&&i===2)continue
      const {f,w:length}=face(h,i)
      const end=i%2!==0,bays=main?end?6:11:end?1:8
      const openings=main?rows(length,bays,[[1.132,2.133],[4.594,1.586],[7.914,1.417],[11.216,1.306]],1.453):
        rows(length,bays,[[.558,.851],[2.149,1.864],[5.014,1.771],[7.649,1.787]],1.188)
      for(const [j,l] of openings.entries()){
        if(!main&&j<bays){
          l.type='cellar'
          continue
        }
        if(main)l.type='store'
        if(main&&!end&&(j%bays===5||j===3)){
          const door=j===3
          l.type='hatch'
          l.tone=door?0x5c5140:0x63503b
          l.w=door?2.447:1.824
          l.y=j<bays?.09:l.y-.358
          l.h=j<bays?3.415:2.282
        }
        if(main&&j<bays){
          l.rise=l.w*.313
          if(i===0)arch(trim.stone,0x988b78,archFace(f,l.x,l.y+l.h-l.rise,l.w*.5,l.rise),0,.14,.012,.123,9)
        }
        if(!main&&j===bays+1&&!end){
          l.type='door';l.y=.264;l.h=2.851;l.tone=0x584938
        }
      }
      elevation(w,f,length,{eave:y,paint:main?cream:pale,base:main?.071:.221,
        cap:pale,sash:0x756b59,drain:!end},openings)
      const band=main?3.911:1.794
      pierced(body.get('render'),shifted(f,0,.012),length,grey,band,openings.slice(0,bays),0)
      body.stone.box(ash,f,length/2,band,.052,length,.129,.124)
      if(!main)continue
      for(const j of [1,2,3]){
        for(let k=1;k<bays;k+=2){
          const x=k*length/bays
          trim.iron.box(bronze,f,x,j*3.257+.363,.048,.053,.557,.071)
          trim.iron.box(bronze,f,x,j*3.257+.377,.041,.271,.067,.088)
        }
      }
    }
    const add=pitched(body,h.p,y,main?6.864:2.402,main?0x633f31:0x86503a,main?.252:.23)
    if(main)add(.233,0xceb797,.976)
  }

  // The long white store has a loading dormer and a much lower office
  // on the bridge end, as in the Royal Library's view from the town side.
  const f=steam.f,x=steam.w*5.5/11
  const peak=high+4.282,span=1.844
  body.get('render').box(cream,f,x,high+1.414,-2.445,span*2,3.254,5.531)
  const p=f.pos
  body.get('render').tri(pale,p(x-span,peak-1.25,.331),p(x,peak,.331),p(x+span,peak-1.25,.331))
  for(const s of sides){
    body.roof.quad(0x653c2e,p(x,peak+.116,.601),p(x+2*s,peak-1.257,.601),
      p(x+2*s,peak-1.257,-5.151),p(x,peak+.116,-5.151),1.16,2.822)
    beam(body.wood,ivory,p(x,peak+.094,.619),p(x+2*s,peak-1.292,.619),.153,.171)
  }
  plank(w,shifted(f,x,.331),high+.071,1.81,2.279,0x685340)
  beam(body.wood,tar,p(x,peak-1.568,.21),p(x,peak-1.568,2.675),.239,.243)
  beam(body.wood,tar,p(x,peak-.734,.464),p(x,peak-1.54,2.224),.149,.154)
  rod(trim.iron,iron,p(x-.107,peak-1.872,2.311),p(x+.107,peak-1.872,2.311),.204,12)
  rod(trim.wood,0x947651,p(x,peak-1.727,2.46),p(x,3.266,2.46),.029)
  rod(trim.wood,0x967447,p(x,peak-1.72,2.137),p(x,high+.251,.488),.029)
  ring(trim.iron,iron,f,x,3.231,2.457,.093,.019)
  dress(f)('sack',x,2.443,2.46,1.592,1.313)
  for(const s of sides)rod(trim.wood,oak,p(x+s*.258,2.59,2.462),p(x,3.251,2.462),.028,6)

  const [u,h,z]=steamStack
  const stack=frame([u,z],f.dx,f.dz)
  for(let i=0;i<16;i++){
    const t=2.069-i*.038
    body.get('red').box(i>13?0x935e48:0xb67756,stack,0,h-(15.5-i)*.746,0,t,.759,t)
    if(i>2&&i%3===0)body.iron.box(0x514539,stack,0,h-(15-i)*.746,0,t+.077,.111,t+.077)
  }
  for(const [a,d] of [[0,1.862],[.207,1.709],[.687,1.812],[.813,1.659]]){
    body.stone.box(a===0?0x685448:0xa17458,stack,0,h-a,0,d,.168,d)
  }
  body.iron.box(0x291e1a,stack,0,h+.089,0,1.331,.042,1.331)
}

export function steamMill(parent:Group){
  const w={body:new Work(),trim:new Work()}
  engineHouse(w)
  const f=steam.f,put=dress(f),set=stand(f)
  for(let i=0;i<7;i++){
    const x=5.81+i*.596
    set('sack',x,.784,.85*i,1.28)
    set('sack',x,1.275,.654*i,1.167)
    if(i<4)set('sack',x,1.692,.339*i,1.07)
  }
  millstone(w,f,14.243,2.103,.02)
  set('cask',16.65,1.272,.097,1.135)
  set('cask',17.591,1.218,.453,.984)
  set('case',.992,1.014,.327)
  put('balance',.984,.352,1.014,.371)
  put('ladder',18.826,.018,1.519,0,1,-.262)
  barrow(f.point(20.114,3.966),1.653,'empty')
  onDuty(f.point(8.264,1.836),f.point(8.794,.836),5,'stoop')
  onDuty(f.point(11.13,1.377),f.point(10.43,3.441),3,'haul')
  onDuty(f.point(16.672,3.838),f.point(18.14,2.436),24,'watch')
  onDuty(f.point(19.138,2.586),f.point(18.36,2.48),4,'tend')
  onDuty(f.point(1.727,2.723),f.point(.861,1.453),2,'watch')
  const wagon=marketCart(f.point(11.12,5.534),1.677,4,'bundles')
  onDuty(wagon.point(-.31,-1.481),wagon.point(0,0),4,'tend')
  onDuty(wagon.point(-1.576,-1.71),wagon.point(-.31,-1.481),7,'talk')
  w.body.finish(parent,'Langebroes Dampmølle',steam.p[0],1334)
  w.trim.finish(parent,'Langebro · lossested',steam.p[0],152)
}
