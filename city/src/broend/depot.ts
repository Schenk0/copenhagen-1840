import {face} from '../holmen/yard/plan'
import {cornice,legend} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import {lights} from '../soelvgade/masonry'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {brass,green,ivory,soot,wood} from './joinery'
import {axis,at,pt,pumpBay,signs,store} from './site'

const red=0x913d2b,shade=0x612f25,straw=0xc6a267
const high=5.216,roof=3.936

// A four-wheeled hand engine. The see-saw beams and their transverse
// handles span the length of the carriage, clear of the wheels.
function engine({body,trim}:YardWork){
  const f=at(pumpBay,.943,pumpBay,0),p=f.pos,put=dress(f)
  for(const s of signs){
    const u=s*1.082,h=s<0?.636:.519
    for(const n of signs)put(s<0?'hindwheel':'forewheel',u,h,n*.814,n<0?0:Math.PI,1,0,0,0xe68c67)
    body.iron.box(soot,f,u,h,0,.151,.156,1.737)
    body.wood.box(shade,f,u,(h+.841)/2,0,.339,.841-h,1.362)
    body.wood.box(shade,f,0,.763,s*.482,3.257,.16,.195)
  }
  body.wood.box(red,f,0,.885,0,2.973,.141,1.344)
  body.wood.box(shade,f,0,1.133,0,2.672,.444,1.139)
  for(const s of signs){
    body.wood.box(red,f,0,1.126,s*.575,2.752,.517,.059)
    body.wood.box(red,f,s*1.362,1.125,0,.126,.52,1.207)
    for(const y of [.943,1.372]){
      trim.iron.box(brass,f,0,y,s*.611,2.865,.045,.045)
      trim.iron.box(brass,f,s*1.426,y,0,.046,.045,1.236)
    }
    for(const u of [-1.251,-.569,.592,1.251])
      trim.iron.box(soot,f,u,1.156,s*.62,.064,.423,.064)
    raised(trim.wood,red,f,.018,1.141,s*.613,.978,.364,.038,.053)
    put('giltCrown',.052,1.129,s*.686,s>0?0:Math.PI,.245)
  }
  body.wood.box(wood,f,0,1.332,0,2.621,.042,1.021)
  turnings(body.iron,brass,f,0,0,[[1.319,.246],[1.405,.246],[1.413,.192],[1.855,.195],
    [1.874,.224],[1.913,.217],[1.93,.19],[2.334,.183],[2.416,.149],[2.48,.062],[2.481,0]],14)
  sphere(trim.iron,brass,f,0,2.484,0,.068)
  for(const s of signs){
    const u=s*.631
    turnings(trim.iron,brass,f,u,0,[[1.317,.164],[1.589,.155],[1.618,.183],[1.687,.183],[1.709,.068]],12)
    rod(trim.iron,soot,p(u,1.714,0),p(u,1.937,0),.044)
    rod(trim.iron,soot,p(u,1.917,-.429),p(u,1.917,.429),.036)
    body.iron.box(soot,f,0,1.648,s*.427,.188,.786,.082)
    beam(body.wood,red,p(-1.812,1.953,.397*s),p(1.812,1.953,.397*s),.131,.109)
    rod(trim.iron,soot,p(1.766*s,1.941,-.413),p(1.766*s,1.941,.413),.054)
    for(const t of signs)
      beam(trim.iron,soot,p(s*1.757,1.943,t*.376),p(s*2.236,1.443,t*.516),.065,.047)
    rod(body.wood,wood,p(s*2.236,1.433,-1.052),p(s*2.236,1.433,1.052),.063)
  }
  rod(trim.iron,brass,p(0,2.173,0),p(.449,2.173,0),.061)
  rod(trim.iron,brass,p(.431,2.164,0),p(.514,2.26,0),.06)
  rod(trim.iron,brass,p(.512,2.26,0),p(1.344,2.521,0),.04)
  rod(trim.iron,brass,p(1.315,2.517,0),p(1.419,2.543,0),.054)
}

