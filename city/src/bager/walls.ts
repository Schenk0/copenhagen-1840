import * as T from 'three'
import {Batch,along,random,type Frame} from '../geometry'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Work} from '../mason'
import {faber} from '../shopfront'
import {Textiles} from '../nyhavn/lodging/textiles'
import {counter,hearth,partition} from './plan'
import {bench} from './knead'

const {f,pt,depth,w,thickness:d,floor}=faber
const iron=0x493328,oak=0x976438,elm=0xbd905b,gilt=0xcc9846
const inside=along(pt(w-d,partition),pt(w-d,-.5))
const outside=along(pt(d,0),pt(d,partition))
const back=along(pt(0,-depth),pt(w,-depth))

// The same blackletter as the city papers. List the bread without
// inventing a tariff.
function notice(work:Work,side:Frame,u:number,h:number){
  const sheet=paint(418,572,g=>{
    g.fillStyle='#f9ebc6'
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
  paper.quad(0xffefd7,p(.324,-.444),p(.324,.444),p(-.324,.444),p(-.324,-.444))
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
  for(const s of [-1,1]){
    rod(wood,0x875024,p(x+s*.087*scale,y-.29*scale,n+.02),p(x+s*.087*scale,y+.216*scale,n+.02),.0025,4)
    rod(work.iron,iron,p(x+s*.047,2.724,.086),p(x+s*.047,2.724,.221),.013,7)
  }
}

function flour(work:Work){
  const r=random(3757),p=f.pos
  const dust=work.get('chips')
  const {u,n,depth,table,board}=bench
  // A low mound in the wooden mixing bowl beside the board.
  const bowl=(i:number,rad:number,h:number)=>{
    const a=2*Math.PI*i/23
    return p(5.02+rad*Math.cos(a),floor+table+h,-7.624+rad*Math.sin(a))
  }
  for(let i=0;i<23;i++){
    const a=bowl(i,.092,.146),b=bowl(i+1,.092,.146)
    dust.tri(0xece1c3,a,b,p(5.046,floor+table+.181,-7.643))
    dust.quad(0xdac9aa,a,b,bowl(i+1,.167,.087),bowl(i,.167,.087))
  }
  for(let i=0;i<638;i++){
    const a=6.283*r(),radius=.72*r()**.34
    const x=u+Math.cos(a)*radius*.776,z=n-depth+radius*.277*Math.sin(a)
    const over=Math.abs(x-u)<.395&&Math.abs(z-n+depth)<.204
    const y=floor+table+(over?board:0)+.003+r()*.002
    const size=.002+r()**4*.017
    const c=[0xecdebe,0xd4bf96,0xf5ebd4][i%3]
    dust.tri(c,p(x-size,y,z),p(x+size,y,z-.87*size),p(x,y,z+size))
  }
  // Crumbs on the board just below the fresh cut.
  for(let i=0;i<74;i++){
    const x=5.659+(r()-.5)*.273,z=counter.n+.117+(r()-.5)*.194
    const y=counter.top+.072,size=.001+r()**3*.006
    const c=[0xedc482,0x9d541f,0x64371b][i%3]
    dust.tri(c,p(x-size,y,z),p(x+size,y,z-size),p(x,y+size*.7,z+size))
  }
}

function sieves(work:Work,cloth:Textiles){
  // Bent wooden hoops with linen stretched across the back. The two
  // sieves hang from a common peg rail over the grain sacks.
  work.wood.box(oak,inside,-1.62,2.833,.047,1.746,.079,.087)
  for(const [x,y,r] of [[-1.225,2.39,.309],[-2.045,2.471,.243]]){
    const p=(u:number,h:number,z:number)=>inside.pos(x+u,y+h,z)
    const rim=(t:number,d:number,z:number)=>p(Math.cos(t)*d,Math.sin(t)*d,z)
    const hook=inside.pos(x,2.834,.153)
    rod(work.iron,iron,inside.pos(x,2.834,.069),hook,.017,7)
    for(const s of [-1,1])rod(work.wood,oak,hook,p(s*r*.349,.926*r,.13),.006)
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16
      work.wood.quad(elm,rim(a,r,.045),rim(b,r,.045),rim(b,r,.181),rim(a,r,.181))
      work.wood.quad(oak,rim(a,r-.014,.045),rim(b,r-.014,.045),rim(b,r-.014,.181),rim(a,r-.014,.181))
      work.wood.quad(0xc9a773,rim(a,r,.181),rim(b,r,.181),rim(b,r-.014,.181),rim(a,r-.014,.181))
      rod(work.wood,0x68442d,rim(a,r,.073),rim(b,r,.073),.009,5)
    }
    cloth.patch(0xb7a180,10,10,[r*2,r*2],(u,v)=>{
      const a=2*u-1,b=2*v-1
      return p(r*a*Math.sqrt(1-b*b*.5),r*b*Math.sqrt(1-a*a*.5),.065)
    })
  }
}

function linen(work:Work){
  const cloth=new Textiles(),flax=0xf6ebd0,madder=0x9d4739
  const {n,top,depth}=counter,edge=n+depth*.5
  const {sin,cos,PI}=Math
  // The bleached end falls over the nosing of the counter. Carry the
  // woven bands through every pleat, including the lifted near corner.
  const width=.886,left=6.27
  cloth.patch(flax,42,12,[width,.684],(u,v)=>f.pos(left+u*width-.062*(1-v),
    top+.005+.002*sin(u*57+v*5)*sin(v*PI),edge+.018-.684*(1-v)))
  const fold=(u:number,t:number)=>{
    const ripple=.023*sin(u*29+.741)+.012*sin(u*65)
    const drop=.311+.081*cos(u*5.7)+ripple
    return f.pos(left+u*width-.037*t*t,top+.005-drop*t,
      edge+.018+.101*(1-Math.exp(-t*5))+t*ripple)
  }
  const hems=[0,.697,.737,.791,.869,1]
  for(let i=1;i<hems.length;i++){
    const a=hems[i-1],len=hems[i]-a
    cloth.patch(i%2?flax:madder,42,i===1?6:1,[width,len*.354],(u,v)=>fold(u,a+len*v))
  }
  // Part of the next batch is still under its linen.
  const x=6.503,y=floor+bench.table
  cloth.patch(0xece1c4,48,9,[.83,.487],(u,v)=>f.pos(x+.812*u,y+.005+.032*cos(u*3*PI)**16,-7.291-.497*v))
  cloth.patch(flax,34,11,[.84,.336],(u,v)=>{
    const fold=.075+.022*cos(6*PI*(u-.174))
    return f.pos(x+.827*u+.014*sin(9*v),y+.011+(.017+fold)*sin(PI*v)**.456,-7.494-.316*v+.016*sin(7*u))
  })
  sieves(work,cloth)
  cloth.finish(work.group)
}

function ashRake(work:Work){
  const end=floor+.072,n=hearth.n+.411
  work.iron.box(0x574332,f,1.031,end,n,.402,.138,.031)
  const head=f.pos(1.031,end,n),socket=f.pos(.979,end+.168,n+.017)
  rod(work.iron,iron,head,socket,.025,9)
  rod(work.wood,oak,socket,f.pos(.492,2.486,n+.009),.023,9)
  for(const s of [-1,1])
    rod(work.iron,iron,f.pos(1.031+s*.133,end,n+.016),socket,.011)
}

export function fittings(work:Work){
  const {wood}=work
  notice(work,inside,1.392,2.432)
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
    rod(work.iron,iron,back.pos(x,2.837,.151),back.pos(x,2.769,.151),.013)
    const n=.114,y=2.536-i*.081,r=i===1?.146:.108
    const p=(a:number,b:number,v:number)=>back.pos(x+a,y+b,n+v)
    for(let j=0;j<20;j++){
      const a=j*Math.PI/10,b=(j+1)*Math.PI/10
      const ring=(angle:number,scale:number,v:number)=>p(Math.sin(angle)*r*scale,Math.cos(angle)*r*scale,v)
      work.iron.tri(metal,ring(a,.742,.106),ring(b,.742,.106),p(0,0,.106))
      work.iron.quad(metal,ring(a,.742,.106),ring(b,.742,.106),ring(b,1,0),ring(a,1,0))
      rod(work.iron,0xd78f52,ring(a,1,0),ring(b,1,0),.007,5)
    }
    rod(work.iron,iron,p(0,r*.833,.032),p(0,2.798-y,.041),.021)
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
  ashRake(work)
  linen(work)
  flour(work)
}
