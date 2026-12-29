import type {V} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {vaertshuus} from '../shopfront'
import {sphere,turnings} from '../trinity/carving'
import {pans} from './dishes'
import {hearth} from './plan'
import {side} from './room'

const {f,floor}=vaertshuus
const {x}=hearth
const p=side.pos,black=0x594a40,pewter=0xbeb39b,copper=0xd28548

// A split stick has bark along the round face, a pale cleft and two
// sawn ends. Shorten every second one so the little pile reads in shadow.
function log(b:Work,u:number,h:number,n:number,length:number,angle:number,charred=false){
  const at=(i:number,d:number)=>{
    const a=angle+i*Math.PI*.285
    return p(u+.066*Math.cos(a)+.03*d,h+.063*Math.sin(a),n+d*length)
  }
  for(let i=0;i<6;i++){
    const j=(i+1)%6
    const dye=charred?0x493a2e:i<5?0x835032:0xbd834b
    b.wood.quad(dye,at(i,0),at(i,1),at(j,1),at(j,0))
    if(i>0&&i<5)for(const d of [0,1]){
      b.wood.tri(charred?0x796954:0xf0bc77,at(0,d),at(i,d),at(j,d))
    }
  }
}

function fireDogs(b:Work){
  const {iron}=b
  const y=floor+.082
  // The fireback stands just proud of the soot-dark brickwork.
  raised(iron,0x948677,side,x,y+.476,.207,1.135,.956,.023,.014)
  raised(iron,0x524944,side,x,y+.467,.23,1.056,.917,.013,.008)
  for(const s of sides)for(const u of sides){
    sphere(iron,pewter,side,x+s*.468,y+.463+u*.396,.24,.018)
  }
  for(const s of sides){
    const u=x+s*.251
    rod(iron,black,p(u,y+.098,.243),p(u,y+.103,.811),.022,8)
    for(const n of [.293,.807]){
      rod(iron,pewter,p(u,y+.117,n),p(u+.064,y,n),.017)
      rod(iron,black,p(u,y+.117,n),p(u-.064,y,n),.017)
    }
    iron.post(black,side.point(u,.808),y+.096,y+.26,.028,.021,8)
    sphere(iron,pewter,side,u,y+.269,.808,.038,8,.047)
  }
  for(const n of [.417,.619])rod(iron,black,p(x-.251,y+.104,n),p(x+.251,y+.104,n),.016)
  log(b,x-.118,y+.18,.353,.353,-.244,true)
  log(b,x+.037,y+.18,.363,.321,.827,true)
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
    log(b,x-.664+.123*i+.064*j,floor+.146+.106*j,.261,.488+.047*Math.sin(5*i+2*j),.37+i*.128-j*.574)
  }
}

function hangingPot(b:Work){
  const {iron}=b,y=floor+.393,n=.595
  const support=floor+1.476
  rod(iron,0xa3937b,p(x-.838,support,n),p(x+.838,support,n),.023,8)
  turnings(iron,copper,side,x,n,[[y,0],[y,.156],[y+.044,.201],[y+.151,.239],
    [y+.292,.211],[y+.325,.244],[y+.348,.244],[y+.348,.229],[y+.304,.201],[y+.164,.23]],20)
  b.get('honed').post(0x352c20,side.point(x,n),y+.126,y+.197,.201,.223,16)
  const bail=(i:number)=>p(x+.222*Math.cos(i*Math.PI/12),y+.288+.302*Math.sin(i*Math.PI/12),n)
  for(let i=0;i<12;i++)rod(iron,pewter,bail(i),bail(i+1),.012)
  for(const s of sides)rod(iron,0xf2bc68,p(x+s*.186,y+.294,n),p(x+s*.244,y+.294,n),.026)
  // Alternate planes so the top link wraps the beam and the lowest
  // passes round the bail. Catch a little light along the worn edges.
  for(let j=0;j<7;j++){
    const link=(i:number):V=>{
      const a=i*Math.PI/5,t=.026*Math.sin(a)
      return p(x+t*(j%2?.939:.343),y+.618+.074*j+.048*Math.cos(a),n+t*(j%2?-.343:.939))
    }
    for(let i=0;i<10;i++)rod(iron,pewter,link(i),link(i+1),.007,5)
  }
}

export function kettle(b:Work){
  fireDogs(b)
  hangingPot(b)
  const mantel=dress(side)
  mantel('pitcher',x-.778,floor+1.857,.833,.516,.879)
  mantel('candles',x-.435,floor+1.857,.865,.439,.82)
  mantel('bowl',x+.621,floor+1.857,.831,.373,.724)
  mantel('ewer',x+.897,floor+1.857,.828,-.693,.938)
  const peg=x+.925
  rod(b.iron,pewter,p(peg,floor+1.683,.885),p(peg,floor+1.701,.998),.011)
  mantel('braid',peg,floor+1.193,.966,-.137,.835)
  pans(b)
  mantel('saucers',2.811,floor+2.059,.123,.192,.761)
  mantel('bowl',3.13,floor+2.059,.131,.335,.768)
  mantel('potlid',3.768,floor+2.059,.121,.611,.776)
  const put=dress(f)
  put('pail',.71,floor,-7.244,.335)
  put('cask',.715,floor,-7.944,.127,.887)
  put('broom',.586,floor,-6.811,-1.616,1,-.143)
}
