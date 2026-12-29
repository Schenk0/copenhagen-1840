import type {Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {bay,type Row} from './site'

const clay=0x9d462d,soot=0x3f3028

// The small lights lie along the pitch of the tiles. The four edges of
// the timber curb bury themselves in the roof, with the cap over the glass.
export function roofLight({body,trim}:YardWork,f:Frame,x:number,y:number,n:number,slope:number,scale:number){
  const p=(u:number,v:number,h:number)=>f.pos(x+scale*u,y+scale*(v*slope+h),n-scale*v)
  const pane=(l:number,r:number,a:number,b:number,h:number,c:number)=>{
    body.wood.quad(c,p(l,a,h),p(l,b,h),p(r,b,h),p(r,a,h))
  }
  pane(-.404,.404,-.359,.346,.054,soot)
  pane(-.348,.348,-.29,.302,.073,0x596568)
  for(const s of sides){
    const l=.404*s
    body.wood.quad(soot,p(l,-.359,-.029),p(l,-.359,.093),p(l,.346,.093),p(l,.346,-.029))
  }
  body.wood.quad(0x664635,p(-.405,-.359,-.037),p(-.405,-.359,.097),p(.405,-.359,.097),p(.405,-.359,-.037))
  for(const v of [-.31,.282,0])
    trim.wood.quad(soot,p(-.406,v,.088),p(-.406,v+.043,.088),p(.406,v+.043,.088),p(.406,v,.088))
  trim.wood.quad(soot,p(-.023,-.33,.092),p(-.023,.323,.092),p(.023,.323,.092),p(.023,-.33,.092))
}

// The cooking flues share a long ridge. A pair of sloping tiles leaves
// a smoke opening on each face, sometimes doubled on the taller ranges.
function stack({body}:YardWork,r:Row,i:number,c:number){
  const {f,deep,eaves,rise,tall,seed}=r
  const x=bay(r,i),m=seed*31+i,h=eaves+rise+.928+.032*(m%4)
  const p=(u:number,y:number,n:number)=>f.pos(x+u,h+y,n-deep*.5)
  const double=tall&&m%4!==1,foot=double?.431:.342
  for(const s of sides){
    const a=foot*s,b=.302*s
    body.stone.quad(c,p(a,-1.519,-.302),p(a,-.148,-.302),p(a,-.148,.302),p(a,-1.519,.302))
    body.stone.quad(c,p(-foot,-1.519,b),p(-foot,-.148,b),p(foot,-.148,b),p(foot,-1.519,b))
  }
  body.stone.box(0xc8ad8b,f,x,h-.083,-deep*.5,foot*2+.145,.166,.762)
  const nr=double?2:1,span=foot/nr
  for(let k=0;k<nr;k++){
    const u=-foot+span*(1+2*k),peak=double?.289:.365
    for(const s of sides){
      const a=u+span*s
      body.stone.quad(m%7===1?clay:c,p(a,0,-.342),p(u,peak,-.342),p(u,peak,.342),p(a,0,.342))
      const face=.335*s
      body.wood.tri(soot,p(u-span,0,face),p(u,peak-.052,face),p(u+span,0,face))
    }
  }
}

export function tiles(w:YardWork,r:Row,washes:number[]){
  const {f,width,eaves,deep,rise,seed,count}=r
  const p=f.pos,high=eaves+rise,n=-deep*.5
  const run=width+.156,toe=.272-n,length=Math.hypot(rise,toe)
  const color=[0xa95234,0xad4f31,0x96462d,0xa45b42,0x9e5037][seed%5]
  for(const s of sides){
    const edge=n+toe*s
    w.body.roof.quad(color,p(-.078,eaves,edge),p(-.078,high,n),p(width+.078,high,n),p(width+.078,eaves,edge),
      run/2.13,length/1.978)
    w.body.wood.box(soot,f,width/2,eaves-.029,edge-s*.145,run,.091,.318)
    w.body.wood.box(0x8c644a,f,width/2,eaves-.063,edge,run,.115,.071)
    for(const x of [-.053,width+.053]){
      // Close the wedge between the roof overhang and the end wall.
      const end=x<0?.034:width-.034
      w.body.stone.quad(0xbaa383,p(x,eaves-.156,edge),p(x,eaves,edge),p(x,high,n),p(x,high-.156,n))
      w.body.wood.quad(soot,p(x,eaves-.159,edge),p(end,eaves-.159,edge),p(end,high-.159,n),p(x,high-.159,n))
    }
  }
  rod(w.body.wood,clay,p(-.123,high,n),p(width+.123,high,n),.143,7)
  for(let i=0;i<count;i++){
    const m=seed*43+i*37
    stack(w,r,i,washes[(seed+i)%washes.length])
    if(m%5<2){
      const t=.467+.051*(m%4)
      roofLight(w,f,bay(r,i)+(i%2?-1:1)*1.431,high-t*rise,n+toe*t,rise/toe,m%3===0?1.18:.924)
    }
  }
}
