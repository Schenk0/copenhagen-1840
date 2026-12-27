import {along,type Batch,type Frame} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {gilding} from './frame'
import {axis,bay} from './plan'
import {brass,ink} from './street'

const {sin,PI}=Math

// Cut the little brig twice. The sign over the pavement carries its
// livery on either side. Its smaller twin runs between the second and
// third cards on the stage.
export function brig(b:Batch,f:Frame,y:number,k=1){
  const at=(x:number,h:number,n=0)=>f.pos(x*k,y+h*k,n*k)
  const spar=(x:number,h:number,u:number,v:number,r:number,n=0,c=ink)=>
    rod(b,c,at(x,h,n),at(u,v,n),r*k,5)
  const paint=k>1?0x193e40:0x263645,down=k>1?0xc38d41:0x96372c,cloth=k>1?0xffdc86:0xfff0ce
  const lines=[
    [-.257,.072,.126],[-.215,.003,.121],[-.173,-.027,.1],[.134,-.034,.098],[.194,-.001,.108],[.249,.106,.12]
  ]
  function ribbon(s:number){
    const hull=(i:number,l:number)=>at(lines[i][0],Math.max(lines[i][1],lines[i][2]-l),s*.013)
    for(let i=1;i<lines.length;i++){
      const bands=[0,.011,.036,.061,.16]
      for(let j=1;j<bands.length;j++){
        const a=bands[j-1],d=bands[j]
        b.quad([gilding,paint,cloth,down][j-1],hull(i-1,d),hull(i-1,a),hull(i,a),hull(i,d))
      }
    }
    for(let i=-5;i<=5;i++){
      const x=i*.033,h=.049+.006*(i/5)**2
      b.quad(ink,at(x-.008,h-.007,s*.015),at(x-.008,h+.007,s*.015),
        at(x+.008,h+.007,s*.015),at(x+.008,h-.007,s*.015))
    }
    for(let j=0;j<4;j++){
      const x=-.245+j*.017
      b.quad(0xffcb61,at(x,.088,s*.015),at(x,.103,s*.015),at(x+.009,.103,s*.015),at(x+.009,.088,s*.015))
    }
  }
  ribbon(1)
  if(k>1){
    ribbon(-1)
    for(let i=1;i<lines.length;i++)for(const j of [1,2]){
      const p=(a:number,s:number)=>at(lines[a][0],lines[a][j],.013*s)
      b.quad(j===1?down:brass,p(i-1,-1),p(i-1,1),p(i,1),p(i,-1))
    }
  }
  // Standing rigging behind the colour plates. A vertical fold in each
  // square sail lets the ochre lining catch the light from the upper rail.
  for(const [x,peak] of [[-.079,.464],[.102,.421]]){
    spar(x,.094,x-.021,peak,.005)
    for(const s of sides)spar(x+s*.059,.098,x-.014,peak*.81,.0016,-.012)
    for(let j=0;j<3;j++){
      const top=peak-.054-j*.092,u=x-.04+.012*j,w=.094+.025*j,height=.071+.008*j
      spar(u-w*.564,top,u+w*.83,top,.0036)
      const panel=(i:number,hem:boolean)=>{
        const t=i/5,arch=sin(PI*t)
        const v=hem?height+.012*arch:.005*arch
        return at(u+(t-.5)*w*(hem?1.175:1)+.021*t+(hem?.032:0),top-v,.003+.011*arch)
      }
      for(let i=0;i<5;i++){
        const col=i===0?0xc99253:i===1?0xe8c783:i===4?0xf9df9e:cloth
        b.quad(col,panel(i,true),panel(i,false),panel(i+1,false),panel(i+1,true))
      }
    }
  }
  spar(-.101,.457,.082,.413,.0015)
  spar(.082,.413,.336,.145,.0015)
  spar(.157,.098,.337,.145,.0047,0,brass)
  spar(-.098,.431,-.225,.112,.0015,-.011)
  b.tri(cloth,at(.158,.326),at(.193,.161),at(.302,.153))
  b.tri(0xd0a66d,at(.158,.326),at(.151,.169),at(.193,.161))
  b.quad(0xf1d596,at(-.203,.13),at(-.243,.254),at(-.14,.287),at(-.119,.114))
  spar(-.243,.254,-.113,.296,.003)
  spar(-.257,.116,-.285,.251,.003)
  // Red ensign with the off-centre cross.
  const flag=(x:number,v:number,u:number,h:number,c:number,n:number)=>{
    const p=(a:number,t:number)=>at(-.283-a*.091,.245-.069*t-.013*a,n)
    b.quad(c,p(x,h),p(x,v),p(u,v),p(u,h))
  }
  flag(0,0,1,1,0xc22423,0)
  flag(.287,0,.4,1,0xffefd7,.002)
  flag(0,.419,1,.567,0xffefd7,.003)
  b.tri(0xb72d27,at(-.099,.462),at(-.216,.48),at(-.099,.425))
}

export function hangingSign({iron,wood}:Work){
  const x=2*bay+.017
  const rail=along(axis.point(x,.297),axis.point(x+.912,1.879))
  const f=shifted(rail,.973,0),p=f.pos
  const dark=0x342f2b,bar=4.859,high=3.61,k=2.126
  iron.box(dark,axis,x,bar+.21,.143,.123,.593,.307)
  iron.box(dark,f,0,bar,0,2.056,.059,.046)
  rod(iron,dark,p(-.949,bar+.452,0),p(.651,bar,0),.017,6)
  for(const u of [-.931,.942]){
    sphere(iron,brass,f,u,bar,0,.056,8)
    iron.box(brass,f,u-.058,bar,0,.032,.092,.068)
  }
  for(const [u,v] of [[-.1,.461],[.081,.418]]){
    rod(iron,dark,p(u*k,high+v*k,0),p(u*4.33,bar,0),.007,5)
    sphere(iron,gilding,f,u*4.33,bar-.035,0,.031,7)
  }
  brig(wood,f,high,k)
}
