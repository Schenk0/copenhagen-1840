import {along,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {archTop,fold,mould,pointed} from '../trinity/carving'
import {type Chapel,cream,grey,plaster,rake} from '../latin/craft'
import {leaf} from '../latin/openings'
import {ashlar,drab,infill,oil,red,shadow} from './lights'
import {at,hospital,middle,base,infirmary,side,tau} from './site'

const {a,b,south,end,door,width}=hospital
const eave=8.492,ridge=14.623,half=(b-a)*.5
const head=3.827,rise=.594,low=1.182,stone=0xb6a48b,ink=0x5c5748
const wood=0x686351,leads=0x493e34

// P. C. Kramp gives an existing elevation above his pointed iron
// replacement windows. Keep the much lower, shallow segmental heads.
function opening(w:Chapel,f:Frame,x:number,depth:number,entry:boolean){
  const {body,trim,fine}=w
  const p=f.pos
  const r=entry?width:.763,outer=r+.257
  const lower=entry?base:low
  const top=pointed(f,x,head,outer,rise+.243)
  const rim=pointed(f,x,head,r,rise)
  archTop(body.get('render'),oil,top,0,eave+.117)
  archTop(body.get('whitewash'),plaster,top,-depth-.007,eave+.117)
  const profile:P[]=[[.271,.007],[.244,.031],[.174,.044],[.151,-.049],[.107,-.08],[.047,-.187],[0,-.196]]
  const back:P[]=[[0,-.196],[.056,-.233],[.174,-depth+.111],[.257,-depth-.007]]
  for(const [b,c,pr] of [[body.stone,drab,profile],[body.get('whitewash'),cream,back]] as const){
    mould(b,c,rim,pr)
    for(const s of sides)fold(b,c,f,x+s*r,lower,head,pr.map(([v,n])=>[s*v,n]))
  }
  mould(trim.stone,stone,top,[[.012,-.03],[.017,.1],[.106,.108],[.168,-.031]])
  for(const s of sides){
    trim.stone.box(ashlar,f,x+s*(outer+.049),head-.018,.041,.203,.127,.211)
    trim.wood.box(ink,f,x+s*(r-.031),(lower+head)*.5,-.182,.083,head-lower,.092)
  }
  if(!entry){
    infill(w,f,x-outer,x+outer,-.158,low,depth)
    body.stone.box(grey,f,x,low-.041,-depth*.481,outer*2+.071,.093,depth+.193)
    trim.stone.box(ashlar,f,x,low-.101,.059,outer*2+.177,.088,.236)
    body.iron.box(0x392d24,f,x,.381,.021,.526,.296,.074)
    for(let i=-2;i<=2;i++)trim.iron.box(0x72685a,f,x+.091*i,.388,.065,.028,.267,.038)
  }
  const sill=entry?2.846:low
  const z=-.212
  for(const b of [body.get('crownGlass'),w.windows]){
    const c=b===w.windows?0xffffff:0xe9e0ca
    b.quad(c,p(x-r,sill,z),p(x-r,head,z),p(x+r,head,z),p(x+r,sill,z),6,9)
    for(let j=0;j<16;j++){
      const left=rim(j/8-1,0,z),right=rim((j+1)/8-1,0,z)
      b.tri(c,p(x,head,z),left,right,[3,0],[j*.375,(left[1]-head)*3],[(j+1)*.375,(right[1]-head)*3])
    }
  }
  const transom=entry?sill:2.409
  for(let i=-3;i<=3;i++){
    const u=i/3,tall=head+rise*Math.sqrt(1-u*u)
    const v=i%3?.021:.074
    trim.wood.box(leads,f,x+u*r,(transom+tall)*.5,z+.022,v,tall-transom,v*1.413)
    if(entry||i%2===0)continue
    trim.wood.box(ink,f,x+u*r,(low+transom)*.5,z+.011,.063,transom-low,.091)
  }
  for(const h of [transom,head,head+.266]){
    const size=h===transom?.097:.037
    trim.wood.box(ink,f,x,h,z+.017,2*r*(h>head?.916:1),size,.098)
  }
  for(let i=1;i<6;i++)fine.iron.box(leads,f,x,transom+(head-transom)*i/6,z+.026,2*r,.017,.024)
  if(entry){
    for(const s of sides){
      const edge=r-.061
      const a=f.point(x+s*edge,-.196),b=f.point(x+s*(edge-.097),-depth+.047)
      const g=s>0?along(b,a):along(a,b)
      leaf(w,g,.431,.023,base,r-.102,transom-base,0x444839,3)
      trim.stone.box(ashlar,f,x+s*(r+.164),1.479,.026,.267,2.937,.228)
    }
    body.stone.box(grey,f,x,.051,.591,2*outer+.511,.134,1.123)
    body.stone.box(ashlar,f,x,.111,.237,2*outer+.284,.229,.594)
    body.stone.box(0x8e8070,f,x,base-.052,-depth*.5,2*outer,.101,depth+.087)
  }else{
    for(let j=-1;j<=1;j++){
      trim.wood.box(wood,f,x+j*r*2/3,low+.134,z+.039,.497,.267,.063)
      fine.wood.box(0x95815e,f,x+j*r*2/3,low+.281,z+.053,.501,.056,.104)
    }
  }
}

function upperLight(w:Chapel,f:Frame,x:number){
  const {body,trim}=w
  const y=7.398
  body.wood.box(wood,f,x,y,.045,1.182,1.338,.101)
  body.panes.box(0x776a57,f,x,y,.109,1.012,1.216,.026)
  for(const s of sides){
    trim.stone.box(drab,f,x+s*.613,y,.061,.137,1.428,.203)
    trim.wood.box(wood,f,x+s*.231,y,.131,.031,1.213,.043)
  }
  trim.wood.box(wood,f,x,y,.149,.061,1.247,.084)
  trim.stone.box(ashlar,f,x,y-.669,.066,1.426,.121,.256)
  for(const v of [-.311,0,.311])trim.wood.box(wood,f,x,y+v,.137,1.053,v?.029:.061,.072)
}

function longWalls(w:Chapel){
  for(const s of sides){
    const east=s===1
    const f=side(east?b:a,0,0,-s)
    const d=east?1.197:1.211
    let l=south
    for(let i=0;i<10;i++){
      const bay=Math.floor(i*.5)
      const n=infirmary[bay]+(infirmary[bay+1]-infirmary[bay])*(i%2?.75:.25)
      if(!east&&i===0||east&&i>=7)continue
      const entry=i===4
      const centre=entry?door:n
      const r=(entry?width:.763)+.257
      const wall=(l+centre-r)*.5
      const u=-s*wall,len=(centre-r-l)*.5
      infill(w,f,u-len,u+len,-.102,eave+.144,d)
      opening(w,f,-s*centre,d,entry)
      l=centre+r
    }
    infill(w,f,east?-end:l,east?-l:end,-.102,eave+.218,d)
    for(const n of [15.199,21.252,29.979,36.211])upperLight(w,f,-s*n)
    const lo=east?-end:south,hi=east?-south:end
    course(w.body.stone,ashlar,f,lo,hi,eave,[[-.287,-.061],[-.263,.132],[-.181,.153],[-.134,.233],[-.071,.243],[-.032,.349],[.096,.372],[.162,-.143]])
    for(const [l,r] of [[south,door-1.189],[door+1.189,end]])course(w.trim.stone,shadow,f,east?-r:l,east?-l:r,.208,[[-.237,-.046],[-.221,.067],[.082,.071],[.161,-.041]])
    for(const n of [south+.346,21.371,32.061,end-.324]){
      w.trim.iron.box(0x44332c,f,-s*n,eave-.974,.054,.052,1.119,.094)
      w.fine.iron.box(0x44332c,f,-s*n,eave-.886,.081,.271,.044,.103)
    }
    if(!east){
      const n=south+.22
      w.body.iron.post(0x8c7663,f.point(n,.159),.207,eave,.074,.076,8)
      for(let j=0;j<5;j++)w.trim.iron.post(0x634f3f,f.point(n,.159),.584+j*1.696,.642+j*1.696,.089,.092,8)
    }
  }
}

function roof(w:Chapel){
  const {body,trim}=w
  for(const s of sides){
    const x=middle+s*(half+.399),e=s>0?end:south
    const front=side(middle,e,s,0),p=front.pos
    infill(w,front,-half+.021,half-.021,-.11,eave+.244,s>0?1.153:1.039)
    body.get('render').tri(oil,p(-half,eave-.103,0),p(0,ridge+.089,0),p(half,eave-.103,0))
    body.roof.quad(red,at(x,eave+.053,south),at(middle,ridge,south),at(middle,ridge,end),at(x,eave+.053,end),12.846,3.682)
    const section:P[]=[[-.239,-.271],[-.24,.041],[-.173,.118],[-.052,.129],[.029,.231],[.113,.249],[.16,-.351]]
    rake(body.stone,drab,front,[-half-.364,eave-.024],[0,ridge+.034],section)
    rake(body.stone,drab,front,[0,ridge+.034],[half+.364,eave-.024],section)
    rod(trim.iron,stone,at(x,eave-.031,south),at(x,eave-.031,end),.081,7)
  }
  rod(body.get('red'),0x8b4430,at(middle,ridge+.031,south),at(middle,ridge+.031,end),.116,8)
}

export function ward(w:Chapel){
  longWalls(w)
  roof(w)
}

export function ovalWindow(w:Chapel,f:Frame,x:number,y:number,n:number,r:number,h:number){
  const {body,trim}=w
  const p=(a:number,d:number,z:number)=>f.pos(x+(r+d)*Math.sin(a),y+(h+d)*Math.cos(a),n+z)
  for(let i=0;i<20;i++){
    const a=i*tau/20,b=(i+1)*tau/20
    body.iron.tri(0x362d25,p(a,-.008,.029),p(b,-.008,.029),f.pos(x,y,n+.027))
    body.stone.quad(ashlar,p(a,-.022,.031),p(a,.027,.121),p(b,.027,.121),p(b,-.022,.031))
    body.stone.quad(drab,p(a,.027,.121),p(a,.104,.114),p(b,.104,.114),p(b,.027,.121))
    trim.stone.quad(stone,p(a,.104,.114),p(a,.121,-.011),p(b,.121,-.011),p(b,.104,.114))
  }
  for(let i=-2;i<=2;i++){
    const u=i*.344
    trim.iron.box(0x756558,f,x+r*u,y,n+.066,.029,1.982*h*Math.sqrt(1-u*u),.031)
  }
  trim.iron.box(0x756558,f,x,y,n+.067,2*r,.029,.036)
}
