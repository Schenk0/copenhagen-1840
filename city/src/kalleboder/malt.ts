import {onDuty} from '../holmen/yard/exterior'
import {warehouse} from '../holmen/yard/houses'
import {face} from '../holmen/yard/plan'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {rectangle,stand} from '../placement'
import {ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {entry,frontage,green,hoist,iron,ochre,quarters,stone,tile} from './masonry'
import {bake,brewery,malt,south,turn} from './site'

function mashTun(w:YardWork){
  const f=south(117.888,210.493,-.37)
  const {body,trim}=w
  const p=f.pos
  turnings(body.get('red'),0x8e573d,f,0,0,[[0,.818],[.16,.821],[.213,.747],[.456,.742],[.518,.627]],20)
  turnings(body.iron,0xae663a,f,0,0,[[.489,.618],[.687,.767],[.861,.787],[.989,.738],
    [1.056,.76],[1.079,.708],[1.054,.672],[.79,.723]],26)
  turnings(body.iron,0xd18d56,f,0,0,[[1.024,.762],[1.055,.775],[1.079,.757]],26)
  body.wood.post(0xae793e,f.point(0,0),.673,.907,.718,.712,22)
  for(const s of sides){
    rod(body.iron,iron,p(s*.709,.928,0),p(s*.884,.955,0),.051)
    ring(trim.iron,iron,f,s*.863,.841,0,.117,.024)
  }
  for(let i=0;i<33;i++){
    const a=12.781*i,r=.12+.507*Math.abs(Math.sin(i*3.71))
    sphere(trim.wood,0xd7b37f,f,r*Math.cos(a),.911,r*Math.sin(a),.026+.009*Math.sin(a),5,.013)
  }
  prop(rectangle(f,0,0,1.493,1.542))
  onDuty(f.point(0,-.974),f.point(0,.01),3,'brew')
  const put=stand(f)
  put('pail',-1.026,-1.167,.356)
  put('sack',1.398,-.048,-.381,1.281)
  put('sack',1.511,-.718,.181,1.071)
  put('tub',1.878,-1.541,.673)
  onDuty(f.point(2.545,-.261),f.point(1.379,-.7),1,'stoop')
}

// Louvered ridge and a tall tapering stack above the low roofs at Langebro.
function ventilators(w:YardWork,h:number){
  const {f,depth}=brewery
  const n=-depth*.5
  const stack=13.946
  const b=w.body.get('red'),k=0x9c5e40
  for(const [a,d,x] of [[-2.67,4.007,2.273],[1.31,5.547,1.657],[6.814,.264,1.929],[7.066,.378,1.68],[7.413,.141,1.949]])
    b.box(k,f,stack,h+a+d/2,n,x,d,x)
  w.body.wood.box(0x261d1b,f,stack,h+7.553,n,1.657,.063,1.657)
  const x=42.61,span=10.4
  w.body.wood.box(iron,f,x,h-.14,n,span,2.631,2.321)
  for(const s of sides){
    for(let i=0;i<6;i++)w.trim.wood.box(0x967555,f,x,h+.078+i*.173,n+s*1.223,span,.099,.206)
    for(let j=0;j<=4;j++)w.body.wood.box(0x654633,f,x+span*(j*.25-.5),h+.613,n+s*1.282,.195,1.358,.179)
    const p=(u:number,a:number,d:number)=>f.pos(x+u*(span*.5+.327),h+a,n+s*d)
    w.body.roof.quad(tile,p(-1,1.156,1.589),p(-1,2.256,0),p(1,2.256,0),p(1,1.156,1.589),5.31,.931)
    for(const z of sides)w.body.wood.tri(0x79553e,p(z,1.14,1.589),p(z,1.14,0),p(z,2.256,0))
  }
}

export function brewYard(w:YardWork){
  const h=brewery,high=11.917
  const rows:[number,number][]=[[1.221,2.214],[5.024,2.363],[9.278,1.453]]
  for(let j=0;j<4;j++){
    const {w:width,f}=face(h,j)
    frontage(w,h,j,{count:j%2?4:21,high,paint:0xc19663,rows,sash:0x735b40,wall:'straw',cap:stone})
    for(const y of [4.464,8.361]){
      w.body.stone.box(0xc0ad8e,f,width/2,y,.081,width,.173,.238)
      const count=j%2?4:21
      for(let i=1;i<count;i++){
        const x=i*width/count
        w.trim.iron.box(iron,f,x,y+.095,.206,.084,.578,.049)
        w.trim.iron.box(iron,f,x,y+.141,.223,.311,.078,.073)
      }
    }
    if(j%2===0)for(const x of [6.41,12.76,18.14,35.14,43.82,52.61,60.46])
      dormer(w.body,f,x,high,-.27,j+Math.floor(x),false,tile)
  }
  entry(w,h)
  const top=pitched(w.body,h.p,high,6.821,tile,.267)
  top(.842,0x844732,1.288)
  ventilators(w,high+6.821)
  hoist(w,h,high,5.661,4.467,ochre)
  quarters(w,malt,{bays:17,paint:0xc09766,high:8.219,rise:4.543,doors:[1,6,12,16],
    rearDoors:[2,5,11,15],sash:green,ends:true,chimneys:[.141,.249,.711,.884],dormers:[5,13,39,48]})
  hoist(w,malt,8.219,5.717,2.836,0xc09766)
  for(const s of sides)dress(malt.f)('lantern',malt.w*.5+s*2.841,2.077,.279,0,1.252)
  warehouse(w,bake,{bays:11,hatches:[0,3,7,9],paint:0xb67e57,eave:4.377,rise:4.033,frame:green,ends:true})
  warehouse(w,turn,{bays:3,hatches:[1],paint:0xb67e57,eave:4.267,rise:3.379,frame:green})
  mashTun(w)
}
