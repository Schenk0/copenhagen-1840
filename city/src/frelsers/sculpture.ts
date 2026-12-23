import {type Batch,type Frame,type P} from '../geometry'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {gold,spire,type Frelsers} from './fabric'
import {axis,drumSide,face,stoneTop,tau,tower,vase} from './site'

type Ring=[height:number,x:number,n:number,rx:number,rn:number]

function model(b:Batch,c:number,g:Frame,base:number){
  const at=(u:number,h:number,n:number)=>g.pos(u,base+h,n)
  function loft(shape:Ring[],folds=0,sides=12){
    const p=(j:number,i:number)=>{
      const [y,x,n,r,d]=shape[j]
      const a=i*tau/sides
      const crease=1+folds*Math.sin(6*a+j*.404)+.46*folds*Math.cos(4*a+j*.194)
      return at(x+r*crease*Math.cos(a),y+folds*.153*Math.sin(3*a+j*.376),n+d*crease*Math.sin(a))
    }
    for(let i=0;i<sides;i++)for(let j=1;j<shape.length;j++){
      b.quad(c,p(j-1,i),p(j,i),p(j,i+1),p(j-1,i+1))
    }
  }
  const ball=(x:number,y:number,n:number,r:number,h=r)=>sphere(b,c,g,x,base+y,n,r,8,h)
  function head(x:number,y:number,n:number,d:number){
    ball(x,y,n,.191,.244)
    ball(x,y+.13,n-.051,.209,.179)
    ball(x-.043*d,y-.046,n+.163,.059,.074)
    ball(x-d*.047,y-.176,n+.077,.144,.153)
    for(let i=0;i<9;i++){
      const a=i*.542-.672
      ball(x+.166*Math.cos(a),y+.061+.042*Math.sin(8*a),n-.163*Math.sin(a),.067,.14)
    }
  }
  return {at,loft,ball,head}
}

function evangelist(w:Frelsers,i:number){
  const g=drumSide(i*2+1,6.158)
  const b=w.steeple.stone,c=0x594f42
  const s=i%2===0?1:-1
  const {at,loft,head,ball}=model(b,c,g,stoneTop+.389)
  b.box(0x756957,g,0,stoneTop+.155,-.151,1.321,.467,1.193)
  loft([[-.05,.05,-.067,.418,.55],[.231,0,-.183,.46,.452],[.491,.024,.052,.511,.613],
    [.752,.071,.016,.508,.711],[.918,.03,-.084,.403,.457],[1.139,-.04,-.211,.389,.326],
    [1.459,-.097*s,-.183,.47,.283],[1.589,-.093*s,-.129,.32,.256],[1.673,-.071*s,-.116,.162,.179]
  ],.123,18)
  head(-.108*s,1.819+i*.016,-.024,s)
  for(const a of [-1,1]){
    const elbow=at(a*.503-s*.091,1.058+a*.087,-.01)
    const hand=at(a*.179+.041,1.172+s*.154*a,.332)
    rod(b,c,at(a*.294-.082*s,1.452,-.099),elbow,.196,7)
    rod(b,c,elbow,hand,.132,7)
    ball(a*.173+.046,1.162+s*.154*a,.318,.106)
    const knee=at(a*.271,.716,.514)
    rod(b,c,knee,at(a*.212+.079*s,.084,.569),.141,7)
    ball(a*.216+.093*s,.06,.653,.145,.096)
    rod(b,c,at(.437*a,.662,.137),at(.487*a,.031,.326),.059,6)
  }
  const corner=(u:number,h:number,d:number)=>at(u+.086*s,1.103+h+.211*u*s,.331-.233*h+d)
  for(const a of [-1,1]){
    const p=corner(0,0,.052),q=corner(a*.291,0,.139)
    const r=corner(a*.291,.341,.139),z=corner(0,.341,.052)
    b.quad(c,p,q,r,z)
    b.quad(0x887964,r,z,corner(0,.374,.019),corner(a*.29,.374,.11))
  }
}

