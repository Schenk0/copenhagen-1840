import {resident} from '../../crowd'
import {frame,type Batch,random} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {stand} from '../../placement'
import {beam,Docks,ring} from '../../timbers'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {iron} from '../stonework'
import {rig} from './rig'
import {kettle} from './perimeter'
import {onDuty,pine,soot,tar} from './exterior'
import {hull,lines} from './hull'
import type {Slip} from './slips'
import {windlass} from './winch'

const hemp=0x9a784f

function ramp(work:YardWork,q:Slip,oak:Batch){
  const {f,edge,bow,bed,length,shore,water,reach}=q
  const p=f.pos,{body,trim}=work
  const rng=random(371)
  const top=(u:number,n:number)=>p(u,bed(u),n)
  groundContact(f.point(shore*.5,0),Math.atan2(f.dz,f.dx),shore,1.77*edge,.874)
  // The head is a raised platform. The timber grillage falls toward
  // the water, with a much narrower apron at the edge of the wharf.
  body.get('straw').box(0x88765d,f,.554,bed(2.4)*.5,0,3.319,bed(2.4),4.278)
  body.wood.box(0x6d5943,f,.522,bed(2.4)-.05,0,3.373,.154,4.291)
  windlass(work,frame(f.point(.487,0),-f.dz,f.dx),0,bed(2.4)-.108)
  rod(body.wood,hemp,p(.491,bed(2.4)+1.219,.263),p(bow-.121,bed(bow)+.681,.132),.032)
  for(const s of [-1,-.369,0,.369,1]){
    const n=s*(edge-.391)
    beam(oak,tar,p(2.144,.167,n),p(shore,.133,n),.232,.244,.011)
    beam(oak,soot,p(2.144,bed(2.144)-.277,n),p(shore,bed(shore)-.277,n),.331,.289,.011)
  }
  for(let i=0;i<5;i++){
    const n=reach-2.715+i*1.345
    beam(oak,tar,p(shore-.115,bed(shore)-.146,n),p(water+.387,.0211,n),.271,.217)
    beam(oak,soot,p(water-.14,.091,n),p(water+5.367,-1.47,n),.244,.312)
  }
  for(const s of sides){
    const x=edge*s
    beam(oak,pine,top(2.322,s*1.692),top(shore,s*1.692),.329,.291)
    beam(oak,0x76513a,top(2.322,s*2.568),top(shore,s*2.568),.269,.217)
    for(let i=3;i<shore-2;i+=3.427){
      beam(trim.wood,0x594938,p(i,bed(i)-.307,x-s*.387),p(i+3.377,.129,x-s*.387),.171,.158)
    }
  }
  const planks=Math.ceil((shore-2.322)/.721)
  for(let i=0;i<=planks;i++){
    const u=2.32+(shore-2.322)*i/planks
    const c=[0x554331,0x6d523a,0x5e4936,0x755941][Math.floor(rng()*4)]
    const h=bed(u)
    body.wood.box(c,f,u,h-.114,0,.364,.229,2*edge-.157*rng())
    if(i%3===0)for(const s of sides){
      const n=s*(edge-.412)
      body.wood.box(tar,f,u,(h-.172)*.5,n,.331,h-.138,.369)
      body.wood.box(soot,f,u,(h-.172)*.5,s*2.37,.352,h-.138,.353)
      trim.iron.box(iron,f,u,h+.004,n,.072,.036,.082)
    }
    if(u>=bow-1.6&&u<=bow+length+.318)body.wood.box(0x755337,f,u,h+.167,0,.422,.343,.896)
  }
  for(let i=0;i<11;i++){
    const u=shore+(water-shore)*i/10
    body.wood.box(i%2?tar:soot,f,u,bed(u)-.117,reach,.319,.244,5.592)
  }
}

function shores({body,trim}:YardWork,q:Slip,oak:Batch){
  const {f,length,bow,edge,bed,corvette}=q
  const at=lines(q),count=corvette?10:7
  for(let i=0;i<count;i++){
    const t=.037+.919*i/(count-1)
    for(const s of sides){
      const n=(edge-.412)*s,u=bow+length*t
      const foot=f.pos(u,bed(u),n)
      const shoulder=at(t,.478,s)
      beam(oak,i%2?0x664732:0x735436,foot,shoulder,.234,.236)
      beam(oak,tar,at(t-.021,.478,s,.056),at(t+.021,.478,s,.056),.137,.263)
      body.wood.box(0x684d34,f,u,bed(u)+.092,n,.546,.166,.576)
      const support=f.pos(u+.395,bed(u)+.036,n*.526)
      beam(trim.wood,0x896445,support,at(t+.013,.257,s),.156,.177)
    }
  }
}

