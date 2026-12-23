import {barrow} from '../../carts'
import {type Frame} from '../../geometry'
import {MarketCloth} from '../../marketCloth'
import {arch,archFace,bead,sides,wall} from '../../mason'
import {dress} from '../../models'
import {raised,rod} from '../../moulding'
import {dormer,pitched} from '../../pitched'
import {stand} from '../../placement'
import {beam,ring} from '../../timbers'
import {groundContact} from '../../traffic'
import {crown} from '../../trinity/relief'
import type {YardWork} from '../../wing'
import {cream,iron,lime,sandstone} from '../stonework'
import {ash,clay,elevation,gabled,onDuty,pine,rows,soot,stacks,tar,teal,type Bay} from './exterior'
import {endShop,furnaces,lodging,mintChimney,mintOffice,mintYard,presses,scale} from './mintPlan'
import {face,type House} from './plan'

const buff=0xccae7f,rose=0xb4835c, lead=0x5b584a

// Borrow the distribution of lowered linen shades from the photograph.
// Thin brass stays hold the corners, leaving the last finger-width free.
function blind({body,trim}:YardWork,linen:MarketCloth,f:Frame,{x,y,w,h}:Bay,drop:number){
  const high=y+h+.076,span=w+.169,fall=Math.hypot(drop,.551)
  const p=f.pos
  for(const s of sides){
    const u=x+s*(span*.5-.026)
    rod(trim.iron,lead,p(u,high-drop-.272,.031),p(u,high-drop,.6),.013)
    trim.iron.box(iron,f,u,high-drop-.272,.013,.043,.168,.084)
  }
  rod(body.wood,tar,p(x-span*.5,high,.067),p(x+span*.5,high,.067),.046,8)
  rod(trim.wood,pine,p(x-span*.5,high-drop,.594),p(x+span*.5,high-drop,.594),.024)
  linen.patch(16,6,span,{field:0xf5edcf,trim:0xc2ac7e,braid:0},(u,v)=>{
    const sag=u*(1-u)*Math.sin(v*Math.PI)
    const hem=Math.max(0,v-.873)
    const t=Math.min(1,v/.873)
    const h=high-drop*t-.222*sag-hem*(.665-.079*Math.cos(u*37))
    return {p:p(x+(u-.5)*span,h,.056+.541*t-.126*sag),
      slack:hem*2.7+.168*sag,grain:[u*span,fall*v],hem:Math.min(v,1-v)*fall}
  })
}

function doorway({body,trim}:YardWork,f:Frame,{x,y,w,h,rise=0}:Bay){
  const spring=y+h-rise,at=archFace(f,x,spring,w*.5,rise)
  for(const s of sides){
    const u=x+(w*.5+.186)*s
    for(let i=0;i<6;i++)raised(body.stone,sandstone,f,u,spring*(i+.5)/6,-.035,
      i===0?.478:.376,spring/6-.009,.318,.031)
    raised(body.stone,cream,f,u,spring,.001,.469,.163,.343,.023)
    const v=x+s*(w*.5+.318)
    trim.stone.post(0x736658,f.point(v,.544),-.06,.692,.181,.121)
    trim.iron.post(lead,f.point(v,.544),.641,.71,.143,.127)
  }
  arch(body.stone,sandstone,at,0,.331,-.049,.317,13)
  bead(trim.stone,cream,at,.283,.226,.069)
  crown(trim,f,x,y+h+.348,.341,.855,true)
  for(const s of sides)ring(trim.iron,0xa08c63,f,x+s*.23,1.161,-.059,.087,.017)
}

