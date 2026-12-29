import {clamp,type Batch,type V} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {crown} from '../trinity/relief'
import type {YardWork} from '../wing'
import {guns,lift} from './christianDeck'
import {height,length,sheer,ship,railGap} from './gangway'
import {at,brad} from './site'

const p=ship.pos,black=0x342f2b,tar=0x27221d,oak=0x875b36,red=0x854431
const brass=0xb98041,gold=0xd4a15b,buff=0xd9c298,iron=0x40382e,cap=height+.906

// Keep the breadth on deck. Flare below the rail, then draw the stern
// in towards the rudder and rake the stem back to the waterline.
function side(u:number,h:number,s:number,out=0){
  const t=u/length,bow=(1-t)**7,aft=t**8
  const low=clamp((1.788-h)/3.017,0,1.173)
  const high=clamp((height-h)/2.86,0,1)
  const x=u+bow*(1.726*low-1.05)+aft*(.134-2.056*low**2)
  const n=sheer(u)*(1+.047*high**2-(.054+.574*aft)*low**2)
  const level=s<0&&u>=railGap[0]&&u<=railGap[1]&&h<=height?clamp((height-h)/1.21,0,1):1
  return p(x,h+lift(u)*clamp((h+.41)/2,0,1)*level,s*(Math.max(.167,n)+out))
}

function broadside({body,trim}:YardWork,b:Batch){
  const ports=new Map<number,number>()
  for(let i=0;i<15;i++){
    ports.set(3.352+i*3.372,.382)
    if(i<14)ports.set(5.038+i*3.372,2.573)
  }
  const cuts=[0,.619,1.763,...[...ports.keys()].flatMap(u=>[u,u+1.112]),53.444,...railGap,55.25,length].sort((a,d)=>a-d)
  // Start height and paint of each strake. A single UV run passes
  // through all stations including the corners of the port reveals.
  const rows=[[-2.384,0x73513a],[-1.061,tar],[-.452,black],[.143,0xbfa77e],
    [.382,buff],[1.297,0xcab084],[1.543,tar],[1.762,black],[2.315,0xc7ab7b],
    [2.573,0xe3cc9d],[3.488,buff],[3.764,tar],[3.962,black],[4.426,0x3f362c],[4.86,black],[height,black]]
  for(const s of sides){
    for(let i=1;i<cuts.length;i++){
      const a=cuts[i-1],d=cuts[i]
      for(let j=1;j<rows.length;j++){
        const [h,c]=rows[j-1],y=rows[j][0]
        const face=(u:number,z:number,r=0)=>side(u,z,s,r)
        const l=face(a,h),m=face(a,y),n=face(d,y),o=face(d,h)
        if(ports.get(a)===h){
          // Pale shut lids on the lower deck. The upper openings show
          // the depth of the ship's side, with a few lids still shut.
          const shut=h<1||a<7||a>48
          const r=shut?-.052:-.401
          const inner=[face(a,h,r),face(a,y,r),face(d,y,r),face(d,h,r)] as const
          body.wood.quad(shut?0xb7a079:0x151514,...inner)
          const rim=[l,m,n,o]
          for(let k=0;k<4;k++)body.wood.quad(0x5b3e2d,rim[k],rim[(k+1)%4],inner[(k+1)%4],inner[k])
          if(!shut){
            trim.wood.quad(red,m,n,face(d,y+.652,.607),face(a,y+.652,.607))
            beam(trim.wood,tar,face(a,y+.652,.607),face(d,y+.652,.607),.057,.072,0)
          }
          for(const x of [a+.217,d-.217]){
            if(shut)rod(trim.iron,iron,face(x,y,.036),face(x,y-.462,.037),.031,4)
            rod(trim.iron,iron,face(x-.096,y,.041),face(x+.096,y,.041),.045,5)
          }
          continue
        }
        b.tri(c,l,m,n,[h*.361,a*.277],[y*.361,a*.277],[y*.361,d*.277])
        b.tri(c,l,n,o,[h*.361,a*.277],[y*.361,d*.277],[h*.361,d*.277])
      }
      for(const h of [1.525,3.8,4.837]){
        beam(b,tar,side(a,h,s,.053),side(d,h,s,.053),.153,.144,0)
      }
    }
    // Break the cap at the existing brow and at the upper-deck guns.
    const gap=s<0?railGap:[]
    const rim=[...cuts,...guns.flatMap(u=>[u-.445,u+.445])].sort((a,d)=>a-d)
    for(let i=1;i<rim.length;i++){
      const a=rim[i-1],d=rim[i],x=(a+d)*.5
      const deck=(u:number)=>p(u,height,s*sheer(u))
      const foot=(u:number)=>side(u,height,s)
      b.quad(oak,foot(a),deck(a),deck(d),foot(d))
      if(x>gap[0]&&x<gap[1])continue
      const port=guns.some(u=>Math.abs(u-x)<.445)
      const h=port?height+.451:cap
      const inner=(u:number)=>p(u,h+lift(u),s*Math.max(0,sheer(u)-.205))
      body.wood.quad(black,foot(a),side(a,h,s),side(d,h,s),foot(d))
      b.quad(0x66392a,deck(a),inner(a),inner(d),deck(d),.243,(d-a)*.4)
      beam(b,oak,side(a,h,s,-.086),side(d,h,s,-.086),.34,.145,.017)
      rod(trim.wood,gold,side(a,h-.119,s,.021),side(d,h-.119,s,.021),.037,4)
      if(port){
        for(const u of [a,d]){
          if(!guns.some(g=>Math.abs(Math.abs(u-g)-.445)<.001))continue
          beam(b,red,side(u,h,s,-.075),side(u,cap+.062,s,-.075),.264,.114,.008,ship)
        }
      }else if(d-a>.75){
        beam(b,0x9c5037,p(x,height,s*(sheer(x)-.122)),p(x,h+lift(x),s*(sheer(x)-.212)),.132,.144,.012,ship)
      }
    }
  }
  for(const x of [3.911,11.124,43.17,55.84]){
    const pt=brad.point(x<30?x+1:x+17,-.476)
    body.wood.post(tar,pt,-1.774,.522,.222)
    rod(body.wood,0x92734d,side(x,4.62,-1,.034),[pt[0],.327,pt[1]],.053)
  }
}

