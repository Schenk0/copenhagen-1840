import {box} from '../faelled/site'
import {iron,oak,split,type Yard} from '../faelled/yard'
import {clamp,random,type Frame} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {ember,slab,type Market,type Roll} from './fuel'

const {cos,sin,PI}=Math
const pins=[-1.305,-.981,-.661,-.344,.021,.349,.657]
const wood=[0x835338,0x94613a,0x60402a,0x715235]
const line=0xac8959

function stakes({body,trim,cloth}:Yard,f:Frame,r:Roll,high:number,coal:boolean){
  const d=high-1.347
  const top=(t:number)=>high-.063*sin(PI*t)
  const clothDye={field:0x9e886a,trim:0x5e4938,braid:0}
  for(const s of sides){
    const from=f.pos(-1.401,high,.798*s),to=f.pos(.725,high,.798*s)
    beam(body.wood,oak,from,to,.058,.06,0)
    for(const [i,x] of pins.entries()){
      const n=.798*s
      const h=high+.13+.053*r()
      const a=f.pos(x,1.355,.705*s),b=f.pos(x-.014,h,n+.029*s)
      beam(body.wood,wood[i%4],a,b,.052,.054,.003)
      trim.wood.post(split,f.point(x-.014,n+.029*s),h,h+.003,.023,.022,6)
      trim.iron.post(iron,f.point(x,.71*s),1.349,1.416,.041,.039,6)
      for(const j of [0,1]){
        const v=high-.009+.024*j
        rod(trim.wood,line,f.pos(x-.049,v-.032*s,n),f.pos(x+.024,v+.029*s,n+.068*s),.013,5)
        rod(trim.wood,line,f.pos(x+.024,v+.029*s,n+.068*s),f.pos(x+.057,v+.053*s,n),.013,5)
      }
    }
    const edge=s<0?-1.305:.657
    beam(body.wood,split,f.pos(edge,high,-.848),f.pos(edge,high,.848),.062,.057,0)
    for(const n of [-.42,0,.42])
      beam(body.wood,oak,f.pos(edge,1.361,n),f.pos(edge+s*.027,high+.086,n*1.092),.051,.045,0)
    if(coal){
      cloth.patch(22,4,2,clothDye,(u,v)=>{
        const lift=.021*cos(u*39)*sin(PI*v)
        return {p:f.pos(-1.296+u*1.94,1.338+(top(u)-1.338)*v,s*(.63+.114*v+lift)),
          grain:[1.94*u,d*v],slack:.057*sin(PI*v),hem:d*(1-v)}
      })
      cloth.patch(13,3,1.463,clothDye,(u,v)=>({
        p:f.pos(edge-.027*s,1.338+d*v,(u-.5)*(1.26+.218*v)),grain:[u*1.463,d*v],slack:0,hem:d*(1-v)
      }))
    }
  }
}

function rise(u:number,v:number){
  return .496*Math.pow(16*u*(1-u)*v*(1-v),.69)
}

// A cover pulled back to expose the charcoal. The cloth folds over
// the two rails and into a loose flap. The tied corner stays still.
function cover({cloth}:Yard,f:Frame,high:number,near:boolean){
  const spec={field:near?0xb7a58a:0xaa947a,trim:near?0x773f32:0x414951,braid:3}
  for(const s of sides){
    const side=s<0?1:.64
    const base=near?.049:-.586
    const x=(u:number,v:number)=>.693-(.692-base)*(1-u)*(1+.23*s*v)
    const crease=(u:number,v:number)=>.032*cos(23*u+1.6*v)+.013*sin(49*u-v)
    const start=(u:number,v:number)=>high+.121+crease(u,v)-.017*u
    cloth.patch(17,9,.69-base,spec,(u,v)=>({
      p:f.pos(x(u,v),start(u,v)+rise(clamp((x(u,v)+1.273)/1.973,0,1),.5+.5*v),v*s*.872),
      grain:[u*(.69-base),v*1.028],slack:.067*sin(v*PI),hem:1.28-v
    }))
    cloth.patch(17,9,.69-base,spec,(u,v)=>{
      const fall=side*v*(.59+.229*sin(PI*u)-.122*u)
      const wave=sin(v*PI)*.024+v*crease(u,v)
      return {p:f.pos(x(u,1)-.059*v*v,start(u,1)-fall,s*(.872+wave+.021*v)),
        grain:[u*(.69-base),1.028+fall],slack:.238*v*v*sin(PI*u),hem:.741*side*(1-v)}
    })
  }
}

