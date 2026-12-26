import type {Group} from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {turn} from '../faelled/site'
import {Yard,floor,stand} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {ash,block,cargo,oak,seat,tar} from '../stadsgrav/kit'
import {beam} from '../timbers'
import {kirk as f} from './site'

const {PI,sin,cos}=Math
function plot(w:Yard,g:Frame,seed:number){
  const r=random(seed),fill=w.body.stone
  const p=g.pos
  const height=.126+.134*r(),x=.566+.167*r(),d=1.114+.057*r()
  const at=(i:number,k:number)=>{
    const a=PI*i/6,u=x*k*sin(a),v=d*k*cos(a)
    return p(u,floor(g,u,v)+(1-k*k)*height-.018,v)
  }
  const shade=[0x697035,0x646636,0x635538,0x617135,0x776b45][seed%5]
  for(let i=0;i<12;i++){
    fill.quad(shade,at(i,1),at(i,.69),at(i+1,.69),at(i+1,1))
    fill.tri(shade,at(i,.69),at(i+1,.69),at(i,0))
  }
  if(seed%4===0){
    for(let i=0;i<4;i++)leafy(w.body,g,.311*r()-.167,.81*r()-.46,floor(g)+.126,.429,.421+.211*r())
    return
  }
  const y=floor(g,0,-1.042),h=.671+.711*r()
  if(seed%7===0){
    const c=0x8e856e
    fill.box(0x6e6454,g,0,y+.016,-1.07,.728,.311,.49)
    fill.box(c,g,0,y+.562,-1.07,.462,.911,.244)
    fill.box(0x635a51,g,0,y+.991,-1.07,.534,.104,.292)
    fill.box(c,g,0,y+1.092,-1.07,.387,.154,.219)
    for(let i=0;i<5;i++)w.trim.stone.box(0x6a6255,g,0,y+.811-i*.057,-.944,.223+.09*r(),.016,.01)
    return
  }
  const c=[0x6f5845,0x87733f,0x524336,0x72614c][seed%4]
  const foot=p(0,y-.148,-1.044)
  const lean=(r()-.47)*.138
  beam(w.body.wood,c,foot,p(lean,y+h,-1.076),.084,.109)
  beam(w.body.wood,c,p(lean-.241,y+h*.752,-1.006),p(lean+.242,y+h*.752-.054*lean,-1.005),.073,.089)
  rod(w.trim.iron,tar,p(lean*.754,y+h*.752,-1.028),p(lean*.754,y+h*.752,-.954),.012)
}

// The historical description places a burial ground behind the inn.
// Keep the edges open and leave several plots without a surviving marker.
export function kirkegaard(parent:Group){
  const w=new Yard()
  const r=random(18361)
  let seed=142
  for(const s of sides){
    for(let j=0;j<4;j++){
      const n=(j-1.5)*7.181
      for(let k=0;k<6;k++){
        if(r()<.178)continue
        const u=(2.51+1.736*k+.134*r())*s
        plot(w,turn(f,u,n+.447*r(),(r()-.5)*.177),seed++)
      }
      block(f,6.667*s,n+.076,10.122,2.657)
    }
    const a=2.14*s,y=floor(f,a,15.131)
    w.body.wood.post(oak,f.point(a,15.131),y-.143,y+1.613,.122,.103)
    w.body.wood.post(ash,f.point(a,15.131),y+1.591,y+1.724,.144,.103)
    block(f,a,15.131,.241,.248)
    for(let j=0;j<18;j++){
      const x=s*(2.277+.666*j),n=15.847+.643*sin(.674*j)
      leafy(w.body,f,x,n,floor(f,x,n),1.354,.653+.782*r(),0xabbf78)
    }
  }
  seat(w,f,-8.591,13.053)
  cargo(f,'pail',-11.428,13.553)
  stand(f,-7.753,13.072,-6.926,13.981,11,'sell')
  stand(f,-6.591,13.991,-7.432,13.233,2,'watch')
  stand(f,4.117,9.034,4.748,10.68,10,'watch')
  stand(f,5.118,8.429,4.536,10.892,19,'stoop')
  promenade([f.point(-.381,12.737),f.point(-.378,1),f.point(-.381,-12.149),
    f.point(.221,-14.057),f.point(.36,-7.017),f.point(.386,2),f.point(.33,13.371)],64,
    [{at:13,clothes:[2],pause:[21,9]}])
  finishDomestic(w.body)
  w.finish(parent,'Koppekirkegaarden',f,264,117)
}
