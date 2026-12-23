import {hullWood} from './oak'
import {type V,clamp,random} from '../geometry'
import {sides} from '../mason'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {point as p,dock} from './site'
import {deck,sheer,stem,stern,width,landing} from './profile'

export const tar=0x222224,ochre=0xd7b877,iron=0x403e37,rail=0x825c40
const brown=0x49382b,brass=0xc6914c
// The sheer increases towards the rail. The lighter gunport strakes
// follow it, while the copper stops at a level waterline.
const boundary=(s:number,n:number,y:number,d=0)=>p(s*(width(n,y)+d),
  y+sheer(n)*clamp((y+1.23)/2,0,1),n)

export function planking(w:YardWork){
  const boards=hullWood(w)
  const planks=boards.skin,board=w.body.wood,trim=w.trim.wood
  const patina=[0x9a6548,0x76513c,0x715946,0x795742,0x6d5747,0x776451,0x847563]
  const rng=random(2611)
  const stations=[stem,-28.08,-27.9,-27.65,-27.2,-26.8,-26.44,-26,
    ...Array.from({length:51},(_,j)=>j-25),25.7,26.06,26.44,26.8,27.23,27.67,28.08,stern]
  const rows:[number,number][]=[
    [-6.862,0x372b24],[-6.456,0x513f33],[-6.104,0x544736],[-5.447,0x795445],[-4.978,0x614638],[-3.49,0x614638],
    [-1.23,tar],[-.743,0x342f28],[.076,ochre],[1.325,tar],[1.812,0x342f28],[2.329,ochre],[3.56,tar],[4.56,tar]
  ]
  for(const s of sides){
    // Separate bands let the plating turn under the round bilge.
    for(let i=1;i<rows.length;i++){
      const [base,dye]=rows[i-1],top=rows[i][0]
      const count=Math.ceil((top-base)/(top<=-1.23?.362:.262))
      for(let j=0;j<count;j++){
        const yl=base+j*(top-base)/count,yr=base+(j+1)*(top-base)/count
        let span=0
        for(let k=1;k<stations.length;k++){
          const a=stations[k-1],b=stations[k]
          const c=yl< -1.23?patina[Math.floor((rng()+clamp((-1.23-yr)*.046,0,.33))*5.2)]:dye
          const one=boundary(s,a,yl),two=boundary(s,a,yr),three=boundary(s,b,yr),four=boundary(s,b,yl)
          const next=span+Math.hypot(four[0]-one[0],four[2]-one[2])
          const l=span*.323,r=next*.323,lo=yl*.889,hi=yr*.889
          planks.tri(c,one,two,three,[lo,l],[hi,l],[hi,r])
          planks.tri(c,one,three,four,[lo,l],[hi,r],[lo,r])
          span=next
        }
      }
    }
    // Raised wales and the break in the starboard rail for the brow.
    for(const [h,c,t,d]of [[-1.218,0x463527,.138,.093],[-.376,tar,.231,.222],[.071,brown,.126,.159],
      [1.341,tar,.141,.174],[2.273,tar,.136,.204],[3.673,brown,.178,.129],[4.52,0xab824e,.093,.132]]){
      for(let i=1;i<stations.length;i++){
        const a=stations[i-1],b=stations[i]
        beam(board,c,boundary(s,a,h,.058),boundary(s,b,h,.058),d,t,0)
      }
    }
    const edge=(n:number,h:number,inset=0)=>p(s*(width(n)-inset),deck(n)+h,n)
    for(let i=1;i<stations.length;i++){
      let a=stations[i-1],b=stations[i]
      if(s>0&&a<landing+1.046&&b>landing-1.046){
        if(a<landing-1.046)b=landing-1.046
        else if(b>landing+1.046)a=landing+1.046
        else continue
      }
      const height=(n:number)=>1.121+.332*clamp((n-12)/4,0,1)
      const g=height(a),h=height(b)
      board.quad(tar,edge(a,-.009),edge(a,g),edge(b,h),edge(b,-.009))
      board.quad(0x753a26,edge(a,-.009,.187),edge(a,g,.187),edge(b,h,.187),edge(b,-.009,.187))
      beam(board,tar,edge(a,g,.091),edge(b,h,.091),.349,.155,.009)
      beam(trim,rail,edge(a,g+.098,.091),edge(b,h+.098,.091),.321,.077,.009)
      beam(trim,0xb8874b,edge(a,g-.183,-.011),edge(b,h-.183,-.011),.062,.056,0)
      const x=width(a)-.24
      if(x>0)trim.box(0x68351f,dock,s*x,deck(a)+g*.5,a,.152,g,.138)
    }
    for(let j=0;j<2;j++)for(let i=0;i<14;i++){
      const n=-23.09+i*3.436+j*1.331
      gunport(w,s,n,j*2.236+.659,i+j*16)
    }
    for(let i=0;i<10;i++){
      const n=i*4.631-20.28
      if(s>0&&Math.abs(n-landing)<1.9)continue
      const x=s*width(n),y=deck(n)+.452
      board.box(0x171815,dock,x,y,n,.103,.461,.721)
      trim.box(0x171815,dock,x-s*.137,y,n,.183,.464,.721)
      trim.box(0x673d2e,dock,x-s*.24,y-.241,n,.061,.099,.875)
    }
  }
  board.box(tar,dock,0,-6.929,-.36,.349,.314,51.271)
  for(const [n,s]of [[stem,-1],[stern,1]]){
    const c=p(0,-6.773,n)
    for(let i=1;i<rows.length;i++){
      const [h,dye]=rows[i-1],t=rows[i][0]
      board.quad(dye,boundary(1,n,h),boundary(1,n,t),boundary(-1,n,t),boundary(-1,n,h))
    }
    beam(board,brown,p(0,-6.821,n-s*2.16),c,.319,.386)
  }
  beam(board,tar,p(.01,-6.798,stem),p(.01,5.692,stem),.462,.392)
  boards.finish()
  chains(w)
  head(w)
  sternGallery(w)
}

