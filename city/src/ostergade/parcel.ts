import {along,dist} from '../geometry'
import {cornice,sash,shutters,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,oak} from '../nyhavn/lodging/joinery'
import {port} from '../oesterbroegade/portal'
import {pierced} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import {front,type Exterior,type YardWork} from '../wing'
import {carriage,gate,housePlan,lane,side,span,storePlan,street,width,yard} from './plan'

export const green=0x33564f,stone=0xa79a83,iron=0x423e37,oxblood=0x7d3b31
const rose=0xd6a082,slate=0x584e45,high=10.981
const rows:[number,number][]=[[1.231,3.346],[4.991,7.049],[8.279,10.245]]

// A broken run of covers over the gutter in the archway. Albech ended
// his 1841 account with a plea that this particular plank be made safe.
function gutter({body,trim}:YardWork){
  const u=gate.x-.716,run=gate.depth-.178
  body.stone.box(0x5c5140,street,u,.041,-run*.5-.088,.342,.038,run)
  for(const s of sides)body.stone.box(0x95816c,street,u+s*.186,.051,-run*.5-.088,.071,.053,run)
  for(let i=0;i<5;i++){
    const a=street.point(u,.006-i*run/5),b=street.point(u+(i===2?.083:.001),-(i+1)*run/5)
    const f=along(a,b),w=dist(a,b)-(i===1?.168:.058)
    body.wood.box(i===2?0x725743:0x594638,f,w*.5,.082,0,w,.054,.343)
    for(const x of [.072,w-.086])for(const s of sides)
      trim.iron.post(iron,f.point(x,s*.121),.108,.114,.016,.016,5)
  }
}

function entrance(work:YardWork,hole:ReturnType<typeof port>['near']){
  const {body,trim}=work,plaster=body.get('render')
  const lower=[],upper=[]
  for(let i=0;i<5;i++){
    const x=(i+.5)*width/5
    if(i>1)lower.push({x,w:1.425,y:1.135,h:2.115})
    upper.push({x,w:1.351,y:4.937,h:2.188},{x,w:1.344,y:8.289,h:1.892})
  }
  pierced(plaster,street,width,0xe0caa9,4.267,[hole,...lower])
  pierced(plaster,street,width,rose,high,upper,4.267)
  for(const [i,o] of [...lower,...upper].entries()){
    const low=o.y<4
    sash(body,trim,street,{...o,width:o.w,id:321+i,frame:low?green:chalk,room:low?i:-1,trim:o.y>7?undefined:chalk})
    if(low){
      shutters(trim,street,o.x,o.y,o.w,o.h,green)
      body.wood.box(0x393126,street,o.x,.519,.03,1.407,.506,.063)
      for(let j=-4;j<=4;j++)trim.iron.box(iron,street,o.x+j*.147,.513,.083,.026,.477,.047)
      for(const s of sides)body.stone.box(stone,street,o.x,.518+s*.266,.067,1.513,.071,.171)
    }else if(o.y<7){
      raised(trim.stone,0xd1a384,street,o.x,7.518,.005,o.w+.066,.297,.068,.022)
      for(const s of sides)trim.stone.box(chalk,street,o.x+s*.656,7.523,.083,.084,.269,.082)
    }
  }
  const edge=hole.x+hole.w*.5
  for(const [l,r] of [[0,hole.x-hole.w*.5],[edge,width]]){
    body.stone.box(stone,street,(l+r)*.5,.086,.041,r-l,.223,.181)
    for(let i=0;i<8;i++){
      const y=.282+.478*i
      for(const [a,b] of y>1&&y<3.36&&l>0?
        [[edge,5.345],[6.953,7.797],[9.406,10.261],[11.855,width]]:[[l,r]])
        trim.stone.box(0xcbb998,street,(a+b)*.5,y,.012,b-a,.031,.047)
    }
  }
  for(const y of [4.364,7.807])course(body.stone,chalk,street,0,width,y,
    [[-.123,-.01],[-.121,.119],[-.081,.127],[-.032,.188],[-.014,.242],[.052,.242],[.065,-.01]])
  cornice(body,street,width,high,chalk,true)
  const x=hole.x
  // A sealed letter above the carriage entrance.
  const y=4.582
  body.wood.box(0x58432b,street,x,y,.151,.992,.493,.218)
  raised(trim.wood,0xffe7b5,street,x,y,.26,.938,.449,.057,.024)
  for(const s of sides)for(const h of [-.201,.203])
    rod(trim.iron,brass,street.pos(x+s*.437,y+h,.32),street.pos(x,y-.031,.321),.011,6)
  rod(body.wood,0x923120,street.pos(x,y-.031,.319),street.pos(x,y-.031,.379),.09,14)
  rod(trim.iron,brass,street.pos(x,y-.031,.379),street.pos(x,y-.031,.391),.044,10)
}

