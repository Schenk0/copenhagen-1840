import type {Frame,P,V} from '../geometry'
import type {Chapel} from '../latin/craft'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle} from '../placement'
import {prop} from '../world'
import {beds,turn,ward} from './site'

const {sin,cos,abs,min,max,exp,PI}=Math
const flax=0xefe9d4,slate=0x58685f,oak=0x926746

// The head rests with one cheek in a bolster. A sleeping cap shades
// the eyelids. Bedding covers the neck and shoulders.
function sleeper({trim,fine}:Chapel,f:Frame,id:number){
  const skin=[0xc59070,0xd1a080,0xb17e5d,0xc7997a][id%4]
  const hair=[0x6a4830,0x76634b,0x533a2e,0x9d8b70,0x8c633e][id%5]
  const angle=.29+.237*(id%4)
  const lean=(id%3===0?1:-1)*angle
  function at(x:number,y:number,n:number):V{
    const dx=x*cos(lean)+n*sin(lean),d=n*cos(lean)-x*sin(lean)
    return f.pos(.016*sin(id)+dx,.884+d*.968+y*.251,.377-y*.968+.251*d)
  }
  const b=trim.get('chips')
  function ring(c:number,profile:P[],scale:number,sides=12){
    const from=(j:number,i:number)=>{
      const [y,r]=profile[j],a=i*2*PI/sides
      return at(r*scale*cos(a),y,r*sin(a))
    }
    for(let j=1;j<profile.length;j++)for(let i=0;i<sides;i++){
      b.quad(c,from(j-1,i),from(j,i),from(j,i+1),from(j-1,i+1))
    }
  }
  ring(skin,[[-.128,.021],[-.103,.061],[-.077,.085],[-.025,.092],[.021,.096],[.091,.081]],.805)
  ring(hair,[[.048,.095],[.068,.099],[.113,.081]],.897)
  ring(id%3?0xe5dcc5:0xbdb9a8,[[.065,.104],[.089,.106],[.102,.098],[.149,.072],[.167,.007]],.897)
  for(const s of sides){
    const a=at(.067*s,.048,.048)
    rod(b,hair,a,at(s*.071,-.033,.036),.013)
    const eye=at(.033*s,-.013,.086)
    for(const [x,y,z] of [[.013,-.009,.092],[.049,-.007,.071]]){
      rod(fine.get('chips'),0x624235,eye,at(x*s,y,z),.002,4)
    }
    rod(b,hair,at(.016*s,.016,.093),at(.052*s,.013,.072),.004,4)
    const tip=at(.003,-.041,.112)
    b.tri(skin,at(0,.01,.095),at(.015*s,-.047,.092),tip)
    b.tri(0xb67558,at(0,-.054,.091),tip,at(.015*s,-.047,.092))
    rod(fine.get('chips'),0x9f6253,at(0,-.07,.089),at(.021*s,-.068,.082),.003,5)
  }
}

function bedstead({body,trim}:Chapel,f:Frame,id:number){
  const finish=id%6?slate:0x736047
  body.wood.box(0x926e50,f,0,.427,1.016,1.014,.141,1.938)
  body.get('whitewash').box(0xdacdb1,f,0,.554,1.016,.972,.19,1.911)
  for(const n of [.032,2.008]){
    const head=n<.1,h=head?1.09:.791
    for(const s of sides){
      const x=.487*s
      body.wood.box(finish,f,x,(h+.04)*.5,n,.077,h-.04,.081)
      trim.wood.post(oak,f.point(x,n),h,h+.054,.048,.037)
    }
    body.wood.box(finish,f,0,h-.061,n,1.034,.112,.081)
    if(head){
      body.wood.box(finish,f,0,.736,n,.926,.511,.071)
      raised(trim.wood,0x819087,f,0,.834,n+.039,.801,.293,.03,.021)
    }else{
      for(let j=-2;j<=2;j++)trim.wood.box(finish,f,.171*j,.582,n,.041,.324,.044)
    }
  }
}

