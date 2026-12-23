import {Batch,type Frame,type P} from '../geometry'
import {type Chapel,ivory} from '../latin/craft'
import {leaf} from '../frelsers/gilding'
import {cypher,feather} from '../frelsers/ornament'
import {head} from '../latin/portrait'
import {Figure,Studio} from '../latin/studio'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {royal} from './royal'
import {floor,porch,side,tau} from './site'

const gilt=0xffce61,gold=0xf0af42,blue=0x28485f,red=0x9a2c26,copper=0xa46341
const brown=0x422c26,foliage=0x3f4b39

function crown(b:Batch,c:number,f:Frame,u:number,h:number,n:number,s:number){
  const k=.117*s
  b.box(c,f,u,h,n,k*2,.034*s,.131*s)
  for(const sign of sides){
    const p:P[]=[[.094,.012],[.139,.083],[.129,.124],[.096,.137],[.072,.128],[.03,.026]]
    tongue(b,c,f,u,h,n,p.map(([x,v])=>[x*s*sign,v*s]),.013*s)
    sphere(b,c,f,u+.057*s*sign,h+k*.931,n+.016*s,.023*s,7)
    tongue(b,c,f,u,h,n+.023,[[.048*s*sign,.01*s],[.064*s*sign,k],[0,.152*s]],.016*s)
  }
  sphere(b,c,f,u,h+.167*s,n,.027*s,7)
  b.box(c,f,u,h+.227*s,n,.014*s,.086*s,.016*s)
  b.box(c,f,u,h+.241*s,n,.061*s,.014*s,.016*s)
}
function supporter(studio:Studio,g:Frame,s:number,y:number,n:number){
  const f=new Figure(studio,g,y,.728,-s*.887,n,-s*.117)
  f.rings(copper,[
    [0,.783,0,.131,.083],[0,.893,.018,.167,.112],[0,1.022,.03,.123,.089],
    [-.043*s,1.177,.027,.154,.105],[-.094*s,1.335,.012,.191,.132],
    [-.097*s,1.402,.003,.195,.121],[-.102*s,1.474,.008,.156,.099],
    [-.104*s,1.506,.008,.081,.069],[-.104*s,1.579,.013,.067,.053],
  ],12)
  for(const t of sides){
    const kick=t===s?.094:-.048
    f.curve(copper,[[.087*t,.864,.008,.105],[.113*t,.681,.079+kick,.083],[.133*t,.457,.072+kick,.066],
      [.167*t,.311,.074,.061],[.103*t-.061*s,.074,.036,.034]],9)
    f.oval(copper,[.103*t-.061*s,.037,.106],.048,.033,.115)
  }
  f.curve(copper,[[-.219*s,1.421,.032,.072],[-.351*s,1.535,.06,.062],
    [-.456*s,1.649,.17,.047],[-.529*s,1.705,.198,.033]],8)
  f.curve(copper,[[.102*s,1.396,.026,.076],[.219*s,1.199,.114,.064],
    [.329*s,1.177,.146,.044],[.416*s,1.247,.167,.031]],8)
  f.oval(copper,[.42*s,1.233,.173],.042,.059,.046)
  f.oval(copper,[-.529*s,1.715,.196],.047,.042,.052)
  f.curve(brown,[[.287*s,.022,.081,.061],[.36*s,.646,.156,.046],[.429*s,1.279,.182,.029],[.451*s,1.441,.221,.042]])
  f.rings(foliage,[[0,.735,.01,.217,.151],[0,.869,.028,.204,.149],[0,.957,.027,.171,.136]],14,
    ([x,h,z],a)=>[x,h+.044*Math.cos(a*4),z])
  for(let i=0;i<9;i++){
    const a=2.637*(i/8-.5)
    f.oval(i%2?0x354238:0x59604c,[.186*Math.sin(a),.857+.052*Math.sin(5*a),.031+.141*Math.cos(a)],.044,.086,.041,6)
  }
  head(f,[-.103*s,1.652,.016],{turn:-.253*s,inclination:.092,beard:1,hair:'curls'},1.056)
  f.oval(brown,[-.103*s,1.701,-.036],.119,.116,.105)
  f.oval(brown,[-.107*s,1.536,.113],.079,.111,.038)
  for(let i=-4;i<=4;i++)f.oval(brown,[-.109*s+.021*i,1.739+.009*(i%3),.119-.003*i*i],.026,.028,.033,6)
}