function townHouse(work:YardWork){
  const {body}=work,[a,b,c,d]=housePlan
  const cut=port(street,c,d,gate)
  cut.vault(work,green)
  entrance(work,cut.near)
  gutter(work)
  const returnWall:Exterior={family:'render',colour:rose,bays:3,rows,wood:green,shutter:[1],sash:chalk}
  front(work,along(d,a),dist(d,a),high,returnWall,379)
  front(work,along(b,c),dist(b,c),high,{...returnWall,bays:4,colour:0xbba68b},455)
  front(work,cut.rear,cut.len,high,{...returnWall,bays:5,colour:0xc2a875,shutter:[]},491,
    {...cut.far,top:gate.h})
  const stack=pitched(body,housePlan,high,4.398,slate,.261)
  for(const q of [.077,.887])stack(q,0xb28e74,.901)
  for(const i of [1,2,3])dormer(body,street,(i+.5)*width/5,high,-.403,512+i,false,slate)
}

// Keep the old passage through the far end of this unusually long lot.
function backHouse(work:YardWork){
  const [a,b,c,d]=storePlan
  const cut=port(side,c,d,carriage)
  cut.vault(work,oxblood)
  const height=7.718
  const plain:Exterior={family:'render',colour:0xd3a666,bays:12,rows:[[1.119,3.194],[4.777,6.879]],sash:0xd6ceb9,wood:oxblood}
  front(work,side,dist(a,b),height,{...plain,door:[4,9]},598,{...cut.near,top:carriage.h})
  front(work,cut.rear,cut.len,height,{...plain,colour:0xc1ac88,door:[2,8]},655,{...cut.far,top:carriage.h})
  front(work,along(d,a),dist(d,a),height,{...plain,bays:5,closed:true},696)
  const face=along(b,c)
  front(work,face,dist(b,c),height,{...plain,bays:5,door:[1],colour:0xd1bb93},726)
  const {body,trim}=work
  for(const x of [.191,2.4,4.8,7.171,9.525,11.741]){
    body.wood.box(oak,face,x,3.82,.029,.152,7.636,.078)
    if(x>6)continue
    for(const y of [3.633,7.232])beam(trim.wood,oak,face.pos(x,y-.661,.053),face.pos(x+.522,y,.053),.095,.075)
  }
  for(const y of [.113,3.697,7.253])body.wood.box(oak,face,5.95,y,.053,11.907,.165,.118)
  const stack=pitched(body,storePlan,height,4.498,0x91503e,.218)
  for(const h of [.091,.494,.913])stack(h,0x91674d,.769)
  for(const i of [1,4,7,10])dormer(body,side,(i+.5)*dist(a,b)/12,height,-.356,725+i,false,0x944831)
}

function courtWall({body,trim}:YardWork){
  const x=yard.near+span*.5
  body.get('straw').box(0xb19472,lane,x,1.112,.191,span,2.318,.382)
  for(let i=0;i<7;i++){
    const u=yard.near+(i+.5)*span/7
    body.get('straw').box(0xc0a37b,lane,u,1.152,.167,.446,2.471,.566)
    body.stone.box(0xb3a38b,lane,u,2.398,.172,.507,.123,.656)
  }
  for(const s of sides){
    const a=yard.near,b=yard.far
    body.roof.quad(0x9c5035,lane.pos(a,2.236,.191+s*.308),lane.pos(a,2.418,.191),
      lane.pos(b,2.418,.191),lane.pos(b,2.236,.191+s*.308),span/1.981,.182)
  }
  for(let i=0;i<66;i++){
    const u=yard.near+span*i/66
    rod(trim.wood,0x804533,lane.pos(u,2.404,.198),lane.pos(u+.276,2.404,.198),.066,6)
  }
}

export function parcel(work:YardWork){
  townHouse(work)
  backHouse(work)
  courtWall(work)
}
