import {brokenMast} from './mast'
import {barrow} from '../carts'
import {along,type Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at,platform} from '../orlog/site'
import {guard} from '../quintus/battery'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {shot} from './arsenal'
import {block,blue,brass,hands,hemp,iron,line,oak,pine,red,tar,yaw} from './kit'
import {battery,watch} from './site'

const {PI,cos,sin}=Math

function glass(w:YardWork,f:Frame){
  const b=w.trim.iron,p=f.pos
  for(let i=0;i<3;i++){
    const a=PI*i*2/3
    const base=p(.573*cos(a),0,.573*sin(a))
    const hub=p(.097*cos(a),1.277,.097*sin(a))
    rod(w.body.wood,oak,base,hub,.048)
    rod(b,brass,base,p(.541*cos(a),.084,.541*sin(a)),.055)
  }
  turnings(b,brass,f,0,0,[[1.21,.087],[1.256,.167],[1.314,.167],[1.337,.064],[1.49,.051]],12)
  for(const s of sides)b.box(iron,f,0,1.49,.091*s,.041,.197,.028)
  const bore=(x:number)=>p(x,1.579+x*.082,0)
  for(const [a,d,r,c]of [[-.619,-.449,.044,brass],[-.475,.281,.067,0x423129],
    [.25,.732,.074,brass],[.589,.851,.088,0xb38a48],[.846,.857,.071,0x203337]]){
    rod(b,c,bore(a),bore(d),r,13)
  }
  for(const x of [-.61,-.491,-.25,.17,.296,.542,.827]){
    const r=x<-.5?.067:x>.452?.096:.08
    rod(b,brass,bore(x-.016),bore(x+.016),r,12)
  }
  sphere(b,0x415055,f,.856,1.649,0,.066)
  block(f,0,0,1.091,1.118)
}

function officer(w:YardWork){
  const f=watch,p=f.pos,b=w.body.wood
  const cloth=new MarketCloth()
  for(const s of sides){
    const u=s*1.551
    for(const d of sides){
      const n=d*1.181
      b.box(blue,f,u,1.26,n,.118,2.553,.123)
      b.box(red,f,u,.268,n,.151,.519,.139)
      beam(b,pine,p(u,1.982,n),p(u*.623,2.438,n),.091,.081)
    }
    beam(b,tar,p(u,2.392,-1.482),p(u,3.291,0),.087,.098)
    beam(b,tar,p(u,2.392,1.482),p(u,3.291,0),.087,.098)
    b.box(tar,f,0,2.391,s*1.186,3.587,.148,.168)
    cloth.patch(18,9,3.644,{field:0xdbcdac,trim:red,braid:1},(u,v)=>({
      p:p((u-.5)*3.644,3.349-v*.963-.151*sin(PI*v),s*1.491*v),
      grain:[u*3.64,v*1.75],slack:.243*sin(PI*v),hem:1.75*(1-v)
    }))
    for(let i=0;i<15;i++){
      const colour=i%2?0xa64d38:0xe9dbb9
      cloth.patch(3,3,.243,{field:colour,trim:colour,braid:0},(u,v)=>({
        p:p((u+i-7.5)*.243,2.405-(.202+.079*sin(PI*u))*v,s*1.492),
        grain:[u,v],slack:.367*v,hem:.148*(1-v)
      }))
    }
  }
  b.box(oak,f,0,3.298,0,3.688,.147,.147)
  // A small streamer shows the direction of the same wind that
  // carries the split national flag on the existing mast behind.
  const x=-1.551,n=1.181
  b.post(oak,f.point(x,n),2.164,5.763,.071,.051,9)
  sphere(w.trim.iron,brass,f,x,5.78,n,.118)
  const g=at(f,x,n,-1.651)
  for(const s of sides){
    const c=s===1?0xefe2c4:0x9c3d2e
    cloth.patch(21,3,3.718,{field:c,trim:c,braid:0},(u,v)=>({
      p:g.pos(.064+u*3.611,5.439-s*v*.273*(1-u)-.291*u,.171*u*sin(8*u+.366*v*s)),
      grain:[u*3.61,v*.52],slack:u*1.992,hem:.1
    }))
  }
  cloth.mesh(w.body.group)
  tally(at(f,-.486,.157,.069))
  glass(w,at(f,-2.974,.702,-1.826))
  const {set,man}=hands(f)
  set('chest',.877,-.674,-.113)
  set('case',2.338,-.923,.163)
  man(-3.568,-.249,-4.413,4.421,4,'watch')
  man(-4.291,-.433,-3.711,.451,13,'talk')
  man(2.581,.523,4.627,6.718,12,'sentry')
}

