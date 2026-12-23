import {type P} from '../geometry'
import {arch,archFace,sides,wall} from '../mason'
import {Figure,Studio,white,cream} from '../latin/studio'
import {standing} from '../latin/drapery'
import {beam} from '../timbers'
import {course,raised,rod} from '../moulding'
import {mark} from '../rosenborg/royalMark'
import {archTop,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {opening,rise,spring} from './plan'
import {north as f} from './site'
import {rim} from './passage'
import {trophies} from './reliefs'

const stone=0xb9a389,base=0x938271,light=0xd4c0a3,gold=0xd1ae66
const flank=5.82

// Sandstone between the pairs of columns. Piety carries a cross,
// Justice a balance and sword. The poses are studies after Thurah.
function virtues(studio:Studio,s:number){
  const statue=new Figure(studio,f,1.937,1.194,s*3.846,.064,.186*s)
  if(s>0){
    standing(statue,{
      lead:-1,lean:.044,wrap:1,sash:.66,hair:'long',turn:-.405,inclination:.078,beard:0,cloth:'fall',
      right:[[-.26,1.178,.079],[-.186,1.259,.249]],
      left:[[.279,1.194,.062],[.059,1.36,.219]]
    })
    statue.bar(white,[-.214,.76,.287],[-.166,1.73,.295],.023)
    statue.bar(white,[-.354,1.494,.295],[.026,1.474,.295],.02)
  }else{
    standing(statue,{
      lead:1,lean:-.074,wrap:-1,sash:.589,hair:'part',turn:.289,inclination:.212,beard:0,cloth:'raised',
      right:[[-.289,1.173,.093],[-.173,1.081,.319]],
      left:[[.29,1.298,.093],[.391,1.441,.232]]
    })
    statue.bar(white,[-.166,1.146,.328],[-.142,.932,.322],.019)
    statue.bar(white,[-.235,.932,.311],[-.053,.932,.331],.014)
    statue.bar(cream,[-.148,.947,.332],[.012,.224,.183],.037,.003)
    statue.bar(cream,[.384,1.442,.27],[.384,1.282,.27],.012)
    statue.bar(cream,[.158,1.276,.27],[.613,1.289,.27],.013)
    for(const x of [.178,.59]){
      for(const d of sides)statue.bar(cream,[x,1.28,.27],[x+.102*d,1.063,.27],.007)
      statue.oval(white,[x,1.056,.27],.112,.034,.101)
    }
  }
}

function shell({body,trim}:YardWork,s:number){
  const b=body.stone
  const x=3.846*s
  const y=4.028
  const c=Math.PI/24
  // Niche cut back into the mass of the pier, with a fluted half dome.
  const at=(a:number,h:number)=>f.pos(x+.684*Math.cos(a),h,.008-.633*Math.sin(a))
  for(let i=0;i<24;i++){
    const a=c*i,beta=a+c
    b.quad(base,at(a,1.837),at(a,y),at(beta,y),at(beta,1.837))
    for(let j=0;j<7;j++){
      const cap=(u:number,z:number)=>{
        const h=z*Math.PI/14
        return f.pos(x+.684*Math.cos(u)*Math.cos(h),y+.651*Math.sin(h),
          .014-(.676-.049*Math.cos(24*u))*Math.sin(u)*Math.cos(h))
      }
      trim.stone.quad(i%2?stone:light,cap(a,j),cap(a,j+1),cap(beta,j+1),cap(beta,j))
    }
  }
  archTop(b,stone,pointed(f,x,y,.684,.651),0,5.817)
  arch(trim.stone,light,archFace(f,x,y,.684,.651),0,.072,0,.043,13,1)
  b.box(stone,f,x,1.893,.034,1.29,.116,.978)
  for(const z of [-1,1]){
    const a=x+.684*z,u=z<0?x-1.955:x+1.955
    wall(b,stone,f,Math.min(a,u),Math.max(a,u),1.868,5.817)
    b.box(light,f,a,2.964,.014,.078,2.109,.079)
  }
  b.box(stone,f,x,5.352,.068,1.498,.786,.222)
  b.box(base,f,x,1.18,.136,3.98,1.373,.519)
  b.box(base,f,x,.382,.154,4.047,.798,.638)
}

const column:P[]=[
  [1.737,.392],[1.813,.392],[1.855,.354],[1.913,.352],[1.943,.291],[1.968,.298],
  [2.023,.279],[2.06,.233],[2.901,.229],[4.834,.21],[5.519,.198],
  [5.548,.218],[5.594,.218],[5.625,.197],[5.683,.198],
  [5.697,.237],[5.727,.247],[5.806,.321],[5.84,.321]
]

function arcade(w:YardWork,s:number){
  const {body,trim}=w
  const b=body.stone
  shell(w,s)
  for(const d of [2.764,4.94]){
    const x=d*s
    b.box(base,f,x,.783,.53,.852,1.623,.731)
    raised(b,stone,f,x,1.123,.932,.664,.686,.114,.065)
    sphere(trim.stone,light,f,x,1.118,1.018,.179,12)
    b.box(stone,f,x,1.644,.441,1.051,.166,1.117)
    b.box(light,f,x,1.748,.494,1.116,.097,1.137)
    turnings(b,stone,f,x,.622,column,24)
    for(const [h,width] of [[5.876,.724],[5.951,.761]])b.box(light,f,x,h,.62,width,.078,width)
    b.box(stone,f,x,6.278,.456,.587,.603,1.044)
    for(const delta of [-.167,0,.167])
      trim.stone.box(light,f,x+delta,6.274,.979,.097,.509,.097)
  }
  for(const y of [.743,1.617,1.771])
    course(b,stone,f,s*3.853-1.969,s*3.853+1.969,y,[[0,0],[.087,.519],[.139,.475],[.181,0]])
  outline(b,light,f,s*2.087,5.418,.043,.167,.166,.043)
  sphere(trim.stone,stone,f,s*2.087,5.418,.048,.095)
}

function shoulder({body,trim}:YardWork,s:number){
  const b=body.stone
  const x=s*2.792
  b.box(stone,f,x,8.225,.148,.64,2.346,.653)
  for(const [h,width] of [[7.151,.812],[7.271,.749],[9.219,.714],[9.337,.844]])
    b.box(light,f,x,h,.207,width,.113,.702)
  const scroll:P[]=[[.322,1.134],[.456,1.112],[.461,.975],[.376,.881],[.468,.705],[.523,.571],
    [.755,.367],[1.037,.303],[1.361,.193],[1.514,.026],[1.589,-.226],[1.471,-.548],[1.211,-.629],
    [.977,-.568],[.903,-.365],[.957,-.174],[1.121,-.086],[1.269,-.171],[1.237,-.332]]
  tongue(trim.stone,light,f,x,7.88,.216,scroll.map(([u,h])=>[u*s,h]),.098)
  for(let i=0;i<25;i++){
    const a=i/25
    sphere(trim.stone,i%2?stone:light,f,x+s*(.488+a*.675),7.321+.662*(1-a)**2,.206,.063+.044*Math.sin(i),7)
  }
  const plinth=4.956*s
  b.box(base,f,plinth,7.288,.114,.424,.377,.542)
  turnings(b,stone,f,plinth,.146,[[7.461,.224],[7.551,.265],[7.636,.174],[7.899,.143],[7.977,.241],[8.013,.051]],11)
  sphere(b,light,f,plinth,8.228,.134,.222,12)
}

function attic(w:YardWork){
  const {body,trim}=w
  const b=body.stone
  b.box(stone,f,0,8.185,-.471,11.488,2.812,1.131)
  b.box(base,f,0,8.196,.061,5.713,2.343,.157)
  course(b,light,f,-6.018,6.018,9.361,[[0,-.7],[.022,.179],[.089,.289],[.194,.275],[.242,.409],[.284,-.982]])
  for(const s of sides){
    shoulder(w,s)
    for(const [h,d,width] of [[9.525,.265,.164],[9.603,.489,.141],[9.74,.61,.163]]){
      const a=f.pos(s*3.284,h,d),c=f.pos(0,h+1.26,d)
      beam(b,light,a,c,width,width)
    }
    const a=f.pos(s*3.397,9.584,-.281),c=f.pos(0,10.94,-.281)
    beam(b,base,a,c,1.37,.124,.006,f)
    b.tri(stone,f.pos(0,9.511,.216),f.pos(s*3.411,9.511,.216),f.pos(0,10.914,.216))
    for(let j=0;j<6;j++){
      const x=.486+j*.176
      sphere(trim.stone,light,f,s*x,9.947-.089*Math.cos(j*.85),.284,.109-j*.006,8)
    }
    const x=2.478*s
    b.box(stone,f,x,10.136,-.134,.526,.382,.729)
    turnings(b,light,f,x,-.081,[[10.284,.177],[10.363,.144],[10.456,.09],[10.573,.178],[10.783,.188],[10.936,.133],[11.068,.011]],13)
  }
  mark(trim,f,10.092,.293,1.083)
  b.box(light,f,0,11.11,.009,.719,.241,.979)
  turnings(b,stone,f,0,.173,[[11.1,.195],[11.278,.22],[11.314,.105],[11.41,.146],[11.498,.183]],13)
  sphere(b,stone,f,0,11.716,.181,.254,18)
  rod(trim.iron,gold,f.pos(0,11.937,.18),f.pos(0,12.148,.18),.022)
  rod(trim.iron,gold,f.pos(-.074,12.081,.18),f.pos(.074,12.081,.18),.021)
}

export function approachFront(w:YardWork){
  const {body,trim}=w
  const b=body.stone
  const studio=new Studio()
  for(const s of sides){
    arcade(w,s)
    virtues(studio,s)
    b.box(base,f,s*5.249,3.053,-.727,1.122,6.174,1.398)
  }
  studio.finish(trim,'Gudsfrygt og Retfærdighed',0xd6c6b0)
  archTop(b,stone,pointed(f,0,spring,opening,rise),0,5.976,26)
  rim(w,f)
  sphere(b,light,f,0,5.617,.19,.184,12)
  course(b,light,f,-flank,flank,5.788,[[0,-.124],[.07,.398],[.108,.446],[.151,.446],[.187,-.247]])
  b.box(stone,f,0,6.279,-.264,11.751,.766,1.352)
  course(b,light,f,-6.144,6.144,6.476,[[0,-.359],[.128,.478],[.179,.629],[.221,.637],[.278,.831],[.426,.886],[.492,-.817]])
  attic(w)
  trophies(trim)
}