function linenPress(t:Textiles,f:Frame,id:number,occupied:boolean){
  const power=(x:number)=>Math.sign(x)*abs(x)**.51
  const p=f.pos
  t.patch(flax,12,6,[2.53,.61],(u,v)=>{
    const a=u*2*PI,b=(v-.5)*PI
    const l=power(cos(b))
    const z=.329+.231*power(sin(a))*l
    return p(.401*l*power(cos(a)),.719+.101*power(sin(b))-.17*(z-.329)+.012*cos(7*a)*l,z)
  })
  // Each cross section goes from a hanging edge over the mattress
  // and back down. Pull it up over shoulders and feet where occupied.
  function cover(u:number,v:number,extra:number):V{
    const l=2*u-1,d=abs(l)
    const edge=max(0,(d-.719)*3.56)
    const wave=sin(v*28+id+l*8)+.614*cos(l*18+v*13.4)
    const x=Math.sign(l)*min(.515,.71*d)+edge*.022*wave
    const height=occupied?(.202-.091*v+.085*exp(-((v-.812)**2)*44))*exp(-5.3*x*x):.019
    const y=.676+height-.282*edge+.013*wave+.013*cos(id+v*19+u*5)+extra
    const start=occupied?.526:.631+.044*sin(id)
    return p(x,y,start+(1.961-start)*v+.028*cos(7*u+v*9.384+id))
  }
  t.patch(flax,14,2,[1.459,.302],(u,v)=>cover(u,v*.149,.012+.008*cos(v*PI*2)))
  t.patch(id%6?0xd4c9ac:0xe4ddca,14,10,[1.459,1.293],(u,v)=>cover(u,.145+v*.85,0),2)
  if(id%4!==1){
    const shade=[0x99624c,0x938872,0x637b7b,0x8d815e][id%4]
    t.patch(shade,14,3,[1.436,.426],(u,v)=>cover(u,.613+.29*v,.031+.007*cos(6.281*v)),id%5===0?1:0)
  }
}

function curtains({trim}:Chapel,t:Textiles,f:Frame,id:number){
  // In some bays a rail and gathered linen give a little privacy.
  const s=id%3===2?-1:1
  const n=.631*s
  rod(trim.iron,0x685846,f.pos(n,2.284,-.15),f.pos(n,2.284,2.152),.019)
  rod(trim.iron,0x514433,f.pos(n,2.284,2.103),f.pos(n,4.811,2.103),.012)
  const length=id%4===0?1.933:.692+.216*sin(id)
  t.patch(0xe4d9c2,24,7,[1.74,2.141],(u,v)=>{
    const fold=cos(u*53.5+v*.914)
    return f.pos(n+.064*fold+.041*sin(13*u+v*PI),
      2.267-1.913*v+.037*fold*v+.037*sin(15*u)*v,
      .031+u*(length+.132*v)+.048*sin(PI*v+u*7))
  },0,.813)
}

export function linen(w:Chapel,s:number){
  const t=new Textiles()
  for(const {f,x,index} of beds){
    if(x*s<=0)continue
    const occupied=index%3!==0&&index%7!==2
    bedstead(w,f,index)
    linenPress(t,f,index,occupied)
    if(occupied)sleeper(w,f,index)
    if(index%5===1||index%7===0)curtains(w,t,f,index)
  }
  const end=turn(ward,42.367*s,2.117,0,s)
  if(s>0){
    bedstead(w,end,6)
    linenPress(t,end,6,false)
    curtains(w,t,end,3)
    prop(rectangle(end,0,1.015,1.067,2.061))
  }
  w.body.wood.box(oak,end,1.115,2.464,.018,2.691,.081,.106)
  for(const x of [.561,1.368,2.043]){
    rod(w.trim.iron,0x64523c,end.pos(x,2.447,.05),end.pos(x,2.487,.245),.031)
    const length=1.03+.29*cos(x*8.46)
    t.patch(x>1.8?0xc1b797:x>1?0xb7b9b1:flax,11,7,[.811,1.47],(a,b)=>
      end.pos(x+(a-.5)*(.16+.453*Math.sqrt(b)),2.482-b*length+.02*cos(21*a),
        .187+.077*b+.062*cos(19.2*a+1.3*b)),x>1?2:0,.524)
  }
  t.finish(w.body.group)
}
