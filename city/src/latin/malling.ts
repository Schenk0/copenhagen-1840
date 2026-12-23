import {type V,type P} from '../geometry'
import {sides,archFace,bead} from '../mason'
import {course,rod,raised} from '../moulding'
import {fanlight,glass} from '../windows'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Workshop,brass,cream,grey,iron,rake,sandstone} from './craft'
import {type Chapel} from './craft'
import {lettering} from './inscriptions'
import {leaf} from './openings'
import {
  centreProjection,centreStep,eave,entryWidth,front as f,landing,outerRadius,riserDepth,spineRidge,
} from './campusPlan'
import {baseStone,darkOak,green,honour,lancets,pearl,pilaster,rose,silver,star,studyWindow} from './academy'
import {tau} from './site'

function stairs({body,trim}:Workshop){
  const stone=body.get('honed')
  for(let i=0;i<9;i++){
    const r=outerRadius-i*riserDepth
    const to=r-riserDepth
    const h=landing*(i+1)/9
    const at=(k:number,t:number,y=h)=>{
      const a=(k/21-.5)*Math.acos(centreStep/r)*2
      return f.pos(t*Math.sin(a),y,t*Math.cos(a)-centreStep)
    }
    for(let j=0;j<21;j++){
      const c=(i+j)%3===0?0xc19480:0xc4917d
      const a=at(j,r),b=at(j+1,r)
      stone.quad(baseStone,a,b,at(j+1,r,h-.176),at(j,r,h-.176),.244,.113)
      stone.quad(c,a,at(j,to-.034),at(j+1,to-.034),b,.218,.14)
      rod(trim.stone,0xdeac91,a,b,.018,5)
      if(i===8)stone.tri(rose,at(j,to),at(j+1,to),f.pos(0,h,-.427))
    }
  }
}

function brazier(w:Workshop,x:number){
  const {body,trim,fine}=w
  const p=1.992
  const c=0x5c5144
  const profile:P[]=[[1.553,.481],[1.624,.446],[1.659,.432],[1.682,.331],[1.754,.251],[1.821,.139],[2.127,.081],[3.259,.071],[3.324,.102],[3.444,.078],[3.497,.193],[3.579,.231],[3.641,.488],[3.838,.56],[3.909,.592],[3.924,.553],[3.831,.47],[3.766,.142],[3.767,0]]
  turnings(body.iron,c,f,x,p,profile,24)
  for(const a of [0,Math.PI*.6667,Math.PI*1.3333]){
    const pos=(r:number,h:number,b=0):V=>f.pos(x+r*Math.sin(a+b),h,p+r*Math.cos(a+b))
    rod(trim.iron,iron,pos(.311,1.661),pos(.281,3.376),.046,8)
    rod(trim.iron,c,pos(.281,3.376),pos(.447,3.638),.051,8)
    sphere(trim.iron,c,f,x+.366*Math.sin(a),1.641,p+.366*Math.cos(a),.111,8,.078)
    for(const dir of sides)for(let k=0;k<6;k++){
      const point=(u:number)=>pos(.309+.089*Math.sin(u),2.833+.194*Math.cos(u),dir*u*.213)
      rod(fine.iron,iron,point(k*.561),point((k+1)*.561),.022,5)
    }
    for(const h of [2.478,3.01,3.467])rod(trim.iron,c,pos(.278,h),pos(.289,h,2.095),.032,5)
  }
  for(let j=0;j<18;j++){
    const a=j*tau/18
    const at=(d:number,q:number,h:number)=>f.pos(x+d*Math.sin(a+q),h,p+d*Math.cos(a+q))
    fine.iron.tri(grey,at(.552,-.099,3.752),at(.567,.099,3.752),at(.481,.016,3.664))
  }
}

