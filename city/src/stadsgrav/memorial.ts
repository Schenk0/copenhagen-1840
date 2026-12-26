import type {Group} from 'three'
import {promenade} from '../company'
import {along,Batch,dist,frame,random,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {plantings,type Plants} from '../nordervold/plants'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {ash,block,boundary,cargo,iron,seat,tar} from './kit'
import {gates,ground,memorial} from './site'

const {PI,cos,sin}=Math
const marble=0xe6e1d1,grey=0x938e86,letters=0x99753e
const granite=[0x868179,0x928879,0x89887b,0x72695f,0x615e57]

function laurel(w:YardWork,f:Frame,y:number,n:number){
  const b=w.trim.get('honed')
  ring(b,0x998e7c,f,0,y,n,.351,.049,0,20)
  for(const s of sides)for(let i=0;i<19;i++){
    const a=PI*(i/19-.538)
    const p=(angle:number,r:number,d=0)=>f.pos(s*r*cos(angle),y+r*sin(angle),n+d)
    for(const t of sides){
      const base=p(a,.345,.051),tip=p(a+.324,.367+t*.088,.074)
      const mid=p(a+.17,.346+t*.057,.091)
      const c=i%3?marble:0xc9beaa
      for(const q of sides){
        const edge=p(a+.174,.345+t*.053+q*.044,.046)
        b.tri(c,base,mid,edge)
        b.tri(c,mid,edge,tip)
      }
    }
  }
  for(const s of sides)beam(b,marble,f.pos(0,y-.358,n+.058),f.pos(s*.114,y-.494,n+.069),.063,.044)
}

// Wiedewelt's obelisk stands against the eastern face of the mound.
// The inscribed front and the white relief in the recess have distinct
// surfaces. Individual granite voussoirs project out from the niche.
function obelisk(w:YardWork,f:Frame){
  const {body,trim}=w
  const base=ground(f.point(0,1.14))
  body.stone.box(0x706b5e,f,0,base+.073,.056,3.988,.511,2.284)
  body.stone.box(0x696661,f,0,base+1.374,-.389,3.122,2.227,1.532)
  const b=body.get('honed'),t=trim.get('honed')
  const h=base+1.427
  for(const s of sides){
    for(let i=0;i<4;i++){
      const n=.21+.066*sin(i*8+s)
      const x=s*(1.171+.033*cos(i*3+s))
      body.stone.box(granite[(i+(s>0?1:0))%5],f,x,base+.441+i*.263,n,.777,.259,1.749)
      for(let j=0;j<3;j++)
        sphere(trim.stone,granite[(i+j+2)%5],f,s*(1.04+j*.203),base+.441+i*.263,n+.839,.153,5,.127)
    }
  }
  for(let j=0;j<13;j++){
    const a=PI*j/13+.004,b=PI*(j+1)/13-.004
    const tip=j===6
    const n=1.09+.046*cos(j*3.13)+(tip?.121:0)
    const upper=1.502+.119*sin(j*6.811)
    const point=(a:number,r:number,d:number)=>f.pos(r*cos(a),h+r*sin(a),d)
    const shade=granite[(j*3+1)%5]
    body.stone.quad(shade,point(a,.79,n),point(b,.79,n),point(b,upper,n),point(a,upper,n))
    for(const u of [a,b])body.stone.quad(shade,point(u,.79,.193),point(u,.79,n),point(u,upper,n),point(u,upper,.193))
    for(const r of [.79,upper])body.stone.quad(shade,point(a,r,.189),point(a,r,n),point(b,r,n),point(b,r,.189))
    body.get('honed').tri(marble,f.pos(0,h,.634),point(a-.004,.819,.634),point(b+.004,.819,.634))
  }
  b.box(marble,f,0,base+.87,.508,1.751,1.136,.249)
  laurel(w,f,h+.162,.675)
  for(const [j,text] of ['DEN KRANDS','SOM FÆDRELANDET GAV','DEN VISNER EI','PAA FALDNES KRIGERS GRAV'].entries())
    lettering(trim.iron,letters,f,0,base+.996-j*.138,.638,text,.081,1.418)
  for(const [y,l] of [[2.787,2.295],[2.991,2.04],[3.184,1.837]]){
    raised(b,grey,f,0,base+y,-.963,l,.216,1.92,.031)
  }
  const foot=base+3.269
  for(let j=0;j<4;j++){
    const angle=j*PI/2
    const corner=(u:number,y:number,n:number)=>f.pos(u*cos(angle)-n*sin(angle),foot+y,u*sin(angle)+n*cos(angle))
    b.quad(0x989488,corner(-.682,0,.682),corner(-.416,3.885,.416),corner(.416,3.885,.416),corner(.682,0,.682))
    b.tri(grey,corner(-.416,3.885,.416),corner(0,4.282,0),corner(.416,3.885,.416))
  }
  for(const [j,text] of ['DE FALDT','FOR FÆDRELANDET','2 APRIL 1801'].entries()){
    const dy=2.027-j*.228
    lettering(t,0x514b43,f,0,foot+dy,.692-.068*dy,text,.117,.914)
  }
  for(const s of sides){
    for(const x of [1.681,2.297])for(const n of [-.54,.41]){
      sphere(body.stone,granite[Math.round((x+n)*3)%5],f,x*s,base+.34,n,.663,6,.487)
    }
  }
}

function hill(w:YardWork,f:Frame,hedge:Plants){
  const r=random(18010402),grassBank=new Batch()
  const soil=(a:number,t:number)=>{
    const x=8.677*cos(a)*t,front=9.271*sin(a)*t-5.786
    // Pinch the top of the eastern slope behind the rockwork, keeping a
    // continuous skin of grass on both sides of the arch.
    const n=front<0?front:front*.158
    return {x,n,y:ground(f.point(x,n))+.13+(1-t*t)*3.411}
  }
  const sample=(i:number,j:number)=>{
    const a=i*PI/17,t=j/7
    const {x,n,y}=soil(a,t)
    return f.pos(x,y-.385*t**12,n)
  }
  for(let i=0;i<34;i++){
    const a=PI*i/17
    for(let j=0;j<7;j++){
      grassBank.quad(j>5?0x999366:0xbbbe83,sample(i,j),sample(i+1,j),sample(i+1,j+1),sample(i,j+1))
    }
    const {x,n}=soil(a,1)
    if(sin(a)<.921)hedge.plant(f,x,ground(f.point(x,n)),n,1.237+r()*.403,.738+r()*.412)
  }
  grassBank.mesh(w.body.group,grass)
  // Two shorter rings of young conifers appear in the 1848 engraving.
  for(let i=0;i<25;i++){
    const a=i*PI*.846,t=.455+r()*.437
    const {x,n,y}=soil(a,t)
    if(Math.abs(x)<2.06&&n>-6.51)continue
    const h=2.23+2.344*r()
    w.body.wood.post(tar,f.point(x,n),y-.422,y+h*.735,.081,.017,6)
    for(let j=0;j<4;j++){
      const k=1-j*.213
      hedge.plant(f,x,y+h*(.12+j*.209),n,h*.326*k,h*.318*k)
    }
  }
  for(const u of [-12.44,12.58])for(let i=0;i<8;i++){
    const n=-9.62+i*2.15,x=u+cos(i*2.131)*.416
    hedge.plant(f,x,ground(f.point(x,n)),n,1.357,.906,i%3===0)
  }
}

function markers(w:YardWork,plants:Plants){
  const {body,trim}=w
  const r=random(183713),tones=[0x857663,0xa69274,0x857f76,0xb6aba0,0x68665c]
  for(const [i,left] of [132,145,161,178,188].entries()){
    const span=[13,16,17,10,28][i]
    for(const z of [-1699,-1684,-1671,-1657,-1642,-1625]){
      if(i===4&&(z===-1671||z===-1657))continue
      const length=(z===-1657||z===-1671?1:2)
      const count=Math.floor(span/3.89)
      for(let row=0;row<length;row++){
        const d=z+(z===-1657?9.311:3.774+row*6.18)
        for(let j=0;j<count;j++){
          const x=left+(j+.53)*span/count
          if(i===4&&x<195||r()<.193)continue
          const at:P=[x+.548*r()-.249,d+.643*r()-.36]
          const a=(r()-.53)*.236,f=frame(at,cos(a),sin(a))
          const h=ground(at),m=.681+r()*.487
          const c=tones[Math.floor(r()*tones.length)]
          const type=r()
          if(type>.727){
            body.stone.box(c,f,0,h+.153,0,1.133,.476,.719)
            body.stone.box(c,f,0,h+.71,0,.844,.87,.564)
            body.stone.box(c,f,0,h+1.204,0,.981,.157,.662)
            turnings(trim.stone,c,f,0,0,[[h+1.28,.162],[h+1.424,.086],[h+1.631,.248],
              [h+1.78,.276],[h+1.864,.174],[h+1.941,.219],[h+2.027,.007]],7)
          }else if(type>.322){
            const b=r()>.47?body.wood:body.stone
            b.box(c,f,0,h+.707*m,0,.141*m,1.637*m,.121)
            b.box(c,f,0,h+1.13*m,0,.874*m,.143,.128)
            body.stone.box(c,f,0,h+.058,0,.568,.304,.372)
          }else{
            body.stone.box(c,f,0,h+.533*m,0,.823*m,1.216*m,.226)
            for(let k=0;k<6;k++){
              const p=(k:number,t:number)=>f.pos(cos(k*PI/6)*.412*m,h+m*(1.141+.37*sin(k*PI/6)),t)
              body.stone.quad(c,p(k,-.113),p(k,.113),p(k+1,.113),p(k+1,-.113))
              for(const s of sides)body.stone.tri(c,f.pos(0,h+m*1.14,s*.113),p(k,s*.113),p(k+1,s*.113))
            }
            for(let k=0;k<3;k++)trim.stone.box(tar,f,0,h+(.94-k*.12)*m,.114,(k===1?.548:.339)*m,.033,.014)
          }
          block(f,0,0,type>.727?1.124:.715,type>.727?.716:.367)
          if(r()>.551){
            const n=r()>.5?.774:-.765
            plants.plant(f,0,ground(f.point(0,n)),n,.677+r()*.837,.362+r()*.462)
          }
        }
      }
    }
  }
}

function gate(w:YardWork){
  const f=frame([126,-1657],0,-1),{body,trim}=w
  const h=ground(f.point(0,0)),cream=0xd4c4a4,green=0x34493e
  for(const s of sides){
    const x=s*3.2
    const a=ground(f.point(x,0))
    body.stone.box(grey,f,x,a+.148,0,1.179,.742,1.188)
    body.get('straw').box(0xb78d57,f,x,a+1.751,0,.88,2.606,.893)
    for(const [t,b] of [[.537,.981],[2.962,1.052],[3.11,1.196],[3.245,.936]])
      body.stone.box(cream,f,x,a+t,0,b,.155,b)
    sphere(body.stone,cream,f,x,a+3.681,0,.362,10)
    const leaf=frame(f.point(x-s*.508,-2.116),-1,0)
    for(const y of [.328,1.457,2.285])body.wood.box(green,leaf,0,h+y,0,3.711,.171,.143)
    for(let i=0;i<15;i++){
      const u=(i-7)*.244
      const y=h+2.467+.086*cos(u*1.821)
      body.wood.box(green,leaf,u,(y+h)/2+.081,0,.086,y-h-.123,.085)
      body.iron.post(0x9b7c42,leaf.point(u,0),y-.013,y+.144,.062,.007,5)
    }
    block(leaf,0,0,3.749,.177)
    block(f,x,0,1.076,1.076)
    for(let j=0;j<7;j++){
      const u=x+s*(1.677+j*2.191)
      const y=ground(f.point(u,0))
      if(j%3===1){
        body.wood.box(green,f,u,y+1.017,0,.268,2.171,.267)
        body.wood.box(cream,f,u,y+2.121,0,.343,.142,.365)
      }
    }
  }
  body.wood.box(green,f,0,h+3.1,0,6.378,.484,.293)
  lettering(trim.iron,cream,f,0,h+3.001,.151,'SØE ETATENS KIRKEGAARD',.201,5.096)
  for(const y of [2.893,3.304])body.wood.box(ash,f,0,h+y,.155,5.627,.045,.047)
  const r=.292
  for(let i=-6;i<=6;i++){
    const x=i*.422
    ring(trim.iron,iron,f,x,h+3.386+r*sin((i+6)*PI/12),0,.214,.018,0,14)
  }
  for(let i=-6;i<6;i++){
    const top=(j:number)=>f.pos(j*.422,h+3.588+r*sin((j+6)*PI/12),0)
    rod(trim.iron,iron,top(i),top(i+1),.027,6)
  }
  for(const line of gates)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i]
    boundary(w,along(a,b),0,0,dist(a,b),1.498,true,false)
  }
}