function gunport({body,trim}:YardWork,s:number,n:number,y:number,id:number){
  const pt=(a:number,h:number,d:number)=>boundary(s,n+a,y+h,d)
  const panel=(c:number,l:number,r:number,b:number,t:number,d:number)=>
    body.wood.quad(c,pt(l,b,d),pt(l,t,d),pt(r,t,d),pt(r,b,d))
  panel(0x1d1b19,-.606,.606,-.517,.514,.064)
  const fixed=id%6!==3
  const x=.553
  if(fixed){
    panel(id%3===0?0x362b26:0x24211f,-x,x,-.461,.464,.098)
    for(let j=-1;j<2;j++)beam(trim.wood,0x534135,pt(-x,j*.232,.108),pt(x,j*.232,.108),.016,.021,0)
  }else{
    panel(0x141111,-x,x,-.487,.477,.076)
    const hinge=(a:number,d:number)=>pt(a,.476+.15*d,.101+.926*d)
    body.wood.quad(0x733520,hinge(-x,0),hinge(-x,1),hinge(x,1),hinge(x,0))
    beam(body.wood,tar,hinge(-x,1),hinge(x,1),.093,.103)
    for(const t of sides){
      beam(trim.wood,tar,hinge(x*t,0),hinge(x*t,1),.083,.116)
      rod(trim.iron,iron,hinge(.421*t,1),pt(.422*t,1.103,.097),.021,5)
    }
  }
  for(const h of [-.47,.473])beam(trim.wood,tar,pt(-x,h,.105),pt(x,h,.105),.069,.072,0)
  for(const t of sides){
    beam(trim.wood,tar,pt(x*t,-.463,.098),pt(x*t,.477,.098),.065,.079,0)
    const a=t*.381
    beam(trim.iron,iron,pt(a,.548,.139),pt(a,fixed?-.073:.397,.139),.059,.028,0)
  }
}

function head({body,trim}:YardWork){
  const bow=p(0,deck(stem),stem)
  const foot=p(0,1.187,stem),prow=p(0,5.984,stem-3.177)
  beam(body.wood,brown,foot,prow,.363,.528)
  beam(body.wood,tar,bow,prow,.337,.383)
  for(const s of sides){
    const curve=(i:number,j:number):V=>{
      const t=i/15,n=stem+6.84-t*9.944
      const x=(1-t*t)*width(Math.max(n,stem+3.99),3.1)
      return p(s*(.19+x),2.167+t*t*3.695+j*(1-t)*1.188,n)
    }
    for(let i=1;i<=15;i++){
      for(let j=0;j<=2;j++)beam(body.wood,j===0?tar:rail,curve(i-1,j),curve(i,j),.162,.184,.01)
      if(i%3===0&&i!==15)beam(trim.wood,rail,curve(i,0),curve(i,2),.148,.13)
    }
    beam(body.wood,tar,p(s*3.378,5.966,-26.774),p(s*6.867,6.426,-26.947),.482,.463)
    for(let i=0;i<3;i++)ring(trim.iron,iron,dock,s*(6.614-.158*i),6.403,-26.923,.314,.041)
  }
}

