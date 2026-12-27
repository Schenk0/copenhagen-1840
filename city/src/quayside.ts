import * as T from 'three'
import { type Frame,type V,along,random } from './geometry'
import { dress } from './models'
import { rod } from './moulding'
import { beam,Docks,ring } from './timbers'
import { texture } from './surfaces'
import { prop } from './world'
import { rectangle,stand } from './placement'
import { groundContact } from './traffic'
import sand from '../assets/havn/gravelly_sand.webp'
import ridges from '../assets/havn/gravelly_sand-n.webp'

const sides=[-1,1]
const nail=0x473d32
const planks=[0x967848,0x89724d,0x927c54,0x987e55,0x88744d,0x8d734d]

function block(f:Frame,u:number,n:number,w:number,d:number){
  prop(rectangle(f,u,n,w,d))
  groundContact(f.point(u,n),Math.atan2(f.dz,f.dx),w,d,.83)
}

// The two views look in opposite directions. The furled dark shapes in
// Neubourg are on the side hidden from view in Henriques's painting.
function shed(d:Docks,f:Frame,x:number,depth:number,length:number,width:number,coats=false){
  const put=dress(f)
  const r=random(Math.round(529*x))
  const pine=()=>planks[Math.floor(planks.length*r())]
  const eave=1.664,peak=2.431,half=width*.5
  const p=(u:number,h:number,n:number)=>f.pos(x+u,h,depth+n)
  const spar=(a:V,b:V,w:number,t:number,c=pine())=>beam(d.pine,c,a,b,w,t,.004,f)
  const boardCount=Math.round(length/.241)
  const spacing=length/boardCount
  block(f,x,depth+length*.5,width+.106,length+.194)
  for(const s of sides){
    const u=s*half
    for(let i=0;i<boardCount;i++){
      const n=(i+.5)*spacing
      const wobble=.004*r()
      spar(p(u,-.064,n),p(u+wobble,eave,n),spacing-.0026,.053)
      for(const h of [.176,.241,1.473]){
        rod(d.iron,nail,p(u,h,n),p(u+s*.039,h,n),.008)
      }
    }
    for(const i of [0,.333,.666,1]){
      const n=i*length
      spar(p(u+s*.051,-.047,n),p(u+s*.051,eave-.02,n),.067,.048,0x736344)
      spar(p(u,eave-.074,n),p(0,peak-.083,n),.09,.117,0x6a5437)
    }
    spar(p(u,.089,0),p(u,.089,length),.098,.088,0x655039)
    spar(p(u,eave-.058,-.064),p(u,eave-.058,length+.064),.141,.089,0x574a33)
    const span=half+.124
    const count=Math.ceil(Math.hypot(span,peak-eave)/.207)
    for(let i=0;i<count;i++){
      const t=(i+.5)/count*span
      const h=peak-(peak-eave)/half*t
      const dz=.015*r()
      spar(p(s*t,h,-.127-dz),p(s*t,h,length+.137+.028*r()),span/count+.031,.061)
      for(const n of [0,length*.333,length*.666,length]){
        rod(d.iron,nail,p(s*t,h,n),p(s*t,h+.035,n),.011)
      }
    }
    for(const n of [-.099,length+.109]){
      spar(p(0,peak+.022,n),p(s*span,eave-.035,n),.09,.055,0x735938)
    }
  }
  spar(p(0,peak+.047,-.146),p(0,peak+.047,length+.421),.132,.086)
  for(const n of [0,length]){
    const s=n===0?-1:1
    const count=Math.round(width/.186)
    const step=width/count
    for(let i=0;i<count;i++){
      const u=(i+.5)*step-half
      const h=peak-(peak-eave)*Math.abs(u/half)
      spar(p(u,-.047,n),p(u,h,n),.049,step-.0028)
    }
    for(const u of [-half,0,half]){
      spar(p(u,0,n+.044*s),p(u,peak-(peak-eave)*Math.abs(u/half)-.076,n+.044*s),.052,.13)
    }
    for(const h of [.094,1.747]){
      spar(p(-half,h,n+.069*s),p(half,h,n+.069*s),.115,.115,0x6c573e)
    }
    if(n===0)continue
    for(const side of sides){
      const o=n+.083
      for(const h of [.332,1.465]){
        spar(p(half*side,h,o),p((half-.503)*side,h,o),.029,.058,nail)
        rod(d.iron,0x473731,p(half*side,h-.074,o+.022),p(half*side,h+.074,o+.022),.022,8)
        for(const offset of [.144,.406]){
          rod(d.iron,nail,p((half-offset)*side,h,o),p((half-offset)*side,h,o+.029),.014,7)
        }
      }
    }
    spar(p(-.263,1.038,n+.087),p(.167,1.038,n+.087),.037,.044,nail)
    ring(d.iron,0x51412e,f,x+.098,.973,depth+n+.112,.063,.008)
    spar(p(.139,.031,n+.103),p(.117,1.815,n+.188),.098,.094)
  }
  if(coats){
    const loc=[.338,1.571,2.272,3.035]
    for(const [i,n] of loc.entries()){
      const h=1.591-.046*r()
      rod(d.iron,nail,p(half,h,n),p(half+.155,h+.036,n),.016)
      put('oilskin',x+half+.097,h-.005,depth+n,Math.PI*.5,.916+r()*.265,-.019,.087*r(),
        [0xeff4f9,0xcacdd3,0xffdac7,0xbfb5ac][i])
    }
  }
}