type Surface=(t:number,h:number,out:number)=>V

// Eckersberg shows one broad bank of stern lights curving round to
// shorter quarter galleries. Two square ports sit below the name.
function stern({body,trim}:YardWork,b:Batch){
  const end:Surface=(t,h,r)=>{
    const a=side(length,h,t),bend=1-t*t
    const x=r+.517*bend
    return [a[0]+ship.dx*x,a[1]+.178*bend,a[2]+ship.dz*x]
  }
  const glazing=(face:Surface,count:number,lo:number,hi:number)=>{
    for(let i=0;i<count;i++){
      const l=i*2/count-1,m=(i+.5)*2/count-1,d=(i+1)*2/count-1
      const strip=(a:number,h:number,c:number,r:number)=>{
        const k=(z:number,s:number)=>face(z,a+h*s,.108)
        trim.wood.quad(c,k(l,0),k(l,1),k(d,1),k(d,0))
        beam(b,c,k(l,0),k(d,0),r,h,0)
      }
      strip(lo-.133,.094,gold,.278)
      strip(hi,.126,brass,.28)
      const pt=(t:number,h:number)=>face(t,h,.072)
      body.iron.quad(i%3?0x344446:0x2d3e42,pt(l,lo-.045),pt(l,hi),pt(d,hi),pt(d,lo-.045))
      for(const t of i?[d]:[l,d])beam(b,brass,face(t,lo-.128,.109),face(t,hi+.094,.109),.126,.157,.01)
      rod(trim.wood,buff,face(m,lo,.113),face(m,hi,.113),.024,4)
      for(let j=1;j<4;j++){
        const h=lo+(hi-lo)*j/4
        rod(trim.wood,buff,face(l,h,.113),face(d,h,.113),.022,4)
      }
    }
  }
  const heights=[-2.384,-1.061,-.452,.143,.382,1.297,1.543,1.762,2.315,2.573,3.488,3.764,3.962,4.426,4.86,height,cap]
  for(let i=0;i<12;i++){
    const l=i/6-1,r=(i+1)/6-1
    for(let j=1;j<heights.length;j++){
      const a=heights[j-1],d=heights[j]
      b.quad(a<-1.061?0x614435:black,end(l,a,0),end(l,d,0),end(r,d,0),end(r,a,0),.207,.486)
    }
    const foot=(t:number)=>p(length,height,t*sheer(length))
    b.quad(0x713d2d,end(l,cap,-.182),end(r,cap,-.182),foot(r),foot(l))
    beam(b,0x874631,foot(l),end(l,cap,-.224),.148,.137,.012)
    beam(b,oak,end(l,cap-.442,-.314),end(r,cap-.442,-.314),.133,.096,0)
    beam(b,oak,end(l,cap,-.062),end(r,cap,-.062),.337,.171,.023)
    for(const h of [1.316,1.885,4.012,4.925,cap-.132]){
      beam(b,h===4.925?tar:brass,end(l,h,.086),end(r,h,.086),.174,.088,0)
    }
  }
  glazing(end,11,2.129,3.91)
  const f=at(ship,length,0,Math.PI/2)
  const frame={...f,pos:(x:number,y:number,n:number)=>end(-x/sheer(length),y,n)}
  lettering(trim.iron,gold,frame,0,1.463,.151,'CHRISTIAN DEN OTTENDE',.286,4.809)
  crown(trim,frame,0,4.141,.135,1.074,true)
  for(const s of sides){
    b.quad(0x161514,end(.107*s,.431,.031),end(.107*s,1.162,.031),end(.326*s,1.162,.031),end(.326*s,.431,.031))
    const quarter:Surface=(t,h,r)=>side(55.741+t*1.159,h,s,r+.086+.202*(1-t*t))
    glazing(quarter,3,2.136,3.907)
    for(let i=0;i<8;i++){
      const a=i/4-1,d=a+.25
      for(const [h,y] of [[2.033,1.319],[3.985,4.41]])b.quad(0x61432b,
        quarter(a,h,.096),quarter(d,h,.096),quarter(d,y,-.374),quarter(a,y,-.374))
      const leaf=(t:number)=>end(s*(.139+.365*(t+1)),4.354-.218*Math.sin(3.141*t),.091)
      rod(trim.iron,brass,leaf(a),leaf(d),.049,5)
    }
    beam(b,tar,end(s,1.329,.022),end(s,cap,.023),.234,.23,.041)
  }
  body.wood.box(tar,ship,length-1.378,-.391,0,1.872,3.412,.393)
}

