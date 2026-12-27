import {DoubleSide,MeshStandardMaterial} from 'three'
import {resident} from '../crowd'
import {Batch,frame,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {axis,bowl,counter,floor,point} from './plan'
import {stock} from './stock'

const {n,y}=counter
const gold=0xe7b45b,brass=0xc08b43,aged=0x875426,ebony=0x39211a
const porcelain=0xf5ebcf,cream=0xe1c38f
const f=axis

function mortar(work:Work,metal:Batch){
  const {x,d}=bowl
  const p=f.point(x,-d)
  const clay=work.get('honed')
  const profile:P[]=[
    [0,.082],[.008,.088],[.019,.083],[.028,.069],[.044,.065],
    [.058,.078],[.079,.093],[.12,.107],[.148,.109],[.158,.119],
    [.171,.119],[.178,.113],[.178,.101],[.165,.098],[.107,.084],
    [.081,.074],[.062,.056],[.055,0]
  ]
  turnings(clay,porcelain,f,x,-d,profile.map(([h,r])=>[y+h,r]),26)
  turnings(metal,brass,f,x,-d,[[y+.028,.07],[y+.033,.072],[y+.039,.067],[y+.045,.067]],22)
  clay.post(0xb39452,p,y+.067,y+.072,.063,.071,20)
  for(const s of sides){
    const u=x+s*.112
    sphere(clay,porcelain,f,u,y+.149,-d,.022,10,.014)
  }
}

function balance(work:Work,m:Batch){
  const x=5.644,z=n+.041
  const clay=work.get('chips')
  const p=(u:number,h:number,v=0)=>f.pos(x+u,y+h,z+v)
  // Turned brass column, overhanging arm, knife-edge and index.
  raised(work.wood,ebony,f,x,y+.019,z-.19,.271,.038,.314,.008)
  const post:P[]=[
    [.035,.093],[.048,.088],[.067,.053],[.073,.053],[.079,.039],
    [.106,.033],[.13,.052],[.144,.05],[.167,.025],[.208,.02],
    [.243,.025],[.253,.017],[.637,.014],[.648,.028],[.675,.029],
    [.692,.015],[.713,.013],[.727,.021],[.749,0]
  ]
  turnings(m,gold,f,x,z-.083,post.map(([h,r])=>[y+h,r]),16)
  rod(m,brass,p(0,.667,-.086),p(0,.667,.107),.018,10)
  rod(m,brass,p(0,.532,-.087),p(0,.661,.061),.009,8)
  const pin=.092
  sphere(m,gold,f,x,y+.671,z+pin,.027,10)
  for(const s of sides){
    rod(m,brass,p(s*.01,.667,pin),p(s*.037,.591,pin),.008)
    rod(m,gold,p(s*.037,.591,pin),p(s*.022,.517,pin),.007)
  }
  rod(m,aged,p(-.038,.517,pin),p(.038,.517,pin),.009)
  rod(m,aged,p(0,.507,pin),p(.003,.655,pin),.005)
  sphere(m,gold,f,x,y+.517,z+pin,.024,10)

  // Each pan hangs on three individual cords. A very small tip
  // of the beam produces the same difference in the two pan heights.
  for(const s of sides){
    const u=s*.271,v=.511+s*.014,h=v-.367
    for(const k of sides){
      rod(m,gold,p(0,.517+k*.019,pin),p(u,v,pin),.006,8)
    }
    sphere(m,brass,f,x+u,y+v,z+pin,.013,8)
    const pan:P[]=[[-.032,0],[-.029,.041],[-.017,.082],[0,.106],[.005,.106],[.005,.1],[-.012,.079],[-.023,.041],[-.025,0]]
    turnings(m,gold,f,x+u,z+pin,pan.map(([dy,r])=>[y+h+dy,r]),22)
    for(let i=0;i<3;i++){
      const angle=Math.PI*2*i/3+.26
      const end=p(u+Math.cos(angle)*.101,h+.005,pin+Math.sin(angle)*.101)
      rod(clay,0x825c3b,p(u,v,pin),end,.0023,4)
    }
  }

  // A set of decreasing weights in a fitted tray.
  work.wood.box(ebony,f,x,y+.019,z+.277,.311,.038,.11)
  for(let i=0;i<6;i++){
    const u=x-.111+i*.063-.0033*i*i,r=.03-i*.00327
    const at=f.point(u,z+.277),t=y+.04+r
    m.post(brass,at,y+.035,t,r,r,10)
    m.post(gold,at,t,t+.011,r*.39,r*.39,8)
    m.post(gold,at,t+.011,t+.019,r*.635,r*.647,10)
  }
}

function paper(work:Work){
  const goods=work.get('chips')
  const x=4.206
  const board=frame(f.point(x,n+.148),f.dx,f.dz)
  for(let i=0;i<5;i++){
    goods.box(i%2?0xf9edce:cream,board,.008*Math.sin(i),y+.002+i*.002,0,.341,.002,.212)
  }
  // Fold a small sheet into a trough between the scale and the mortar.
  const tray=frame(f.point(6.281,n+.063),f.dx,f.dz)
  const edge=(u:number,v:number)=>tray.pos(u,y+.002+Math.abs(v)*.213,v-.253*u)
  for(const s of sides){
    goods.quad(0xf4deaf,edge(-.118,0),edge(-.118,s*.083),edge(.118,s*.083),edge(.118,0))
  }
}

function staff(){
  const put=dress(f)
  put('ledger',4.779,y,n-.038,-.049,1.02)
  put('inkstand',4.373,y,n-.129,Math.PI)
  put('quill',4.375,y+.087,n-.126,2.781,.943,0,-.394)
  put('books',8.414,y,n-.02,-.114)
  put('stool',8.087,floor,-7.161,-.377)
  // The worker faces the street. Their local +X points along the
  // negative shop axis, so the bowl sits under the right hand.
  const at=point(bowl.x+bowl.offset,bowl.d+bowl.reach)
  resident(at,Math.atan2(f.dz,-f.dx),23,'grind',floor)
  const waiting=point(4.777,4.817)
  resident(waiting,Math.atan2(at[0]-waiting[0],at[1]-waiting[1]),7,'watch',floor)
}

export function inside(work:Work){
  stock(work.group)
  const metal=new Batch()
  mortar(work,metal)
  balance(work,metal)
  metal.mesh(work.group,new MeshStandardMaterial({
    metalness:.593,roughness:.316,side:DoubleSide,vertexColors:true
  }))
  paper(work)
  staff()
}
