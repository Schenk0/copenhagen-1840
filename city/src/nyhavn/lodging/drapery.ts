import type {Frame} from '../../geometry'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {brass,linen,side} from './joinery'
import {axis,floor,room} from './site'
import type {Textiles} from './textiles'

const {PI,sin,cos}=Math

function wardrobe({body,trim}:YardWork,cloth:Textiles){
  const c=0x5c6049
  const f=side(5.262,7.953,5.262,5.834),p=f.pos
  const y=floor+2.274
  body.wood.box(0x5f4432,f,1.045,y+.021,.312,2.117,.076,.621)
  for(const u of [.035,2.051]){
    body.wood.box(0x5f4432,f,u,floor+1.159,.281,.054,2.296,.557)
  }
  // The green hanging is the door.
  body.wood.box(0x312a1e,f,1.046,floor+1.074,.391,2.029,2.147,.172)
  rod(trim.iron,brass,p(0,y-.047,.534),p(2.121,y-.047,.534),.014,8)
  for(const s of sides){
    cloth.patch(s<0?c:0x575e44,73,17,[1.13,2.125],(u,v)=>{
      const a=u*PI*12+.6*s+v*.49
      const spread=.164*v*(.59+sin(PI*v))
      const edge=1.044+s*((1.046-spread)*u+spread-.084)
      const reach=.558+.058*cos(a)+.016*sin(2*a+.26*v)+.074*sin(PI*v+.941*u)
      return p(edge,y-.044-2.139*v+.027*v*sin(a-.097)+.019*cos(PI*u*2),reach)
    },0,.128)
  }
  for(const [x,h,n,w,d] of [[.512,.041,.271,.569,.414],[.479,.123,.241,.518,.382],[1.281,.058,.276,.611,.358]]){
    body.wood.box(0xb78d63,f,x,y+h+.031,n,w,h+.057,d)
    trim.wood.box(linen,f,x,y+h*1.5+.066,n,w+.014,.028,d+.011)
  }
}

function valance(work:YardWork,cloth:Textiles,f:Frame,u:number,n:number,span:number,fringe:boolean){
  const a=floor+2.719
  const color=fringe?0xeeddbd:0xf0e3c2
  const y=(s:number,v:number)=>{
    const sag=sin(PI*s)
    return a-.013*sag-v*(.096+sag*.213)+.012*sin(6.32*v+2*s)
  }
  const pos=(s:number,v:number)=>f.pos(u+(s-.5)*span,y(s,v),n+.034*cos(11*v+sin(s*PI))-.021*sin(PI*s))
  cloth.patch(color,36,13,[span,.42],pos,0,.112)
  if(fringe){
    for(let j=1;j<25;j++){
      const s=j/25,p=pos(s,1)
      const tip:[number,number,number]=[p[0],p[1]-.078,p[2]]
      rod(work.trim.wood,0xc1ac86,p,tip,.004,4)
      work.trim.wood.post(color,[tip[0],tip[2]],tip[1]-.066,tip[1],.017,.006,5)
    }
  }
}

export function drapery(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  wardrobe(work,cloth)
  for(const d of [room.front+.184,room.back-.159]){
    const f=axis,n=-d,y=floor+2.765
    const front=d<1
    rod(body.iron,brass,f.pos(.422,y,n),f.pos(5.263,y,n),.019,9)
    for(const x of [.472,1.831,3.588,5.168]){
      rod(trim.iron,brass,f.pos(x,y,n),f.pos(x,y,n+(front?.17:-.18)),.018,6)
    }
    const bays=[.397,1.811,3.568,5.193]
    for(let i=1;i<bays.length;i++){
      valance(work,cloth,f,(bays[i-1]+bays[i])*.5,n,bays[i]-bays[i-1]+.025,front)
    }
    for(const s of sides){
      const x=s===-1?.431:5.151
      const slack=front?.711:.359
      const drop=front?2.116:1.886
      cloth.patch(front?0xf7edd9:0xe1ccad,49,31,[.65,drop],(u,v)=>{
        const wave=9*PI*u+.471*sin(4*v)
        const slip=.1*sin(v*1.9*PI)-.116*sin(PI*v)
        const width=.392+slip
        const gather=.026*cos(wave)+.011*sin(2*wave+.241*v)
        const distance=(front?-1:1)*(.024+gather+.054*sin(v*PI*1.383)+.041*v*v)
        return f.pos(x-s*(u*width-.036),y-.038-v*drop+.039*v*sin(u*PI)+.013*sin(wave),n+distance)
      },0,slack)
    }
  }
}