function eagle({trim,fine}:Workshop){
  const h=6.436,n=.667,c=0x594a35
  sphere(trim.iron,c,f,0,h+.421,n,.237,12,.378)
  sphere(trim.iron,c,f,.082,h+.794,n+.014,.167,11,.141)
  const at=(x:number,y:number,d:number)=>f.pos(x,h+y,n+d)
  rod(trim.iron,brass,at(.15,.786,.06),at(.285,.76,.121),.053,6)
  for(const s of sides){
    rod(trim.iron,c,at(.114*s,.27,.11),at(.127*s,.046,.16),.036)
    for(let i=0;i<8;i++){
      const d=i/8
      const a=at(.112*s,.498+d*.119,0)
      const b=at((.344+.187*d)*s,.617+d*.119,-.039)
      const p=at((.287+.43*d)*s,.096+d*.253,-.104)
      trim.iron.tri(c,a,b,p)
      rod(fine.iron,0x645542,b,p,.056-i*.002)
      rod(fine.iron,iron,a,p,.038)
    }
  }
}

function crest({trim,fine}:Workshop,x:number,name:string){
  const n=1.113,h=13.343
  const c=0x88765e
  trim.stone.box(cream,f,x,h,n,1.079,1.764,.247)
  raised(trim.stone,pearl,f,x,h,n+.081,1.101,1.637,.113,.09)
  for(const d of sides){
    trim.stone.box(silver,f,x+d*.596,h,n+.017,.154,1.966,.144)
    rod(trim.iron,c,f.pos(x+d*.452,h+.944,n+.216),f.pos(x+d*.258,h+1.328,n+.187),.066,6)
    outline(fine.iron,c,f,x+d*.156,h+1.227,n+.214,.224,.205,.03)
  }
  outline(trim.iron,c,f,x,h+.126,n+.221,.313,.472,.036)
  lettering(trim.iron,c,f,x,h-.329,n+.219,name,.686,.539)
  trim.iron.box(c,f,x,h+.933,n+.166,.849,.126,.146)
  sphere(fine.iron,c,f,x,h+1.46,n+.196,.086,8)
}

function oakLeaves(w:Chapel){
  const {body,trim,fine}=w
  const r=1.391,h=3.226,top=landing+h
  for(const s of sides){
    const u=s*r*.5
    leaf(w,f,u,.066,landing,r-.019,h,darkOak,2)
    for(const [i,y] of [2.351,3.554,3.946,4.339].entries()){
      const a=(r-.458)*.5,b=i?.144:.494,p=f.pos(u,y,.303)
      for(const d of sides){
        const edge=f.pos(u+a*d,y,.201)
        for(const v of sides)trim.wood.tri(v===d?0x405a4c:0x263e34,p,edge,f.pos(u,y+b*v,.201))
      }
    }
    trim.iron.box(0x93724c,f,s*.153,2.711,.337,.113,.281,.036)
    sphere(fine.iron,brass,f,s*.161,2.787,.392,.048,8)
    const a=u-.482,b=u+.482
    const at=(x:number,y:number)=>f.pos(x,y,.136)
    glass(body.panes,green,602,at(a,top),at(a,5.641),at(b,5.641),at(b,top),fanlight)
    for(const d of [u-.605,u+.605])trim.wood.box(green,f,d,5.213,.143,.229,.933,.163)
  }
  body.wood.box(darkOak,f,0,top,.171,2*r,.118,.217)
  body.wood.box(green,f,0,5.613,.178,2*r,.125,.186)
}

