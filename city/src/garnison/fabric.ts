import {hang} from '../archway'
import type {Frame,V} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {brass,cream,gable,gilt,iron,pier,plaster,type Chapel} from '../latin/craft'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {scroll} from '../spirit/ornament'
import {dial} from '../spirit/tower'
import {beam} from '../timbers'
import {archTop,mould,pointed,sphere,turnings} from '../trinity/carving'
import {overheadGate} from '../world'
import {alongNave,churchEdges,crest,cross,east,half,masonry,nave,turn,wing} from './site'

const ash=0xbbafa0,slate=0x5d5a55,sand=0xc6b399,wash=0xb9b1a2
const lead=0x6a6e68,green=0x698877
const tau=2*Math.PI

// Thin iron casements were nearly flush with the grey-painted masonry.
// The much deeper window reveals on the surviving building date from 1885.
function opening({body,trim,fine,windows}:Chapel,f:Frame,x:number,low:number,r:number){
  const spring=7.231,head=pointed(f,x,spring,r,r)
  const p=f.pos
  archTop(body.get('render'),wash,head,0,crest)
  archTop(body.get('whitewash'),plaster,head,-masonry-.012,crest)
  mould(body.stone,ash,head,[[0,-masonry],[0,-.101],[0,.01],[.018,.039],[.092,.039],[.093,-.012]])
  body.stone.box(ash,f,x,low-.088,-.346,2*r+.163,.176,.943)
  const z=-.106
  for(const b of [body.get('crownGlass'),windows]){
    const c=b===windows?0xffffff:0xd9e4dc
    b.quad(c,p(x-r,low,z),p(x-r,spring,z),p(x+r,spring,z),p(x+r,low,z),7,14)
    for(let i=0;i<20;i++)b.tri(c,p(x,spring,z),head(i/10-1,0,z),head((i+1)/10-1,0,z))
  }
  for(const s of sides)trim.stone.box(ash,f,x+s*(r+.048),(low+spring)*.5,.021,.097,spring-low,.049)
  const rows=Math.ceil((spring-low)/.317)
  for(let i=0;i<=rows;i++){
    const y=low+i*(spring-low)/rows
    const main=i%4===0||i===rows
    const b=main?trim:fine
    b.iron.box(iron,f,x,y,z,2*r,main?.047:.018,.056)
    if(main)for(const s of sides)b.iron.box(iron,f,x+s*r*.47,y+.068,z-.03,.072,.149,.081)
  }
  for(let i=-4;i<=4;i++){
    const a=pointed(f,x,spring,r,r)(i*.25,0,z)
    const b=i%2?fine:trim
    b.iron.box(iron,f,x+r*i/4,(low+a[1])*.5,z,i%2?.018:.036,a[1]-low,.055)
  }
  for(let i=1;i<5;i++){
    const y=spring+r*.207*i
    trim.iron.box(iron,f,x,y,z,2*Math.sqrt(r*r-(y-spring)**2),.024,.049)
  }
}

function portal(w:Chapel,f:Frame,port:number,western:boolean){
  const {body,trim}=w
  const p=f.pos,h=western?3.442:3.112,k=western?4.47:3.968
  const paint=western?0xb7a58d:0xc2b7a3
  for(const s of sides){
    const x=s*(port+.286)
    body.stone.box(paint,f,x,h*.5,.087,.527,h,.291)
    trim.stone.box(ash,f,x+s*.203,h*.5,.273,.087,h,.089)
    for(const [y,width] of [[.264,.656],[h-.127,.749]]){
      body.stone.box(paint,f,x,y,.163,width,.345,.468)
    }
    if(western){
      body.stone.post(sand,f.point(x,.399),.436,h-.227,.224,.198,11)
      for(const q of sides)sphere(trim.stone,cream,f,x+.184*q,h+.046,.563,.128,9)
      scroll(w,f,x+.142*s,h+.547,.597,s*.554,.613,ash)
    }
  }
  body.stone.box(paint,f,0,(h+k)/2,.05,port*2+1.316,k-h,.294)
  for(const [y,height,width] of [[h,.144,.484],[h+.149,.117,.533],[k-.095,.163,.619],[k,.103,.683]]){
    body.stone.box(cream,f,0,y,.173,2*port+width*2.7,height,width)
  }
  if(western){
    gable(body,f,0,k,.296,2.788,.885,paint)
    body.stone.box(cream,f,0,h+.591,.475,.762,1.446,.239)
    for(const t of [0,.5])raised(trim.iron,brass,f,0,h+.371+t,.606,.486,.46,.046,.023)
  }else raised(trim.iron,brass,f,0,h+.411,.249,.621,.381,.066,.021)
  hang(trim,f,0,2*port,h-.149,.389,1.732,0x41493e)
  overheadGate(rectangle(f,-port,port,-.948,.311),h-.169)
}