function linen(d:Docks,f:Frame,x:number,n:number){
  const at=dress(f)
  const {pos}=f
  const span=7.411
  const height=(t:number)=>3.069+.193*t-.838*t*(1-t)
  for(const i of [0,1]){
    const u=x+i*span
    beam(d.pine,0x80613c,pos(u,0,n),pos(u,3.381,n),.124,.122,.009,f)
    for(const v of [-1,1]){
      beam(d.pine,0x89724d,pos(u,1.421,n),pos(u,.044,n+.56*v),.079,.057,.006)
    }
    for(let j=0;j<4;j++){
      ring(d.iron,0x75644a,f,u,height(i)+j*.014,n,.089,.009,Math.PI*.5)
    }
    block(f,u,n,.189,1.087)
  }
  const knot=(t:number)=>pos(x+span*t,height(t),n)
  for(let i=0;i<32;i++)rod(d.iron,0x796846,knot(i/32),knot((i+1)/32),.0064,5)
  for(const [u,w,colour] of [
    [.756,.81,0xfff9f4],[1.974,1.13,0xe7d1b3],[3.385,.996,0xfffcfa],
    [4.533,.611,0xd78c76],[5.408,.718,0xeeeee5],[6.523,1.073,0xc4c5b2]
  ]){
    const sheet=w>.9
    const y=height(u/span)
    const tilt=Math.atan((height((u+w*.5)/span)-height((u-w*.5)/span))/w)
    at(sheet?'sheet':'towel',x+u,y,n,0,[w/(sheet?1.173:.771),.921+.141*Math.sin(1.59*u),1],0,tilt,colour)
    for(const s of sides){
      const pin=x+u+s*w*.49
      const h=height((pin-x)/span)
      for(const side of sides)beam(d.pine,0x93724b,
        pos(pin,h-.068,n+side*.019),pos(pin,h+.063,n+side*.003),.011,.023,.003,f)
    }
  }
}