export function mainSteps(w:Chapel){
  stairs(w)
  const {body,trim,fine}=w
  const paint=body.get('whitewash')
  const x=entryWidth,r=3.314
  paint.box(silver,f,0,8.288,-.768,2*x,16.743,.851)
  const p=centreProjection
  const spring=eave-.811
  for(const s of sides){
    const u=s*(x+r+.836)*.5
    body.stone.box(baseStone,f,u,landing*.5,p-.272,x-r-.838,landing,1.194)
    paint.box(silver,f,u,(spring+landing+.388)/2,p-.659,x-r-.838,spring+.388-landing,1.321)
    body.stone.box(baseStone,f,s*6.819,landing*.5-.032,1.907,1.853,landing+.077,2.331)
    trim.stone.box(rose,f,s*6.816,landing-.057,1.891,1.902,.156,2.404)
    brazier(w,s*6.779)
    crest(w,s*6.002,s>0?'I':'III')
    honour(w,f,Math.min(s*x,s*(r+1)),Math.max(s*x,s*(r+1)),eave-.046,true,p)
    for(let i=0;i<4;i++){
      const a=s*(r+.102+i*.256),n=.091+i*.277
      paint.box(i%2?pearl:silver,f,a,(spring+landing)/2,n-.249,.286,spring-landing,.631)
      trim.stone.box(0x9e886e,f,a,landing/2,n-.149,.317,landing,.456)
    }
    pilaster(w,f,1.896*s,landing+.304,5.682,.561,true,.221)
    for(let j=0;j<3;j++)trim.stone.box(cream,f,(1.396+j*.103)*s,3.693,.122+j*.12,.167,4.359,.191)
    body.stone.box(sandstone,f,2.931*s,13.623,-.012,.536,1.882,.222)
    trim.stone.box(pearl,f,2.94*s,14.689,.059,.695,.304,.431)
  }
  oakLeaves(w)
  body.stone.box(pearl,f,0,5.932,.201,4.782,.631,.741)
  lettering(trim.iron,0x574d41,f,0,5.791,.584,'COELESTEM ADSPICIT LUCEM',.149,4.226)
  course(body.stone,cream,f,-2.523,2.523,6.143,[[-.061,-.121],[-.019,.628],[.133,.821],[.236,.818],[.264,.138]])
  body.stone.box(sandstone,f,0,6.449,.556,2.236,.133,.411)
  eagle(w)
  studyWindow(w,f,0,7.806,.08,4.549,5.832,337,4,4)
  body.stone.box(pearl,f,0,14.628,-.009,5.081,1.568,.461)
  lettering(trim.iron,0x695535,f,0,14.687,.235,'FREDERICUS SEXTUS',.247,4.617)
  lettering(trim.iron,0x695535,f,0,14.214,.239,'INSTAURAVIT AO MDCCCXXXVI',.167,4.617)
  body.stone.box(cream,f,0,15.509,.026,5.919,.213,.621)
  lancets(w,f,0,spring,.048,r,true)

  const edge=x+.392,a=spineRidge
  const at=f.pos
  paint.tri(pearl,at(-edge,eave-.819,-.333),at(0,a,-.333),at(edge,eave-.819,-.333))
  const ring=archFace(f,0,spring,r+1.013,r+1.013)
  for(let i=0;i<30;i++){
    const q=(j:number)=>Math.PI*j/30
    const beyond=(j:number)=>{
      const b=q(j)
      return at((r+.993)*Math.cos(b),a-.169-(r+.993)*Math.abs(Math.cos(b))*(a-eave+.738)/edge,p)
    }
    paint.quad(pearl,ring(q(i),0,p),beyond(i),beyond(i+1),ring(q(i+1),0,p))
  }
  for(const s of sides){
    const border=at(s*x,eave-.606,p)
    paint.tri(pearl,at(s*4.307,eave-.758,p),border,at(s*4.307,a-4.566,p))
    const profile:P[]=[[-.289,p-.024],[-.252,p+.169],[-.131,p+.211],[-.081,p+.331],[.11,p+.322],[.121,-.19]]
    if(s>0)rake(body.stone,silver,f,[0,a],[edge,eave-.231],profile)
    else rake(body.stone,silver,f,[-edge,eave-.231],[0,a],profile)
  }
  bead(body.stone,cream,ring,.066,p+.108,.129,32)
  for(let j=0;j<38;j++){
    const a=j*Math.PI/38
    rod(fine.stone,rose,ring(a,.123,p+.147),ring(a,.373,p+.147),.084,5)
  }
  star(w,f,0,spineRidge-1.621,p+.128,.56,12)
}