// A low, broad angular ridge with split charcoal billets on its flanks.
function charcoal({body,trim}:Yard,f:Frame,r:Roll,high:number,near:boolean){
  const at=(u:number,v:number)=>{
    const x=-1.273+u*1.89,n=(v-.5)*1.421
    return f.pos(x,high-.013+rise(u,v)+.056*sin(37.1*u+15.2*v),n)
  }
  for(let i=0;i<13;i++)for(let j=0;j<9;j++){
    const u=i/13,v=j/9
    body.wood.quad(0x272729,at(u,v),at(u+1/13,v),at(u+1/13,v+1/9),at(u,v+1/9))
  }
  for(let i=0;i<(near?198:92);i++){
    const u=r()*(near?.638:.291)+.036,v=r()*.916+.043
    ember(trim.wood,r,f,-1.273+1.89*u,at(u,v)[1]+.009,(v-.5)*1.421,.11+.14*r())
  }
}

function peat({body,peat}:Market,f:Frame,r:Roll,high:number){
  body.stone.box(0x362a23,f,-.323,(high+1.351)*.5,0,1.832,high-1.351,1.202)
  for(let level=0;level<9;level++){
    const h=1.437+.098*level
    const n=level>7?3:level>6?4:5
    for(const s of sides){
      for(let j=0;j<7;j++){
        const x=-1.156+j*.274+.034*(r()-.5)
        if(level>7&&(j===0||j===6))continue
        slab(peat,r,f,x,h,s*(n*.132+.029*r()))
      }
      if(level<6)for(let k=-4;k<=4;k++)
        slab(peat,r,f,-.327+s*.879,h,k*.14,.151)
    }
    if(level>5){
      for(let j=-n+1;j<n;j++)for(let k=0;k<7;k++){
        if(level===8&&(k===0||k===6||r()<.253))continue
        slab(peat,r,f,-1.151+k*.274,h,j*.138)
      }
    }
  }
  for(const x of [-.966,.311])for(const s of sides){
    const top=f.pos(x-.038,2.295,0)
    const edge=f.pos(x,2.271,.513*s)
    const side=f.pos(x,high+.03,.834*s)
    const loop=f.pos(x+.226,1.404,.757*s)
    for(const [a,b] of [[top,edge],[edge,side],[side,loop]])
      rod(body.wood,line,a,b,.018)
  }
}

export function wagonBody(f:Frame,tone:number){
  const put=dress(f)
  put('wain',0,0,0,0,1,0,0,tone)
  put('shafts',.976,0,0,0,1,0,0,tone)
  const angle=Math.atan2(f.dz,f.dx)
  groundContact(f.point(0,0),angle,4.963,2.702,.881)
  groundContact(f.point(3.123,0),angle,2.728,1.189,.726)
  for(const s of sides)for(const fore of [true,false]){
    const x=fore?.976:-.973
    put(fore?'forewheel':'hindwheel',x,fore?.519:.636,s*.769,s<0?0:PI,1,0,0,tone)
    groundContact(f.point(x,s*.769),angle,.561,.311,.87)
  }
  prop(box(f,-.016,0,3.151,1.844))
  prop(box(f,3.056,0,3.003,1.178))
}

export function laden(yard:Market,f:Frame,coal:boolean,near:boolean,seed:number,empty=false){
  wagonBody(f,coal?0xc2aa92:0xc2bdb2)
  const r=random(seed)
  const high=coal?near?2.071:1.931:1.98
  stakes(yard,f,r,high,coal)
  if(empty)return
  if(coal){
    charcoal(yard,f,r,high,near)
    cover(yard,f,high,near)
  }else peat(yard,f,r,high)
}
