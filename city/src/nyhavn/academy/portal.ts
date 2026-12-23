import {along,type Frame} from '../../geometry'
import {archFace,sides} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {balustrade,pediment,pilaster} from '../../order'
import {sphere,turnings} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {eave,pearl,stone} from './masonry'
import {front} from './site'

export const spring=3.032,rise=1.773

// The projecting consoles are especially clear in Marstrand's view
// down from the professors' wing, with the sentry below.
function consoleBlock({body,trim}:YardWork,f:Frame,u:number){
  const sec=[
    [.118,4.311],[.571,4.311],[.597,4.463],[.731,4.612],[.932,4.632],
    [1.124,4.747],[1.226,4.985],[1.201,5.121],[1.34,5.141],[1.433,5.243],
    [1.469,5.357],[1.391,5.451],[1.203,5.483],[.011,5.481],[.011,4.311]
  ]
  const at=(i:number,s:number)=>f.pos(u+s*.294,sec[i][1],sec[i][0])
  for(let i=1;i<sec.length;i++){
    body.stone.quad(stone,at(i-1,-1),at(i-1,1),at(i,1),at(i,-1))
    for(const s of sides)body.stone.tri(pearl,at(i-1,s),at(i,s),f.pos(u+s*.294,5.183,.342))
  }
  for(const s of sides){
    const spiral=(step:number)=>{
      const r=.319-.0091*step,a=1.764-step*.316
      return f.pos(u+s*.298,4.976+r*Math.sin(a),.886+r*Math.cos(a))
    }
    for(let i=0;i<30;i++)rod(trim.stone,pearl,spiral(i),spiral(i+1),.048,6)
    sphere(trim.stone,stone,f,u+s*.316,4.985,.886,.076,8)
    for(const k of [1,2,3]){
      const a=f.pos(u+s*.305,4.513+.085*k,.242)
      rod(trim.stone,pearl,a,f.pos(u+s*.302,4.91+.045*k,.633),.036,5)
    }
  }
}

function mask({body,trim}:YardWork,f:Frame,x:number,h:number,n:number){
  const p=(u:number,y:number,d:number)=>f.pos(x+u,h+y,n+d)
  for(const s of sides){
    for(let i=0;i<7;i++){
      const a=i/6,r=.252+.198*a
      const u=s*(.084+r*.481),v=.167-a*.276
      rod(trim.stone,stone,p(u,v,0),p(.415*s+.137*s*a,v+.114,.038),.068,7)
      rod(trim.stone,pearl,p(u,v,.032),p(.368*s+.134*s*a,v+.139,.081),.034,5)
    }
    sphere(body.stone,stone,f,x+s*.182,h+.102,n+.083,.093,7,.096)
    rod(trim.stone,stone,p(s*.111,.028,.23),p(s*.051,-.108,.238),.035,5)
  }
  sphere(body.stone,pearl,f,x,h,n+.127,.183,12,.254)
  for(const s of sides){
    sphere(trim.stone,0x64503a,f,x+s*.073,h+.031,n+.296,.034,7,.024)
    rod(trim.stone,stone,p(s*.16,.109,.213),p(s*.016,.03,.337),.038,6)
    sphere(trim.stone,pearl,f,x+s*.049,h-.131,n+.287,.073,7,.051)
  }
  sphere(trim.stone,0x8e7960,f,x,h-.074,n+.329,.053,8,.047)
}

export function portico(work:YardWork,f:Frame,x:number,width:number,royal:boolean){
  const {body,trim}=work
  const bottom=royal?spring:2.776,curve=royal?rise:1.415
  const h=bottom+curve+(royal?.718:.632)
  const half=width*.5
  const fit=half+(royal?.586:.338)
  const arch=archFace(f,x,bottom,half,curve)
  const cap=royal?5.452:h
  // A square surround against the wall, behind the arch stones.
  for(let i=0;i<22;i++){
    const a=arch(Math.PI*i/22,.115,.083),b=arch(Math.PI*(i+1)/22,.115,.083)
    body.stone.quad(stone,a,b,[b[0],cap,b[2]],[a[0],cap,a[2]])
  }
  for(const s of sides){
    const u=x+s*(fit+half+.115)*.5
    body.stone.box(stone,f,u,(cap+bottom)*.5,.034,fit-half-.115,cap-bottom,.111)
    const b=x+s*(fit-.064)
    raised(body.stone,pearl,f,b,cap*.5,.014,.184,cap,.179,.018)
    trim.stone.box(0x9e8d75,f,b-s*.057,cap*.5,.214,.032,cap,.043)
  }
  course(body.stone,pearl,f,x-fit-.122,x+fit+.122,h,[
    [-.231,.059],[-.231,.202],[-.187,.207],[-.174,.261],[-.107,.306],[-.024,.314],[.026,.321],[.028,-.015]
  ])
  if(!royal){
    pediment(body,f,x,10.03,.168,2.371,.977,stone)
    return
  }
  mask(work,f,x,bottom+curve+.153,.248)
}