function gangway({body,trim}:YardWork,q:Slip,s:number,oak:Batch){
  const {f,bow,length,edge,corvette}=q,p=f.pos
  const begin=bow-.925,last=bow+length+.174
  const n=s*(edge-.687),height=corvette?5.194:3.027
  const bays=corvette?9:6
  const dx=(last-begin)/bays
  for(let i=0;i<=bays;i++){
    const u=begin+i*dx
    const h=height+(i%3)*.153
    body.wood.box(0x654b36,f,u,h*.5+.58,n+s*.32,.223,h+1.174,.226)
    body.wood.box(0x644831,f,u,height-.194,n,.201,.226,1.312)
    beam(oak,pine,p(u,height-.906,n+s*.31),p(u,height-.201,n-s*.579),.151,.179)
    if(i===0)continue
    for(let j=0;j<4;j++){
      const z=n+s*(.417-j*.298)
      body.wood.box(j%2?0x967451:0x856041,f,u-dx*.5,height-.071,z,dx-.013,.147,.287)
    }
    beam(oak,soot,p(u-dx,height-.16,n+s*.309),p(u,height-1.671,n+s*.309),.133,.154)
    const eye=p(u,height+.963,n+s*.32)
    const bight=p(u-dx*.5,height+.806,n+s*.32)
    rod(body.wood,hemp,eye,bight,.022)
    rod(body.wood,hemp,bight,p(u-dx,height+.963,n+s*.32),.022)
    for(let j=0;j<2;j++)ring(trim.wood,hemp,f,u,height+.941+j*.045,n+s*.32,.183,.017,Math.PI*.5)
  }
  const depth=height*.312
  for(const v of sides)beam(oak,0x785832,p(begin-depth,0,n+v*.262),p(begin+.399,height+1.38,n+v*.262),.076,.103)
  for(let y=.311;y<height;y+=.31){
    const u=begin-depth+y*(depth+.399)/(height+1.38)
    beam(trim.wood,pine,p(u,y,n-.264),p(u,y,n+.264),.068,.067)
  }
  const look=Math.atan2(-f.dz*s,f.dx*s)
  const u=begin+dx*2.53
  resident(f.point(u,n-.034*s),look,3,'stoop',height+.002)
  dress(f)('pot',u+.089,height+.014,n-.356*s,.317*s,.753)
  dress(f)('pail',u-.778,height+.008,n-.02,.527)
  if(corvette)resident(f.point(last-dx*1.336,n+.032*s),look+.19,3,'watch',height+.002)
}

function carpenters(q:Slip){
  const {edge,f,corvette,bow}=q
  const at=dress(f),shore=stand(f)
  for(const [u,z] of [[4.377,1],[19.561,-1],[24.171,1]]){
    if(corvette&&u<5)continue
    const n=z*(edge+1.548)
    shore('lumber',u,n,.014,1.094)
    if(corvette||z<0)at('deals',u-.29,1.054,n,.021,.886,0,0,0xedd7b8)
    shore('roundwood',u+.663,n+z*1.67,.019,1.141)
    if(u<5)continue
    shore('cask',u+3.103,n-.141,.715)
    at('hawser',u-.704,corvette||z<0?1.739:1.079,n,.114,.822)
  }
  const p=f.point
  onDuty(p(16.145,-edge-3.27),p(15.323,-edge-2.37),3,'talk')
  onDuty(p(15.087,-edge-2.36),p(16.145,-edge-3.27),corvette?4:2,'watch')
  if(corvette)return
  onDuty(p(bow+6.84,edge+1.674),p(bow+7.396,edge+1.847),3,'stoop')
  shore('case',bow+7.55,edge+1.847,.127)
  at('axe',bow+7.568,.362,edge+1.864,.218,.818)
}

// A pitch kettle in front of the fire house and delivery timbers on
// the outer edge of the builders’ square.
function pitchYard({body,trim}:YardWork){
  const f=kettle,p=f.point
  const get=stand(f),at=dress(f)
  body.get('red').post(0x875539,p(0,0),-.092,.352,.808,.779,16)
  body.stone.post(0x4c423b,p(0,0),.341,.42,.811,.811,16)
  body.iron.post(iron,p(0,0),.4,.781,.516,.642,20)
  ring(trim.iron,0x423e38,f,0,.796,0,.654,.046,Math.PI*.5,20)
  body.iron.post(0x1c1916,p(0,0),.78,.811,.602,.61,20)
  groundContact(p(0,0),0,1.673,1.673)
  onDuty(p(.424,.989),p(0,0),3,'brew')
  for(const [u,n] of [[1.916,-.036],[2.873,-1.082],[2.941,.155],[1.845,-1.233]])get('cask',u,n,u*.431)
  get('pail',1.428,.716,.218)
  at('pail',1.85,.887,-1.239,.164)
  const yard=frame([731.76,25.14],.745,-Math.sqrt(1-.745**2))
  const place=stand(yard)
  place('roundwood',0,0,.042,1.243)
  place('deals',.331,1.922,-.056,1.113)
  dress(yard)('bundle',.733,.843,1.92,.441)
  place('cask',2.711,.083,.176,.966)
  onDuty(yard.point(3.233,1.396),yard.point(2.743,.161),3,'watch')
}

export function buildSlip(work:YardWork,q:Slip){
  const way=new Docks()
  ramp(work,q,way.pine)
  hull(work,q,way.pine)
  shores(work,q,way.pine)
  gangway(work,q,-1,way.pine)
  rig(work,q,way.pine)
  way.finish(work.body.group)
  carpenters(q)
  if(q.corvette)pitchYard(work)
}
