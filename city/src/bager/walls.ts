import * as T from 'three'
import {Batch,along,random,type Frame} from '../geometry'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Work} from '../mason'
import {faber} from '../shopfront'
import {turnings} from '../trinity/carving'
import {hearth,partition} from './plan'

const {f,pt,depth,w,thickness:d,floor}=faber
const iron=0x493328,oak=0x976438,elm=0xbd905b,gilt=0xcc9846
const inside=along(pt(w-d,partition),pt(w-d,-.5))
const outside=along(pt(d,0),pt(d,partition))
const back=along(pt(0,-depth),pt(w,-depth))

// A wall ticket set in the two typefaces already used on Copenhagen's
// printed papers. It lists the bread, without inventing a tariff.
function notice(work:Work,side:Frame,u:number,h:number){
  const sheet=paint(418,572,g=>{
    g.fillStyle='#efe0b9'
    g.fillRect(0,0,418,572)
    g.lineWidth=3
    g.strokeStyle=g.fillStyle='#33271e'
    g.strokeRect(21,22,376,528)
    g.lineWidth=1
    g.strokeRect(27,28,364,516)
    const line=(txt:string,y:number,size:number)=>{
      g.textAlign='center'
      g.font=size+'px Maguntia,serif'
      g.fillText(txt,209,y,339)
    }
    line('Brødbager',103,54)
    line('J. D. Faber',164,48)
    g.fillRect(78,191,262,2)
    for(const [i,t] of ['Rugbrød','Sigtebrød','Hvedebrød','Kringler'].entries())line(t,257+54*i,39)
    g.fillRect(143,461,132,2)
    line('Løvstræde № 124',516,34)
  },17)
  const paper=new Batch(),p=(a:number,b:number)=>side.pos(u+a,h+b,.105)
  paper.quad(0xdac5a5,p(.324,-.444),p(.324,.444),p(-.324,.444),p(-.324,-.444))
  paper.mesh(work.group,new T.MeshStandardMaterial({map:sheet,roughness:.846,side:T.DoubleSide}),false)
  const hook=side.pos(u,h+.733,.028)
  for(const s of [-1,1]){
    rod(work.iron,iron,hook,side.pos(u+s*.305,h+.463,.074),.005,4)
    work.wood.box(0x653924,side,u+s*.349,h,.088,.068,1.008,.078)
    work.wood.box(0x683e2a,side,u,h+s*.475,.088,.66,.058,.078)
    work.iron.box(gilt,side,u+s*.322,h,.127,.013,.91,.013)
    work.iron.box(gilt,side,u,h+s*.444,.127,.658,.014,.013)
  }
  work.wood.box(0x674832,side,u,h,.062,.676,.941,.064)
}

function peel(work:Work,x:number,y:number,n:number,scale:number){
  // Thin oak peel with a half-round end and a long tapered shaft.
  const wood=work.wood,p=back.pos
  const edge=(a:number,d:number)=>p(x+Math.cos(a)*.219*scale,y+Math.sin(a)*.238*scale,n+d)
  for(let i=0;i<16;i++){
    const a=i/16*Math.PI,b=(i+1)/16*Math.PI
    wood.tri(elm,edge(a,.019),edge(b,.019),p(x,y,n+.019))
    wood.quad(oak,edge(a,0),edge(b,0),edge(b,.019),edge(a,.019))
  }
  wood.box(elm,back,x,y-.146*scale,n+.009,.438*scale,.292*scale,.02)
  rod(wood,oak,p(x,y-.088,n+.029),p(x,y-1.534*scale,n+.081),.026,9)
  rod(wood,0x80502a,p(x,y-.106,n+.031),p(x,y-.304*scale,n+.046),.046,9)
}