function arms(w:Chapel,b:Batch){
  const g=royal,y=floor+4.839,n=.963,p=g.pos
  const figures=new Studio()
  for(const s of sides)supporter(figures,g,s,floor+4.113,.658)
  figures.finish(w.fine,'Frederiks · vildmænd')
  for(const s of sides){
    const outline:P[]=[[0,-.498],[.211,-.428],[.346,-.297],[.403,-.141],[.416,.226],[.468,.331],
      [.201,.374],[0,.381]]
    for(let i=1;i<outline.length;i++){
      const point=(k:number,r:number)=>p(outline[k][0]*s*r,y+outline[k][1]*r,n-.113*r)
      b.tri(gilt,p(0,y,n),point(i-1,1.112),point(i,1.112))
      rod(b,gold,point(i-1,1.141),point(i,1.141),.044)
      rod(b,gilt,point(i-1,.974),point(i,.974),.019)
      const c=s>0?(i<=4?blue:gilt):(i<=4?gilt:red)
      w.trim.wood.tri(c,p(0,y,n+.027),point(i-1,.889),point(i,.889))
    }
    const a:P[]=[[.056,-.572],[.246,-.483],[.409,-.434],[.498,-.518],[.598,-.477],[.816,-.588],
      [1.052,-.79],[1.307,-.88],[1.409,-.791],[1.386,-.732]]
    tongue(b,gilt,g,0,y,n-.131,a.map(([x,v])=>[x*s,v]),.056)
    for(let j=0;j<13;j++){
      const u=.478+j*.077,d=.452+1.031*Math.pow((u-.478)/1.019,1.89)
      feather(b,gilt,g,u*s,y-d,n-.174,.048*s,-.141,.057,.091)
      if(j%2===0)sphere(b,gilt,g,u*s,y-d,n-.091,.051,7)
    }
    for(let i=0;i<6;i++)feather(b,gilt,g,.456*s,y+.228,n-.186,.212*s,-.174+.129*i,.071,.165)
    for(let k=0;k<3;k++){
      const dx=s*(.159+k*.065)
      tongue(w.fine.wood,s>0?blue:gold,g,0,y+.254-k*.087,n+.046,[[dx-.059,.024],[dx-.041,-.015],
        [dx+.054,-.014],[dx+.078,.03]],.012)
      sphere(w.fine.wood,red,g,dx-.093,y+.23-k*.087,n+.057,.016,5)
    }
  }
  w.trim.stone.box(ivory,g,0,y-.027,n+.023,.037,.672,.058)
  w.trim.stone.box(ivory,g,0,y+.022,n+.026,.677,.039,.061)
  w.trim.wood.box(red,g,0,y,n+.051,.249,.303,.039)
  w.trim.wood.box(blue,g,-.031,y,n+.078,.068,.123,.036)
  for(const k of [-.033,.017])b.box(gilt,g,.032,y+k,n+.091,.079,.023,.023)
  b.box(gilt,g,-.031,y,n+.103,.017,.101,.017)
  b.box(gilt,g,-.031,y,n+.103,.053,.016,.017)
  for(const [x,h] of [[.186,-.094],[.279,-.094],[.218,-.223]])crown(b,gilt,g,x,y+h,n+.031,.23)
  crown(b,gilt,g,0,y+.443,n-.037,1.248)
}
function loge(w:Chapel,b:Batch){
  const y=floor+9.217,g=royal
  for(const s of sides){
    const x=s*.331,n=.808
    outline(b,gilt,g,x,y,n,.321,.341,.061,22)
    for(let j=0;j<18;j++){
      const p=(j:number)=>g.pos(x+.29*Math.sin(j*tau/18),y+.329*Math.cos(j*tau/18),n-.01)
      w.trim.wood.tri(red,g.pos(x,y,n+.037),p(j),p(j+1))
    }
    if(s>0)cypher(b,g,x,y,.884,.601,true)
    else tongue(b,gilt,g,x,y,.882,[[.107,.194],[.042,.203],[-.012,.118],[.009,-.039],[.051,-.169],[.136,-.144],[.148,-.032],
      [.054,.029],[-.081,-.164],[-.111,.108],[-.166,.149]],.027)
    for(let i=0;i<8;i++){
      feather(b,gilt,g,s*.546,y+.13,.743,s*(.743-.049*i),.071*(i-4),.088,.138)
      sphere(b,gold,g,s*(.152+.113*i),y-.328+.182*Math.sin(i*.62),.714,.073,7)
    }
    tongue(b,gilt,g,0,y,.787,[[0,.443],[s*.531,.312],[s*.641,.122],[s*.837,-.246],[s*1.382,-.396]],.061)
    for(let j=0;j<7;j++){
      const u=(.125+j*.205)*s
      feather(b,gold,g,u,floor+7.976,.758-.218*u*u,.092*s,-.126,.067,.118)
    }
  }
  crown(b,gilt,g,0,y+.386,.831,1.473)
}
function frontDoor(w:Chapel,b:Batch){
  const g=side(0,porch,1,0),y=7.677,n=.369
  const c=0xd4bea1
  const {body,trim,fine}=w
  const centre=g.pos(0,y,n+.046)
  for(let j=0;j<26;j++){
    const p=(k:number)=>g.pos(.571*Math.sin(k*tau/26),y+.567*Math.cos(k*tau/26),n)
    body.stone.tri(c,centre,p(j),p(j+1))
    body.stone.quad(c,p(j),p(j+1),g.pos(.767*Math.sin((j+1)*tau/26),y+.74*Math.cos((j+1)*tau/26),-.02),
      g.pos(.767*Math.sin(j*tau/26),y+.74*Math.cos(j*tau/26),-.02))
  }
  outline(trim.stone,c,g,0,y,n,.543,.537,.059,22)
  cypher(b,g,0,y-.076,n+.091,.938,true)
  crown(trim.stone,c,g,0,y+.793,.254,2.095)
  for(const s of sides){
    for(let i=0;i<6;i++){
      const path:P[]=[[.901,.006],[1.064,.207],[1.217,.366],[1.35,.429],[1.459,.407],[1.521,.336]]
      tongue(trim.stone,c,g,0,y,n,path.map(([u,h])=>[s*(u-.047*i),h+.055*i]),.048)
    }
    const arc:P[]=[[.493,-.51],[.766,-.409],[.824,-.209],[.699,.164],[.767,.361],[.914,.397],[.987,.271],
      [.947,.167],[.819,.183]]
    tongue(trim.stone,c,g,0,y,n+.073,arc.map(([u,h])=>[s*u,h]),.068)
    tongue(trim.stone,c,g,0,y,n-.141,[[.599*s,-.641],[1.108*s,-.783],[1.417*s,-.674],
      [1.569*s,-.782],[1.751*s,-1.099],[1.749*s,-1.422]],.085)
    for(let j=0;j<13;j++){
      const a=j*.392-1.866
      feather(fine.stone,c,g,s*(1.027+.387*Math.cos(a)),y-.331+.312*Math.sin(a),.228,s*.218,.118,.077,.182)
    }
  }
}
export function shields(hall:Chapel,outer:Chapel){
  const a=new Batch(),b=new Batch()
  frontDoor(outer,a)
  arms(hall,b)
  loge(hall,b)
  const foil=leaf()
  for(const [w,batch,label] of [[hall,b,'Kongestolen'],[outer,a,'Frederik V']] as const){
    const m=batch.mesh(w.trim.group,foil)
    if(m)m.name='Frederiks · '+label
  }
}