function rammers(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  for(const s of sides){
    b.box(tar,f,.83*s,.098,0,.191,.193,.986)
    b.box(oak,f,.83*s,.929,0,.167,1.85,.137)
  }
  for(const y of [.271,1.374])b.box(red,f,0,y,0,1.802,.15,.113)
  for(let i=0;i<5;i++){
    const u=(i-2)*.319,y=2.664+.373*sin(i*.719)
    rod(b,pine,p(u,.072,.414),p(u,y,-.101),.039,6)
    if(i%2===0)rod(b,tar,p(u,y-.318,-.036),p(u,y,-.101),.109,9)
    else sphere(w.trim.iron,iron,f,u,y,-.101,.092)
  }
  block(f,0,0,1.874,1.013)
}

// Set the tools beside the two existing lines of saluting guns.
export function lookout(w:YardWork){
  const f=battery,g=(x:number,n:number,a=0)=>at(f,x,n,a)
  const {set,put,man,carry}=hands(f)
  officer(w)
  brokenMast(w)
  const flank=along([1620,-1361],[1679,-1390])
  for(let i=0;i<6;i++){
    const gun=at(flank,i*9.471+4.397,-1.533,-PI/2)
    const {set,man}=hands(gun)
    const d=i%2?-1:1
    set('waterPail',-.873,1.447*d)
    if(i%2===0){
      rammers(w,at(gun,-1.696,3.274,PI/2))
      man(-2.836,2.577,-1.464,2.434,12,'watch')
    }
    if(i===2||i===5){
      man(-.432,-1.677,.275,0,13,'watch')
      man(-1.369,-1.993,-.431,-1.412,3,'talk')
      set('hawser',-2.861,.261,.381,.834)
    }
  }
  for(let i=0;i<4;i++){
    const gun=at(platform,61.35,-15-10.06*i,.271)
    const {set,man}=hands(gun)
    set('tub',-.417,1.746)
    if(i%2===1){
      man(-.463,-1.486,.161,0,13,'watch')
      set('hawser',-2.794,-1.857,.417,.91)
    }else{
      rammers(w,at(gun,-2.899,-2.796,PI/2))
      man(-2.991,-1.183,-.431,-.184,12,'watch')
    }
  }
  guard(w,g(11.262,-23.618,.163))
  guard(w,g(-9.618,-38.921,.187))
  glass(w,g(16.93,-6.926,-1.865))
  man(16.898,-8.156,16.56,-4.673,5,'watch')
  shot(w,g(-28.672,-35.483,-.456),5)
  shot(w,g(-29.983,-36.309,-.456),5)
  shot(w,g(36.824,-18.119,.09),5)
  set('cask',7.443,-21.224)
  set('cask',8.286,-21.153)
  put('hawser',7.438,.892,-21.213,.477,.77)
  barrow(f.point(27.286,-28.574),.093,'empty')
  man(26.472,-29.965,26.394,-28.344,4,'tend')
  barrow(f.point(-11.328,-30.941),yaw(f)-.178,'cargo')
  man(-11.471,-29.684,-9.821,-30.483)
  man(-10.393,-29.422,-11.33,-29.711,5,'talk')
  set('chest',-8.428,-32.276,.34)
  set('cask',-28.743,-41.819)
  set('tub',-27.884,-42.736)
  line(w.trim.wood,hemp,f.pos(-28.719,.847,-41.826),f.pos(-27.876,.339,-42.674),.016,.134)
  for(const [x,z,w,d] of [[1686.27,-1375.38,1.683,1.71],[1665.38,-1360.08,1.683,1.71],
    [1708,-1341.72,3.693,2.172],[1682.89,-1377.81,1.893,.921]]){
    groundContact([x,z],.081,w,d,.638)
  }
  groundContact(watch.point(0,0),yaw(watch),4.082,3.016,.434)
  carry([[-34.138,-36.842],[-22.325,-30.873],[-13.68,-25.804],[-3.881,-24.331],
    [5.516,-26.769],[16.937,-23.067],[21.743,-18.483],[29.823,-18.882],
    [27.195,-22.037],[15.046,-27.614],[2.76,-28.123],[-8.026,-27.347],[-18.216,-30.97],
    [-30.407,-39.374]],[3,12,4,13,3,5],1.039,[0])
}