function flour(work:Work){
  const r=random(3757),p=f.pos
  const dust=work.get('chips')
  for(let i=0;i<476;i++){
    const x=5.978+(r()-.5)*1.57,n=-7.528+(r()-.5)*.711
    const board=Math.abs(x-5.993)<.405&&Math.abs(n+7.434)<.211
    const y=floor+.884+(board?.077:0)+.002
    const radius=.001+r()**4*.009
    const c=[0xecdebe,0xba9e74,0xcfbfa1][i%3]
    dust.tri(c,p(x-radius,y,n),p(x+radius,y,n-.87*radius),p(x,y,n+radius))
  }
}

export function fittings(work:Work){
  const {wood}=work
  notice(work,inside,2.426,2.432)
  const rack=(side:Frame,x:number,len:number,y:number)=>{
    wood.box(oak,side,x,y-.023,.152,len,.045,.321)
    for(const s of [-1,1]){
      const u=x+s*(len*.5-.135)
      rod(wood,oak,side.pos(u,y-.347,.026),side.pos(u,y-.038,.269),.027,6)
      wood.box(0x74492d,side,u,y-.22,.035,.092,.441,.067)
    }
  }
  const set=dress(back)
  rack(back,6.949,3.376,2.86)
  rack(back,7.757,1.749,2.349)
  for(const [i,x] of [5.732,6.412,6.693,7.077,7.582,8.094].entries()){
    const n=.143
    const name=([ 'basket','potlid','pitcher','bowl','ewer','basket'] as const)[i]
    set(name,x,2.861,n,(i-3)*.286,name==='basket'?.81:.931)
  }
  set('bowl',7.23,2.349,.165,.722)
  set('candles',7.543,2.349,.117,.123)
  set('pitcher',8.213,2.349,.178,-.261,.968)
  for(let i=0;i<3;i++){
    const x=5.761+.341*i
    const metal=i===1?0x966340:0xc9864b
    rod(work.iron,iron,back.pos(x,2.837,.121),back.pos(x,2.67,.121),.013)
    const n=.114,y=2.536-i*.081,r=i===1?.146:.108
    const p=(a:number,b:number,v:number)=>back.pos(x+a,y+b,n+v)
    for(let j=0;j<20;j++){
      const a=j*Math.PI/10,b=(j+1)*Math.PI/10
      const ring=(angle:number,scale:number,v:number)=>p(Math.sin(angle)*r*scale,Math.cos(angle)*r*scale,v)
      work.iron.tri(metal,ring(a,.742,.106),ring(b,.742,.106),p(0,0,.106))
      work.iron.quad(metal,ring(a,.742,.106),ring(b,.742,.106),ring(b,1,0),ring(a,1,0))
    }
    rod(work.iron,iron,p(0,r,.032),p(0,2.798-y,.041),.021)
  }
  for(const [i,x] of [4.041,4.59,5.096].entries())peel(work,x,3.134+i*.158,.113,.84+i*.101)
  wood.box(oak,back,4.594,2.724,.063,1.688,.084,.093)
  rack(outside,2.984,2.516,2.581)
  const front=dress(outside)
  front('potlid',2.207,2.581,.171,.187,.83)
  front('basket',2.623,2.581,.178,.227,.887)
  front('ewer',3.467,2.581,.124,.144,1.296)
  front('candles',3.791,2.581,.166,.028)
  front('towel',3.039,2.489,.157,0,.819)
  rod(work.iron,iron,outside.pos(2.575,2.474,.167),outside.pos(3.686,2.474,.167),.014,8)
  for(const u of [2.043,2.58,3.094,3.679])work.iron.box(gilt,outside,u,2.481,.091,.029,.048,.161)
  const {x,n,y}=hearth
  for(const side of [-1,1]){
    const u=x+side*1.241
    turnings(work.iron,0xae7541,f,u,n+.124,[[y+.934,.123],[y+.951,.144],[y+1.116,.153],[y+1.159,.176],[y+1.167,.176],[y+1.164,.152],[y+1.126,.132],[y+.962,.118]],20)
  }
  flour(work)
}
