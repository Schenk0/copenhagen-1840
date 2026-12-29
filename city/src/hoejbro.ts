import {along,type Frame,type V} from './geometry'
import {waterline} from './landing'
import {dress} from './models'
import {rod} from './moulding'
import {beam,type Docks} from './timbers'
import {barrier,highDeck,prop} from './world'

const sides=[-1,1]
const pivot=4.535,crank=5.543
const iron=0x403a37,oak=0x654932,ochre=0xd2ab67
type Site={d:Docks;f:Frame;at:(x:number)=>number;mid:number;edge:number}

// Fit each plank to the walking surface, including its short level ends.
// The bevels meet at the joint. Only the two leaves have a gap.
function decking({d,f,at,mid,edge}:Site,r:()=>number){
  const boards=[0x977d5b,0x9f8464,0x987e60,0x938063,0x917455]
  const flat=1.19
  const zones=[[.012,flat,4],[flat,pivot,12],[pivot,mid-.41,51],[mid-.41,mid,2]]
  const pitch=(edge-.196)/3
  const wood=d.pine
  for(const s of sides)for(const [start,end,count] of zones){
    const step=(end-start)/count
    const pos=(x:number,y:number,n:number)=>f.pos(s*x,at(x)+y,n)
    for(let i=0;i<count;i++){
      const a=start+i*step,b=a+step,t=(a+b)*.5
      const k=r(),tone=Math.floor(k*5)
      const butt=pitch*(i%3-1)
      // The same wheel gauge as the cobbles. Brush the colour into
      // the board itself so the worn tracks follow the changing grain.
      const drift=.152*Math.sin(s*t*.314+.67)+.082*Math.cos(s*t*.117)
      const marks=[drift-.66,drift+.66].flatMap(n=>[n-.313,n,n+.313])
      const wear=(n:number)=>1-(.207+.214*k)*Math.max(0,1-Math.abs(Math.abs(n-drift)-.66)/.313)
      // Stagger the short ends over three of the seven longitudinal beams.
      for(const [from,to,c] of [[-edge,butt,tone],[butt,edge,(tone+i%3)%5]]){
        const grain=(c+.5)*.2
        const face=(x:number,y:number,u:number,v:number,l0:number,l1:number,colour:number)=>{
          const [left,right]=s<0?[l0,l1]:[l1,l0]
          const A=pos(x,u,left),B=pos(x,u,right),C=pos(y,v,right),D=pos(y,v,left)
          const l=grain+(x-t)*.481,h=grain+(y-t)*.481
          const a=k+left*.374,b=k+right*.374
          wood.tri(colour,A,B,C,[l,a],[l,b],[h,b])
          wood.tri(colour,A,C,D,[l,a],[h,b],[h,a])
          if(u||v)return
          const low=wear(left),high=wear(right)
          const shades=[low,high,high,low,high,low],rgb=wood.rgb
          for(let j=0;j<18;j++)rgb[rgb.length-18+j]*=shades[Math.floor(j/3)]
        }
        const x=a+.005+.004*k,y=b-.0055-.002*k
        const cuts=[from,...marks.filter(n=>n>from+.001&&n<to-.001),to]
        face(a,x,-.002,0,from,to,0x614d39)
        for(let j=1;j<cuts.length;j++)face(x,y,0,0,cuts[j-1],cuts[j],boards[c])
        face(y,b,0,-.002,from,to,0x73583f)
      }
      for(const dir of sides){
        const z=dir*edge,x=t+.043*dir
        wood.quad(boards[tone],pos(a,-.135,z),pos(a,-.002,z),pos(b,-.002,z),pos(b,-.135,z),.14,.085)
        for(const n of [butt+.058*dir,dir*(edge-.326)]){
          d.iron.post(0x665342,f.point(s*x,n),at(x)-.004,at(x)+.003,.018,.016,5)
        }
      }
    }
    wood.quad(oak,pos(start,-.135,-edge),pos(end,-.135,-edge),pos(end,-.135,edge),pos(start,-.135,edge),2,3)
    for(const dir of sides){
      const z=dir*(edge-.119)
      beam(wood,ochre,pos(start,-.291,z),pos(end,-.291,z),.328,.338,.018)
      beam(wood,0xecc688,pos(start,-.166,z+dir*.14),pos(end,-.166,z+dir*.14),.089,.061,.008)
    }
    for(let j=-2;j<=2;j++){
      const z=j*pitch
      beam(wood,oak,pos(start,-.289,z),pos(end,-.289,z),.272,.331,.008)
    }
    if(start===.012||start===pivot)wood.quad(0x6a4f38,pos(start,0,-edge),pos(start,-.135,-edge),
      pos(start,-.135,edge),pos(start,0,edge),.122,3.05)
  }
}

