import {errands} from '../errands'
import {marketCart} from '../farm'
import {along,dist,type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {office,warehouse} from '../holmen/yard/houses'
import {rectangle} from '../holmen/yard/plan'
import {legend,sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {ensign} from '../toldbod/works'
import {groundContact} from '../traffic'
import {crown} from '../trinity/relief'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {barrier,overheadGate,prop} from '../world'
import {shrubs} from '../latin/planting'
import {bridge,faces,gate,ground,meadow,stable,watch} from './site'

const tar=0x49392e,oak=0x695038,iron=0x302a23,warm=0x8c704e
const granite=[0x978779,0x89796a,0x857a70,0xa5937e,0x8e8070,0x9d8d80,0x786e62]

// Fieldstones laid in broad courses. Separate granite heads throw
// short shadows across the joints on both sides of the entrance.
function curtain({body,trim}:YardWork,f:Frame,width:number,front:boolean){
  const r=random(Math.round(width*327))
  const top=front?1.796:1.591
  const head=front?.711:.453
  const blocks=front?Math.ceil(width/1.53):1
  const stone=body.stone
  stone.box(0x675e55,f,width/2,(top-.136)*.5,0,width+.082,top+.136,.849)
  for(const s of sides){
    let h=-.093
    while(h<top-.01){
      const y=top-h<.57?top:h+.234+.176*r()
      let u=0
      while(u<width-.068){
        const d=width-u<1.381?width-u:.477+r()*.684
        const n=.426+r()*.032
        const colour=granite[Math.floor(r()*granite.length)]
        const a=f.pos(u+.026,h+.009,n*s),b=f.pos(u+.011+r()*.069,y-.01,n*s)
        const c=f.pos(u+d-.022,y-.009,n*s),e=f.pos(u+d-.013-r()*.073,h+.014,n*s)
        trim.stone.quad(colour,a,b,c,e,d*.578,(y-h)*.521)
        if(front||r()<.21){
          trim.stone.quad(0x756858,a,e,f.pos(u+d-.061,h+.013,.41*s),f.pos(u+.039,h+.013,.41*s))
        }
        u+=d
      }
      h=y
    }
  }
  for(let i=0;i<blocks;i++){
    const step=width/blocks,x=step*(i+.5),w=front?step-.417:step+.084
    stone.box(0x8f8475,f,x,top+.008,0,step,.141,.957)
    stone.box(0x847668,f,x,top+head*.5,0,w,head,.837)
    stone.box(0xaa9b85,f,x,top+head,0,w+.062,.143,1.005)
  }
}

// The doors hang open into the court. Keep the whole throat walkable.
function entrance({body,trim}:YardWork){
  const f=gate
  for(const s of sides){
    const u=s*1.854
    body.stone.box(0xa2927b,f,u,1.527,0,.585,3.124,1.21)
    for(const y of [.23,2.658,2.901,3.089]){
      trim.stone.box(y<1?0x7d6e5f:0xb6a48b,f,u,y,0,.707,y<1?.479:.143,1.341)
    }
    const a=at(f,u-.108*s,-.467,Math.PI*.5+.298*s)
    for(let i=0;i<10;i++){
      const x=.081+.161*i
      body.wood.box(i%2?0x534a37:0x5c513e,a,x,1.398,0,.156,2.684,.125)
      trim.wood.box(0x443928,a,x,2.749,0,.154,.027,.129)
    }
    for(const y of [.437,1.624,2.472]){
      body.wood.box(oak,a,.807,y,.093*s,1.626,.166,.084)
      trim.iron.box(iron,a,.756,y,-.079*s,1.535,.125,.061)
      for(const x of [.083,.435,1.468]){
        rod(trim.iron,iron,a.pos(x,y,-.087*s),a.pos(x,y,-.133*s),.033)
      }
    }
    beam(trim.wood,warm,a.pos(.137,.513,.106*s),a.pos(1.528,1.511,.106*s),.058,.113)
    ring(trim.iron,iron,a,1.449,1.273,-.13*s,.105,.023)
    prop(rectangle(a,.048,1.587,-.128,.128))
    prop(rectangle(f,u-.29,u+.29,-.572,.572))
    rod(trim.iron,iron,f.pos(u,2.142,.461),f.pos(u,2.142,1.011),.029)
    body.get('crownGlass').box(0xebc999,f,u,1.928,.955,.212,.314,.215)
    for(const h of [1.761,2.094]){
      trim.iron.box(iron,f,u,h,.955,.293,.059,.298)
    }
    for(const k of sides)for(const d of sides){
      trim.iron.box(iron,f,u+k*.103,1.927,.955+d*.108,.024,.319,.025)
    }
  }
  body.wood.box(tar,f,0,2.951,0,4.145,.306,.856)
  body.wood.box(oak,f,0,3.137,0,4.327,.13,1.018)
  legend(body,f,0,2.965,.513,2.116,.387,['LYNETTEN'])
  body.wood.box(0x633626,f,0,3.489,.117,.962,.767,.407)
  crown(trim,f,0,3.233,.347,.809,true)
  overheadGate(rectangle(f,-1.59,1.59,-.517,.517),2.789)
}

export function lynette(w:YardWork){
  faces.forEach(({f,w:width},i)=>curtain(w,f,width,i<2))
  entrance(w)
  office(w,watch,{paint:0xc2a06c,eave:3.851,rise:2.527,bays:5,door:2,one:true,chimney:[.304,.774]})
  warehouse(w,stable,{paint:0xc99c67,eave:3.676,rise:2.163,bays:4,hatches:[0,2],frame:0x664334})
  const track=along([1957,-1155.44],[2058,-1165.32])
  const verge=shrubs(w.trim,track,283)
  const dirt=[]
  for(let i=0;i<36;i++){
    const x=i*3.097
    const n=(2.371+x*.062)*(i%2?-1:1)
    if(i%4)verge.plant(x,n,.737+.44*Math.sin(i),1.36+(i%4)*.357)
    if(i%3===0)dirt.push([x,.142*Math.sin(i),10.57,2.411+.387*Math.cos(i)])
  }
  verge.finish()
  spread(w.body.group,'Vejen til Lynetten',meadow(track),0,-4,57,6,dirt)
  const mast=along([2063,-1171.66],[2070,-1173])
  ensign(w,mast)
  prop(rectangle(mast,-.129,.129,-.129,.129))
  const f=watch.f
  const put=stand(f)
  put('cask',.371,1.13)
  put('sack',1.058,1.417,.23)
  put('stool',9.547,1.229)
  put('table',10.818,1.24)
  put('case',12.357,1.46,-.177)
  const h=stable.f
  stand(h)('cask',12.851,1.498)
  stand(h)('barrelBasket',11.892,1.281)
  marketCart([2089.112,-1169.556],.087,3,'bundles')
  spread(w.body.group,'Vagten',meadow(f),-16,-2,16,6,[[-7,6,6,3],[7,4,8,2],[-9,1,6,3]])
  for(const [x,y,a] of [[-2.793,1.79,-.49],[3.821,1.349,.64]]){
    onDuty(gate.point(x,y),gate.point(a,8),12,'sentry')
  }
  onDuty(f.point(7.843,1.28),f.point(6,5),13,'watch')
  onDuty(f.point(9.98,2.257),f.point(10.85,1.21),4,'browse')
  onDuty(h.point(6.831,4.38),h.point(7,6),3,'tend')
  errands([[2052,-1165.897],[2058,-1165.893],[2066,-1166.222],[2077,-1164.53],
    [2090,-1165],[2096,-1164],[2095,-1161],[2090,-1161],[2079,-1161.34],[2063,-1164.32],
    [2058,-1164.643],[2052,-1164.612],[2045,-1164],[2041,-1163.14],[2040,-1164.527]],
    [12,3,13],1.017)
}

// The estacade stands in the water. Lower braces just clear the wash
// and the upper timbers bleach in the wind.
export function stakes(w:YardWork){
  const r=random(17361)
  const line:P[]=[[1752,-1421],[1809,-1227],[1857,-1209],[1933,-1187],[1989,-1186],[2078,-1190],[2126,-1183]]
  const wood=w.body.wood
  for(let i=1;i<line.length;i++){
    const f=along(line[i-1],line[i]),d=dist(line[i-1],line[i])
    const length=Math.ceil(d/2.046),step=d/length
    for(let j=0;j<length;j++){
      const high=.971+r()*.351
      const x=j*step
      wood.post(j%2?0x5d4834:0x6a523a,f.point(x,0),-1.42,high,.167,.139,5)
      wood.post(0x92745a,f.point(x,0),high-.072,high+.223,.143,.024,5)
      if(j%4===0){
        beam(wood,tar,f.pos(x,-1.4,-1.166),f.pos(x,.661,-.084),.211,.222,0)
        w.trim.iron.box(iron,f,x,high-.16,0,.314,.119,.306)
      }
    }
    for(const y of [.107,.816])wood.box(tar,f,d*.5,y,.102,d,.173,.181)
  }
}

function boards(w:YardWork,f:Frame,length:number,width:number,rails:boolean){
  const r=random(41985)
  const b=w.body.wood
  const count=Math.ceil(length/.296)
  const h=(x:number,n:number)=>ground(f.point(x,n))+.103
  for(let i=0;i<count;i++){
    const u=length*(i+.5)/count
    const c=[0x8b7357,0x735d4a,0x735d43,0x907658][Math.floor(r()*4)]
    const n=width*.5+.024*r(),d=length*.5/count
    const a=at(f,u,0)
    // The existing grass bank starts to rise before the far abutment.
    // Bed each sleeper across the camber and taper the approaches.
    beam(b,c,f.pos(u,h(u,-n)-.095,-n),f.pos(u,h(u,n)-.095,n),2*d-.002,.19,.003)
    for(const s of sides){
      const offset=width*.421*s
      if(i%2)w.trim.iron.box(iron,a,0,h(u,offset)+.002,offset,.034,.014,.038)
    }
  }
  for(const s of sides){
    const n=(width*.5-.026)*s
    const divisions=Math.round(length/2.339)
    for(let i=0;i<=divisions;i++){
      const u=i*length/divisions,top=rails?1.06:.25,y=h(u,n)
      b.box(tar,f,u,y+(top-.744)*.5,n,.199,top+.744,.196)
      b.box(warm,f,u,y+top+.003,n,.21,.019,.204)
      if(i){
        const x=(i-1)*length/divisions
        for(const z of rails?[.163,.952]:[.121]){
          beam(b,oak,f.pos(x,h(x,n)+z,n),f.pos(u,y+z,n),.147,.149)
        }
      }
      if(rails)w.trim.iron.box(iron,f,u,y+top-.167,n,.208,.16,.207)
    }
    if(rails)barrier([f.point(0,n),f.point(length,n)],'rail')
  }
  groundContact(f.point(length*.5,0),Math.atan2(f.dz,f.dx),length,width,.48)
}

export function crossings(w:YardWork){
  boards(w,bridge,18.181,3.243,true)
  const f=along([1928.32,-1152.6],[1958,-1155.523])
  boards(w,f,29.194,2.021,false)
  for(const [x,side] of [[7,1],[9,1],[11,1],[13,1],[17,-1],[20,-1],[23,-1]]){
    const n=side*1.391
    beam(w.body.wood,tar,f.pos(x-.079,-.57,n+.271*side),f.pos(x,1.411,n),.152,.201)
  }
}
