import {floor,iron,oak,type Yard} from '../faelled/yard'
import {random} from '../geometry'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {gate,meadow} from './site'

const {PI,sin}=Math
const paint=0x38504a,white=0xe7d9bb
const boards=[0x9e8d75,0x897a68,0x877661,0x9a8f81,0xa48d6e]

export function paling(yard:Yard){
  const {body,trim}=yard,r=random(31836)
  const p=meadow.pos
  const bays=6,start=-10.223,end=5.126,pitch=(end-start)/bays
  for(let j=0;j<=bays;j++){
    const u=start+pitch*j,y=floor(meadow,u)
    if(j<bays)body.wood.box(0x6a5943,meadow,u,y+.778,-.057,.162,1.756,.162)
    if(!j)continue
    for(const z of [.286,1.359]){
      beam(body.wood,oak,p(u-pitch,floor(meadow,u-pitch)+z,-.055),p(u,y+z,-.055),.109,.147)
    }
    for(let i=0;i<13;i++){
      const x=u+pitch*((i+.5)/13-1),c=boards[Math.floor(r()*5)]
      const lo=floor(meadow,x)+.018+r()*.053,hi=y+1.603+r()*.061
      body.wood.box(c,meadow,x,(hi+lo)/2,.046,pitch/13-.007,hi-lo,.077)
      if(i%3===0)trim.wood.box(0x8e816e,meadow,x+pitch/26,(hi+lo)/2,.082,.043,hi-lo,.036)
      if(i%2===0)for(const h of [.28,1.371]){
        rod(trim.iron,iron,p(x,y+h,.081),p(x,y+h,.098),.012,5)
      }
    }
  }
  for(const x of [end,7.863]){
    const y=floor(meadow,x)
    body.wood.box(paint,meadow,x,y+.842,0,.191,1.784,.189)
    body.wood.box(0x62685a,meadow,x,y+1.756,0,.244,.082,.246)
    turnings(trim.wood,paint,meadow,x,0,[[y+1.779,.109],[y+1.857,.063],[y+1.883,0]],4,PI/4)
  }
  const q=gate.pos,y=floor(gate)
  for(const h of [.318,1.254]){
    body.wood.box(paint,gate,1.35,y+h,.014,2.547,.136,.096)
    trim.iron.box(iron,gate,.511,y+h,.089,.924,.065,.044)
    rod(trim.iron,iron,q(.04,y+h-.111,.084),q(.04,y+h+.117,.084),.032,8)
  }
  beam(body.wood,paint,q(.143,y+.366,-.011),q(2.542,y+1.198,-.011),.103,.109)
  for(let i=0;i<=15;i++){
    const x=.123+i*.163,h=y+1.432+.102*Math.cos(2*PI*i/15)
    body.wood.box(paint,gate,x,(h+y+.138)/2,-.057,.091,h-y-.138,.052)
    trim.wood.tri(paint,q(x-.046,h,-.083),q(x,h+.064,-.074),q(x+.046,h,-.083))
  }
  ring(trim.iron,iron,gate,2.506,y+1.171,.119,.081,.013)
  trim.iron.box(iron,gate,2.507,y+1.243,.077,.068,.063,.149)
  cloth(yard)
}

// A pair of freshly rinsed dairy cloths. Only the bottom corners catch
// the stronger gusts. Each dark peg sits on its own point of the line.
function cloth({body,trim,cloth}:Yard){
  const p=meadow.pos
  const x=-5.863,w=3.715,y=floor(meadow,x)+2.252
  const z=(t:number)=>y-.196*t-.188*sin(PI*t)
  for(const u of [x,x+w]){
    body.wood.post(0x766450,meadow.point(u,.245),floor(meadow,u)-.064,z((u-x)/w)+.113,.047,.034,7)
  }
  for(let i=0;i<12;i++){
    const knot=(t:number)=>p(x+w*t,z(t),.245)
    rod(trim.wood,0xa39274,knot(i/12),knot((i+1)/12),.009,5)
  }
  for(const [j,l,b,h]of [[0,.362,.89,1.156],[1,1.843,1.181,.816]]){
    const edge=(u:number)=>z((l+b*u)/w)
    cloth.patch(16,6,b,{field:white,trim:j?0x566479:0x9d5346,braid:3},(u,v)=>{
      const fold=sin(u*18+v*1.622+j),c=sin(PI*u)
      const n=.245+v*(.238+.076*c)+fold*(.008+.051*v)
      return {p:p(x+l+b*u+.147*v*v,edge(u)-h*v-.047*c+.047*fold*v,n),
        grain:[u*b,v*h],slack:.759*v*v,hem:h*(1-v)}
    })
    for(const u of [.032,.96])trim.wood.box(oak,meadow,x+l+b*u,edge(u)-.022,.244,.031,.109,.054)
  }
}
