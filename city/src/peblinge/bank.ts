import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import type {Yard} from '../faelled/yard'
import {random,type Frame,type V} from '../geometry'
import {sprig} from '../lakebank/flowers'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {face,fence,fenceLength,gate,grille,grounds,willow} from './site'

const {sin,cos,PI}=Math
const paint=0x46584e,oak=0x72583e,iron=0x423e35
function wicket({body,trim}:Yard){
  const marks=[-2.27,-1.329,1.329,2.468]
  for(const [i,x] of marks.entries()){
    const tall=i===1||i===2,h=tall?1.928:1.591
    body.stone.box(0x877b68,gate,x,.139,0,.299,.421,.299)
    body.wood.box(paint,gate,x,h/2+.103,0,.201,h-.16,.193)
    body.wood.box(0x747058,gate,x,h-.056,0,.238,.116,.232)
    body.wood.box(paint,gate,x,h+.021,0,.269,.069,.254)
    body.wood.post(0x8c8364,gate.point(x,0),h+.054,h+.21,.119,.022,6)
    body.iron.box(iron,gate,x,.374,0,.212,.063,.213)
  }
  function bars(f:Frame,x:number,end:number,count:number,high:number,curve=0){
    for(const y of [.253,high-.306]){
      body.wood.box(paint,f,(x+end)/2,y,0,end-x,.09,.089)
    }
    for(let i=1;i<count;i++){
      const u=i/count,a=x+(end-x)*u
      const h=high+curve*sin(u*PI)
      body.iron.box(iron,f,a,h/2+.048,.013,.024,h-.123,.022)
      body.iron.post(iron,f.point(a,.01),h-.022,h+.111,.034,.002,5)
      trim.iron.box(0x837157,f,a,h-.042,.01,.036,.034,.041)
    }
  }
  bars(gate,marks[0],marks[1],6,1.476)
  bars(gate,marks[2],marks[3],7,1.476)
  bars(grille,0,2.411,15,1.626,.16)
  for(const x of [0,2.398])body.wood.box(paint,grille,x,.902,0,.096,1.563,.108)
  for(const y of [.251,1.328]){
    trim.iron.box(iron,grille,.213,y,-.066,.545,.054,.03)
    rod(trim.iron,iron,grille.pos(-.024,y-.076,-.023),grille.pos(-.024,y+.093,-.023),.036)
  }
  for(const s of sides){
    trim.iron.box(iron,grille,2.344,.928,s*.067,.236,.153,.045)
    rod(trim.iron,0xae8952,grille.pos(2.291,.961,s*.062),grille.pos(2.291,.961,s*.098),.033)
    trim.iron.box(0x2d261d,grille,2.291,.947,s*.099,.009,.031,.007)
  }
  ring(trim.iron,iron,grille,2.353,.821,.095,.071,.011)
  beam(body.wood,paint,grille.pos(.056,.311,-.059),grille.pos(2.332,1.287,-.059),.054,.078)
}

function yard({body,trim}:Yard){
  const r=random(40294)
  const count=Math.ceil(fenceLength/.206)
  const y=(x:number)=>grounds(fence.point(x,0))
  for(let i=0;i<count;i++){
    const x=(i+.5)*fenceLength/count,d=y(x)
    const high=1.626+.068*sin(x*2.114)+.065*r()
    body.wood.box([0x795b43,0x806345,0x71583d,0x755339][i%4],fence,x,d+high/2,0,fenceLength/count-.009,high+.075,.054)
  }
  for(let i=0;i<=4;i++){
    const u=fenceLength*i/4,v=fenceLength*(i+1)/4
    body.wood.box(0x493d32,fence,u,y(u)+.821,.039,.127,1.837,.14)
    if(i===4)continue
    for(const h of [.399,1.31])beam(body.wood,oak,fence.pos(u,y(u)+h,.082),fence.pos(v,y(v)+h,.082),.064,.099,0)
  }
  // The memoir associates the keepers with a municipal store of stone.
  for(let i=0;i<3;i++){
    for(let j=0;j<3-i;j++){
      const x=-5.938+.413*(j-(2-i)*.5),n=-.296+.104*r()
      body.stone.box([0x968e7d,0x776b5b,0x8d7e6a][(j+2*i)%3],face,x,.193+.248*i,n,.39,.241,1.037+.121*r())
      if(i)trim.stone.box(0xb2a58a,face,x+.068,.302+.248*i,n+.566,.224,.031,.078)
    }
  }
  dress(face)('broom',-4.674,.071,.209,.326,.994,.12,-.093)
  const vine=(t:number):V=>[-4.561+.117*sin(5*t)+1.993*t**4,.09+2.041*sin(1.619*t),.213+.063*t]
  for(let i=0;i<18;i++){
    const u=i/18,[x,h,n]=vine(u+.046)
    rod(trim.wood,0x655131,face.pos(...vine(u)),face.pos(...vine((i+1)/18)),.012,5)
    leafy(body,face,x,n,h-.1,.433,.398,0xb7bd84)
    if(i%3===0)rose(trim,face,x-.053,n+.072,h+.111,.052,0xf2e5cf)
  }
}

