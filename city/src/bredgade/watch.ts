import {resident} from '../crowd'
import {along,type Frame} from '../geometry'
import {shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {beds,pediment,type Hole} from '../palace/masonry'
import {sentryBox} from '../sentry'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {arcade,downpipe,elevation,level,plinth,string} from './facade'
import {guard,guardWall as f} from './plan'
import {chalk,hip,lead,stack} from './roof'

const {w,d,apron}=guard,high=11.418,cx=w*.5,colour=0xb5a997,stone=0xcbb699
const coal=0x342f2b,red=0x843d2c,brass=0xc39c52,tau=Math.PI*2

function clock(work:YardWork){
  const {body,trim}=work,y=12.52,height=13.59
  const head=shifted(f,cx-2.614,.148)
  body.get('render').box(colour,head,2.614,12.428,-1.717,5.228,2.349,3.541)
  pediment(work,shifted(head,0,.089),2.614,height,5.418,1.259,4.711,chalk)
  const pos=(theta:number,r:number,n:number)=>f.pos(cx-Math.sin(theta)*r,y+Math.cos(theta)*r,n)
  const o=f.pos(cx,y,.349)
  const dial=0xe6d7ad
  for(let i=0;i<48;i++){
    const a=tau*i/48,b=tau*(i+1)/48
    body.stone.tri(dial,o,pos(a,.689,.349),pos(b,.689,.349))
    body.iron.quad(coal,pos(a,.65,.354),pos(b,.65,.354),pos(b,.769,.354),pos(a,.769,.354))
    body.iron.quad(coal,pos(a,.764,.352),pos(b,.764,.352),pos(b,.765,.167),pos(a,.765,.167))
    rod(trim.iron,brass,pos(a,.703,.369),pos(b,.703,.369),.021,5)
    rod(trim.iron,coal,pos(a,.616,.367),pos(a,i%4?.589:.481,.367),i%4?.011:.032,5)
    if(i%4===0)rod(body.iron,coal,pos(a-.025,.563,.361),pos(a+.025,.563,.361),.023)
  }
  for(const [a,r,radius] of [[tau*8.75/12,.428,.035],[tau*.75,.598,.021]]){
    rod(body.iron,coal,pos(a,-.135,.391),pos(a,r,.391),radius)
    sphere(trim.iron,coal,f,cx-Math.sin(a)*r*.788,y+Math.cos(a)*r*.788,.392,radius*1.79,7)
  }
  sphere(body.iron,brass,f,cx,y,.423,.059)
}

// Each of the three named guns looks out through the palisade from
// its own opening. The oak carriage, tyres and profile are conjectural.
function cannon({body,trim}:YardWork,x:number){
  const y=.899
  const p=(u:number)=>f.pos(x,y+.046*u,1.842+u)
  for(const s of sides){
    const u=x+s*.633,z=1.896,h=.593
    const wheel=(a:number,r:number)=>f.pos(u,h+Math.sin(a)*r,z+Math.cos(a)*r)
    for(let i=0;i<24;i++){
      const a=i*tau/24,b=a+tau/24
      rod(body.wood,red,wheel(a,.529),wheel(b,.529),.063,5)
      rod(trim.iron,coal,wheel(a,.587),wheel(b,.587),.027,6)
      if(i%2===0)rod(body.wood,red,wheel(a,.112),wheel(a,.521),.027,5)
    }
    rod(body.wood,red,f.pos(u-.139,h,z),f.pos(u+.142,h,z),.126,12)
    rod(body.wood,0x623725,f.pos(x+s*.343,.69,z),f.pos(x+s*.188,.15,.242),.146,5)
    body.wood.box(red,f,x+s*.334,.688,1.791,.168,.325,1.262)
    trim.iron.box(coal,f,x+s*.337,.861,1.841,.175,.094,.267)
  }
  rod(body.iron,coal,f.pos(x-.874,.593,1.896),f.pos(x+.874,.593,1.896),.058,7)
  for(const [a,b,r] of [[-.941,-.741,.223],[-.743,-.123,.207],[-.127,.432,.185],[.424,1.316,.15],[1.317,1.486,.187]]){
    rod(body.iron,0x544d3e,p(a),p(b),r,14)
    rod(trim.iron,0x867458,p(a),p(a+.043),r+.019,12)
  }
  for(let i=0;i<16;i++){
    const at=(a:number,r:number,n=3.339)=>f.pos(x+Math.cos(a)*r,.968+Math.sin(a)*r,n)
    const a=i*tau/16,b=a+tau/16
    body.iron.quad(0x73684e,at(a,.192),at(a,.096),at(b,.096),at(b,.192))
    body.iron.tri(0x1b1715,at(a,.096),at(b,.096),at(b,0))
  }
  sphere(body.iron,coal,f,x,.853,.867,.122)
  groundContact(f.point(x,1.721),Math.atan2(f.dz,-f.dx),1.284,2.499,.748)
}

function rail({body,trim}:YardWork,g:Frame,len:number){
  const k=Math.round(len/.178)
  for(let i=0;i<=k;i++){
    const x=i*len/k,pier=i===0||i===k||i%12===0
    const c=pier?red:coal,h=pier?1.611:1.425
    body.iron.box(c,g,x,h*.5,0,pier?.088:.031,h,pier?.088:.031)
    trim.iron.post(pier?0x9b7751:coal,g.point(x,0),h,h+.089,pier?.063:.036,.006,5)
    if(pier)trim.iron.box(red,g,x,h-.049,0,.122,.056,.127)
  }
  for(const y of [.196,1.222])body.iron.box(red,g,len*.5,y,0,len,.072,.062)
}

export function watch(work:YardWork){
  const {body,trim}=work
  const cuts:Hole[]=[]
  for(const x of [2.364,cx,w-2.364]){
    const a={x,y:.039,w:2.141,h:4.202}
    arcade(work,f,cuts,a,.718,1.613,colour,true)
    wall(body.wood,0x2d2721,f,x-1.116,x+1.116,0,4.411,-1.59)
    for(const s of sides){
      const u=x+s*.484
      raised(body.wood,0x493d31,f,u,1.551,-1.574,.918,3.076,.084,.043)
      for(const h of [.652,2.071])raised(trim.wood,0x392f28,f,u,h,-1.488,.748,h>1?1.336:.849,.034,.017)
    }
    level(work,f,cuts,x,5.695,1.256,1.922,637+Math.round(x),chalk,stone)
    level(work,f,cuts,x,9.133,1.247,1.126,543+Math.round(x),chalk,stone)
    cannon(work,x)
  }
  elevation(work,f,{width:w,top:high,colour,rows:[],bays:3,id:107,cuts})
  beds(work,f,w,cuts,.317,.428,10)
  string(work,f,w,4.717)
  const back=along(f.point(w,-d),f.point(0,-d))
  const plain={top:high,colour,rows:[[1.534,1.823],[5.681,1.903],[9.019,1.287]] as [number,number][],bays:3}
  elevation(work,back,{...plain,id:220,width:w,plain:true})
  plinth(work,back,w)
  for(const s of sides){
    const u=cx+s*w*.5
    const g=along(f.point(u,s===1?0:-d),f.point(u,s===1?-d:0))
    elevation(work,g,{...plain,id:s===1?321:367,width:d,trimColour:0xc0ad90})
    plinth(work,g,d)
    string(work,g,d,4.717)
    for(let j=0;j<25;j++){
      const span=j%2?.656:.879,y=.221+j*.433
      raised(body.stone,stone,f,u-s*span*.5,y,-.021,span+.036,.429,.186,.028)
      raised(body.stone,stone,g,s===1?span*.5:d-span*.5,y,-.02,span+.03,.429,.19,.027)
    }
    downpipe(work,g,s===1?d-.195:.193,high,.18)
    rail(work,along(f.point(u,0),f.point(u,apron)),apron)
    const a=Math.atan2(f.dz,-f.dx)
    sentryBox(body,f.point(u+s*.765,1.041),a)
    resident(f.point(u+s*.806,s===1?3.642:2.267),a-s*.173,25,'sentry')
  }
  rail(work,shifted(f,0,apron),w)
  hip(body,f,w,d,high,4.739,5.074,5.074,0x50443e)
  stack(body,f,7.104,-d*.5,high+4.739,.762,1.087)
  clock(work)
}