function office(work:YardWork){
  const {body}=work
  const linen=new MarketCloth(),h=mintOffice
  const height=10.724
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i),n=i%2?4:8
    let lights=rows(w,n,[[1.011,1.918],[4.673,2.104],[8.156,1.829]],1.342)
    if(i===0){
      const door:Bay={x:w*.875,y:.083,w:3.245,h:3.213,rise:.662,type:'door',tone:0x39463b}
      for(const [j,drop] of [[2,.67],[3,.615],[6+n,1.279],[5+n,.536],[5+2*n,.672],[6+2*n,1.539],[7+2*n,1.762]]){
        blind(work,linen,f,lights[j],drop)
      }
      lights.splice(6,2,door)
      doorway(work,f,door)
    }
    if(i===2){
      lights[5]={...lights[5],type:'door',y:.336,h:2.791,tone:teal}
      lights=lights.filter(v=>v.x>presses.depth+1.692)
    }
    elevation(work,f,w,{paint:buff,eave:height,base:i===0?.076:.413,sash:0xd9ccb1,drain:true},lights)
    for(const v of lights){
      if(v.type)continue
      work.trim.stone.box(0xc3aa89,f,v.x,v.y+v.h+.103,.019,v.w+.244,.192,.076)
    }
    if(i%2)continue
    for(const y of [3.77,7.53]){
      for(let j=1;j<n;j+=2){
        if(!i&&j===7&&y<4)continue
        const u=j*w/n
        work.trim.iron.box(iron,f,u,y,.044,.052,.551,.076)
        work.trim.iron.box(iron,f,u,y,.075,.168,.081,.075)
      }
    }
  }
  gabled(work,h,height,4.524,0x964e38,buff)
  stacks(work,h,height+4.524,[.232,.677],buff)
  for(const i of [1,3]){
    const {w,f}=face(h,i)
    for(const x of [w*.371,w*.629])body.wood.box(teal,f,x,height+1.168,.021,.767,1.227,.067)
  }
  linen.mesh(body.group)
}

function quarters(work:YardWork){
  const h=lodging,high=6.384,rise=3.588
  for(let i=0;i<4;i++){
    const {w,f}=face(h,i)
    const n=i%2?2:11
    const lights=rows(w,n,[[.922,1.763],[3.937,1.827]],1.197)
    if(i===1)lights.splice(0,lights.length,{x:w*.232,y:3.782,w:.91,h:1.319,type:'hatch',tone:tar})
    if(!i||i===2){
      const d=!i?3:7
      lights[d]={x:lights[d].x,y:.152,w:1.344,h:2.535,type:'door',tone:teal}
      for(let j=0;j<n;j++){
        if(j===d)continue
        const {x,y,w,h}=lights[j]
        for(let a=-2;a<=2;a++)work.trim.iron.box(iron,f,x+a*.182,y+h*.5,-.029,.023,h,.039)
      }
      for(const j of [2,4,6,8])dormer(work.body,f,lights[j].x,high,-.445,j,true,clay)
      if(!i)work.trim.drain(f,w,lights[d].x,285)
    }
    elevation(work,f,w,{paint:0xc5ac86,eave:high,base:.276,cap:ash,sash:0xd8cbae,drain:i%2===0},lights)
  }
  const flue=pitched(work.body,h.p,high,rise,clay,.453)
  flue(.117)
  flue(.48)
  flue(.887)
}