// Young poles spring from the pollarded head and lean over the water.
// Short leaf sprays turn down along the ends of the longer whips.
function tree({body,trim}:Yard){
  const f=willow,p=f.pos,bark=0x584939,r=random(17297)
  const y=grounds(f.point(0,0))
  rod(body.wood,bark,p(0,y-.058,0),p(.135,1.258,.197),.255,9)
  rod(body.wood,bark,p(.131,1.17,.169),p(.298,2.526,.826),.231,9)
  body.wood.post(0x635039,f.point(.285,.785),2.293,2.713,.363,.321,9)
  for(let i=0;i<11;i++){
    const a=2.411*i,d=.917+r()*1.962
    const x=.296+cos(a)*d,n=1.123+sin(a)*d*.697+d*.314
    const h=4.971+r()*1.361-.217*d
    const at=(t:number)=>p(.281+(x-.281)*t,2.521+(h-2.521)*(1.57*t-.57*t*t),.807+(n-.807)*t)
    rod(body.wood,oak,at(0),at(.467),.079,6)
    rod(body.wood,0x706340,at(.437),at(1),.043,5)
    for(let j=0;j<4;j++){
      const s=a+j*1.711,length=.825+r()*1.446
      const u=x+.582*cos(s),v=n+.601*sin(s),top=h+.151*sin(a+j)
      rod(trim.wood,0x78623f,at(.924),p(u,top,v),.018,5)
      leafy(body,f,u,v,top-.525,1.687,1.281,0xadbf89)
      const whip=(t:number):V=>{
        const bow=Math.sin(t*1.613)
        return [u+.739*cos(s)*bow,top-length*t,v+.521*sin(s)*bow]
      }
      const count=Math.ceil(length/.319)
      for(let k=1;k<=count;k++){
        const t=k/count,[dx,h,dn]=whip(t)
        leafy(body,f,dx,dn,h-.05,1.246-.841*t,.923-.317*t,0xb1c99a)
      }
      const crook=p(...whip(.418))
      rod(trim.wood,0x796842,p(u,top,v),crook,.011,4)
      rod(trim.wood,0x796842,crook,p(...whip(.933)),.006,4)
    }
  }
  groundContact(f.point(0,0),0,1.64,1.64,.718)
}

export function lakeside(work:Yard){
  const {body}=work,r=random(126)
  wicket(work)
  yard(work)
  tree(work)
  for(const [f,x,n,len] of [[face,-3.96,.598,4.841],[fence,.213,-.344,9.107],[gate,1.493,-.323,.871],[willow,-1.244,-.338,2.681]] as const){
    for(let i=0;i<len*4;i++){
      const a=x+r()*len,b=n+.291*r(),y=grounds(f.point(a,b))
      leafy(body,f,a,b,y,.402+r()*.368,.221+r()*.287,0xb9c288)
      if(i%3===0)sprig(work,f,a,b,y,.393+r()*.311,.032,i%2?0xd4a250:0xe8dfce)
    }
  }
  finishDomestic(body)
}