function head({body,trim}:YardWork,b:Batch){
  // Raked cutwater, open trailboards and the seat for the bowsprit.
  const a=side(0,-2.384,0),tip=p(-2.836,6.426,0)
  beam(b,oak,a,tip,.384,.561,.053)
  let base=-2.384
  for(const h of [-1.061,-.452,.143,.382,1.297,1.543,1.762,2.315,3.962,height,cap]){
    b.quad(black,side(0,base,1),side(0,h,1),side(0,h,-1),side(0,base,-1))
    base=h
  }
  for(const s of sides){
    body.wood.quad(black,a,tip,side(0,cap,s),side(0,.162,s))
    const scroll=(t:number,h:number)=>p(-2.91+t*7.433,5.631+h-.991*Math.sin(t*3.146)+.143*t,s*(.184+3.821*t))
    for(let i=0;i<12;i++){
      const t=i/12,d=(i+1)/12
      for(const h of [-.241,.609]){
        beam(b,black,scroll(t,h),scroll(d,h),.173,.201,0)
        rod(trim.wood,gold,scroll(t,h+.088),scroll(d,h+.088),.048,5)
      }
      if(i%2===0)rod(trim.wood,oak,scroll(t,-.235),scroll(t,.612),.058,5)
    }
    // Cathead and stock anchor outboard of the walkable foredeck.
    const n=s*6.793
    beam(b,oak,p(6.38,6.126,s*(sheer(6.38)-.203)),p(6.38,6.126,s*7.07),.338,.314)
    ring(trim.iron,iron,ship,6.38,5.204,n,.222,.056,0,10)
    for(const x of [6.26,6.5])rod(body.wood,tar,p(x,6.211,n),p(x,5.367,n),.049,5)
    const pt=(u:number,v:number,z=0)=>p(6.38+2.572*u+.852*v,5.036-2.441*u+.799*v,s*(6.793+z))
    rod(body.iron,iron,pt(0,0),pt(1,0),.128)
    beam(b,oak,pt(.106,-1.302,-.256),pt(.106,1.302,.256),.289,.305)
    for(const d of sides){
      rod(trim.iron,black,pt(.106,d*.929,d*.179),pt(.106,d*1.064,d*.211),.226,6)
      rod(body.iron,iron,pt(1,0),pt(.811,d*.84),.146)
      body.iron.tri(black,pt(.9,d*.668),pt(.821,d*1.202),pt(.639,d*.964))
    }
    rod(body.wood,tar,pt(.939,0),side(9.032,cap,s,.026),.053,5)
  }
}

export function hull(w:YardWork,b:Batch){
  broadside(w,b)
  stern(w,b)
  head(w,b)
}