// Leave the stern unlettered. The keel in the dock on 10 June is unknown.
function sternGallery({body,trim}:YardWork){
  const height=deck(stern),oak=body.wood
  const top=(x:number)=>height+1.492+.267*(1-(x/4.7)**2)
  const face=(x:number,y:number,d=0)=>p(x,y+(top(x)-top(0)),stern+.872-.042*x*x+.137*(y-height)+d)
  const plank=(c:number,x:number,u:number,l:number,h:number,d:number)=>{
    oak.quad(c,face(x,l,d),face(x,h,d),face(u,h,d),face(u,l,d))
  }
  for(let i=0;i<26;i++){
    const a=(i-13)*.361,b=a+.361
    plank(tar,a,b,height-4.556,height+1.663,0)
    oak.quad(tar,face(a,height+1.663),face(b,height+1.663),p(b,height+1.619,stern-.314),p(a,height+1.619,stern-.314))
    oak.quad(brown,face(a,height-4.556),face(b,height-4.556),p(b*.731,height-4.778,26.037),p(a*.731,height-4.778,26.037))
    oak.quad(tar,face(a,height+.002,-.051),face(b,height+.002,-.051),p(b,height,stern-.39),p(a,height,stern-.39))
    if(i%3===0)beam(trim.wood,rail,face(a,height-4.52),p(a*.672,height-6.427,25.721),.18,.21)
    for(const h of [-4.06,-3.732,-2.116,-1.876,-.259,-.076,1.358,1.575])
      beam(oak,h===-.076?tar:brass,face(a,h+height,.061),face(b,h+height,.061),.113,h===-.076?.208:.069,0)
  }
  for(const s of sides){
    const a=s*4.682
    // Each quarter gallery returns along the side, curving in under
    // the lower range of lights and supported at the turn of the stern.
    const flank=(t:number,y:number,d=0)=>{
      const x=4.702+.813*t+.108*Math.sin(Math.PI*t)+d
      const end=face(a,y)
      const n=stern+.872-.042*a*a+.137*(y-height)-(3.511+.15*(y-height))*t
      return p(s*x,end[1]+.214*t,n)
    }
    const panels=(dye:number,l:number,r:number,b:number,h:number,d=0)=>{
      oak.quad(dye,flank(l,b,d),flank(l,h,d),flank(r,h,d),flank(r,b,d))
    }
    const lower=height-4.556
    for(let i=0;i<6;i++){
      const lo=i/6,hi=(i+1)/6
      panels(tar,lo,hi,lower,height+1.659)
      oak.quad(brown,flank(lo,lower),flank(hi,lower),p(s*3.46,lower-.385,25.163),p(s*2.9,lower-.492,25.774))
      oak.quad(tar,flank(lo,height+1.659),flank(hi,height+1.659),p(s*3.488,height+1.401,25.201),p(s*3.667,height+1.45,27.566))
      for(const h of [-4.256,-4.06,-3.732,-2.116,-1.876,-.259,-.076,1.358,1.575])
        beam(oak,h===-.076?tar:brass,flank(lo,height+h,.06),flank(hi,height+h,.06),.111,h===-.076?.215:.073,0)
    }
    const front=(y:number)=>p(s*4.782,y,24.301)
    oak.quad(brown,front(lower),front(height+1.684),flank(1,height+1.659),flank(1,lower))
    beam(oak,rail,flank(1,lower),flank(1,height+1.671),.196,.196)
    for(let k=0;k<3;k++){
      const l=(k+.105)/3,r=(k+.872)/3
      for(const y of [height-3.57,height-1.69]){
        const h=y+1.297
        body.get('crownGlass').quad(0x68675e,flank(l,y,.089),flank(l,h,.089),flank(r,h,.089),flank(r,y,.089))
        for(let j=0;j<=3;j++){
          const t=l+(r-l)*j/3
          beam(oak,j%3?rail:ochre,flank(t,y,.121),flank(t,h,.121),j%3?.039:.077,.064,0)
        }
        for(let j=0;j<=4;j++){
          const t=y+(h-y)*j/4
          beam(oak,j%4?rail:ochre,flank(l,t,.121),flank(r,t,.121),.062,j%4?.039:.069,0)
        }
      }
      beam(oak,brass,flank(l,height,.074),flank(r,height+1.33,.074),.06,.077,0)
      beam(oak,brass,flank(l,height+1.33,.074),flank(r,height,.074),.06,.077,0)
      beam(oak,rail,flank(l,lower),p(s*(2.89+k*.417),lower-1.272,25.301-.622*k),.199,.186)
    }
    const post=face(a,height+1.723)
    beam(oak,rail,face(a,height-4.553),post,.249,.223)
    for(let i=0;i<26;i++){
      const t=i*.21
      const curl=(u:number)=>face(s*(3.25+Math.cos(u)*(.881-.112*u)),height+.555+Math.sin(u)*(.593-.068*u),.112)
      beam(trim.wood,brass,curl(t),curl(t+.21),.099,.089,.009)
    }
  }
  for(let i=-3;i<=3;i++){
    const x=i*1.194
    for(const y of [height-3.57,height-1.69]){
      const h=y+1.297
      const l=x-.487,r=x+.487
      body.get('crownGlass').quad(0x787462,face(l,y,.054),face(l,h,.054),face(r,h,.054),face(r,y,.054))
      for(let k=0;k<4;k++){
        const a=l+k*(r-l)/3
        beam(oak,k%3?rail:ochre,face(a,y,.106),face(a,h,.106),k%3?.045:.101,.071,0)
      }
      for(let k=0;k<5;k++){
        const a=y+k*(h-y)/4
        beam(oak,k%4?rail:ochre,face(l,a,.106),face(r,a,.106),.079,k%4?.04:.076,0)
      }
    }
    beam(oak,brass,face(x,height+.121,.081),face(x,height+1.257,.081),.093,.101)
  }
  // Back the gallery with solid panelling when seen from the deck.
  oak.box(0x703525,dock,0,height+.747,stern-.338,7.782,1.851,.152)
  for(const h of [.171,1.48])oak.box(rail,dock,0,height+h,stern-.439,7.808,.169,.217)
  for(let i=-4;i<=4;i++)oak.box(rail,dock,i*.834,height+.817,stern-.439,.146,1.366,.122)
  oak.box(0x664732,dock,0,height+.244,stern-.753,6.937,.193,.703)
  beam(oak,0x503b28,p(0,-6.592,25.976),p(0,2.13,27.811),.461,.759)
  for(let i=0;i<6;i++)oak.box(tar,dock,0,-5.911+1.26*i,26.268+i*.256,.545,.178,.948)
}

