import type {Front} from './designs'
import {lights,windowWidth} from './facade'
import type {Batch} from './geometry'
import {course,rod} from './moulding'

// A short splayed return is enough to see the soffit of the room when
// passing under the window. The glass, rails and leaves are in openPair.
export function windowRecess(stone:Batch,wood:Batch,linen:Batch,front:Front,bay:number,floor:number){
  const {face,bw,h,base,floors,seed}=front
  const p=face.pos,x=(bay+.5)*bw,half=windowWidth(bw)
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const sill=y+.052,rail=y+.632*(head-y)
  const top=head+.081,low=sill-.38,rear=-1.24,near=-.184,wide=bw*.488
  const plaster=seed%2?0x9e865d:0x929785,join=0x836044
  stone.quad(plaster,p(x-wide,low,rear),p(x-wide,top,rear),p(x+wide,top,rear),p(x+wide,low,rear))
  wood.quad(0x483525,p(x-half,low,near),p(x-wide,low,rear),p(x+wide,low,rear),p(x+half,low,near))
  wood.quad(0xb09572,p(x-half,top,near),p(x-wide,top,rear),p(x+wide,top,rear),p(x+half,top,near))
  course(wood,0xc3a777,face,x-wide,x+wide,top,[[-.168,rear],[-.144,rear+.049],[-.069,rear+.05],[0,rear+.138]])
  rod(wood,0xbc955f,p(x-half,rail+.116,-.304),p(x+half,rail+.116,-.304),.017,4)
  for(const s of [-1,1]){
    const u=x+s*half,v=x+s*wide
    stone.quad(plaster,p(u,low,near),p(u,top,near),p(v,top,rear),p(v,low,rear))
    wood.quad(join,p(u,sill,near),p(u,head,near),p(u,head,-.14),p(u,sill,-.14))
    wood.box(join,face,x+s*.54,(low+head)/2,rear+.041,.091,head-low,.105)
    // The curtain gathers near its tie. Keep the thin, lighter reverse
    // of the hem visible from below, especially along the shaded wall.
    const extra=s===(seed+bay)%2*2-1
    const linenTone=extra?0xf9edd1:seed%3===0?0xc99a67:0xd9caad
    const at=(i:number,j:number)=>{
      const u=i/9,v=j/5
      const drape=.112+(extra?.304:.198)*Math.min(1,Math.abs(v-.705)*1.534)
      const wave=17*u+.696*Math.sin(5.2*v)+s
      return p(x+s*(half-.018-u*drape),rail+.116-v*(rail-sill+.097)+v*.024*Math.sin(wave),
        -.304+.034*Math.cos(wave)+v*.026)
    }
    for(let i=0;i<9;i++)for(let j=0;j<5;j++){
      linen.quad(linenTone,at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j),.036,.227)
    }
  }
  wood.box(join,face,x,head-.11,rear+.058,1.202,.157,.114)
  if(seed===582||seed===422||seed===427)flowers(stone,wood,linen,front,x,sill)
  if(seed===578&&bay===1||seed===425)airing(linen,front,x,sill)
}

function flowers(stone:Batch,wood:Batch,linen:Batch,{face,bw,seed}:Front,x:number,y:number){
  const p=face.pos,u=x+(seed===422?.189:.23)*bw/1.76
  const n=-.065,root=face.point(u,n),large=seed===582
  const size=large?1.39:1
  const at=(a:number,h:number,b:number)=>p(u+a*size,y+h*size,n+b*size)
  stone.post(0x995031,root,y,y+.126*size,.064*size,.087*size,9)
  stone.post(0xc4774a,root,y+.121*size,y+.156*size,.095*size,.096*size,9)
  stone.post(0x382417,root,y+.155*size,y+.159*size,.09*size,.09*size,9)
  const start=at(0,.157,0)
  for(let i=0;i<11;i++){
    const t=i*2.39,r=i%2?.089:.122,h=.224+.034*(i%4)
    const a=r*Math.cos(t),b=r*Math.sin(t)
    const tip=at(a,h,b)
    rod(wood,0x547039,start,tip,.005,3)
    const point=(k:number)=>{
      const angle=Math.PI*k/4,d=k%2?.066:.044
      return at(a+d*Math.cos(angle),h+.044*Math.sin(angle),b+d*Math.sin(angle)+.013)
    }
    for(let j=0;j<8;j++)wood.tri(i%2?0x96a053:0x698545,tip,point(j),point(j+1))
  }
  for(const [a,h,b] of [[-.084,.419,.015],[.024,.499,-.031],[.106,.379,.076]]){
    const c=at(a,h,b)
    rod(wood,0x536835,start,c,.006,4)
    const petal=(j:number)=>{
      const t=j*Math.PI/6,r=j%2?.054:.046
      return at(a+r*Math.cos(t),h+r*Math.sin(t),b-.019+.014*Math.sin(t)+.008*Math.cos(3*t))
    }
    for(let i=0;i<12;i++)linen.tri(0xc5362b,c,petal(i),petal(i+1))
    if(!large)continue
    // Individual florets are visible from the steps at the low window.
    for(let i=0;i<8;i++){
      const t=i*2.39,r=.017*Math.sqrt(i)
      const dx=a+r*Math.cos(t),dh=h+r*Math.sin(t),dn=b+.009-.002*i
      const edge=(j:number)=>at(dx+.021*Math.cos(t+j*1.257),dh+.02*Math.sin(t+j*1.257),dn)
      const centre=at(dx,dh,dn+.008)
      for(let j=0;j<5;j++)linen.tri(i%3?0xea4d37:0xf78760,centre,edge(j),edge(j+1))
    }
  }
}

// A striped end of linen turned over the outside edge of the sill.
function airing(linen:Batch,{face,bw,seed}:Front,x:number,y:number){
  const point=(i:number,t:number)=>{
    const u=i/12,fall=Math.max(0,t),phase=19*u+.69*fall
    const dx=bw*.431*(u-.5)+.043*fall
    const n=t<0?.188+t:.188+.048*fall+.021*fall*Math.sin(phase)
    const h=t<0?.044*(1+t/.146):.044-fall*(.562+.045*u+.022*Math.sin(phase))
    return face.pos(x+dx,y+h,n)
  }
  const ends=[-.146,-.071,0,.071,.293,.647,.791,.837,.891,.911,1]
  for(let i=0;i<12;i++)for(let j=1;j<ends.length;j++){
    const a=ends[j-1],b=ends[j]
    const colour=j===7||j===9?(seed===425?0x764132:0x55677a):0xf0dfbb
    linen.quad(colour,point(i,a),point(i,b),point(i+1,b),point(i+1,a),.069,.56*(b-a))
  }
}