export function burialGround(parent:Group){
  project(parent,'Mindehøjen · 2den April 1801',[178,-1657],w=>{
    const f=memorial,put=dress(f)
    const saplings=plantings(w.body.group)
    hill(w,f,saplings)
    obelisk(w,f)
    markers(w,saplings)
    saplings.finish()
    gate(w)
    const h=ground(f.point(1.418,1.962))
    put('posy',1.418,h+.136,1.962,.214,1.36,-1.272)
    onDuty(f.point(1.872,3.17),f.point(.053,.415),5,'watch')
    onDuty(f.point(-1.672,5.072),f.point(-.612,1),10,'watch')
    const bench=frame([220,-1664],0,-1)
    seat(w,bench,0,0)
    seat(w,bench,-13,0)
    const sweep=frame([135.11,-1652.116],1,0)
    cargo(sweep,'pail',.71,-.442)
    dress(sweep)('broom',0,ground(sweep.point(0,0)),0,0,1.061,-.149)
    cargo(sweep,'plantpot',1.33,-.111,.05,1.16)
    onDuty(sweep.point(-.54,-.061),sweep.point(.21,0),8,'tend')
    onDuty([131.51,-1660.34],[126,-1657],11,'watch')
    promenade([[132,-1656.47],[146,-1656.38],[174,-1656.53],[187,-1656.54],[188,-1656.92],
      [186.91,-1657.58],[160,-1657.67],[133,-1657.68],[131,-1657]],108,[{at:17,clothes:[7,10],pause:[52,8]}])
  },348)
}