// Chain plates and deadeyes stay on the hull when the top hamper is
// sent down. The main and fore channels are broader than the mizzen.
function chains({body,trim}:YardWork){
  for(const s of sides)for(const [centre,count]of [[-12.138,8],[3.541,9],[17.083,5]]){
    const len=count*.758
    const here=(n:number,u:number,h:number)=>boundary(s,n,h,u)
    const y=4.15
    for(let j=0;j<count;j++){
      const a=centre-len/2+j*.758,b=a+.758,n=a+.378
      if(s>0 && Math.abs(n-landing)<1.544)continue
      beam(body.wood,tar,here(a,.478,y),here(b,.478,y),1.066,.183,.022)
      beam(trim.wood,rail,here(a,.983,y),here(b,.983,y),.156,.231,.009)
      const foot=(h:number)=>here(n+.175,h<3?.109:.173,h)
      const end=here(n,.806,y-.095)
      beam(trim.iron,iron,end,foot(3.622),.067,.096)
      beam(trim.iron,iron,foot(3.622),foot(1.639),.082,.114)
      for(const t of sides)rod(trim.iron,iron,here(n,.814,y+.317),here(n+t*.137,.814,y+.056),.028,6)
      rod(body.wood,rail,here(n,.712,y+.327),here(n,.921,y+.327),.191,12)
      for(let i=0;i<3;i++){
        const d=n+.101*Math.sin(i*Math.PI*2/3),h=y+.327+Math.cos(i*Math.PI*2/3)*.094
        rod(trim.iron,tar,here(d,.921,h),here(d,.937,h),.034)
      }
      if(j%2===0)beam(body.wood,tar,here(n,.723,y-.07),here(n,.056,3.187),.11,.167)
    }
  }
}