// The paired arches in Budtz Müller's view spring below water. Each
// dressed ring follows the same facets as the shadowed vault behind it.
function approach({d,f,at,mid,edge}:Site,s:number){
  const wall=d.wall,n=edge-.116,base=waterline-.928
  const put=dress(f)
  const p=(u:number,h:number,z:number)=>f.pos(s*u,h,z)
  const top=(u:number)=>at(u)-.174
  for(const [a,b] of [[6.05,6.25],[10.75,11.53],[15.78,mid]]){
    for(const dir of sides){
      const z=dir*n
      wall.quad(0xad9073,p(a,base,z),p(b,base,z),p(b,top(b),z),p(a,top(a),z))
    }
    for(const u of [a,b])wall.quad(0x94816c,p(u,base,n),p(u,base,-n),p(u,top(u),-n),p(u,top(u),n))
  }
  for(const [a,b,high] of [[6.25,10.75,.403],[11.53,15.78,-.043]]){
    const u=(a+b)/2,r=(b-a)/2,spring=high-r
    const x=(i:number)=>u+r*Math.cos(i*Math.PI/21)
    const arc=(i:number,z:number)=>p(x(i),spring+r*Math.sin(i*Math.PI/21),z)
    for(let i=0;i<21;i++){
      wall.quad(0x75634f,arc(i,-n),arc(i+1,-n),arc(i+1,n),arc(i,n))
      for(const z of [-n,n])wall.quad(0xa78868,arc(i,z),arc(i+1,z),
        p(x(i+1),top(x(i+1)),z),p(x(i),top(x(i)),z))
    }
    for(const dir of sides)put('hoejArch',s*u,spring,dir*n,dir>0?0:Math.PI,[r/2.25,r/2.25,1])
  }
  const pier=4.881
  wall.box(0x9d8468,f,s*pier,waterline+.821,0,2.911,2.269,2*edge-.233)
  wall.box(0xcfb695,f,s*pier,waterline+1.897,0,3.065,.214,2*edge-.271)
  for(const dir of sides){
    put('hoejPier',s*pier,waterline,dir*(edge+.065),dir>0?0:Math.PI)
    for(const x of [1.32,2.44,3.603,4.211,5.363,6.133,8.52,10.11,11.97,13.68,15.86]){
      const z=(edge+.048)*dir
      d.iron.box(0x715741,f,x*s,at(x)-.291,z,.124,.144,.029)
      rod(d.iron,iron,p(x,at(x)-.291,z),p(x,at(x)-.291,z+.046*dir),.033,7)
    }
  }
  for(const u of [3.662,4.425,5.326]){
    const h=at(u)-.449
    d.pine.box(oak,f,u*s,(h+.742)/2,0,.392,h-.742,2*edge+.064)
  }
}

function railing({d,f,at,mid,edge}:Site,s:number,dir:number){
  const n=(edge-.16)*dir,put=dress(f)
  const p=(x:number,y:number)=>f.pos(s*x,at(x)+y,n)
  // Stop the moving rails short of the hinge, and the two lower
  // bars on the shore side short of the outboard winding drum.
  const posts=[.145,2.074,3.966]
  for(let i=0;i<=7;i++)posts.push(6.106+i*(mid-6.255)/7)
  for(const u of posts)put('hoejPost',s*u,at(u)+.284,n)
  for(const [a,b] of [[.031,1.19],[1.19,4.184],[5.98,mid-.41],[mid-.41,mid]]){
    beam(d.pine,0x866343,p(a,.036),p(b,.036),.204,.085,.011)
    for(const h of [.284,.658,1.1])rod(d.iron,iron,p(a,h),p(b,h),h>1?.035:.019,8)
  }
  rod(d.iron,iron,p(4.794,1.1),p(5.98,1.1),.035,8)
  for(const h of [.284,.658,1.1])rod(d.iron,iron,p(4.184,h),p(4.315,h),h>1?.035:.019,8)
}

function gear({d,f,at,edge}:Site,s:number,dir:number){
  const put=dress(f),turn=dir>0?0:Math.PI
  const n=dir*(edge-.155),h=at(pivot)
  const u=pivot*s,y=at(crank)+.052
  put('hoejTower',u,h,n,turn)
  prop([[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>f.point(u+.387*x,n+.387*z)))
  d.pine.box(0x62412d,f,s*crank,y-.054,n,.809,.108,.438)
  put('hoejWindlass',s*crank,y,n,turn)
  put('hoejEye',s*.249,at(.249),n+dir*.226,turn)

  // Fair the lifting chain over the outboard sheave and down to
  // the drum. Keeping it beyond the rail leaves the handwheel free.
  const sheave=h+3.882,z=n+dir*.318
  const links=(a:number,b:number,c:number,e:number,count:number,sag:number)=>{
    const x=(t:number)=>s*(a+(c-a)*t)
    const level=(t:number)=>b+(e-b)*t-4*sag*t*(1-t)
    for(let i=0;i<count;i++){
      const t=i/count,v=(i+1)/count
      const dx=x(v)-x(t),dy=level(v)-level(t)
      put('hoejChain',x(t),level(t),z,0,[Math.hypot(dx,dy),1,1],0,Math.atan2(dy,dx))
    }
  }
  links(.249,at(.249)+.149,pivot-.102,sheave+.112,6,.086)
  links(pivot+.146,sheave+.042,crank+.135,y+.572,4,.013)
  const wheel=(a:number):V=>f.pos(s*(pivot+.154*Math.cos(a)),sheave+.154*Math.sin(a),z)
  for(let i=0;i<6;i++)rod(d.iron,iron,wheel(.28+.337*i),wheel(.28+.337*(i+1)),.018,5)
}

/** The two leaves meet on the ridge in Neubourg's 1840 photograph. */
export function hoejbro(d:Docks,axis:Frame,l:number,w:number,r:()=>number){
  const mid=l/2,f=along(axis.point(mid,0),axis.point(l,0))
  const site={d,f,mid,edge:w/2,at:(x:number)=>highDeck(mid+x,l)}
  decking(site,r)
  for(const s of sides){
    const n=(w/2-.16)*s
    barrier([axis.point(0,n),axis.point(l,n)],'rail')
    approach(site,s)
    for(const dir of sides){
      railing(site,s,dir)
      gear(site,s,dir)
    }
  }
}