// Open sand bins are described at the weigh house and elsewhere along
// the canals. The irregular material surface terminates inside the boards.
function bin(d:Docks,bank:T.Group,f:Frame,x:number,n:number,length:number,width:number,peak:number){
  const seed=random(Math.floor(636*x))
  const p=(u:number,h:number,z:number)=>f.pos(x+u,h,n+z)
  const plank=(a:V,b:V,w:number,h:number,c=0x8a6c45)=>beam(d.pine,c,a,b,w,h,.006,f)
  const l=length/2,v=width/2
  block(f,x,n,length+.22,width+.23)
  for(const side of sides){
    for(let i=0;i<4;i++){
      const h=.092+.213*i
      plank(p(-l,h,side*v),p(l,h,side*v),.051,.216,planks[i])
      plank(p(side*l,h,-v),p(side*l,h,v),.048,.216,planks[5-i])
    }
    for(const u of [-l,0,l]){
      plank(p(u,0,side*(v+.061)),p(u,.92+seed()*.077,side*(v+.061)),.091,.131,0x604e36)
      for(const h of [.116,.299,.485,.724]){
        rod(d.iron,nail,p(u,h,side*v),p(u,h,side*(v+.123)),.012)
      }
    }
    plank(p(side*(l+.071),0,0),p(side*(l+.071),.933,0),.11,.106)
  }
  const grain=(u:number,z:number)=>{
    const stratum=Math.sin(1.679*u+3.038*z)+.691*Math.cos(3.783*u-2.612*z)
    const a=peak-.39*Math.hypot(u+.332,z-.164)
    const b=peak-.063-.47*Math.hypot(u-.913,z+.178)
    const mound=Math.max(a,b)
    const rim=Math.min(l-Math.abs(u),v-Math.abs(z))
    const y=Math.min(.73+.739*rim,mound)+.052*stratum+.013*(seed()-.5)
    return p(u,Math.max(.212,y),z)
  }
  const ud=Math.round(length*16),vd=Math.round(width*16)
  const rows=Array.from({length:vd+1},(_,j)=>
    Array.from({length:ud+1},(_,i)=>grain(length*(i/ud-.5),width*(j/vd-.5))))
  const points=rows.flat()
  const triangles:number[]=[]
  for(let j=0;j<vd;j++)for(let i=0;i<ud;i++){
    const a=j*(ud+1)+i,b=a+ud+1
    triangles.push(a,a+1,b,a+1,b+1,b)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap(([u,,v])=>[u*.789,v*.789]),2))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  const pile=new T.Mesh(geo,sandstone)
  pile.userData.fixedWorld=pile.userData.groundDetail=true
  pile.castShadow=pile.receiveShadow=true
  bank.add(pile)
}
const sandstone=new T.MeshStandardMaterial({map:texture(sand,true),normalMap:texture(ridges),
  normalScale:new T.Vector2(.351,.422),roughness:.913,color:0xfff9e3})

function landing(bank:Frame,east:Frame){
  const at=stand(bank),put=dress(bank)
  // Small quantities came off the boats and were sold on the quay.
  at('hawser',5.762,1.012,-.367,.745)
  at('cask',7.831,1.471,.164,.96)
  at('cask',8.016,.656,.573)
  at('cask',8.742,1.171,-.439,1.06)
  at('sack',9.072,1.697,.78,1.13)
  at('case',12.042,.839,-.051)
  put('bundle',12.161,.347,.834,-.149,.854)
  at('case',12.836,1.298,.313)
  at('washTub',13.841,.861,.872)
  at('sack',14.113,1.471,.375,.972)
  at('sack',13.734,1.578,.168,1.128)
  at('hawser',20.327,1.468)
  at('nested',24.144,.817,.316,1.092)
  at('cask',25.115,1.012,.81)
  at('pail',25.263,1.613,1.03)
  at('washTub',26.171,3.959,.453)
  at('nested',26.103,4.841,.183,.938)
  at('waterPail',25.871,5.483,.471)
  at('hawser',28.983,3.256,-.316,.926)
  at('case',29.53,1.214,.379)
  at('case',30.52,1.273,.426)
  put('sack',29.697,.348,1.193,.113,1.151)
  put('sack',30.122,.348,1.087,.636)
  at('cask',31.119,1.283,-.377,1.078)
  const set=stand(east)
  set('hawser',2.722,1.507,.414,.926)
  set('lumber',6.859,1.196,-.119,.936)
  set('cask',10.493,3.934,.918,.765)
  set('cask',10.617,4.783,.918)
  set('sack',10.988,4.364,.277)
  set('sack',11.233,4.039,-.363,1.123)
  set('sack',11.728,4.052,-.431,.981)
  set('roundwood',23.783,2.228,.191)
  set('deals',24.398,4.013,.079)
}

export function quayside(){
  const g=new T.Group()
  g.name='Ved Stranden'
  g.renderOrder=-2
  const d=new Docks()
  const bank=along([66.19,-26.25],[101.4,-14.2])
  const east=along([101.4,-14.2],[135.39,4.22])
  shed(d,bank,28.034,3.876,3.702,3.031,true)
  linen(d,bank,32.142,3.134)
  shed(d,east,8.064,2.201,3.987,3.519)
  bin(d,g,east,16.414,3.718,3.837,2.035,1.22)
  landing(bank,east)
  d.finish(g)
  const yard=along([-42.19,22.64],[-20.97,11.541])
  bin(d,g,yard,2.315,3.199,3.72,1.914,1.19)
  bin(d,g,yard,7.873,3.441,3.022,1.82,.963)
  d.finish(g)
  return g
}