export function balcony(work:YardWork){
  const {body,trim}=work
  const {f,w}=front,x=w*.5,h=5.644
  const half=2.258
  for(const s of sides){
    consoleBlock(work,f,x+1.987*s)
    for(const u of [x+s*2.423,x+s*5.842]){
      pilaster(body,trim,f,u,5.61,13.329,0xab8063)
      raised(body.stone,stone,f,u,5.563,.011,.819,.242,.292,.024)
    }
    const a=x+s*half
    const end=along(f.point(a,.029),f.point(a,1.462))
    balustrade(body,trim,end,.711,1.421,0,h,pearl)
  }
  body.stone.box(stone,f,x,h-.114,.673,2*half+.37,.221,1.719)
  course(body.stone,pearl,f,x-half-.232,x+half+.232,h,[
    [-.261,1.22],[-.246,1.473],[-.183,1.482],[-.139,1.56],[-.078,1.572],[-.061,1.621],[.037,1.624],[.039,1.152]
  ])
  balustrade(body,trim,f,x,half*2,1.451,h,pearl)
  balustrade(body,trim,f,x,12.604,.207,eave+.102,stone)
  for(const t of [-1,0,1]){
    const u=x+t*6.121
    raised(body.stone,stone,f,u,eave+.573,.081,.876,1.178,.479,.03)
    body.stone.box(pearl,f,u,eave+1.113,.207,1.02,.185,.695)
  }
  mask(work,f,x,10.062,.319)
}

// An anonymous dark bust in a shell niche. The two faces of the gallery
// both have a pair of niches either side of the window in the cupola room.
export function niche(work:YardWork,f:Frame,x:number){
  const {body,trim}=work
  const y=6.38,h=2.931
  const c=0x59483c
  const a=archFace(f,x,y+1.996,.755,.742)
  body.stone.box(0x907660,f,x,y+.988,.037,1.567,2.041,.133)
  const centre=f.pos(x,y+1.991,.123)
  for(let i=0;i<17;i++){
    const l=i*Math.PI/17,r=(i+1)*Math.PI/17
    body.stone.tri(i%2?stone:pearl,centre,a(l,0,.219),a(r,0,.219))
    body.stone.quad(pearl,a(l,.024,.193),a(r,.024,.193),a(r,.171,.189),a(l,.171,.189))
    rod(trim.stone,pearl,centre,a(l,0,.227),.018,5)
  }
  for(const s of sides){
    const u=x+s*.838
    body.stone.box(pearl,f,u,y+1.365,.044,.176,2.732,.191)
    body.stone.box(stone,f,u,y+2.005,.089,.261,.109,.277)
  }
  body.stone.box(pearl,f,x,y-.063,.151,2.107,.186,.592)
  body.stone.box(pearl,f,x,y+h,.127,2.232,.189,.387)
  turnings(body.iron,c,f,x,.243,[[y,.381],[y+.103,.383],[y+.146,.276],[y+.643,.214],
    [y+.691,.313],[y+.797,.317],[y+.833,.147],[y+1.049,.183]],9)
  sphere(trim.iron,c,f,x,y+1.04,.232,.329,9,.195)
  sphere(trim.iron,c,f,x,y+1.379,.269,.174,13,.238)
  for(const s of sides)rod(trim.iron,c,f.pos(x+s*.321,y+1.087,.234),f.pos(x+s*.061,y+1.224,.246),.089,7)
}
