import {type P} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,gilt} from './craft'
import {edge,field,pearl,rail} from './petriPews'
import {crown,side,sill} from './petriSite'
import {tau} from './site'

function christening(w:Chapel){
  const {body,trim,fine}=w
  const patina=0x594736,bright=0xb08a4a
  const f=side(-15.437,.072,0,-1),h=sill
  // The cast tripod is hollow between the three paws. The two
  // leaf courses spread outwards beneath the shallow, beaten bowl.
  const bowl:P[]=[
    [h+.177,.214],[h+.281,.203],[h+.32,.184],[h+.374,.123],[h+.484,.094],[h+.677,.09],
    [h+.69,.152],[h+.709,.148],[h+.744,.088],[h+.911,.092],[h+.946,.188],
    [h+.968,.242],[h+1.01,.332],[h+1.078,.371],[h+1.157,.383],[h+1.187,.394],
    [h+1.207,.394],[h+1.207,.343],[h+1.148,.327],[h+1.089,.265],[h+1.044,.139],[h+1.027,0],
  ]
  turnings(body.iron,patina,f,0,0,bowl,32)
  turnings(trim.iron,bright,f,0,0,[[h+1.078,.373],[h+1.094,.384],[h+1.167,.39],[h+1.172,.38]],32)
  for(let i=0;i<48;i++){
    const a=tau*i/48
    sphere(fine.iron,brass,f,.386*Math.cos(a),h+1.194,.386*Math.sin(a),.019,5,.023)
    if(i%4===0){
      const p=(u:number,v:number,r:number)=>f.pos(Math.cos(a)*r-u*Math.sin(a),h+v,Math.sin(a)*r+u*Math.cos(a))
      for(const s of sides){
        const edge=p(.026*s,.518,.112)
        trim.iron.tri(bright,p(0,.333,.132),edge,p(0,.669,.101))
        trim.iron.tri(0xac7842,p(0,.756,.091),p(.03*s,.839,.133),p(0,.96,.197))
        for(let j=0;j<4;j++)rod(fine.iron,bright,p(0,.754+.035*j,.121),p(.032*s,.791+.038*j,.131),.006,5)
      }
    }
  }
  for(let i=0;i<3;i++){
    const a=i*tau/3,dx=Math.cos(a),dz=Math.sin(a)
    const p=(r:number,y:number,u=0)=>f.pos(dx*r-u*dz,h+y,dz*r+u*dx)
    sphere(body.iron,patina,f,.319*dx,h+.067,.319*dz,.078,9,.057)
    rod(body.iron,patina,p(.311,.074),p(.248,.282),.061,8)
    for(let j=0;j<4;j++){
      const u=(j-1.5)*.032
      sphere(trim.iron,bright,f,.372*dx-u*dz,h+.038,.372*dz+u*dx,.026,7,.034)
    }
    const next=a+tau/3
    const base=(t:number,d:number)=>{
      const curve=.223*Math.sin(t*Math.PI)
      return f.pos(.37*(dx+t*(Math.cos(next)-dx))*(1-curve),h+.184+d+.083*Math.sin(t*Math.PI),.37*(dz+t*(Math.sin(next)-dz))*(1-curve))
    }
    for(let j=0;j<8;j++){
      const u=j/8,v=(j+1)/8
      body.iron.quad(patina,base(u,0),base(v,0),base(v,.113),base(u,.113))
      rod(trim.iron,bright,base(u,.114),base(v,.114),.017)
      rod(trim.iron,bright,base(u,0),base(v,0),.012)
    }
  }
  for(const s of sides){
    const g=side(-14.93,s*3.13,-s,0)
    body.wood.box(pearl,g,0,h+.686,0,6.432,1.377,.188)
    body.wood.box(rail,g,0,h+1.364,.02,6.545,.115,.267)
    for(let j=-3;j<=3;j++){
      const u=.911*j
      raised(trim.wood,field,g,u,h+.937,.092,.846,.608,.047,.046)
      trim.wood.box(edge,g,u,h+.938,.154,.734,.499,.028)
    }
    body.wood.box(pearl,g,.08,h+.206,.26,4.76,.427,.349)
    body.wood.box(rail,g,.08,h+.446,.337,4.874,.081,.529)
    for(const k of sides)body.wood.box(field,g,.08+2.301*k,h+.361,.268,.093,.691,.628)
  }
}