export function exterior(w:Chapel){
  const {body,trim}=w
  for(const edge of churchEdges){
    const {f,span,port,lights}=edge
    const west='west' in edge
    const fill=(a:number,b:number,y:number,h:number)=>{
      if(b<=a||h<=y)return
      pier(body.get('render'),wash,f,a,b,y,h,-masonry/2,masonry)
      body.get('whitewash').quad(plaster,f.pos(a,y,-masonry-.009),f.pos(a,h,-masonry-.009),
        f.pos(b,h,-masonry-.009),f.pos(b,y,-masonry-.009),.334*(b-a),.334*(h-y))
    }
    for(const x of lights){
      const r=west?.872:1.021,low=port&&x===0?4.106:west?2.459:1.822
      opening(w,f,x,low,r)
      if(port&&x===0){
        fill(-r,r,3.073,low)
        for(const s of sides)body.stone.box(ash,f,s*(port-.03),1.542,-.383,.084,3.084,.858)
      }else fill(x-r,x+r,-.068,low)
    }
    let l=-span
    const r=west?.872:1.021
    for(const x of lights){
      if(west&&x>0){
        fill(l,-port,-.068,crest)
        fill(port,x-r,-.068,crest)
        fill(-port,port,3.375,crest)
      }else fill(l,x-r,-.068,crest)
      l=x+r
    }
    fill(l,span,-.068,crest)
    for(const h of [crest-.435,crest-.211,crest-.047]){
      body.stone.box(h>9.11?cream:ash,f,0,h,.046,span*2+.16,.173,.181+(h-crest+.465)*.811)
    }
    for(const s of sides)body.stone.box(0x807769,f,s*(span+port)/2,.258,0,span-port,.617,.142)
    if(port)portal(w,f,port,west)
    if(west){
      for(const x of [-3.745,-2.833,2.833,3.745]){
        body.stone.box(ash,f,x,4.582,.146,.748,8.781,.449)
        for(const [y,h] of [[.424,.652],[.795,.142],[8.319,.166],[8.577,.287]]){
          trim.stone.box(sand,f,x,y,.222,.866,h,.548)
        }
      }
      gable(body,f,0,crest,.237,4.492,1.592,sand,1.241)
    }
  }
}

function roofArm(w:Chapel,f:Frame,length:number,hatch:boolean){
  const {body,trim}=w,p=f.pos
  const r=half+.316,ridge=crest+7.128,edge=length+.316,top=edge-r
  const end=p(top,ridge,0)
  for(const s of sides){
    body.roof.quad(slate,p(r,crest,r*s),p(0,ridge,0),end,p(edge,crest,s*r),length/1.94,4.671)
    rod(body.iron,lead,p(edge,crest,s*r),end,.118)
    rod(body.iron,lead,p(r,crest,s*r),p(0,ridge,0),.108)
  }
  body.roof.tri(slate,p(edge,crest,-r),end,p(edge,crest,r),[0,0],[3.988,4.671],[7.976,0])
  rod(body.iron,lead,p(0,ridge,0),end,.159,8)
  if(!hatch)return
  const g=turn(f,edge-2.017,0,0,-1),v=g.pos
  const y=crest+1.792
  body.wood.box(0x524538,g,0,y+.673,0,2.313,1.37,.162)
  for(const s of sides){
    body.wood.tri(lead,v(s*1.153,y,0),v(s*1.153,y+1.35,0),v(s*1.153,y+1.74,-2.572))
    trim.wood.box(iron,g,s*.541,y+.793,.106,.943,1.036,.058)
    for(const dy of [.319,1.164])trim.iron.box(lead,g,s*.486,y+dy,.155,.638,.064,.043)
  }
  body.roof.quad(slate,v(-1.271,y+1.361,.116),v(-1.271,y+1.868,-2.692),
    v(1.271,y+1.868,-2.692),v(1.271,y+1.361,.116))
}

