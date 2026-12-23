import {random,type Frame} from '../../geometry'
import {sides,wall} from '../../mason'
import {rod} from '../../moulding'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {plank} from '../../holmen/yard/exterior'
import {face,type House} from '../../holmen/yard/plan'
import {cuttings,stove} from './plan'

const {sin,cos,PI}=Math
const paint=0xe6dfc7,hinge=0x5c5849,timber=0x786040,ochre=0xcab27f

// The different habits of aloes, agaves and the taller warm-house
// specimens show as silhouettes behind the glazed lights.
export function specimen(work:YardWork,f:Frame,x:number,y:number,n:number,s:number,seed:number){
  const r=random(seed),at=f.point(x,n),p=f.pos
  const pots=work.body.get('whitewash'),leaves=work.trim.get('whitewash')
  const colour=seed%3===0?0xc5855e:seed%3===1?0x9c5330:0xb76c45
  const height=s*.439
  pots.post(colour,at,y,y+height,s*.164,s*.238,11)
  pots.post(colour,at,y+s*.363,y+s*.466,s*.258,s*.268,11)
  pots.post(0x463320,at,y+s*.466,y+s*.468,s*.244,s*.244,11)
  const green=seed%3===0?[0x809983,0x75937d,0x9aac85]:[0x698949,0x91aa58,0x75823f]
  const tall=seed%4===0
  const h=tall?s*.653:0
  if(tall)work.body.wood.post(0x6d6038,at,y+s*.44,y+s*.474+h,s*.056,s*.033)
  const outside=n>0
  if(outside){
    const brim=work.trim.get('whitewash')
    for(const dy of [.338,.455])brim.post(0xce8e5c,at,y+s*dy,y+s*(dy+.012),s*(dy+.429)*.302,s*(dy+.445)*.302,19)
    if(tall)for(let j=1;j<=7;j++){
      const v=y+s*(.421+j*.072)
      work.trim.wood.post(0x926f49,at,v,v+s*.052,s*.062,s*.054)
    }
  }
  const count=outside?(tall?31:21):tall?19:13
  for(let i=0;i<count;i++){
    const a=2.399*i+seed,tilt=i/count,spread=s*(.131+tilt*.448)*(.75+.411*r())
    const arch=s*(1.025-.817*tilt)*(.664+.417*r())
    const taper=s*(tall?.092:.051)*(.569+r())
    const c=green[i%3]
    if(outside){
      const curl=(r()-.47)*.439
      const length=spread*(tall?1.18:1.04)
      const point=(v:number,edge:number)=>{
        const angle=a+curl*v
        const reach=length*v*(.881+.119*v)
        const width=taper*Math.sin(v*2.888+.253)*edge
        const curve=.72*s*v*(1-v)+v*(arch-(tall?.53:.181)*s*tilt)
        return p(x+reach*cos(angle)+width*sin(angle),y+s*.445+h+curve+Math.abs(width)*.395,n+reach*sin(angle)-width*cos(angle))
      }
      for(const sign of sides){
        for(let j=0;j<7;j++){
          const tint=j>4?green[(i+2)%3]:j>0?c:0x625d29
          leaves.quad(tint,point(j/7,sign),point((j+1)/7,sign),point((j+1)/7,0),point(j/7,0))
        }
      }
      continue
    }
    const q=(u:number,v:number)=>{
      const wide=Math.sin(v*PI)*taper*u,reach=spread*v
      return p(x+reach*cos(a)+wide*sin(a),y+s*.445+h+v*(arch+.63*s*(1-v))+.247*Math.abs(wide),n+reach*sin(a)-wide*cos(a))
    }
    for(let j=0;j<4;j++)leaves.quad(c,q(-1,j/4),q(-1,(j+1)/4),q(1,(j+1)/4),q(1,j/4))
  }
}

