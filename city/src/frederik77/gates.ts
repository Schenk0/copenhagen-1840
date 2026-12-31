import {along,type Frame} from '../geometry'
import {half,king,norway} from '../kastellet/banks'
import {triangle} from '../kastellet/buildings'
import {sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {rectangle} from '../placement'
import {type YardWork} from '../wing'
import {prop} from '../world'

const ash=0xdbccb0,sand=0xcab899,lead=0x5e574f,iron=0x433831

function lantern({trim}:YardWork,f:Frame,n:number){
  rod(trim.iron,iron,f.pos(0,4.722,n),f.pos(0,4.077,n),.019)
  dress(f)('lantern',0,3.456,n,.573,1.31)
}

// The two curved cheeks return the gate into the turf. Continue their
// side faces well into the slope so they also read from the rampart.
function cheek({body,trim}:YardWork,s:number){
  const u=(j:number)=>half-.083+2.118*j/14
  const head=(j:number)=>2.041+2.217*(1-Math.sqrt(1-(1-j/14)**2))
  const p=(j:number,dy:number,n:number)=>king.pos(s*u(j),head(j)+dy,n)
  for(let i=0;i<14;i++){
    body.stone.quad(sand,king.pos(u(i)*s,0,.033),p(i,0,.033),p(i+1,0,.033),king.pos(u(i+1)*s,0,.033))
    body.stone.quad(ash,p(i,0,.032),p(i,0,-1.47),p(i+1,0,-1.47),p(i+1,0,.032))
    for(const dy of [-.04,.061])rod(trim.stone,ash,p(i,dy,.066),p(i+1,dy,.066),dy>0?.083:.046,7)
  }
  const end=u(14)
  body.stone.box(0x887968,king,s*(half+1.11),.19,.02,2.38,.398,.235)
  body.stone.box(ash,king,s*end,1.024,-.241,.459,2.057,.81)
  for(const [a,b,r,t]of [[2.031,2.139,.386,.386],[2.14,2.212,.327,.218],
    [2.208,2.396,.146,.293],[2.394,2.579,.293,.245],[2.577,2.716,.245,.031]]){
    body.stone.post(a>2.2?0xa29378:ash,king.point(s*end,-.226),a,b,r,t,12)
  }
  const stone=body.get('straw')
  for(let i=0;i<4;i++){
    const x=s*(end+.688+i*.828)
    const h=2.16-i*.331
    stone.box(0xb9a687,king,x,h/2,-.704,.839,h,1.458)
    body.stone.box(sand,king,x,h+.037,-.703,.873,.12,1.556)
  }
  prop(rectangle(king,s*(half+2.824),-.557,5.67,1.478))
}

function royal(work:YardWork,h:number){
  const {body,trim}=work,f=king,at=dress(f)
  for(const s of sides){
    cheek(work,s)
    const x=s*(half-.565)
    for(const [y,height,w,d,col] of [
      [.168,.314,1.132,.54,0x94816e],[.363,.144,1.005,.517,sand],[.507,.146,.935,.482,ash],
      [4.737,.121,.916,.477,sand],[4.863,.151,.981,.501,ash],[5.01,.167,1.109,.587,ash]]){
      raised(body.stone,col,f,x,y,.003,w,height,d,.029)
    }
    for(let i=0;i<5;i++){
      raised(body.stone,i===0?0xb5a180:i===2?0xc1aa87:sand,f,x,.987+.819*i,.017,.823,.814,.414,.011)
    }
    const edge=s*(half-.483)
    body.stone.box(sand,f,edge,7.378,.086,.809,3.927,.321)
    raised(body.stone,ash,f,edge,h-.258,.173,1.037,.231,.396,.023)
    at('festoon',edge,7.978,.268,0,[.624,.589,.744],0,-s*1.548,0xbfb1a5)
    at('festoon',s*1.063,8.637,.044,0,[.621,.86,.873],0,-s*.039,0xb8ac93)
    at('festoon',s*2.013,8.248,.082,0,[.253,.436,.471],0,-s*1.413,0xbcb096)
    at('shellKey',s*2.134,4.532,.086,0,[.326,.62,.44],0,-s*.682,0xcec1aa)
  }
  body.stone.box(ash,f,0,5.484,.141,2*half,.753,.606)
  course(body.stone,ash,f,-half-.06,half+.06,5.282,[[-.229,.063],[-.229,.488],[-.132,.49],
    [-.084,.559],[.024,.56],[.063,.493],[.077,.423]])
  course(trim.stone,ash,f,-half-.117,half+.117,5.765,[[-.044,.374],[.017,.466],
    [.018,.538],[.117,.569],[.137,.615],[.199,.628],[.213,.141]])
  triangle(work,f,half-.161,6.073,1.277,.545,sand)
  at('kastelNavn',0,5.561,.459)
  at('giltCrown',0,6.667,.565,0,.364,0,0,0xe2d6c5)
  at('kastelBuste',0,7.751,.109)
  body.stone.box(sand,f,0,7.724,.318,.843,.113,.671)
  lantern(work,f,-1.178)
  lantern(work,f,-21.235)
}

// Købke painted the reverse view, looking out between pale masonry piers
// at the drawbridge. The front and the narrow embrasures are inferred.
function caponiers({body,trim}:YardWork){
  const f=norway,p=f.pos,blocks=body.get('straw')
  for(const s of sides){
    const x=3.09*s
    blocks.box(0xcbba96,f,x,2.051,2.662,1.338,6.401,1.657)
    body.stone.box(0x867362,f,x,-.016,2.685,1.436,1.245,1.748)
    body.stone.box(lead,f,x,5.245,2.656,1.572,.222,1.917)
    body.stone.box(0xb5a489,f,x,5.148,2.653,1.512,.108,1.819)
    blocks.box(0xc0ad87,f,s*4.667,1.914,1.882,2.521,6.141,2.731)
    body.stone.box(0x9c8b71,f,s*4.719,.087,1.967,2.613,1.095,2.721)
    body.stone.box(lead,f,s*4.727,4.986,1.877,2.667,.192,2.853)
    for(const j of [4.232,5.306]){
      raised(body.wood,0x3e3022,f,s*j,2.29,3.249,.137,.672,.02,.007)
      for(const q of sides)raised(trim.stone,sand,f,s*j+q*.116,2.289,3.241,.085,.767,.083,.012)
      trim.stone.box(ash,f,s*j,1.911,3.32,.337,.07,.224)
    }
    for(const face of [-1,1]){
      const z=2.662+face*.844
      rod(trim.iron,iron,p(x,3.453,z),p(x,2.929,z),.029,6)
      for(const hand of sides)rod(trim.iron,iron,p(x,2.998,z),p(x+hand*.193,2.593,z),.028,6)
    }
    prop(rectangle(f,s*4.218,1.791,3.64,3.431))
  }
}

// Openings facing the wall walk. Tie rods return around the corners.
export function towerBack({body,trim}:YardWork,f:Frame,d:number,h:number){
  const a=f.point(half,-d),b=f.point(-half,-d)
  const back=along(a,b)
  for(const z of [-1,1]){
    const x=half+z*1.711
    const base=h-2.53
    body.wood.box(0x443f34,back,x,base+.725,.022,1.161,1.453,.079)
    for(const s of sides){
      trim.stone.box(sand,back,x+s*.591,base+.725,.078,.115,1.483,.152)
      trim.stone.box(ash,back,x,base+.71+s*.768,.081,1.321,.14,.192)
      trim.wood.box(0x626e59,back,x+s*.264,base+.74,.092,.491,1.332,.079)
      for(const y of [.23,1.21])trim.iron.box(iron,back,x+s*.313,base+y,.146,.414,.048,.041)
    }
  }
  for(const wall of [back,along(f.point(half,0),a),along(b,f.point(-half,0))]){
    const w=wall===back?2*half:d
    body.stone.box(sand,wall,w/2,5.46,.045,w+.138,.256,.247)
    for(const tag of [.143,.857]){
      const x=w*tag
      trim.iron.box(iron,wall,x,h-.987,.056,.055,1.123,.062)
      for(const s of sides)rod(trim.iron,iron,wall.pos(x,h-1.144,.073),wall.pos(x+s*.154,h-1.51,.073),.033,5)
    }
  }
}

export function approach(work:YardWork,f:Frame,h:number){
  if(f===king)royal(work,h)
  else caponiers(work)
}
