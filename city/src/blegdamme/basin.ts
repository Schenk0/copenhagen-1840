import {turn} from '../faelled/site'
import {iron,oak,type Yard} from '../faelled/yard'
import {random} from '../geometry'
import {grade} from '../glacis/site'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {board,depth,pool,table,width} from './site'
import {wet} from './wash'
import {waterline} from './water'

const {PI,sin,cos}=Math

function lining({body,trim}:Yard){
  const r=random(180715)
  for(const s of sides)for(const short of [true,false]){
    const f=short?turn(pool,0,s*depth*.5,s>0?0:PI):turn(pool,s*width*.5,0,-s*PI/2)
    const p=(x:number,y:number,n=0)=>f.pos(x,grade+y,n)
    const half=short?.5*width-.036:depth*.5+.039
    const bays=short?4:6
    beam(body.wood,0x433e2b,p(-half,.04),p(half,.04),.073,.131,.004)
    beam(body.wood,0x776044,p(-half,.135),p(half,.135),.079,.108,.008)
    for(let i=0;i<=bays;i++){
      const x=half*(2*i/bays-1)
      if(short&&i===bays)continue
      const h=.216+.082*r()
      beam(body.wood,oak,p(x,-.067,.084),p(x,h,.084),.091,.102,.008,f)
      rod(trim.iron,iron,p(x,.135,-.045),p(x,.135,-.036),.013,7)
      if(i){
        const y=.079+.019*r()
        beam(trim.wood,0x4b4d2e,p(x-.38*r(),y,-.039),p(x-.021,y-.011,-.04),.013,.028,.002)
      }
    }
    for(let i=0;i<5;i++){
      const x=half*(2*r()-1)
      for(let j=0;j<20;j++){
        const a=PI*2*r()
        const w=.051+.108*r(),h=.082+.267*r()
        const base=x+.132*(r()-.5)
        const leaf=(v:number,l:number)=>p(base+w*cos(a)*v*v-l*sin(a),h*v-.022,.193+w*sin(a)*v*v+l*cos(a))
        const c=j%3?0x697b32:0x92843e
        trim.get('chips').quad(c,leaf(0,-.013),leaf(.61,-.011),leaf(.61,.011),leaf(0,.013))
        trim.get('chips').tri(c,leaf(.61,-.011),leaf(1,0),leaf(.61,.011))
      }
    }
  }
}

function slab({body,trim,cloth}:Yard){
  const p=(x:number,y:number,n:number)=>board.pos(x,y+grade,n)
  for(const s of sides){
    const n=s*.455
    for(const x of [-.176,.347]){
      beam(body.wood,0x5f4b39,p(x,-.076,n),p(x,table-.071,n),.092,.087,.007,board)
      rod(trim.iron,iron,p(x,table-.104,n+.044*s),p(x,table-.104,n+.054*s),.013)
    }
    beam(body.wood,oak,p(-.217,table-.119,n),p(.415,table-.119,n),.096,.076,.008)
    beam(body.wood,oak,p(-.162,.094,n),p(.347,table-.146,n),.063,.061,.006)
  }
  for(let i=-2;i<=2;i++){
    const n=.227*i
    beam(body.wood,i%2?0x896240:0x6f4a31,p(-.264,table-.041,n),p(.436,table-.041,n),.223,.082,.008)
    if(Math.abs(i)===2)for(const x of [-.176,.347])
      rod(trim.iron,iron,p(x,table-.007,n),p(x,table+.002,n),.012,8)
  }
  // Double the end back onto the slab under the top layer.
  for(let i=0;i<2;i++)cloth.patch(20,7,.731,{field:i?0xb7af9e:0x948b78,trim:0x606966,braid:0},(u,v)=>({
    p:p(-.193+.556*v,table+.016+.019*i+.004*sin(3.84*v+9.36*u),(u-.5)*.732+.012*sin(4*v+i)),
    grain:[u*.732,v*.556],slack:0,hem:.556*Math.min(v,1-v)
  }))
  // The beat lands on a flat patch. The rinsed end drapes over the
  // front of the plank and gathers at the surface of the water.
  const path=[
    [-.292,.627],[-.278,.706],[-.219,.741],[-.16,.773],[-.081,.781],
    [.018,.77],[.127,wet],[.261,wet],[.346,.752],[.423,.735],[.452,.708],
    [.463,.636],[.453,.571],[.487,.47],[.506,.36],[.534,.26],[.559,.175],
    [.619,.102],[.686,.08],[.768,waterline+.008],[.852,waterline-.036]
  ]
  cloth.patch(24,path.length-1,.719,{field:0xc2b7a2,trim:0x69787e,braid:0},(u,v)=>{
    const [x,h]=path[Math.round(v*(path.length-1))]
    const amplitude=h<.721?1:x>.055&&x<.277?0:.317
    const a=amplitude*(.016*sin(19*u+v*1.12)+.013*sin(37*u-2.871*v))
    return {p:p(x+(v>.45?a:0),h+a*(v>.47?.38:1),(u-.5)*.732+.019*sin(2*PI*v)),
      grain:[u*.732,v*1.349],slack:0,hem:Math.min(v,1-v)*1.349}
  })
}

export function basin(yard:Yard){
  lining(yard)
  slab(yard)
}
