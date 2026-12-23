import {clamp,type V} from '../geometry'
import {sides} from '../mason'
import {type Figure,type Ring,add,mix,unit,diff,white,cream,linen} from './studio'
import {type Portrait,head} from './portrait'

export interface Stance extends Portrait {
  lean:number
  lead:number
  wrap:number
  sash:number
  cloth?:'belt'|'fall'|'raised'
  right:[elbow:V,wrist:V]
  left:[elbow:V,wrist:V]
}

export function foot(f:Figure,p:V,s:number){
  const at=(d:number,h:number,l:number):V=>add(p,[s*d,h,l])
  f.curve(white,[
    [...at(-.018,.151,-.016),.046],[...at(0,.067,-.017),.053],
    [...at(.006,.044,.061),.047],[...at(.033,.033,.128),.041],
  ],9)
  f.oval(cream,at(0,.031,-.018),.048,.033,.058)
  for(let j=0;j<5;j++)f.oval(white,at(.018*j-.004,.023,.174-j*.006),.013-.001*j,.019-.0016*j,.033-j*.002,6)
}

export function gesture(f:Figure,elbow:V,wrist:V,s:number,open=false){
  const d=unit(diff(wrist,elbow))
  const tangent:V=[d[1],-d[0],0]
  const end=add(wrist,d,open?.092:.074)
  f.curve(white,[
    [...wrist,.031],[...mix(wrist,end,.5),.041],[...end,.038],
  ],8)
  const thumb=add(mix(wrist,end,.734),tangent,s*.037)
  f.curve(white,[[...thumb,.019],[...add(add(thumb,d,.033),tangent,s*.022),.013],[...add(thumb,d,.067),.005]])
  for(let j=0;j<4;j++){
    const shift=(j-1.5)*.021*s
    const a=add(end,tangent,shift),b=add(add(a,d,.049),tangent,open?shift*.421:0)
    const tip=add(add(b,d,open?.041:.013),tangent,open?shift*.342:0)
    tip[2]+=open?.01:-.029
    f.curve(white,[[...a,.014],[...b,.011],[...tip,.006]],5)
  }
}

function arm(f:Figure,s:number,p:Stance,christ:boolean){
  const a:V=[p.lean+s*.179,1.42-.038*s*p.wrap,.003]
  const [b,c]=s>0?p.left:p.right
  const shoulder=mix(a,b,.224)
  f.curve(white,[
    [...a,.069],[...shoulder,.088],[...mix(a,b,.631),.069],
    [...b,.055],[...mix(b,c,.296),.063],[...mix(b,c,.687),.043],[...c,.032],
  ],11)
  if(!christ){
    const l=s===p.wrap?.878:.483
    f.curve(cream,[
      [...add(a,[-s*.076,.023,-.01]),.079],[...a,.096],[...shoulder,.105],
      [...mix(a,b,l-.106),.091],[...mix(a,b,l-.048),.104],[...mix(a,b,l),.095],
    ],12)
    for(let i=0;i<6;i++){
      const d=(i/5-.5)*1.246
      const pt=(t:number,r:number)=>add(mix(a,b,t),[s*r*Math.sin(d),.013*Math.sin(t*5+i),r*Math.cos(d)])
      f.curve(white,[[...pt(.121,.101),.011],[...pt(l*.563,.096),.015],[...pt(l,.095),.005]],5)
    }
  }
  gesture(f,b,c,s,christ)
}

function shoulder(f:Figure,p:Stance,s:number,christ:boolean){
  const [a,b]=s>0?p.left:p.right
  const elbow=mix(a,b,christ?.743:.137)
  const pt=(u:number,v:number):V=>{
    const pleat=19.714*u+.628*Math.cos(4*v)
    const rib=Math.sin(pleat)
    const slack=.482*Math.sin(Math.PI*u)
    const y=christ?(s>0?.296:.828):s*p.wrap>0?.381:.759
    const low=y-slack*.298+.04*Math.sin(14.638*u+1.173*s)
    const high=1.526-u*(1.526-elbow[1])+.053*Math.sin(Math.PI*u)
    const width=christ?.164:.179
    const x=width+u*(s*elbow[0]-width)
    const fall=christ?.075:.032
    return [
      p.lean*v+s*(x+.021*rib-.03*v+fall*(.411-u)*v),
      low+(high-low)*v,
      -.047+.142*u*v+.037*rib+.015*Math.cos(u*11+v)-.038*slack,
    ]
  }
  f.patch(linen,20,10,pt)
  for(const u of [0,1])f.curve(white,Array.from({length:11},(_,i)=>[...pt(u,i/10),.011]),5)
  f.curve(white,Array.from({length:21},(_,i)=>[...pt(i/20,0),.009]),5)
}

