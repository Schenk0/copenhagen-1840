import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {Figure,Studio} from '../latin/studio'
import {dove} from './doors'
import {gold,nero,rays,scroll} from './ornament'
import {axis,belfry,side,tau,tower,vault} from './site'
import {dial} from './tower'

const bronze=0x9e7139, pewter=0xc9c5b3, plate=0x37362d

// The pendulum is hidden in the lower globe. The time was read from
// directly underneath. Both hands follow the fixed time of the walk.
function watch(w:Chapel,x:number,n:number,y:number){
  const {body,trim,fine}=w
  const p=(a:number,r:number,d:number)=>axis.pos(x+r*Math.sin(a),y-d,n+r*Math.cos(a))
  turnings(trim.iron,brass,axis,x,n,[[y-.024,.152],[y-.01,.179],[y+.021,.168],[y+.073,.134]],17)
  for(let i=0;i<60;i++){
    const a=i*tau/60
    body.iron.tri(plate,p(a,.149,.021),p(a+tau/60,.149,.021),p(a,0,.024))
    rod(fine.iron,cream,p(a,i%5?.139:.114,.027),p(a,.15,.027),i%5?.002:.005,4)
  }
  for(const [a,r] of [[.75*tau,.131],[8.75*tau/12,.086]]){
    rod(trim.iron,gilt,p(a,-.017,.031),p(a,r,.031),.005)
  }
  sphere(trim.iron,brass,axis,x,y-.031,n,.013,6)
}

function arms(w:Chapel,x:number,n:number,y:number,reach:number,count:number,offset:number){
  const {body,trim,fine}=w
  const k=reach,d=0x8c5c25
  const arm:P[]=[[.034,0],[.201,.016],[.386,.083],[.461,.073],[.509,.036],
    [.551,-.119],[.598,-.234],[.696,-.331],[.831,-.337],[.968,-.251],[1,-.114]]
  for(let i=0;i<count;i++){
    const a=(i+offset)*tau/count,f=side(x,n,Math.cos(a),Math.sin(a))
    const z=y-.093*k
    tongue(body.iron,brass,f,0,y,0,arm.map(([x,v])=>[x*k,v*k]),.021*k)
    tongue(trim.iron,bronze,f,0,y,.003,[[.179*k,0],[.251*k,-.138*k],[.301*k,-.143*k],[.337*k,-.081*k]],.018*k)
    turnings(trim.iron,brass,f,k,0,[[z-.137,.012],[z-.074,.058],[z-.041,.049],
      [z-.024,.114],[z+.004,.127],[z+.013,.044],[z+.071,.051],[z+.092,.063]],9)
    trim.iron.post(pewter,f.point(k,0),z-.003,z+.013,.126,.132,9)
    body.stone.post(0xefe3c4,f.point(k,0),z+.087,z+.358,.038,.034,7)
    fine.iron.post(d,f.point(k,0),z+.356,z+.381,.007,.006,5)
    sphere(fine.iron,bronze,f,k,z-.133,0,.022,6,.053)
  }
}

function pelican(w:Chapel,x:number,n:number,y:number){
  const {trim}=w
  const f=side(x,n,0,1)
  turnings(trim.iron,gilt,f,0,0,[[y-.016,.117],[y+.044,.188],[y+.097,.169],[y+.104,.128]],12)
  sphere(trim.iron,brass,f,0,y+.282,0,.094,9,.141)
  tongue(trim.iron,gilt,f,0,y,.027,[[0,.326],[.043,.42],[.119,.431],[.146,.382],[.067,.319]],.024)
  sphere(trim.iron,0xa7281d,f,.051,y+.323,.078,.032,7)
  for(const s of sides)for(let i=0;i<6;i++){
    rod(trim.iron,pewter,f.pos(.01,y+.233,0),f.pos(-.159+.027*i,y+.394-.014*i,.109*s),.022,5)
  }
}

