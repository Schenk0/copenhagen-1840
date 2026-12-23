import {type Frame,type P} from '../geometry'
import type {Chapel} from '../latin/craft'
import {sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {archTop,mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {centre,plaster,width} from './hallwall'
import {ash,edge,wash} from './order'
import {axis,hall,side,tau} from './site'

function doricFrieze(w:Chapel,f:Frame,length:number){
  const {body,trim,fine}=w
  const d=length*.5,h=hall.arch
  body.stone.box(plaster,f,0,h+.513,-.118,length,1.033,.312)
  course(trim.stone,wash,f,-d,d,h,[
    [0,-.246],[0,.041],[.043,.061],[.161,.067],[.217,.102],[.248,.157],[.269,.056],
    [.671,.076],[.696,.148],[.743,.18],[.806,.214],[.856,.271],[.973,.286],[1.042,.277],[1.051,-.144],
  ])
  const k=18
  for(let j=0;j<k;j++){
    const x=length*((j+.5)/k-.5)
    trim.stone.box(edge,f,x,h+.472,.063,.272,.421,.12)
    trim.stone.box(wash,f,x,h+.681,.124,.309,.077,.068)
    trim.stone.box(edge,f,x,h+.182,.089,.314,.054,.13)
    for(let i=-1;i<=1;i++)trim.stone.box(plaster,f,x+i*.096,h+.456,.132,.052,.372,.042)
    for(let i=0;i<6;i++)fine.stone.post(wash,f.point(x+(i-2.5)*.046,.139),h+.107,h+.168,.017,.013,6)
    trim.stone.box(edge,f,x,h+.819,.206,.239,.088,.127)
  }
}

function portrait(w:Chapel,f:Frame,x:number,head:number,dir:number){
  const {trim,fine}=w
  const b=trim.stone
  const c=0xe6ded0,p=f.pos
  const radius=.482
  const a=(i:number)=>p(x+radius*Math.cos(i*tau/32),head+radius*Math.sin(i*tau/32),.077)
  for(let i=0;i<32;i++)b.tri(c,p(x,head,.077),a(i),a(i+1))
  for(const [r,n,tone,t] of [[.391,.079,ash,.016],[.437,.098,wash,.036],[.489,.063,edge,.021]]){
    outline(b,tone,f,x,head,n,r,r,t,32)
  }
  for(let i=0;i<39;i++){
    const v=tau*i/39
    sphere(fine.stone,edge,f,x+.436*Math.cos(v),head+.436*Math.sin(v),.132,.033,6)
  }
  // An antique profile on a recessed ground. The period print is too
  // coarse to establish the identities of the little busts.
  const contour:P[]=[
    [-.231,-.227],[-.079,-.139],[-.072,-.056],[-.139,.043],[-.144,.156],
    [-.083,.222],[.071,.237],[.137,.179],[.153,.103],[.202,.037],
    [.147,.034],[.166,-.017],[.143,-.059],[.056,-.069],[.069,-.145],[.198,-.224],
  ]
  const at=(i:number,n:number,s:number)=>{
    const [u,y]=contour[i%contour.length]
    return p(x+dir*u*s,head+y*s,n)
  }
  for(let i=0;i<contour.length;i++){
    const v=at(i,.157,.945),z=at(i+1,.157,.945)
    b.quad(plaster,v,z,at(i+1,.077,1),at(i,.077,1))
    b.tri(wash,v,z,p(x,head,.201))
  }
  for(let i=0;i<=7;i++){
    const u=i*.416-.228
    sphere(fine.stone,wash,f,x-dir*.146*Math.cos(u),head+.128+.103*Math.sin(u),.129,.052,6)
  }
  rod(fine.stone,edge,p(x+.059*dir,head+.104,.197),p(x+.123*dir,head+.093,.194),.023)
}

function balcony(w:Chapel,f:Frame){
  const {body,trim}=w
  const h=hall.rail,r=1.714,level=h+.553
  const shape=pointed(f,0,level,r,r*.742)
  const p=f.pos
  const b=body.get('whitewash')
  for(const s of sides){
    const x=s*(hall.half+r)*.5
    b.box(plaster,f,x,(hall.ceiling+h)*.5,-.094,hall.half-r,hall.ceiling-h,.188)
    trim.stone.box(edge,f,s*r,h+.291,.016,.143,.599,.199)
    portrait(w,f,s*3.858,h+1.543,-s)
  }
  archTop(b,plaster,shape,0,hall.ceiling,31)
  mould(trim.stone,0xd7c9b5,shape,[[.031,-.102],[.031,.034],[.187,.049],[.224,.013],[.245,-.04]],32)
  const grating=pointed(f,0,level,r,r*.748)
  for(let i=0;i<30;i++){
    const left=i/15-1,right=(i+1)/15-1
    const a=grating(left,0,-.143),d=grating(right,0,-.143)
    b.tri(0xa97b3e,p(0,level,-.143),a,d)
    body.get('crownGlass').tri(0xf4c885,p(0,level,-.126),grating(left,0,-.126),grating(right,0,-.126))
  }
  for(const f0 of [.234,.491,1]){
    const a=pointed(f,0,level,r*f0,r*.748*f0)
    mould(trim.wood,wash,a,[[-.018,-.133],[-.018,-.054],[.023,-.054],[.023,-.168]],28)
  }
  for(let i=-5;i<5;i++){
    const u=i*.2,v=u+.2
    const q=grating((u+v)*.5,-.311,-.094)
    for(const a of [u,v])rod(trim.wood,edge,q,grating(a,0,-.094),.019)
    rod(trim.wood,plaster,q,grating((u+v)*.5,-.876,-.094),.019)
  }
  for(let i=-3;i<=3;i++)rod(trim.wood,edge,grating(i/4,-.819,-.088),grating(i/4,-1.272,-.09),.02)
  body.stone.box(0x88765b,f,0,h+.241,-.321,2*r,.614,.062)
  trim.stone.box(wash,f,0,level,.056,r*2+.332,.095,.258)
  trim.stone.box(edge,f,0,h+.063,.067,r*2+.214,.123,.241)
  for(let j=-9;j<=9;j++){
    const profile:P[]=[[.085,.067],[.168,.064],[.208,.091],[.249,.093],[.276,.067],[.319,.043],
      [.391,.049],[.441,.067],[.469,.078],[.52,.083]]
    turnings(trim.stone,plaster,f,j*.176,.067,profile.map(([v,e])=>[h+v,e]),9)
  }
}

function crown(w:Chapel,f:Frame,d:number){
  const {trim,fine}=w
  const y=hall.ceiling
  course(trim.stone,wash,f,-d,d,y,[
    [-.539,-.031],[-.524,.043],[-.441,.064],[-.398,.108],[-.293,.128],[-.276,.195],
    [-.227,.213],[-.224,.278],[-.127,.334],[-.086,.471],[-.007,.519],[.017,-.021],
  ])
  const k=Math.round(d*2/.179)
  for(let i=0;i<k;i++)fine.stone.box(edge,f,-d+(i+.5)*2*d/k,y-.356,.159,.086,.124,.136)
}

export function entablature(w:Chapel){
  const {body,trim}=w
  const {near,far,half,arch,front,end,ceiling}=hall
  const b=body.get('whitewash')
  const widthX=half*2
  b.box(plaster,axis,0,ceiling+.097,centre,widthX+.201,.196,2*width+.477)
  for(const s of sides){
    const u=s>0?near:far,a=s>0?front:end
    const f=side(0,u,-s,0)
    doricFrieze(w,f,widthX)
    balcony(w,f)
    crown(w,f,half)
    const length=Math.abs(a-u)
    b.box(0xe4ddce,axis,0,arch+.117,(a+u)*.5,widthX+.1,.234,length)
    const g=side(0,a,-s,0)
    course(trim.stone,wash,g,-half,half,arch,[[-.208,-.032],[-.196,.071],[-.093,.138],[-.027,.262],[.003,.288]])
    const h=side(s*half,centre,0,s)
    doricFrieze(w,h,width*2)
    wall(b,plaster,h,-width,width,hall.rail,ceiling)
    for(let i=-1;i<=1;i++)portrait(w,h,i*width*.666,hall.rail+1.543,s)
    crown(w,h,width)
    for(let k=0;k<8;k++){
      const y=hall.rail+.615+k*.289
      const each=2*width/3
      for(let j=-1;j<=1;j++){
        const d=Math.sqrt(Math.max(0,.531**2-(y-hall.rail-1.543)**2)),l=each*.5-d
        for(const v of sides)trim.stone.box(0xb9ad9b,h,j*each+v*(d+l*.5),y,.006,l,.011,.014)
      }
    }
  }
}
