import {resident} from '../crowd'
import type {Batch,Frame,P,V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam,Docks,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {channels,deck,lift} from './christianDeck'
import {hull} from './christianHull'
import {brow,browHeight,height,posts,riseEnd,run,sheer,ship} from './gangway'
import {local} from './site'

const tar=0x342b23,black=0x292724,rope=0x967446,red=0x894637,oak=0x755337
const fir=0xb08a58,gold=0xd5a557,ivory=0xe6d6ad

function endCaps({body,trim}:YardWork,g:Frame,h:number){
  const {sin,cos,PI}=Math,iron=0x3e3830,dark=0x43352a
  const p=(u:number,y:number,n:number)=>g.pos(u,y+h,n)
  function disk(b:Batch,c:number,o:V,at:(a:number)=>V,steps:number){
    for(let i=0;i<steps;i++)b.tri(c,o,at(2*PI*i/steps),at(2*PI*(i+1)/steps))
  }
  for(const s of sides)for(const x of [-.584,.667]){
    for(const n of [.522,.743]){
      disk(body.wood,0x765034,p(x,.261,s*n),a=>p(x+.258*(n>.6?-s:s)*cos(a),.261+.258*sin(a),s*n),10)
    }
    disk(trim.iron,iron,p(x,.261,s*.8),a=>p(x-.101*s*cos(a),.261+.101*sin(a),s*.8),8)
    rod(body.wood,dark,p(x,.261,0),p(x,.261,s*.6),.089,7)
  }
  disk(body.iron,iron,p(-1.203,.955,0),a=>p(-1.203,.955+.291*sin(a),-.291*cos(a)),12)
  disk(body.iron,iron,p(1.663,1.097,0),a=>p(1.663,1.097+.237*sin(a),.237*cos(a)),12)
  disk(trim.iron,0x141313,p(1.681,1.097,0),a=>p(1.681,1.097+.147*sin(a),.147*cos(a)),10)
}

// The barrel is turned along the carriage's fore-and-aft axis.
export function carriage({body,trim}:YardWork,f:Frame,h=0){
  endCaps({body,trim},f,h)
  const p=(u:number,y:number,n:number)=>f.pos(u,y+h,n)
  const b=body.iron
  for(const s of sides){
    body.wood.box(red,f,.061,h+.576,.473*s,1.763,.358,.173)
    body.wood.box(red,f,-.21,h+.803,.473*s,1.22,.241,.179)
    trim.iron.box(black,f,-.28,h+.938,.473*s,.196,.047,.22)
    for(const x of [-.584,.667]){
      rod(body.wood,oak,p(x,.261,s*.522),p(x,.261,s*.743),.258,10)
      rod(trim.iron,black,p(x,.261,s*.718),p(x,.261,s*.799),.101,8)
    }
  }
  body.wood.box(0x965039,f,0,h+.467,0,1.6,.184,1.01)
  rod(b,black,p(-1.144,.961,0),p(1.663,1.097,0),.237,12)
  rod(b,black,p(-1.203,.955,0),p(-.135,1.012,0),.291,12)
  for(const x of [-1.128,-.717,-.121,.954,1.602]){
    const y=1.018+.046*x
    rod(trim.iron,0x443b34,p(x-.055,y,0),p(x+.064,y,0),x<0?.305:.264,12)
  }
  rod(trim.iron,0x161310,p(1.661,1.094,0),p(1.68,1.094,0),.181,10)
  sphere(trim.iron,black,f,-1.298,h+.963,0,.151)
}

// The lower masts are stepped. Leave the caps empty, with the
// shrouds on projecting channels and the upper masts still ashore.
function spars({body,trim}:YardWork,b:Batch){
  const p=ship.pos
  for(const [i,u] of posts.entries()){
    const top=[26.147,30.798,21.63][i],w=i===2?.349:i?.461:.419
    const profile:P[]=[[height,.594],[height+.131,.594],[height+.144,w+.044],[height+.34,w+.036],
      [height+.437,w],[top-2.116,w*.687],[top-.818,w*.688],[top,w*.602],[top,.001]]
    turnings(b,fir,ship,u,0,profile,16)
    ring(trim.wood,tar,ship,u,height+.32,0,w+.022,.053,Math.PI*.5)
    for(let j=0;j<7;j++){
      const t=j/7,y=height+.593+(top-height-2.45)*t
      const r=w*(1.053-.319*t)
      body.iron.post(tar,ship.point(u,0),y,y+.139,r,r,14)
    }
    const rim=top-1.742
    body.iron.post(tar,ship.point(u,0),rim+.252,rim+.403,.491,.491,12)
    const platform=(x:number,n:number)=>p(u+x,rim,n*(i===2?.824:1))
    for(const s of sides){
      beam(b,tar,p(u-1.179,rim-.227,s*.443),p(u+1.316,rim-.227,s*.443),.142,.232)
      beam(b,oak,p(u,rim-1.2,s*.314),p(u+.842,rim-.227,s*.414),.158,.187)
      beam(b,tar,platform(.979*s,-1.454),platform(.979*s,1.454),.166,.216)
      for(const d of sides)beam(b,oak,platform(s*.302,d*.355),platform(s*1.082,d*1.482),.146,.121)
      beam(b,tar,p(u-.974,top-.128,.33*s),p(u+.496,top-.128,.33*s),.254,.258)
      beam(b,tar,p(u-.508+.364*s,top-.128,-.264),p(u-.508+.364*s,top-.128,.264),.243,.245)
    }
    for(let j=-4;j<=4;j++){
      const v=.323*j,r=Math.abs(j)===4?.946:1.174
      if(Math.abs(j)>1)beam(b,oak,platform(-r,v),platform(r,v),.314,.107,0)
      else for(const s of sides)beam(b,oak,platform(.466*s,v),platform(r*s,v),.314,.107,0)
    }
    if(i>0)rod(body.wood,tar,p(u,rim+.668,0),p(posts[i-1],height+1.646,0),.062)
    const feet=channels[i]
    for(const s of sides){
      const shoe=(x:number,y:number,n:number)=>p(x,height+lift(x)+y,s*(sheer(x)+n))
      const a=feet[0]-.255,d=feet[feet.length-1]+.255
      for(let j=0;j<3;j++){
        const x=a+(d-a)*j/3,z=x+(d-a)/3
        beam(b,tar,shoe(x,-.171,.311),shoe(z,-.171,.311),1.055,.199,.025)
      }
      const line=(x:number,t:number):V=>{
        const start=shoe(x,.847,.647)
        const end=p(u+(x-u)*.101,rim+.308,s*.377)
        return [start[0]+t*(end[0]-start[0]),start[1]+t*(end[1]-start[1]),start[2]+t*(end[2]-start[2])]
      }
      for(const x of feet){
        rod(body.iron,black,shoe(x,-1.512,.337),shoe(x,-.211,.741),.041,5)
        rod(body.iron,black,shoe(x,-.22,.741),shoe(x,.072,.647),.05,5)
        rod(body.wood,tar,line(x,-.004),line(x,1),.039,6)
      }
      const count=Math.floor((rim-height-1)/.524)
      for(let j=1;j<count;j++){
        const t=j/count
        rod(trim.wood,rope,line(feet[0],t),line(feet[feet.length-1],t),.018,3)
      }
    }
  }
  // Step the heel on the head timber ahead of the walkable foredeck.
  const spar=(t:number)=>p(1.462-14.442*t,height+1.147+4.009*t,0)
  const tip=(t:number,r:number,i:number):V=>{
    const a=2*Math.PI*i/14
    return p(1.462-14.442*t+.267*r*Math.sin(a),height+1.147+4.009*t+.964*r*Math.sin(a),r*Math.cos(a))
  }
  const section=(a:number,d:number,r:number,z:number,c:number)=>{
    for(let j=0;j<14;j++)b.quad(c,tip(a,r,j),tip(a,r,j+1),tip(d,z,j+1),tip(d,z,j),.047,(d-a)*5.323)
  }
  section(0,.414,.381,.295,ivory)
  section(.414,1,.295,.178,fir)
  section(1,1.004,.178,.002,gold)
  section(-.003,0,.002,.381,oak)
  for(const t of [.027,.167,.217,.227,.237,.415,.619,.824,.891,.91,.962]){
    const r=.398-.2*t
    section(t,t+.009,r,r,tar)
  }
  for(const s of sides){
    beam(b,oak,p(1.342,height,s*.439),p(1.342,height+1.598,s*.439),.301,.197)
    rod(body.wood,tar,spar(.83),p(3.914,4.269,s*sheer(3.914)),.054)
  }
  beam(b,oak,p(1.342,height+.785,-.489),p(1.342,height+.785,.489),.313,.215)
  rod(body.wood,tar,spar(.89),p(posts[0],24.82,0),.068)
  rod(body.wood,tar,spar(.934),p(-1.587,3.728,0),.066)
}

function plank(w:YardWork,timber:Batch){
  const {trim}=w
  const point=(u:number,n:number,y=0)=>brow.pos(u,browHeight(u)+y,n)
  for(const s of sides){
    // The skewed brow meets the curved hull earlier on one side.
    let lo=riseEnd,hi=run
    for(let i=0;i<14;i++){
      const m=(lo+hi)*.5
      const [x,n]=local(ship,brow.point(m,s))
      if(n<-sheer(x))lo=m
      else hi=m
    }
    for(const [a,d] of [[0,riseEnd],[riseEnd,lo]]){
      beam(timber,oak,point(a,s,-.18),point(d,s,-.18),.18,.238)
      beam(timber,tar,point(a,s,1),point(d,s,1),.093,.103)
    }
    for(let j=0;j<=7;j++){
      const u=j===7?lo:j*riseEnd/7
      beam(timber,oak,point(u,s,-.104),point(u,s,1.073),.114,.105)
    }
  }
  for(const [a,d] of [[0,riseEnd],[riseEnd,run]]){
    const count=Math.ceil((d-a)/.354)
    for(let i=0;i<count;i++){
      const u=a+i*(d-a)/count,step=(d-a)/count
      const plank=(s:number)=>point(u+step/2,s,-.034)
      beam(timber,i%3?fir:0x9b7042,plank(-1.12),plank(1.12),step-.006,.134,.014)
      if(!a)beam(trim.wood,oak,point(u,-1.12,.032),point(u,1.12,.032),.057,.05)
    }
  }
}

export function fitOut(w:YardWork){
  const wood=new Docks()
  hull(w,wood.pine)
  deck(w,wood.pine)
  spars(w,wood.pine)
  plank(w,wood.pine)
  wood.finish(w.body.group)
  const yaw=Math.atan2(ship.dx,ship.dz)
  for(const [x,n,id,angle] of [[11.3,-1.13,3,0],[22.537,3.63,3,0],[23.812,3.68,4,Math.PI],
    [29.713,-1.681,3,2.77],[45.53,3.762,13,-1.9]]){
    resident(ship.point(x,n),yaw+angle,id,id===4?'talk':id===3?'stoop':'watch',height+.022)
  }
}
