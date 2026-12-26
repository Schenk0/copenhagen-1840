import type {Group} from 'three'
import {box,turn} from '../faelled/site'
import {cottage} from '../faelled/village'
import {floor,iron,oak,pile,rail,stand,Yard} from '../faelled/yard'
import {random,type Frame,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {plantings} from '../nordervold/plants'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {overheadGate,prop} from '../world'
import {burial,g,keeper,t,thicket} from './site'

const buff=0xccbe9e,cream=0xe0d4b8,marble=0xd4cbb9,grey=0x8e8477

function urn(w:Yard,f:Frame,x:number,h:number,n:number){
  const profile:P[]=[[0,.293],[.102,.285],[.191,.12],[.28,.215],[.411,.327],[.563,.272],
    [.756,.154],[.841,.156],[.862,.214],[.898,.208],[.974,.081],[.977,0]]
  turnings(w.body.get('honed'),marble,f,x,n,profile.map(([u,r])=>[h+u,r]),12)
  sphere(w.trim.stone,buff,f,x,h+1.027,n,.089)
  for(const s of sides)for(let k=0;k<8;k++){
    const p=(j:number)=>f.pos(x+s*(.244+.139*Math.sin(j*Math.PI/8)),h+.298+j*.057,n)
    rod(w.trim.get('honed'),marble,p(k),p(k+1),.024)
  }
}

function pier(w:Yard,x:number,n:number){
  const f=burial,h=floor(f,x,n)
  const stone=w.body.get('honed')
  w.body.stone.box(grey,f,x,h+.19,n,1.337,.726,1.347)
  for(let j=0;j<8;j++){
    const wide=j===7||!j?1.235:1.04
    raised(stone,j===7?cream:buff,f,x,h+.643+j*.351,n,wide,.362,wide,.041)
  }
  stone.box(cream,f,x,h+3.356,n,1.475,.174,1.432)
  urn(w,f,x,h+3.445,n)
  prop(box(f,x,n,1.368,1.368))
}

function marker(w:Yard,f:Frame,kind:number,noble:boolean){
  const h=floor(f)
  const stone=w.body.get('honed')
  const colour=[0x817566,0x645e56,0xa1988b,0x887f72,0x776b5e][kind]
  if(noble){
    w.body.stone.box(grey,f,0,h+.075,0,1.373,.322,1.072)
    w.body.stone.box(colour,f,0,h+.325,0,1.188,.192,.933)
    stone.box(colour,f,0,h+1.02,0,1.039,1.292,.8)
    raised(stone,buff,f,0,h+1.692,0,1.211,.18,1.076,.05)
    if(kind===1||kind===4){
      for(let j=0;j<4;j++){
        const side=turn(f,0,0,j*Math.PI/2)
        const edge=(x:number,y:number,n:number)=>side.pos(x,h+y,n)
        stone.quad(grey,edge(-.409,1.769,.409),edge(-.294,3.717,.294),edge(.294,3.717,.294),edge(.409,1.769,.409))
        stone.tri(colour,edge(-.294,3.717,.294),edge(0,4.114,0),edge(.294,3.717,.294))
      }
    }else urn(w,f,0,h+1.814,0)
    w.trim.get('honed').box(marble,f,0,h+1.13,.418,.788,.794,.063)
    const b=w.trim.iron
    for(let i=0;i<5;i++)b.box(0x57524b,f,0,h+1.285-i*.082,.451,i%2?.512:.296,.015,.013)
    prop(box(f,0,0,1.324,1.038))
  }else if(kind<3){
    w.body.stone.box(colour,f,0,h+.115,0,.717,.308,.389)
    const c=kind?iron:oak
    w.body.wood.box(c,f,0,h+.724,0,.087,1.396,.077)
    w.body.wood.box(c,f,0,h+1.107,0,.65,.089,.057)
    if(kind===1)w.trim.iron.box(0x8b764a,f,0,h+.777,.044,.366,.229,.036)
    prop(box(f,0,0,.694,.37))
  }else{
    w.body.stone.box(colour,f,0,h+.09,0,1.16,.33,.673)
    stone.box(kind===4?marble:grey,f,0,h+.781,0,.932,1.1,.204)
    stone.box(colour,f,0,h+1.322,0,1.079,.106,.288)
    for(const s of sides)beam(stone,buff,f.pos(0,h+1.621,0),f.pos(.543*s,h+1.386,0),.237,.103)
    prop(box(f,0,0,1.136,.655))
  }
}

export function graves(parent:Group){
  const w=new Yard(),f=burial
  cottage(w,keeper,11)
  const rnd=random(1707)
  const plants=plantings(w.trim.group)
  for(const side of sides){
    pier(w,side*2.88,3.66)
    const start=3.577*side,end=side*12.39
    for(let i=0;i<=37;i++){
      const u=start+(end-start)*i/37
      const h=floor(f,u,3.66)
      const high=h+1.716+.77*(1-i/37)**2
      const p=g(u,3.66)
      w.body.iron.post(iron,p,h-.062,high,.026,.022,5)
      w.trim.iron.post(iron,p,high,high+.174,.061,.001,4)
      if(i){
        const x=u-(end-start)/37
        const level=floor(f,x,3.66)
        const a=level+1.716+.77*(1-(i-1)/37)**2
        for(const y of [.244,1.132])rod(w.body.iron,iron,f.pos(x,a-y,3.66),f.pos(u,high-y,3.66),.039)
      }
    }
    prop(box(f,(start+end)/2,3.66,8.834,.114))
    rail(w,g(end+side*.155,3.66),g(side<0?-32:48,3.88),'boards')
    const row=side<0?-31:47
    rail(w,g(3.256*side,53),g(row,53))
  }
  rail(w,g(49,4),g(49,23))
  rail(w,g(49,31),g(49,53))
  for(const [j,n] of [9.44,15.92,21.14,32.66,39.3,46.13].entries()){
    for(let i=-5;i<=8;i++){
      if(Math.abs(i)<1||i<= -3&&j===0||rnd()>.905)continue
      const u=i*5.61+Math.sign(i)*1.626+rnd()*.74
      const a=turn(f,u,n+.942*rnd(),j<3?Math.PI:0)
      const kind=Math.floor(rnd()*5)
      const noble=(Math.abs(i)===1&&j%2===0)||rnd()>.83
      marker(w,a,kind,noble)
      if(noble||rnd()>.37)plants.plant(a,.1,floor(a,.1,.869),.869,.579+rnd()*.42,.232+.235*rnd())
      if(noble)plants.plant(a,.818,floor(a,.818,-.179),-.179,.651,.549,true)
      if(kind===3&&j%2)dress(a)('posy',-.167,floor(a,-.167,.402),.402,j*.924,.91)
    }
  }
  stand(f,8.761,5.99,7.92,10,11)
  stand(f,7.556,6.177,8.411,10,19)
  stand(f,-8.311,18.632,-7.42,21,24,'watch')
  stand(f,-14.338,12.673,-13.411,15.87,8,'stoop')
  pile(f,'waterPail',-13.637,12.614)
  pile(f,'basket',-13.579,14.052)
  stand(f,19.36,30.212,19.115,34.41,8,'talk')
  stand(f,18.629,29.383,19.416,30.213,4)
  plants.finish()
  w.finish(parent,'Garnisons Kirkegaard',burial,337,147)
}

// Segesta is recorded as a garden pavilion. The two standing pillars,
// fallen drums and surviving architrave are an evocation of its namesake.
export function garden(parent:Group){
  const w=new Yard(),f=thicket
  const plants=plantings(w.trim.group),rnd=random(1807)
  const high=floor(f)+4.691
  const stone=w.body.get('honed')
  for(const [u,n,level] of [[-5.67,0,2],[-1.89,0,6],[1.89,0,6],[5.67,0,1],[-5.67,4.68,1],[1.89,4.68,4]]){
    const y=floor(f,u,n)
    w.body.stone.box(grey,f,u,y+.066,n,1.733,.432,1.759)
    const step=(high-y-.726)/6
    for(let j=0;j<level;j++){
      const offset=j>.5*level?.046*(j%3-1):0
      const r=.618-j*.031
      stone.post(j%3?buff:0xb1a488,t(u+offset,n),y+.263+j*step,y+.261+(j+1)*step,r,r-.025,16)
    }
    if(level===6){
      turnings(stone,cream,f,u,n,[[high-.471,.447],[high-.393,.621],[high-.32,.675],[high-.201,.714]],16)
      stone.box(buff,f,u,high-.104,n,1.41,.219,1.318)
    }
    prop(box(f,u,n,1.681,1.641))
    for(let j=0;j<7;j++){
      const a=j*.8976,x=u+Math.cos(a)*1.022,d=n+Math.sin(a)
      plants.plant(f,x,floor(f,x,d),d,.55+rnd()*.346,.61*rnd(),j%3===0)
    }
  }
  raised(stone,buff,f,0,high+.266,0,5.762,.573,1.19,.079)
  for(let j=0;j<8;j++){
    const x=j*.594-1.837
    stone.box(j%2?grey:buff,f,x,high+.762,0,.583,.491,1.066)
    if(j%2)for(const d of [-.187,0,.187])w.trim.stone.box(buff,f,x+d,high+.761,-.562,.11,.411,.061)
    plants.plant(f,x,high+1.018,0,.691,.299+rnd()*.617,true)
  }
  lettering(w.trim.iron,0x756047,turn(f,0,0,Math.PI),0,high+.137,.604,'SEGESTA',.224,3.19)
  overheadGate(box(f,0,0,5.763,1.19),high)
  for(const side of sides){
    const u=side*1.89
    for(let i=0;i<7;i++){
      for(let j=0;j<=4;j++){
        if(j>1&&i%2)continue
        const x=u+Math.sin(j*.47+i*.897)*.52,n=Math.cos(j*.47+i*.897)*.57
        plants.plant(f,x,high+.771-j*.457,n,.271+rnd()*.132,.596,j<2)
      }
    }
  }
  for(const [u,n,a] of [[4.254,-2.059,.341],[-4.71,2.737,.482],[8.46,-.751,-.712],[-8.964,.921,-1.838]]){
    const q=turn(f,u,n,a),h=floor(q)
    rod(stone,0xb7ad94,q.pos(-.66,h+.329,0),q.pos(.66,h+.297,0),.488,14)
    prop(box(q,0,0,1.325,.956))
  }
  pile(f,'stool',-4.593,-3.527)
  stand(f,-4.593,-3.527,-2.9,1,2,'draw')
  stand(f,5.519,2.154,4.287,3.913,11)
  stand(f,4.244,3.726,5.276,2.324,17,'talk')
  pile(f,'hamper',-5.324,-3.421)
  plants.finish()
  w.finish(parent,'I Classens Have',thicket,305,146)
}