export function standing(f:Figure,p:Stance,christ=false){
  const {lean:L,lead:leg,wrap:S}=p
  const right:V=[-.103-.024*leg,0,.066+.072*leg]
  const left:V=[.108-.018*leg,0,.019-.085*leg]
  for(const s of sides)foot(f,s>0?left:right,s)
  const body:Ring[]=[
    [0,.077,.014,.225,.143],[.003*leg,.104,.01,.231,.151],
    [-.026*leg,.278,.008,.204,.137],[-.036*leg,.477,.012,.199,.135],
    [-.017*leg,.637,.018,.193,.144],[.003*leg,.847,.008,.202,.149],
    [.031*leg,.951,.003,.198,.151],[.023*leg,1.018,.004,.181,.136],
    [.017*leg,1.083,.009,.158,.118],[L*.436,1.147,.003,.166,.123],
    [L*.718,1.262,.007,.176,.132],[L,1.363,.017,.201,.133],
    [L,1.437,.002,.209,.118],[L,1.491,-.002,.154,.073],
    [L,1.523,-.003,.069,.056],
  ]
  function outline(y:number):Ring{
    for(let i=1;i<body.length;i++)if(body[i][1]>=y){
      const o=body[i-1],q=body[i],t=clamp((y-o[1])/(q[1]-o[1]),0,1)
      return [o[0]+t*(q[0]-o[0]),y,o[2]+t*(q[2]-o[2]),o[3]+t*(q[3]-o[3]),o[4]+t*(q[4]-o[4])]
    }
    return body[body.length-1]
  }
  const front=(a:number,y:number,d=0):V=>{
    const [x,,z,w,r]=outline(y)
    const knee=Math.exp(-((y-.491)**2/.077+(a+leg*.462)**2/.639))
    return [x+(w+d)*Math.sin(a),y,z+(r+d)*Math.cos(a)+.082*knee]
  }
  f.rings(white,body,48,([x,y,z],a)=>{
    const at=a>Math.PI?a-2*Math.PI:a
    if(christ&&y>1.063)return [x,y,z]
    const q=at*14+y*.831*S+Math.cos(1.6*y+at)*1.43
    const pleat=.011*Math.cos(q)+.009*Math.sin(9.13*at-y*1.801)
    const h=y<.106?.031*Math.sin(2.627*at)+.026:0
    return front(at,y+h,pleat)
  })
  f.curve(white,[[L,1.432,-.024,.077],[L,1.518,-.009,.063],[L,1.583,.009,.067],[L,1.612,.011,.078]],12)

  // A diagonal mantle. Its folds converge on the shoulder and run across
  // the knee, giving each figure a different silhouette in raking light.
  const hang=p.sash
  if(p.cloth==='belt'||p.cloth==='raised'){
    f.patch(cream,32,4,(u,v)=>front(u*6.283,1.086+.06*v-.019*Math.cos(u*12.566),.018+.016*Math.sin(v*Math.PI)),true)
  }
  const mantle=(u:number,v:number):V=>{
    const angle=S*(-1.686+u*3.441)
    const m=Math.sin(Math.PI*u)
    let low=.201+hang*(.055+u**2.816*.816)-.127*m+.024*leg
    let high=1.051+.433*u-.296*m+.228*Math.sin(Math.PI*u*u)+.033*L
    if(p.cloth==='raised'){
      low=1.134+.106*u-.073*m
      high=1.392+.193*u-.155*u**2
    }
    const y=low+(high-low)*v-.431*m*(1-v)*v
    const phase=v*25.774+u*3.41+2.214*Math.sin(3.14*v+u*3.671+leg)+.69*Math.cos(7.21*u)
    const width=p.cloth==='raised'?.571:1
    const w=width*(.013*Math.cos(phase)+.014*Math.cos(.577*phase+hang*4.43)+.008*Math.sin(41.47*v-7.11*u))
    const pt=front(angle,y,.019+.007*m+w)
    pt[2]+=.022*m+.012*Math.sin(13.45*u+1.724*v)
    return pt
  }
  if(p.cloth!=='fall'&&p.cloth!=='belt'){
    f.patch(cream,21,32,mantle)
    for(const v of [0,1])f.curve(white,Array.from({length:22},(_,j)=>[...mantle(j/21,v),.009]),5)
  }
  if(p.cloth==='fall'||p.cloth==='belt'||christ){
    const from=p.cloth==='fall'?-.442:.524
    const sheet=(u:number,v:number):V=>{
      const a=S*(from+(2.634-from)*u+.459*v-.109*Math.cos(v*5.484))
      const q=hang*3+13.81*u+Math.sin(7.311*u-v*.54)
      const pleat=.021*Math.cos(q)+.012*Math.cos(6.41*u+3.01*v+hang*8.116)
      const h=.077+hang*(.141+.244*Math.sin(u*4.231))+.049*Math.cos(19.2*u)
      const y=h+(1.493-h)*v+.02*Math.cos(v*4+u)
      const pt=front(a,y,.047+pleat)
      pt[2]+=.017*Math.cos(37.214*u)
      return pt
    }
    f.patch(linen,24,16,sheet)
    f.curve(white,Array.from({length:17},(_,j)=>[...sheet(0,j/16),.009]),5)
  }
  for(const s of sides){
    if(christ||s===S)shoulder(f,p,s,christ)
    arm(f,s,p,christ)
  }
  head(f,[L,1.672,.024+Math.sin(p.inclination)*.084],p)
}
