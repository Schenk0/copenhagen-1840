import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,face,floor as y,room} from './site'
import {settee} from './salon-plan'
import {brass,bronze,carpet,chandelier,cherry,mahogany,picture} from './salon-decor'
import {service} from './salon-table'
import {portmanteau} from './salon-case'

const {cos,sin,PI}=Math

function couch({body,trim}:YardWork,cloth:Textiles){
  const {x,d}=settee,f=face(x,d,x,d+1)
  const p=(u:number,h:number,n:number)=>f.pos(u,y+h,n)
  const velvet=0x38534c,braid=0xd4a468
  body.wood.box(mahogany,f,0,y+.282,.322,2.38,.184,.814)
  body.wood.box(cherry,f,0,y+.344,.729,2.422,.062,.047)
  body.wood.box(mahogany,f,0,y+.652,-.059,2.364,.751,.094)
  trim.iron.box(brass,f,0,y+.25,.731,2.223,.012,.008)
  cloth.cushion(velvet,f,0,y+.403,.357,2.252,.164,.703)
  cloth.cushion(0x415e55,f,0,y+.722,.054,2.252,.595,.156,-.113)
  // A low arched crest mirrors the sweep of the arms. The bolsters
  // sit below their volutes so the turned rosettes read in silhouette.
  const crest=(i:number,dy:number,n:number)=>{
    const u=i/24
    return p(2.42*(u-.5),1.016+.113*sin(u*PI)**6+dy,n)
  }
  for(let i=0;i<24;i++){
    body.wood.quad(cherry,p(2.42*(i/24-.5),.943,.031),crest(i,0,.031),crest(i+1,0,.031),p(2.42*((i+1)/24-.5),.943,.031))
    rod(trim.wood,mahogany,crest(i,0,.011),crest(i+1,0,.011),.033)
    rod(trim.iron,brass,crest(i,-.016,.043),crest(i+1,-.016,.043),.006,5)
  }
  for(const s of sides){
    const u=s*1.127
    for(const n of [-.018,.648]){
      turnings(body.wood,mahogany,f,u,n,[[y,.048],[y+.028,.056],[y+.096,.049],[y+.162,.083],[y+.219,.07]],10)
      turnings(trim.iron,bronze,f,u,n,[[y,.051],[y+.019,.058],[y+.029,.058]],10)
    }
    body.wood.box(mahogany,f,u,y+.536,.287,.144,.51,.723)
    body.wood.box(cherry,f,u,y+.689,-.039,.139,.731,.131)
    cloth.cushion(velvet,f,s*.969,y+.59,.361,.259,.244,.589)
    const scroll=(i:number,r:number,n:number)=>p(s*(1.17+r*cos(i*PI/12)),.756+r*sin(i*PI/12),n)
    for(let i=0;i<24;i++){
      body.wood.quad(cherry,scroll(i,.147,-.088),scroll(i,.147,.731),scroll(i+1,.147,.731),scroll(i+1,.147,-.088))
      body.wood.tri(mahogany,scroll(i,.147,.731),scroll(i+1,.147,.731),scroll(i,.0,.731))
      rod(trim.wood,0xaa6843,scroll(i,.119,.738),scroll(i+1,.119,.738),.012,5)
      if(i%2===0)rod(trim.iron,brass,scroll(i,.061,.746),scroll(i,.102,.744),.011,5)
    }
    sphere(trim.iron,brass,f,s*1.17,y+.756,.747,.047,10)
    sphere(trim.iron,braid,f,s*.969,y+.583,.653,.03,8)
    raised(trim.wood,cherry,f,u,y+.51,.655,.139,.302,.073,.022)
    trim.iron.box(brass,f,u,y+.486,.733,.029,.204,.014)
  }
  rod(trim.iron,braid,p(-1.053,.445,.69),p(1.053,.445,.69),.006,5)
}

function drawers({body,trim}:YardWork,f:Frame,width:number,depth:number,high:number,count:number){
  const board=y+high
  for(const s of sides)for(const n of [.082,depth-.077]){
    const x=s*(width*.5-.119)
    turnings(body.wood,mahogany,f,x,n,[[y,.046],[y+.049,.044],[y+.096,.059],[y+.157,.036],[y+.191,.05]],9)
    trim.iron.post(bronze,f.point(x,n),y,y+.032,.045,.047,8)
  }
  body.wood.box(mahogany,f,0,y+(high+.097)*.5,depth*.5,width-.088,high-.214,depth-.043)
  body.wood.box(cherry,f,0,y+.174,depth*.5,width-.056,.054,depth)
  body.wood.box(0x3c271c,f,0,board-.062,depth*.5,width-.033,.054,depth-.016)
  body.wood.box(cherry,f,0,board-.021,depth*.5,width,.043,depth)
  const bay=(width-.296)/count,row=(high-.31)/3
  for(let i=0;i<count;i++){
    const u=(i+.5-count*.5)*bay
    for(let j=0;j<3;j++){
      const h=y+.209+row*(j+.5)
      raised(body.wood,j===0?0x764331:0x87523b,f,u,h,depth-.033,bay-.014,row-.013,.047,.014)
      for(const s of sides){
        const x=u+s*bay*.284
        trim.iron.box(brass,f,x,h,depth+.019,.074,.032,.009)
        for(let k=0;k<8;k++){
          const a=(t:number)=>f.pos(x+.034*cos(t*PI/8),h-.042*sin(t*PI/8),depth+.033)
          rod(trim.iron,bronze,a(k),a(k+1),.006,5)
        }
      }
      trim.iron.box(0x291e18,f,u,h+.023,depth+.016,.008,.024,.004)
    }
  }
  for(const s of sides){
    const x=s*(width*.5-.098)
    rod(body.wood,mahogany,f.pos(x,y+.194,depth-.061),f.pos(x,board-.099,depth-.061),.049,10)
    for(const h of [y+.196,board-.124])trim.iron.post(brass,f.point(x,depth-.061),h,h+.028,.053,.05,12)
  }
}

