import {along,dist,type P} from '../../geometry'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {rectangle,stand} from '../../placement'
import {beam} from '../../timbers'
import {groundContact,runoff} from '../../traffic'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import {north} from '../fronts'
import {at} from '../garden/plan'

// In Sødring’s yard the pump, a fan of old buckets and the roof of
// the shelter fall on the same strong diagonal as the drying linen.
function well({body,trim}:YardWork){
  const f=along(at(-9.127,95.552),at(-7,95.552))
  const put=dress(f)
  const k=.894,a=.488,c=Math.cos(a),s=Math.sin(a),pivot=3.554
  put('pump',0,0,0,0,k)
  put('leverBeam',0,k*pivot,-.17*k,0,k,a)
  put('pumpRod',0,(pivot-.047*c-.438*s)*k,-(.17-.047*s+.438*c)*k,0,k)
  put('piston',0,(pivot+.026*c+.17*s)*k,(-.17+.17*c-.026*s)*k,0,k)
  prop(rectangle(f,-.027,-.139,.401,.739))
  const colour=0x59402a
  const p=(u:number,d:number,y=3.91-.373*d)=>f.pos(u,y,.797-d)
  for(const u of [-1.128,-.021,.783]){
    beam(body.wood,colour,p(u,0,3.951),p(u,0,3.043),.115,.182)
    beam(body.wood,0x563623,p(u,0),p(u,2.093),.119,.174)
    beam(body.wood,colour,p(u,0,3.093),p(u,1.008),.108,.112)
  }
  for(const d of [.144,1.471])beam(body.wood,colour,p(-1.36,d),p(1.005,d),.108,.117)
  for(let i=0;i<11;i++){
    const u=-1.228+i*.216,shade=[0x93633d,0x79512e,0x725742,0x816249][i%4]
    const end=2.169+.086*Math.cos(9*i)
    beam(body.wood,shade,p(u,0,4.027),p(u,end,4.027-end*.373),.217,.092,.008)
    for(const d of [.139,1.511])rod(trim.iron,0x453526,p(u,d),p(u,d,4.089-d*.373),.009,5)
  }
  rod(trim.iron,0x483a2d,p(-1.343,2.123),p(.995,2.123),.045)
  runoff([f.point(-.47,0),f.point(-.584,-.278),f.point(-.463,-.812),f.point(-.815,-1.876),
    f.point(-.634,-2.548),f.point(.174,-3.173),f.point(2.435,-4.393)])
}

function drying({trim}:YardWork,a:P,b:P,start:number,finish:number){
  const l=dist(a,b),line=along(a,b)
  const p=(u:number)=>line.pos(u,start+(finish-start)*u/l-.239*Math.sin(Math.PI*u/l),0)
  for(let i=0;i<23;i++)rod(trim.wood,0x574332,p(l*i/23),p(l*(i+1)/23),.009,5)
  const hang=dress(line)
  for(const [j,u]of [1.443,3.239,5.057,6.672].entries()){
    const slope=Math.atan2(p(u+.463)[1]-p(u-.463)[1],.926)
    const w=j===3?.905:1.187
    hang(j===3?'towel':'sheet',u,p(u)[1],0,0,[w,1.594+.143*j,1.474],0,slope,
      [0xf7deab,0xfffcf5,0xf7edd7,0xb7c5c6][j])
    for(const x of [u-w*.562,u+w*.562]){
      trim.wood.box(0x9c6f47,line,x,p(x)[1]-.011,0,.026,.148,.055)
    }
  }
}

export function laundry(work:YardWork){
  well(work)
  drying(work,at(-10.174,94.783),at(-12.137,102.691),3.347,3.015)
  const place=stand(north),put=dress(north)
  place('waterPail',-9.599,-95.593,.136)
  place('washTub',-8.751,-96.461,-.149,.912)
  place('tub',-9.76,-96.501,.765,.891)
  put('washTub',-10.378,.4,-95.346,1.014,1.087,1.39)
  prop(rectangle(north,-10.162,-95.444,.634,.824,-.381))
  groundContact(at(-10.069,95.467),.3,.771,.791)
  place('pail',-10.321,-96.662,-.382)
  place('nested',-11.504,-95.625,.119,.783)
  put('broom',-7.252,.011,-95.617,.176,1,-.418,.312)
  prop(rectangle(north,-7.42,-95.39,.33,.52))
  const {body}=work
  const rail=(u:number,y:number)=>north.pos(u+y*.29,y,-97.833+y*.19)
  for(const n of [0,.552])beam(body.wood,0x64462f,rail(-13.366,.022+n),rail(-11.621,.022+n),.079,.089)
  for(let i=0;i<6;i++)beam(body.wood,0x755338,rail(-13.212+.289*i,.017),rail(-13.212+.289*i,.571),.043,.061)
  prop(rectangle(north,-12.39,-97.786,1.867,.244))
  place('sack',-12.345,-98.162,.317,1.184)
  place('sack',-12.932,-98.067,-.471)
  for(let i=0;i<17;i++){
    const u=-6.472-.227*(i%3)+.044*Math.sin(i*i),y=.097+.135*Math.floor(i/3)
    const n=-95.097+.041*Math.sin(i)
    body.get('red').box([0xa67759,0x925439,0x764b39][i%3],north,u,y,n,.203,.127,.258)
  }
  prop(rectangle(north,-6.743,-95.112,.744,.325))
}