export function chandelier(w:Chapel,x:number,n:number,low:number,height:number,form:'watch'|'nave'|'ward'|'aisle'){
  const {body,trim}=w
  const clock=form==='watch',pair=clock||form==='nave'
  const k=pair?1:.726,bulb=low+.288*k
  const main:P[]=[[-.227,.019],[-.191,.097],[0,.141],[.193,.117],[.316,.171],[.344,.139],
    [.373,.066],[.411,.063],[.474,.084],[.548,.057],[.647,.036],[.726,.119],[.761,.177],[.843,.153],[.901,.036]]
  turnings(body.iron,bronze,axis,x,n,main.map(([y,r])=>[bulb+k*y,r*k]),12)
  sphere(body.iron,brass,axis,x,bulb,n,.237*k,16,.224*k)
  const cap=bulb+.899*k
  body.iron.post(nero,axis.point(x,n),cap-.037,height+.053,.021,.022,6)
  arms(w,x,n,bulb+.432*k,k*(clock?.877:1.074),clock?6:8,0)
  if(pair)arms(w,x,n,bulb+1.128,clock?.716:.842,clock?6:8,.5)
  if(pair){
    turnings(body.iron,brass,axis,x,n,[[cap-.047,.127],[cap+.081,.069],[cap+.143,.059],
      [cap+.176,.069],[cap+.216,.174],[cap+.288,.141],[cap+.342,.091],[cap+.408,.109],[cap+.451,.176]],11)
    pelican(w,x,n,cap+.391)
  }
  for(let y=cap+1.061;y<height-.111;y+=1.644){
    sphere(trim.iron,brass,axis,x,y,n,.071,7,.099)
    trim.iron.post(pewter,axis.point(x,n),y-.027,y+.022,.093,.092,8)
  }
  if(clock){
    for(let i=0;i<6;i++){
      const a=i*tau/6
      const f=side(x+.231*Math.sin(a),n-.231*Math.cos(a),-Math.cos(a),-Math.sin(a))
      outline(trim.iron,pewter,f,0,bulb,0,.061,.084,.013,11)
      if(i%2){
        sphere(trim.iron,brass,f,0,bulb+.581,-.093,.052,7)
        for(const s of sides)scroll(w,f,0,bulb+.438,-.101,.067*s,.135)
      }
    }
    watch(w,x,n,low+.087)
  }else if(form==='ward'){
    const f=side(x,n,-1,0)
    for(const s of sides)scroll(w,f,0,cap-.147,0,.213*s,.263)
    sphere(trim.iron,brass,f,.041,cap+.209,0,.057,8)
    rod(trim.iron,brass,f.pos(-.101,cap-.017,0),f.pos(-.166,cap+.247,0),.017)
    for(let i=-1;i<=1;i++)rod(trim.iron,brass,f.pos(-.166,cap+.213,0),f.pos(-.182+i*.043,cap+.321,0),.008)
  }
}

function lion(w:Chapel,f:Frame,s:number,y:number){
  const carving=new Studio(),a=new Figure(carving,f,y,1,s*.681,.326,-s*.76)
  a.oval(gilt,[0,.251,0],.124,.233,.158)
  a.oval(gold,[-s*.066,.421,.084],.136,.128,.116)
  a.oval(cream,[-s*.079,.423,.172],.079,.066,.059)
  for(const q of sides){
    a.oval(brass,[.092*q,.499,.102],.043,.063,.045)
    a.curve(gold,[[.026*q,.278,.043,.066],[.131*s,.36,.176,.047],[.191*s,.514+.066*q,.286,.037]])
    a.curve(gold,[[.047*q,.132,0,.074],[.076*q,.072,.088,.05],[.092*q,.027,.169,.045]])
  }
  a.curve(brass,[[0,.132,-.104,.029],[-s*.144,.166,-.168,.021],[-s*.226,.364,-.196,.024],[-s*.186,.418,-.176,.041]])
  carving.finish(w.trim,'Helliggeistes · løve')
}

// On 10 June the disk was waxing, between first quarter on June 7
// and full moon on June 15. A painted half-sphere turns behind the lions.
function moon(w:Chapel){
  const {body,trim}=w
  const f=side(belfry,tower[2]-.043,-1,0)
  const h=4.971,cap=h+1.133
  body.wood.box(nero,f,0,h,.031,1.861,2.088,.143)
  for(const s of sides){
    body.wood.box(0x583524,f,s*.902,h,.107,.166,2.161,.179)
    trim.iron.box(gold,f,s*.912,h,.192,.047,2.128,.042)
    scroll(w,f,0,h-.941,.117,s*.892,-.474)
    lion(w,f,s,cap+.106)
  }
  body.wood.box(nero,f,0,cap,.144,2.381,.172,.577)
  body.iron.box(brass,f,0,cap+.068,.141,2.314,.076,.577)
  dial(w,f,0,h,.241,.938)
  dial(w,f,-.271,h+.027,.399,.169)
  const y=cap+.611
  const pos=(u:number,v:number,r:number)=>{
    const a=u*tau-.931,b=Math.PI*(v-.5)
    return f.pos(r*Math.sin(a)*Math.cos(b),y+r*Math.sin(b),.412+r*Math.cos(a)*Math.cos(b))
  }
  const o=new Studio()
  for(const i of [0,.5])o.patch(i ? 0x263957 : gilt,15,12,(u,v)=>pos(i-.25+.5*u,v,.41))
  o.finish(trim,'Helliggeistes · måneskive')
  for(let i=0;i<5;i++){
    const [x,h,z]=pos(.317+.019*(i%2),.201+.128*i,.416)
    trim.iron.post(cream,[x,z],h-.016,h+.015,.016,.018,5)
  }
  rays(w,f,0,cap+1.474,.208,.936,29)
  dove(w,f,0,cap+1.462,.282,.873,cream)
}

export function lights(w:Chapel){
  chandelier(w,15.434,0,5.451,vault,'nave')
  chandelier(w,26.774,0,5.162,vault,'watch')
  chandelier(w,26.577,-7.325,2.208,3.376,'aisle')
  moon(w)
}