function writing(work:YardWork){
  const f=face(9.309,6.389,10.309,6.389),h=.929,top=y+h
  drawers(work,f,2.272,.651,h,3)
  const put=dress(f)
  put('volumes',-.718,top,.289,-.124)
  put('stationery',-.353,top,.467,.212)
  put('ink',.168,top,.232,-.547)
  put('ledger',.41,top,.413,.094,.907)
  put('candles',.91,top,.281,-.416,.718)
  // Pale stringing around the leather writing surface.
  work.trim.wood.box(0x35463c,f,.205,top+.001,.345,1.016,.005,.497)
  for(const s of sides)work.trim.iron.box(brass,f,.205,top+.004,.345+s*.224,.97,.002,.004)
  const g=face(15.261,1.906,15.261,.906)
  drawers(work,g,1.73,.514,.911,2)
  const lay=dress(g)
  lay('decanter',.477,y+.912,.206,.827)
  lay('saucers',.183,y+.912,.355,.165)
  lay('bell',-.577,y+.912,.306,1.004)
  lay('posy',-.245,y+.912,.232,-.152,.851)
  const vase:P[]=[[0,.056],[.012,.059],[.029,.041],[.086,.096],[.137,.083],[.159,.05],[.201,.036],[.219,.053]]
  turnings(work.body.stone,0x405874,g,-.245,.232,vase.map(([h,r])=>[y+.912+h,r]),16)
  for(const [h,r] of [[.013,.058],[.155,.062],[.218,.055]])
    work.trim.iron.post(brass,g.point(-.245,.232),y+.912+h,y+.917+h,r,r,16)
}

function tiledStove({body,trim}:YardWork){
  const f=axis,x=6.839,n=-5.913,glaze=0xd2caaa
  const p=(h:number,r:number,a=0)=>f.pos(x+r*sin(a),y+h,n+r*cos(a))
  const profile:P[]=[[0,.379],[.123,.386],[.171,.332],[.257,.328],[.276,.353],[.308,.355],[.321,.329],
    [.862,.329],[.931,.347],[.954,.366],[1.018,.367],[1.074,.304],[1.846,.304],[1.936,.362],
    [1.961,.39],[2.012,.392],[2.047,.327],[2.129,.32],[2.161,.264],[2.231,.203],[2.274,0]]
  turnings(body.stone,glaze,f,x,n,profile.map(([v,r])=>[y+v,r]),24)
  for(const [h,r] of [[.13,.37],[.511,.33],[.703,.33],[.894,.34],[1.117,.305],[1.368,.305],[1.61,.305],[1.858,.314]]){
    turnings(trim.stone,0x948977,f,x,n,[[y+h-.005,r],[y+h+.005,r]],24)
  }
  for(let i=0;i<12;i++){
    const a=PI*i/6
    rod(trim.stone,0xaa9e89,p(1.092,.303,a),p(1.832,.303,a),.006,5)
    rod(trim.stone,glaze,p(1.141,.312,a+.252),p(1.783,.312,a+.252),.021,6)
  }
  const fire=face(x+.246,-n-.246,x+1.246,-n+.754)
  raised(body.iron,0x352e27,fire,0,y+.551,-.071,.364,.497,.103,.021)
  raised(trim.iron,bronze,fire,0,y+.551,.033,.324,.45,.009,.009)
  raised(trim.iron,0x443c32,fire,0,y+.551,.043,.263,.396,.012,.012)
  sphere(trim.iron,brass,fire,.082,y+.514,.079,.031)
  rod(body.iron,0x473d35,p(2.121,0),p(2.442,0),.128,12)
  rod(body.iron,0x473d35,p(2.427,0),p(2.441,-.589),.128,12)
}

export function salon(work:YardWork,cloth:Textiles){
  carpet(work)
  couch(work,cloth)
  service(work,cloth)
  writing(work)
  portmanteau(work,cloth)
  tiledStove(work)
  chandelier(work)
  picture(work,face(room.left,settee.d,room.left,settee.d+1),2.271,1.761,'coast')
  picture(work,face(9.313,room.back,10.313,room.back),2.069,1.447,'morning')
}