export function chandelier(w:Chapel,x:number,n:number,low:number,scale:number,glass:boolean,arms?:8|12){
  const {body,trim,fine}=w
  const m=body.iron,c=glass?0xccc6a9:0x986829
  const dark=glass&&x<=0?0x302d28:c
  const f=side(x,n,1,0)
  const eye=low+scale*(arms?1.662:2.74)
  m.post(0x392d21,f.point(0,0),eye,(arms?5.978:crown)+.157,.023,.023,7)
  const spindle:P[]=[
    [0,.027],[.128,.093],[.194,.101],[.252,.083],[.461,.099],[.604,.171],[.669,.214],[.783,.22],[.819,.117],
    [.907,.092],[1.113,.086],[1.264,.162],[1.362,.194],[1.541,.131],[1.638,.088],[1.806,.104],
    [1.874,.199],[1.952,.164],[2.124,.083],[2.259,.067],[2.321,.149],[2.451,.199],[2.669,.117],[2.76,.031],
  ]
  turnings(m,c,f,0,0,spindle.map(([y,r])=>[low+scale*y*(arms?.606:1),scale*r]),14)
  sphere(m,dark,f,0,low+.438*scale,0,.313*scale,13)
  sphere(m,0x765633,f,0,eye+.158,0,.053,7)
  for(let tier=0;tier<(arms?1:2);tier++){
    const count=arms??(glass?7:12)
    const y=low+scale*(tier?1.833:.72)
    const r=(tier?.893:1)*scale
    const profile:P[]=[[.073,0],[.212,.076],[.389,.074],[.581,-.106],[.738,-.113],[.83,-.072],[.907,.017],[.911,.204]]
    for(let j=0;j<count;j++){
      const a=tau*(j+tier*.5)/count
      const pt=(d:number,h:number,t=0)=>f.pos(r*d*Math.cos(a+t),y+h*scale,r*d*Math.sin(a+t))
      for(let k=1;k<profile.length;k++)rod(m,c,pt(...profile[k-1]),pt(...profile[k]),.023*scale,6)
      const u=r*.911*Math.cos(a),v=r*.911*Math.sin(a),h=y+scale*.193
      turnings(trim.iron,c,f,u,v,[[h-.01,.021*scale],[h+.033,.082*scale],[h+.068,.087*scale],[h+.082,.042*scale]],9)
      trim.wood.post(0xf6e4b7,f.point(u,v),h+.08,h+.081+scale*.283,.027,.023,7)
      if(!glass){
        for(let k=0;k<6;k++){
          const curl=(i:number)=>pt(.503+.199*Math.cos(i*.591),.021+.199*Math.sin(i*.591))
          rod(trim.iron,c,curl(k),curl(k+1),.019*scale,5)
        }
        sphere(trim.iron,gilt,f,.496*r*Math.cos(a),y+.231*scale,.496*r*Math.sin(a),.046*scale,6,.073)
        continue
      }
      const pendant=(k:number)=>pt(.818,-.069-.133*Math.sin(k*Math.PI/6),tau*k/(count*6))
      for(let k=0;k<6;k++)rod(trim.iron,0xdedbc3,pendant(k),pendant(k+1),.009,4)
      rod(fine.iron,0xe3dede,pt(.788,-.084),pt(.788,-.214),.009,4)
      sphere(fine.get('crownGlass'),0xf2fcff,f,.788*r*Math.cos(a),y-.279*scale,.788*r*Math.sin(a),.037,6,.091)
    }
  }
}

export function bronzeWork(w:Chapel){
  christening(w)
  chandelier(w,0,0,5.864,1.128,false)
  for(const x of [-6.218,0,6.218])chandelier(w,x,20.208,x===0?5.819:5.483,x===0?.73:.924,true)
}