function workshops(work:YardWork){
  const {body,trim}=work
  // The long workshop looks across the water. Keep the low service
  // windows barred and let the high rooms catch the first direct light.
  function range(h:House,height:number,rise:number,bays:number,paint:number,top:number,upper:boolean){
    for(let i=0;i<4;i++){
      const {f,w}=face(h,i)
      if(i%2&&h!==endShop)continue
      const n=i%2?3:bays
      const lights=rows(w,n,upper?[[1.084,1.914],[4.417,2.059]]:[[1.525,2.973]],upper?1.279:1.681)
      if(h===endShop&&!i||h!==endShop&&i===2){
        const d=h===endShop?2:Math.floor(n*.683)
        lights[d]={x:lights[d].x,y:.161,w:2.331,h:2.978,type:'hatch',tone:teal}
        if(h===endShop&&!i)lights.splice(4)
      }
      for(const [j,v] of lights.entries()){
        if(!v.type){
          v.type='store'
          if(!upper)v.rise=.343
          if(j<n&&(j===2||j===n-2)&&upper){v.type='hatch';v.tone=teal}
        }
        if(v.type!=='store'||j>=n)continue
        for(let a=-2;a<=2;a++)trim.iron.box(iron,f,v.x+a*.197,v.y+v.h*.5,-.036,.022,v.h-(v.rise??0),.035)
        trim.iron.box(iron,f,v.x,v.y+v.h*.437,-.023,v.w,.047,.046)
        if(v.rise)arch(body.stone,rose,archFace(f,v.x,v.y+v.h-v.rise,v.w*.5,v.rise),0,.193,-.014,.136,9)
      }
      elevation(work,f,w,{paint,eave:height,base:.631,sash:0x938569,cap:ash,drain:true},lights)
      if(upper)body.stone.box(lime,f,w*.5,3.717,.033,w,.139,.166)
      if(h!==furnaces||i%2)continue
      for(let j=0;j<=n;j+=2){
        body.get('straw').box(0x936748,f,j*w/n,height*.488,.051,.451,height,.139)
      }
    }
    if(h===furnaces)pitched(body,h.p,height,rise,top,.334)
    else gabled(work,h,height,rise,top,paint)
  }
  range(presses,7.431,3.859,8,0xd4b487,0xa2492f,true)
  range(furnaces,5.699,3.69,12,0xb78766,0x854431,false)
  range(endShop,6.835,3.09,7,0xb8a689,0xad5a39,true)
  stacks(work,endShop,9.925,[.306,.562])
  stacks(work,furnaces,9.389,[.142,.373,.419,.724,.803],0x83573c)
  const f=presses.f,{x,n,y}=mintChimney
  body.get('red').box(0x9a6f52,f,x,13.053,n,1.454,y-7.643,1.454)
  for(const h of [11.662,15.781,y-.376])body.stone.box(ash,f,x,h,n,1.636,.187,1.636)
  body.get('red').box(0x644231,f,x,y-.144,n,1.677,.268,1.677)
  body.iron.box(soot,f,x,y,n,1.273,.073,1.273)
  // Close the party walls above the different eave heights.
  const side=face(presses,1)
  wall(body.get('render'),0xd4b487,side.f,0,side.w,-.07,7.431)
  const end=face(furnaces,1)
  wall(body.get('render'),0xb78766,end.f,0,end.w,-.07,5.699)
}

function court(work:YardWork){
  // The open timber frame in the photograph straddles the gutter.
  const {body,trim}=work,f=scale
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),2.73,3.74,.575)
  for(const s of sides){
    body.wood.box(tar,f,s*.983,.143,0,.263,.245,3.421)
    body.wood.box(soot,f,s*.962,2.194,0,.172,.192,3.122)
    for(const t of sides){
      const u=s*.96,n=t*1.442
      beam(body.wood,tar,f.pos(u,.177,n),f.pos(u*.876,2.173,n),.192,.183)
      beam(trim.wood,pine,f.pos(u*.91,1.381,n),f.pos(u*.88,2.121,n*.599),.117,.089)
      trim.iron.box(iron,f,u*.895,2.037,n,.224,.098,.212)
    }
    body.wood.box(pine,f,0,2.241,s*1.443,2.386,.173,.221)
    body.wood.box(tar,f,0,.195,s*1.443,2.173,.245,.242)
  }
  for(let i=0;i<9;i++)trim.wood.box(soot,f,0,.223,i*.286-1.144,1.866,.093,.276)
  const g=mintYard.point
  barrow(g(10.47,11.029),Math.atan2(-mintYard.dx,mintYard.dz)-.049,'cargo')
  const prop=stand(mintYard),at=dress(mintYard)
  prop('case',20.62,10.107,.11)
  at('case',20.657,.344,10.048,-.106)
  prop('cask',20.495,10.858,.165)
  prop('pail',20.648,19.534,.211)
  onDuty(g(19.126,2.19),g(17.923,2.637),5,'talk')
  onDuty(g(17.917,2.576),g(19.163,2.19),2,'watch')
  onDuty(g(11.735,11.016),g(10.466,11.021),3,'stoop')
  onDuty(g(21.842,26.111),g(19.283,21.523),11,'wait')
  prop('deals',4.774,-63.351,.15)
  prop('cask',11.723,-53.113,.23,1.017)
  prop('cask',11.877,-54.029,1.211,.93)
  prop('cask',10.926,-53.657,.344,.97)
  prop('roundwood',6.435,-69.633,.33)
  prop('lumber',4.068,-38.812,-.064)
  prop('deals',3.711,-43.857,.061)
  onDuty(g(9.813,-53.779),g(11.423,-53.53),3,'watch')
  onDuty(g(10.427,-55.132),g(9.763,-53.398),8,'talk')
  onDuty(g(10.739,-18.677),g(13.852,-18.191),3,'wait')
}

export function mint(work:YardWork){
  office(work)
  quarters(work)
  workshops(work)
  court(work)
}