function houses(work:YardWork,h:House){
  const small=h===cuttings
  const {f,w}=face(h,small?0:2)
  const {body,trim}=work
  const a=small?1.447:2.583,b=small?3.167:5.461
  const d=small?h.depth:h.depth-.249-2.268
  const c=small?0xa9a48a:paint
  const p=f.pos
  const base=small?.836:.603
  const count=Math.ceil(w/1.211)
  const glass=body.get('crownGlass')
  const divs=Math.ceil(d/.613)
  const bay=w/count
  wall(body.get('straw'),ochre,f,0,w,-.056,base)
  body.stone.box(0x887d66,f,w*.5,.231,-.091,w+.187,.471,.384)
  body.stone.box(0xcbbfa6,f,w*.5,base,-.052,w+.191,.162,.286)
  body.wood.box(c,f,w*.5,a,0,w+.341,.139,.166)
  body.wood.box(0x483e30,f,w*.5,b,-d,w+.332,.214,.239)
  body.stone.box(0x7d7155,f,w*.5,.213,-d*.5,w,.423,d)
  // High wall to the north, with a boiler room below the half roof.
  wall(body.get('render'),0xb7a783,f,0,w,.01,b,-d)
  if(!small){
    const e=h.depth,a=3.681
    wall(body.get('straw'),ochre,f,0,w,0,a,-e)
    for(const x of [0,w]){
      body.stone.quad(ochre,p(x,0,-d),p(x,b,-d),p(x,a,-e),p(x,0,-e))
    }
    body.roof.quad(0x7d4a39,p(-.214,a-.103,-e-.156),p(-.214,b+.057,-d),
      p(w+.214,b+.057,-d),p(w+.214,a-.103,-e-.156),w/2.09,1.744)
    const rear=face(h,0).f
    for(const x of [2.713,13.674])plank(work,rear,{x,y:.079,w:1.824,h:2.697,tone:0x57574a},.057)
  }
  for(const x of [0,w]){
    body.get('straw').quad(ochre,p(x,0,0),p(x,base,0),p(x,base,-d),p(x,0,-d),1,d/2)
    glass.quad(0xc6cabd,p(x,base,0),p(x,a,0),p(x,b,-d),p(x,base,-d),divs,5)
    body.wood.box(c,f,x,base,-d*.5,.131,.126,d)
    for(let i=1;i<=divs;i++){
      const n=-d*i/divs,high=a+(b-a)*i/divs
      body.wood.box(c,f,x,(high+base)*.5,n,.076,high-base,.064)
    }
  }
  for(let i=0;i<=count;i++){
    const x=i*bay
    const width=i%3?.068:.129
    body.wood.box(c,f,x,(a+base)*.5,-.029,width,a-base,.133)
    beam(body.wood,c,p(x,a-.053,.135),p(x,b+.031,-d-.087),width,.112,0)
    if(i===count)continue
    for(const u of [x+bay*.337,x+bay*.666]){
      beam(trim.wood,c,p(u,a,.035),p(u,b,-d),.031,.066,0)
      trim.wood.box(c,f,u,(a+base)*.5,.008,.027,a-base,.053)
    }
    glass.quad(0xc1cfb5,p(x,base,0),p(x,a,0),p(x+bay,a,0),p(x+bay,base,0),3,small?2:4)
    glass.quad(0xc5cbbc,p(x,a,0),p(x,b,-d),p(x+bay,b,-d),p(x+bay,a,0),3,divs)
    if(i%3===0){
      body.wood.box(timber,f,x,(b+base)*.4,-d*.62,.102,(b+base)*.8,.112)
      rod(trim.iron,hinge,p(x,a-.161,0),p(x,b-.376,-d),.017,4)
    }
  }
  for(let j=1;j<divs;j++){
    const v=j/divs
    trim.wood.box(c,f,w*.5,a+(b-a)*v,-d*v,w,.031,.047)
  }
  for(let i=1;i<(small?2:4);i++){
    trim.wood.box(c,f,w*.5,base+(a-base)*i/(small?2:4),.012,w,.037,.052)
  }
  for(const x of [w*.164,w*.856]){
    body.get('red').box(0xa56646,f,x,(b+1.505)*.5,-d-.05,.617,b+1.506,.663)
    body.stone.box(0x796f63,f,x,b+1.462,-d-.05,.743,.206,.764)
  }
  const r=random(1838+(small?1:0))
  for(let j=0;j<3;j++){
    const n=-.74-d*.264*j
    const high=base+j*.417
    body.wood.box(0x57412a,f,w*.5,high-.097,n,w-.463,.183,1.016)
    const number=Math.floor(w/(.71+j*.246))
    for(let i=0;i<number;i++){
      const x=(i+.413+r()*.164)*w/number
      const size=(small?.293:.777)*(.831+.751*r())*(1+j*.311)
      const limit=(a-(b-a)*n/d-high-.144)/((i+139*j+49)%4===0?2.206:1.524)
      const scale=Math.min(size,limit)
      specimen(work,f,x,high,n+.26*r(),scale,i+139*j+49)
    }
  }
  // Reed blinds are rolled back in the morning. A few have already
  // been drawn down to shade the tender plants.
  for(const [u,end,cover]of small?[[1,4,.34],[8,11,.106]]:[[3,5,.203],[7,10,.64],[14,16,.537]]){
    const l=bay*u+.11,r=bay*end-.083
    for(let i=0;i<Math.floor(cover*d/.074);i++){
      const v=i*.074/d
      const point=(x:number)=>p(x,b+.127-(b-a)*v,-d*(1-v))
      rod(body.wood,i%4===0?0xc39765:0xc9ae79,point(l),point(r),.038,5)
    }
    const endY=b+.15-(b-a)*cover,n=-d*(1-cover)
    rod(body.wood,timber,p(l-.093,endY,n),p(r+.103,endY,n),.071)
    for(const s of sides){
      const x=s>0?r-.227:l+.231
      rod(trim.wood,hinge,p(x,b+.154,-d),p(x,a+.067,.148),.015,4)
    }
  }
}

export function glasshouses(work:YardWork){
  houses(work,cuttings)
  houses(work,stove)
}
