import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,bronze,gilt} from './craft'
import {axis,choirFloor,pews,type Row,side,sill} from './petriSite'

export const pearl=0xbebbaa,edge=0xd2c6af,field=0x9e9a86,rail=0x736044
const stain=0x62503d

function scallop(w:Chapel,f:Frame,x:number,h:number,n:number){
  const b=w.fine.wood
  const p=f.pos
  const top=(j:number)=>p(x+Math.sin(j*.277)*.099,h+.027+Math.cos(j*.277)*.096,n+.008)
  for(let i=-5;i<5;i++){
    const a=top(i),e=top(i+1)
    const middle=p(x+Math.sin((i+.5)*.277)*.106,h+.026+Math.cos((i+.5)*.277)*.103,n+.034)
    const d=p(x,h-.039,n)
    b.tri(edge,d,a,middle)
    b.tri(pearl,d,middle,e)
  }
  w.trim.wood.box(edge,f,x,h-.019,n-.07,.182,.059,.179)
}

function block(w:Chapel,row:Row){
  const {body,trim,fine}=w
  const {x,n,toward,count,depth,w:span}=row
  const f=toward==='east'?side(x,n,0,-1):side(x,n,toward==='north'?1:-1,0)
  const half=span*.5,front=depth*.5-.041,low=sill+.086,high=low+.951
  const len=2*front/count
  body.wood.box(stain,f,0,low-.04,0,span,.09,depth)
  for(let j=0;j<=count;j++){
    const u=j*len-front
    body.wood.box(pearl,f,0,low+.421,u,span,.834,.061)
    body.wood.box(rail,f,0,high-.09,u,span+.066,.069,.132)
    trim.wood.box(edge,f,0,high-.126,u,span+.061,.042,.149)
    if(j<count){
      body.wood.box(0x775332,f,0,low+.416,u+.221,span-.059,.076,.386)
      trim.wood.box(field,f,0,high-.194,u+len-.096,span-.061,.036,.141)
    }else{
      const k=Math.round(span/.728)
      for(let i=0;i<k;i++)raised(trim.wood,field,f,(i+.5)*span/k-half,low+.433,u+.029,span/k-.087,.592,.038,.024)
    }
  }
  for(const s of sides){
    const x=half*s
    const g=along(f.point(x,s*front),f.point(x,-s*front))
    body.wood.box(pearl,g,front,low+.442,-.049,depth,.824,.091)
    body.wood.box(rail,g,front,high-.123,-.042,depth+.048,.068,.134)
    trim.wood.box(field,g,front,low+.111,.013,depth,.156,.092)
    for(let i=0;i<=count;i++){
      const u=i*len
      trim.wood.box(edge,g,u,low+.552,.012,.147,1.072,.081)
      trim.wood.box(rail,g,u,low+1.092,.014,.194,.04,.133)
      scallop(w,g,u,low+1.14,.097)
      if(i===count)continue
      const d=u+len*.5
      raised(trim.wood,field,g,d,low+.513,.006,len-.187,.534,.043,.028)
      fine.wood.box(pearl,g,d,low+.513,.052,len-.261,.451,.014)
      fine.iron.box(bronze,g,u+.121,low+.739,.078,.073,.118,.016)
      sphere(fine.iron,brass,g,u+.117,low+.761,.099,.022,6)
    }
  }
}

