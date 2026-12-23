import {type Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {Figure,Studio} from '../latin/studio'
import {porphyry,vase} from './ornament'
import {saint} from './putti'
import {axis,base,choirFloor,inner,nave,screen,side} from './site'

const bronze=0x9e7139,walnut=0x62402c,oak=0x895738,cushion=0x672622

export function balusters(w:Chapel,f:Frame,a:number,b:number,low:number,height:number,count:number,metal:boolean){
  const r=height/.945
  const body=metal?w.body.iron:w.body.wood,trim=metal?w.trim.iron:w.trim.wood
  const c=metal?brass:oak
  for(let i=0;i<count;i++){
    const u=a+(b-a)*(i+.5)/count
    turnings(body,c,f,u,0,[[low,.072*r],[low+.086*r,.079*r],[low+.124*r,.048*r],
      [low+.199*r,.043*r],[low+.322*r,.077*r],[low+.433*r,.059*r],[low+.496*r,.041*r],
      [low+.568*r,.04*r],[low+.756*r,.028*r],[low+.814*r,.044*r],[low+.852*r,.071*r],[low+height,.072*r]],7)
    for(const y of [.139,.537,.822])trim.post(metal?gilt:walnut,f.point(u,0),low+r*y,low+r*(y+.032),.063*r,.062*r,7)
  }
}

function partition(w:Chapel){
  const {body,trim}=w
  const f=side(screen,0,0,1)
  const slab=choirFloor+.246,height=slab+.945
  const angels=new Studio()
  for(const s of sides){
    const a=1.169,b=4.467
    for(const [x,u,m] of [[.046,a-.113,5],[a+.09,b-.063,10]]){
      const leaf=m===5
      const g=leaf?side(screen+1.161,s*1.164,-s,0):f
      const center=s*(x+u)*.5
      body.wood.box(walnut,g,center,choirFloor+.101,0,u-x,.241,.179)
      trim.wood.box(oak,g,center,slab-.061,0,u-x+.036,.132,.229)
      body.wood.box(walnut,g,center,height+.038,0,u-x+.067,.114,.211)
      trim.iron.box(brass,g,center,height+.073,.081,u-x+.059,.024,.094)
      trim.wood.box(oak,g,center,height+.103,0,u-x+.084,.052,.247)
      balusters(w,g,x*s,u*s,slab,.945,m,true)
      if(leaf){
        trim.iron.box(bronze,g,s*.083,height+.043,.12,.143,.133,.067)
        body.wood.box(walnut,g,s*.038,(height+choirFloor)*.5,0,.081,height-choirFloor+.03,.167)
      }
    }
    for(const v of [a,2.833,b]){
      const x=v*s
      body.wood.box(walnut,f,x,(height+choirFloor)*.5,0,.143,height-choirFloor+.03,.167)
      trim.wood.box(oak,f,x,height+.172,0,.257,.107,.253)
      trim.iron.box(brass,f,x,height+.211,0,.211,.024,.216)
      if(v===2.833)vase(w,f,x,height+.207,0,.753,porphyry,true)
      else{
        const m=new Figure(angels,f,height+.193,.991,x,.006,s*(v===a?-.761:.273))
        saint(m,s*(v===a?1:-1))
        if(v===a)for(const d of sides){
          m.bar(cream,[.101*d,.713,-.041],[.305*d,.986,-.131],.079,.012)
          m.bar(cream,[.096*d,.583,-.079],[.271*d,.867,-.184],.083,.022)
        }
      }
    }
  }
  angels.finish(w.trim,'Helliggeistes · korgitter',0xe8c99e)
}

function confessionals(w:Chapel){
  const {body,trim}=w
  for(const s of sides){
    const f=side(46.256,s*3.411,0,1),p=f.pos
    const width=1.862,high=3.724
    body.wood.box(walnut,f,0,choirFloor+high*.5,-.724,width,high,1.635)
    const cloth=body.get('whitewash')
    const curtain=(i:number,j:number)=>{
      const t=i/36,drop=j/9
      const u=t-.5,q=(1-4*u*u)
      const ripple=Math.cos(i*.974)*.513+.307*Math.cos(i*.723)
      const x=u*(width-.118),y=choirFloor+high*(1-drop)-.14+.069*ripple-.18*q
      const c=.161+.123*ripple+.097*Math.sin(16*(drop-q*.063))*Math.max(1-2*drop,0)
      return p(x-s*.013*Math.sin(drop*1.41),y,c)
    }
    for(let i=0;i<36;i++)for(let j=0;j<9;j++){
      cloth.quad(0x653329,curtain(i,j),curtain(i,j+1),curtain(i+1,j+1),curtain(i+1,j))
      if(j===1||j===8)rod(trim.iron,bronze,curtain(i,j),curtain(i+1,j),.021,5)
    }
    for(const d of sides){
      trim.wood.box(oak,f,d*.896,choirFloor+high*.5,.135,.102,high,.186)
      sphere(trim.iron,brass,f,d*.877,choirFloor+high+.099,.127,.067,7)
      for(let j=0;j<3;j++)raised(trim.wood,porphyry,f,d*.731,choirFloor+.58+1.084*j,.136,.236,.973,.064,.017)
    }
    body.wood.box(walnut,f,0,choirFloor+high-.041,-.541,width+.136,.132,1.966)
    trim.wood.box(oak,f,0,choirFloor+high-.159,.337,width+.059,.119,.157)
    trim.iron.box(brass,f,0,choirFloor+high-.201,.402,width+.026,.056,.073)
  }
}

function communion(w:Chapel){
  const {body,trim}=w
  const foot=choirFloor,top=foot+.936,center=46.922
  const angle=(j:number)=>(j/21-.5)*Math.PI
  const place=(a:number,h:number,r:number)=>axis.pos(center-r*Math.cos(a),h,r*Math.sin(a))
  for(let j=0;j<=21;j++){
    const a=angle(j),b=angle(j+1)
    rod(body.iron,bronze,place(a,foot,2.354),place(a,top,2.354),.019)
    if(j===21)continue
    for(const y of [foot+.187,top-.189])rod(trim.iron,brass,place(a,y,2.354),place(b,y,2.354),.019)
    rod(body.wood,oak,place(a,top,2.354),place(b,top,2.354),.059)
    rod(body.wood,walnut,place(a,foot+.094,2.493),place(b,foot+.094,2.493),.116)
    rod(trim.get('whitewash'),cushion,place(a,foot+.192,2.487),place(b,foot+.192,2.487),.152)
    const t=(a+b)*.5
    const f=side(center-2.354*Math.cos(t),2.354*Math.sin(t),Math.sin(t),Math.cos(t))
    outline(trim.iron,brass,f,0,foot+.471,0,.121,.208,.016,9)
  }
}

function choirPanels(w:Chapel){
  for(const s of sides){
    const f=side(nave+.094,s*4.477,-s,0)
    const height=1.268
    w.body.wood.box(walnut,f,-4.773*s,choirFloor+height*.5,-.019,9.797,height,.136)
    w.trim.wood.box(oak,f,-4.773*s,choirFloor+height,.052,9.761,.072,.237)
    for(let j=0;j<9;j++)raised(w.trim.wood,oak,f,-(j+.5)*1.066*s,choirFloor+height*.5,.069,.891,1.034,.061,.041)
  }
  const corner=side(nave-.717,-inner+.451,0,1)
  w.body.wood.box(walnut,corner,1.991,base+.541,0,4.027,1.152,.18)
  w.trim.wood.box(oak,corner,1.991,base+1.116,0,4.063,.079,.263)
}

export function choirFurniture(w:Chapel){
  partition(w)
  confessionals(w)
  communion(w)
  choirPanels(w)
}