export function crown(w:Chapel){
  for(const s of sides){
    roofArm(w,alongNave(cross,0,s,0),s>0?east-cross:cross,s>0)
    roofArm(w,alongNave(cross,0,0,s),wing,true)
  }
  const {body,trim}=w,f=alongNave(0,0,0,1)
  const at=nave.point(3.125,0)
  const b=body.iron,c=body.stone
  body.get('render').box(wash,f,0,13.053,-3.117,6.17,7.833,6.263)
  for(const s of sides){
    c.box(sand,f,s*2.766,13.716,.125,.591,6.284,.283)
    body.wood.box(iron,f,.471*s,11.582,.049,.671,1.219,.086)
    for(const y of [10.935,11.567,12.213])trim.iron.box(lead,f,.471*s,y,.093,.751,.079,.077)
  }
  dial(w,f,0,14.357,.154,1.745)
  for(const [y,rise,d] of [[16.481,.224,6.774],[16.924,.681,6.663],[17.31,.213,7.119],[17.47,.16,7.416]]){
    c.box(ash,nave,3.12,y,0,d,rise,d)
  }
  turnings(b,green,nave,3.125,0,[[17.528,4.652],[17.811,4.618],[18.062,4.12],[18.711,3.677],
    [19.193,3.445],[19.738,3.321],[20.118,3.33],[20.333,3.555],[20.544,3.13]],8,Math.PI/8)
  for(let i=0;i<8;i++){
    const a=i*tau/8,n=Math.sin(a),x=Math.cos(a)
    const g=alongNave(3.125+2.882*x,2.882*n,n,-x)
    const head=pointed(g,0,24.824,.814,.814)
    archTop(b,green,head,0,26.217)
    mould(b,lead,head,[[0,-.319],[0,.023],[.119,.046],[.174,-.049]])
    for(const s of sides)b.box(green,g,s*1.013,23.349,-.116,.405,5.808,.319)
    b.box(green,g,0,20.911,-.131,2.457,.927,.331)
    for(const y of [21.431,24.791,26.111])b.box(lead,g,0,y,.023,2.521,.129,.084)
    const a0=a+Math.PI/8
    for(const [y,r,v,t]of [[17.694,4.671,19.237,3.47],[19.237,3.47,20.252,3.455],[26.471,3.443,27.439,2.612],[27.439,2.612,28.441,1.848],[28.441,1.848,29.073,.414]]){
      const point=(h:number,k:number)=>nave.pos(3.125+k*Math.cos(a0),h,k*Math.sin(a0))
      rod(body.iron,lead,point(y,r),point(v,t),.053,5)
    }
  }
  turnings(b,green,nave,3.125,0,[[26.124,3.212],[26.257,3.519],[26.542,3.544],[26.741,3.137],
    [27.423,2.613],[28.413,1.861],[28.82,1.199],[29.147,.432],[29.446,.178]],16)
  turnings(b,0x665342,nave,3.125,0,[[22.135,.712],[22.432,.623],[23.071,.379],[23.222,.33],[23.236,.015]],12)
  b.post(iron,at,23,26.22,.079)
  b.post(iron,at,29.275,33.671,.081,.053)
  for(const t of [0,Math.PI*.5]){
    const g=alongNave(3.125,0,Math.cos(t),Math.sin(t))
    for(const s of sides)scroll(w,g,0,29.948,0,s*.967,1.456,iron)
  }
  sphere(b,gilt,nave,3.125,30.798,0,.406,12)
  beam(b,brass,nave.pos(2.543,33.132,0),nave.pos(3.704,33.132,0),.093,.096)
  for(let j=0;j<2;j++){
    const q=(x:number,y:number):V=>nave.pos(3.13+x,31.482+y,.137*Math.sin(2.11*x))
    b.quad(gilt,q(j*.891,.083),q((j+1)*.891,.012),q((j+1)*.891,.724),q(j*.891,.863))
  }
}