function choirScreen(w:Chapel){
  const {body,trim,fine}=w
  const f=side(8.617,0,0,1)
  for(const s of sides){
    const x=2.814*s,span=2.761
    body.wood.box(field,f,x,sill+.227,0,span,.318,.183)
    for(const y of [sill+.391,sill+1.243]){
      body.wood.box(rail,f,x,y,0,span,.115,.183)
      trim.wood.box(edge,f,x,y+.038,0,span+.063,.047,.217)
    }
    for(let j=0;j<13;j++){
      const u=x+(j/12-.5)*span
      if(j%6===0){
        body.wood.box(pearl,f,u,sill+.819,0,.139,1.193,.197)
        trim.wood.box(rail,f,u,sill+1.364,0,.194,.081,.217)
        sphere(trim.iron,brass,f,u,sill+1.454,0,.073)
      }else{
        turnings(trim.wood,pearl,f,u,0,[[sill+.413,.051],[sill+.633,.035],[sill+.694,.069],[sill+.868,.056],[sill+1.123,.032],[sill+1.221,.062]],7)
      }
    }
    const a=s*1.41,b=s*.031
    const x0=(a+b)*.5
    body.wood.box(pearl,f,x0,sill+.819,0,1.351,.748,.073)
    body.wood.box(rail,f,x0,sill+1.231,0,1.367,.091,.106)
    for(let j=0;j<3;j++){
      const u=x0+.431*(j-1)
      raised(trim.wood,field,f,u,sill+.814,.047,.389,.632,.039,.034)
      fine.wood.box(pearl,f,u,sill+.812,.081,.306,.551,.039)
    }
    sphere(trim.iron,brass,f,b,sill+.983,.093,.044)
  }
  for(const s of sides){
    const g=side(12.414,s*3.012,-s,0)
    const u=2.241
    body.wood.box(pearl,g,0,choirFloor+.621,-.032,2*u,1.324,.114)
    for(let j=0;j<6;j++){
      const x=u*(j/3-5/6)
      raised(trim.wood,field,g,x,choirFloor+.651,.029,.637,.902,.074,.032)
      trim.wood.box(edge,g,x,choirFloor+.636,.105,.551,.774,.016)
      if(j>0)body.wood.box(field,g,x-.371,choirFloor+.361,.239,.047,.769,.646)
    }
    body.wood.box(rail,g,0,choirFloor+.496,.234,2*u,.108,.592)
    course(body.wood,rail,g,-u-.165,u+.165,choirFloor+1.293,[[-.128,-.143],[-.137,.034],[-.077,.124],[.059,.126],[.079,-.198]])
  }
}

export function pulpit(w:Chapel){
  const {body,trim,fine}=w
  const x=8.178,n=4.606,h=3.271
  const column=0x7c5e36
  const f=side(x,n,.512,.859)
  const p=f.pos
  turnings(body.wood,rail,axis,x,n,[
    [1.894,.044],[2.074,.144],[2.169,.145],[2.267,.257],[2.491,.459],[2.613,.747],[2.712,.896],
    [2.776,.968],[2.929,.934],[3.036,.895],[3.983,.893],[4.098,.962],[4.221,.953],[4.257,0],
  ],32)
  sphere(trim.iron,brass,f,0,1.956,0,.104)
  for(const [a,d] of [[2.727,.919],[2.989,.891],[4.046,.947],[4.193,.929]]){
    turnings(trim.iron,brass,f,0,0,[[a-.067,d],[a-.042,d+.069],[a+.044,d+.061],[a+.066,d-.037]],32)
  }
  for(let k=0;k<32;k++){
    const a=k*Math.PI/16
    const offset=.107*(k%2?1:-1)
    const at=(d:number,h:number)=>p(Math.sin(a+d)*.907,h,Math.cos(a+d)*.907)
    for(const s of sides){
      const u=at(s*.006+offset,3.54)
      rod(trim.iron,0xab844b,at(-offset,3.133),u,.018,5)
      rod(trim.iron,0xb18a51,u,at(-offset,3.933),.018,5)
    }
    for(const y of [2.892,4.143]){
      const x=Math.sin(a)*.954,n=Math.cos(a)*.954
      fine.iron.post(gilt,f.point(x,n),y-.09,y+.087,.021,.022,6)
    }
  }
  const link=side(9.016,4.944,.727,.686)
  body.wood.box(rail,link,0,3.419,-.224,1.133,1.477,.913)
  body.wood.box(column,link,0,h+1.642,-.023,1.238,1.987,.11)
  body.wood.box(darkWood,link,0,h+1.668,.054,1.037,1.777,.117)
  trim.iron.box(gilt,link,0,4.959,.156,.054,1.23,.045)
  trim.iron.box(gilt,link,0,5.166,.149,.654,.062,.042)
  turnings(body.wood,0x68472c,f,0,0,[[5.693,0],[5.693,.991],[5.782,1.102],[5.944,1.181],[6.084,1.216],[6.127,1.047],[6.133,0]],28)
  turnings(trim.iron,gilt,f,0,0,[[5.876,1.167],[5.954,1.197],[6.02,1.121]],28)
  for(let i=0;i<28;i++){
    const a=tau*i/28
    const edge=(q:number,y:number)=>p(1.007*Math.sin(a+q),y,1.007*Math.cos(a+q))
    for(const s of sides)rod(trim.iron,brass,edge(0,6.095),edge(s*.114,6.352),.022,5)
    sphere(trim.iron,gilt,f,Math.sin(a),6.412,Math.cos(a),.045,6)
  }
}
const tau=2*Math.PI,darkWood=0x4e3b2b

export function furnishings(w:Chapel){
  for(const row of pews)block(w,row)
  choirScreen(w)
  pulpit(w)
}
