import {frame,type Frame,type V} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {rod} from '../moulding'
import type {YardWork} from '../wing'

const tar=0x342d24,cream=0xd6c197,oak=0x836044,canvas=0xe6d7b6,flax=0xc4ad85
const sides=[-1,1]

// A few silhouettes beyond the landing, where Købke leaves a line of
// spars against the sky. Stations run from the square stern to the bow.
function ship({body}:YardWork,cloth:MarketCloth,f:Frame,length:number,brig:boolean,id:number){
  const b=body.wood
  const p=(u:number,h:number,n=0)=>f.pos(length*u,length*h-1.24,length*n)
  const spar=(q:V,a:V,d:number,c=oak)=>rod(b,c,q,a,d*length*.5,6)
  const rope=(a:V,c:V)=>spar(a,c,.00217,tar)
  const breast=(u:number)=>{
    const t=u+.5
    return (.119+.003*t)*(1-.383*(1-t)**5-.983*t**4.7)
  }
  const rise=(u:number)=>.102+.047*(.5-u)**5+.024*(.5+u)**3
  const hull=(u:number,h:number,n:number)=>p(u,rise(u)+h,breast(u)*n)
  const hue=[0x4c4941,0x773d29,0x373b40,0x594234][id]
  for(let i=0;i<14;i++){
    const u=i/14-.5,x=(i+1)/14-.5
    for(const s of sides){
      for(const [a,d,c] of [[-.182,-.056,hue],[-.056,-.032,cream],[-.032,0,tar],[0,.008,flax]]){
        b.quad(c,hull(u,a,s),hull(x,a,s),hull(x,d,s),hull(u,d,s))
      }
      if(brig&&i%2===0&&i!==0){
        const j=u+.033,y=rise(j)-.044
        const pane=(x:number,d:number)=>p(x,y+d,(breast(x)+.002)*s)
        b.quad(tar,pane(j-.015,-.011),pane(j+.015,-.011),pane(j+.015,.011),pane(j-.015,.011))
      }
    }
    b.quad(oak,hull(u,-.011,-1),hull(u,-.011,1),hull(x,-.011,1),hull(x,-.011,-1))
  }
  b.quad(hue,hull(-.5,-.177,-1),hull(-.5,0,-1),hull(-.5,0,1),hull(-.5,-.177,1))
  for(let i=-2;i<=2;i++){
    b.box(cream,f,-.501*length,.123*length-1.24,i*.026*length,.053,.025*length,.022*length)
  }
  const head=p(.712,.261)
  spar(p(.377,.119),head,.017)
  rope(hull(.489,-.079,0),head)
  const mast=(x:number,high:number)=>{
    const low=p(x,.075),top=p(x,high)
    spar(low,p(x,high*.682),.019)
    spar(p(x,high*.669),top,.011)
    b.box(tar,f,x*length,high*.658*length-1.24,0,.058*length,.011*length,.057*length)
    for(const s of sides)for(const d of [0,.054,.107])
      rope(hull(x-d,-.002,s),p(x,high*.656,s*.011))
    return top
  }
  const triangle=(a:V,c:V,d:V,tint=canvas)=>{
    cloth.patch(7,6,length*.24,{field:tint,trim:tint,braid:0},(x,y)=>{
      const mix=(l:number,r:number,m:number)=>l*(1-y)+y*(r*(1-x)+m*x)
      const billow=Math.sin(x*Math.PI)*Math.sin(y*Math.PI)
      return {p:[mix(a[0],c[0],d[0])+length*.042*billow,mix(a[1],c[1],d[1]),mix(a[2],c[2],d[2])],
        slack:billow*1.617,grain:[x*2.236,y*3.661],hem:y}
    })
  }
  const main=mast(brig?-.088:-.044,brig?1.09:1.027)
  const fore=brig?mast(.239,.956):main
  if(brig)rope(main,fore)
  rope(fore,head)
  triangle(fore,p(.657,.244),p(.339,.286,.034))
  triangle(p(brig?.232:-.044,.74),p(.442,.172),p(brig?.242:.088,.183,.029),flax)
  if(brig){
    for(const [x,scale] of [[-.088,1],[.239,.871]]){
      for(const [y,span,drop] of [[.577,.269,.352],[.869,.182,.227],[1.028,.116,.133]]){
        const at=(t:number,u:number)=>{
          const n=t*span*(.977+.149*u),r=Math.cos(Math.PI*.5*t)
          return p(x+n*.336+.107*r*Math.sin(Math.PI*u*.892),
            (y-u*drop-.042*r*u*u)*scale,n)
        }
        spar(at(-1,0),at(1,0),.009,tar)
        for(const s of sides){
          rope(at(s,0),p(x,(y+.099)*scale))
          rope(at(s,0),p(x-.19,.101,s*.072))
        }
        cloth.patch(10,6,span*length*2,{field:y<.6?flax:canvas,trim:canvas,braid:0},(u,v)=>({
          p:at(2*u-1,v),grain:[u*span*10,v*drop*10],slack:v*1.453,hem:1-v
        }))
      }
    }
  }
  const x=brig?-.088:-.044,h=brig?.523:.693
  const yard=p(-.483,h+.17,.176)
  spar(p(x,h),yard,.013)
  spar(p(x,.174),p(-.607,.198,.238),.014)
  rope(main,yard)
  cloth.patch(9,8,.417*length,{field:canvas,trim:flax,braid:0},(u,v)=>{
    const q=.388*u+.119*v*u
    const belly=Math.sin(u*Math.PI)*Math.sin(v*Math.PI)
    return {p:p(x-q,(h+.169*u)*(1-v)+v*(.18+.034*u),.421*q+.119*belly),
      grain:[u*2,v*3],slack:belly,hem:v}
  })
  const staff=p(-.51,.432)
  spar(p(-.478,.118),staff,.007,tar)
  const red=0x952b23,white=0xe8dbc4
  for(const [a,c] of [[0,3],[3,4],[4,10]])for(const [d,b] of [[0,3],[3,4],[4,7]]){
    const tint=a===3||d===3?white:red
    cloth.patch(4,3,1,{field:tint,trim:tint,braid:0},(u,v)=>{
      const x=a+u*(c-a),y=d+v*(b-d)
      return {p:p(-.51-x*.0125,.422-.011*y-.002*x,-.003*x+.005*Math.sin(x)),grain:[x,y],slack:x*.094,hem:7-y}
    })
  }
}

export function roadstead(w:YardWork){
  const sailcloth=new MarketCloth()
  for(const [i,[x,z,l,angle]] of [
    [1390.3,-1619,34,.915],[1462,-1767,23.137,1.662],[1537,-1515,29.3,1.005],[1401,-1397,19.5,2.079],
    // A brig and a smaller coaster beyond the pasture in Købke's direction.
    [1248,-2031,21.5,1.139],[1148,-2068,13.8,1.244]
  ].entries()){
    ship(w,sailcloth,frame([x,z],Math.cos(angle),Math.sin(angle)),l,i%2===0,i)
  }
  sailcloth.mesh(w.body.group)
}