// Høvinghof's figure was given exaggerated proportions so that the
// gesture and the folds would read against the sky from the quays.
function standard(w:Frelsers,base:number){
  const b=w.bright
  const g=face(tower,0,tower+.389,1)
  const {at,loft,ball,head}=model(b,gold,g,base)
  for(const s of [-1,1]){
    const k=s===1?.061:.214
    loft([[-.041,s*.171,k-.111,.115,.196],[.093,s*.16,k-.093,.086,.128],[.389,s*.156,k-.154,.115,.128],
      [.646,s*.162,k-.116,.123,.154],[.931,s*.168,k+.043,.108,.13],[1.143,s*.167,k,.153,.211],
      [1.499,s*.153,k*.134,.173,.219]],0,10)
    ball(.184*s,.028,k+.023,.128,.081)
  }
  loft([[1.011,.092,-.041,.414,.331],[1.265,.046,-.024,.374,.341],[1.347,.024,.015,.387,.347],
    [1.556,.009,.009,.313,.288],[1.587,-.013,.018,.28,.272],[1.679,-.014,.016,.324,.298],
    [1.779,-.028,.002,.237,.241],[1.993,-.045,.019,.287,.233],[2.143,-.059,0,.322,.232],
    [2.302,-.063,0,.367,.238],[2.4,-.052,-.007,.285,.169],[2.476,-.039,.031,.123,.126],
    [2.594,-.021,.038,.112,.118]],.114,21)
  loft([[1.011,.473,0,.092,.259],[1.313,.417,.026,.148,.284],[1.653,.232,.023,.174,.252],
    [1.779,.12,0,.163,.262]],.168)
  head(-.048,2.685,.062,1)
  for(const [x,y,z,dx,dy,dz,r] of [
    [.22,2.302,0,.561,1.987,.18,.117],[.561,1.987,.18,.424,2.671,.323,.093],
    [-.311,2.291,.008,-.511,1.947,.247,.131],[-.512,1.947,.247,-.079,1.906,.365,.105],
    [-.341,2.305,.084,.152,1.852,.221,.112],[-.288,2.116,.155,.263,1.798,.222,.083],
    [.272,1.61,.146,-.324,1.368,.231,.069],
  ])rod(b,gold,at(x,y,z),at(dx,dy,dz),r,8)
  ball(.563,2.022,.19,.114)
  ball(.424,2.696,.323,.112,.127)
  ball(-.031,1.909,.35,.103,.119)
  const high=90-base
  rod(b,gold,at(.413,-.07,.33),at(.413,high-.065,.33),.028,9)
  ball(.414,high-.046,.33,.049)
  const pole=(l:number,h:number)=>at(.414+l,high-.161-h-l*.077,.334+.099*Math.sin(l*8))
  for(let i=0;i<10;i++){
    const u=i*.119,v=u+.119
    const cut=(j:number)=>Math.max(0,j-.668)*.47
    b.quad(gold,pole(u,0),pole(v,0),pole(v,.244-cut(v)),pole(u,.244-cut(u)))
    b.quad(gold,pole(u,.242+cut(u)),pole(v,.242+cut(v)),pole(v,.526),pole(u,.526))
  }
}

export function sculpture(w:Frelsers){
  const stem:P[]=[
    [-.133,.618],[1.654,.693],[1.727,.808],[1.747,.859],[1.779,.957],[1.856,.948],[1.912,.893],
    [2.134,.73],[2.194,.47],[2.234,.489],[2.32,.481],[2.376,.318],[2.612,.246],[2.681,.317],[2.776,.338],[2.868,.243]
  ]
  turnings(w.steeple.iron,spire,axis,tower,0,[[vase-.34,.682],[vase+1.861,.697],[vase+1.933,.82]],32)
  turnings(w.bright,gold,axis,tower,0,stem.slice(1).map(([y,r])=>[y+vase+.201,r]),40)
  sphere(w.globe,gold,axis,tower,84.698,0,1.247,42)
  standard(w,85.94)
  for(let i=0;i<4;i++)evangelist(w,i)
}