function apron(w:YardWork){
  const {body,trim}=w
  const {f,w:span}=face(store,2),c=span/2,put=dress(f)
  pierced(body.get('render'),f,span,straw,high,[{x:c,w:4.25,y:-.089,h:3.882}])
  cornice(body,f,span,high,ivory)
  for(const s of signs){
    body.get('whitewash').box(0xa08a6b,f,c+s*2.185,2.391,-3.331,.122,4.889,6.704)
    body.wood.box(wood,f,c+s*2.049,2.097,-3.223,.142,.19,6.266)
    put('lantern',c+s*2.511,4.163,.169,0,1.083)
    for(let i=0;i<5;i++)body.wood.box(wood,f,c+s*2.089,1.982,-.18-i*1.537,.176,4.027,.185)
  }
  body.get('whitewash').box(0x918075,f,c,2.392,-6.704,4.252,4.935,.105)
  body.wood.box(wood,f,c,4.192,-3.266,4.334,.114,6.574)
  for(let i=0;i<5;i++)body.wood.box(0x4d3023,f,c,4.031,-.084-i*1.504,4.331,.21,.153)
  for(let i=-3;i<=3;i++){
    const x=c+i*span/7,d=i?(Math.abs(i)===1?1.527:1.874):2.126
    for(const s of signs){
      const u=x+s*(d+.131),a=x+s*(i?d*.5:3.298),width=i?d:1.962
      body.wood.box(wood,f,u,1.861,.049,.245,3.779,.343)
      body.stone.box(0x8e7b62,f,u,.268,.127,.361,.559,.449)
      body.wood.box(shade,f,a,1.839,.073,width,3.717,.161)
      for(let j=0;j<9;j++)
        trim.wood.box((j+i)%2?red:0x884434,f,a+(j-4)*width/9,1.889,.174,width/9-.007,3.71,.053)
      for(const y of [.441,1.943,3.308])
        body.iron.box(soot,f,a,y,.207,width-.09,.083,.086)
      const grip=a+(width*.5-.213)*s*(i?-1:1)
      trim.iron.box(soot,f,grip,1.659,.206,.191,.313,.065)
      sphere(trim.iron,brass,f,grip,1.657,.268,.069)
    }
    body.wood.box(wood,f,x,3.799,.083,2*d+.549,.177,.293)
    body.stone.box(ivory,f,x,3.981,.105,2*d+.845,.198,.427)
    if(i){
      body.wood.box(soot,f,x,4.482,.059,1.241,.521,.147)
      for(let j=-1;j<=1;j++)trim.wood.box(green,f,x,4.481+j*.142,.151,1.189,.081,.082)
    }else legend(body,f,x,4.496,.148,3.211,.643,['SPRØITEHUUS'])
  }
}

function belfry({body,trim}:YardWork){
  const x=pumpBay,n=5.221,y=high+roof
  const roofTop=y+2.945
  body.wood.box(green,axis,x,y-.311,n,2.293,1.648,2.272)
  body.stone.box(ivory,axis,x,y+.492,n,2.424,.185,2.414)
  for(const s of signs)for(const d of signs)
    body.wood.box(green,axis,x+s*.936,y+1.231,n+d*.936,.189,1.381,.194)
  turnings(trim.iron,0x927039,axis,x,n,[[y+.849,.491],[y+.971,.491],[y+1.012,.416],
    [y+1.399,.307],[y+1.471,.257],[y+1.527,.109],[y+1.714,.123]],15)
  sphere(trim.iron,soot,axis,x,y+.803,n,.113)
  body.wood.box(wood,axis,x,y+1.737,n,.298,.188,2.108)
  body.wood.box(green,axis,x,y+1.91,n,2.333,.198,2.333)
  turnings(body.iron,0x56514a,axis,x,n,[[y+1.994,1.916],[roofTop,.065],[roofTop,0]],4,Math.PI/4)
  trim.iron.post(soot,pt(x,n),roofTop-.118,roofTop+.723,.038)
  sphere(trim.iron,brass,axis,x,roofTop+.186,n,.156)
}

export function firehouse(w:YardWork){
  for(const i of [0,1,3])lights(w,store,i,high,{colour:straw,paint:green,wall:'render',
    bays:i?3:12,rows:[[1.359,2.263]],bars:true})
  pitched(w.body,store.p,high,roof,0xa84b31,.417)
  apron(w)
  engine(w)
  belfry(w)
}
