import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,along,random,type Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,bath,floor,point,pos} from './plan'

export const tallow=new MeshStandardMaterial({roughness:.367,vertexColors:true,side:DoubleSide})
export const cream=0xffe6af,ivory=0xffefd2,honey=0xe9bb75
const oak=0x875333,walnut=0x553826,iron=0x413b35,lead=0x928975,copper=0xc47a4d,brass=0xc59553

// A skin of fat builds up most at the heel of the candle. Keep the
// little collar of wick above it clear of the surface at the bottom of a dip.
export function taper(b:Batch,c:number,f:Frame,x:number,y:number,n:number,h:number,r:number,k=6){
  const u=y-h
  turnings(b,c,f,x,n,[[u,0],[u+.009,r],[y-.061,r*.747],[y-.049,r*.49],[y-.046,0]],k)
  rod(b,0xe2cca0,f.pos(x,y-.05,n),f.pos(x,y+.006,n),.0028,4)
}

function tub({body,trim}:YardWork,wax:Batch){
  const {x,d,r,h}=bath,p=point(x,d)
  const y=floor+h
  // A deep, lined dipping vessel in a low wooden stand. The copper rim
  // turns back over itself. The liquid surface is below the lip.
  turnings(body.iron,copper,axis,x,-d,[
    [floor+.233,.286],[floor+.332,.327],[y-.077,r-.02],[y-.032,r-.004],
    [y-.026,r+.007],[y-.012,r+.009],[y-.006,r-.004],[y-.016,r-.016],[y-.064,r-.029]
  ],24)
  turnings(trim.iron,brass,axis,x,-d,[[y-.048,r-.007],[y-.041,r+.002],[y-.037,r-.005]],24)
  wax.post(0xdeab55,p,y-.065,y-.045,r-.022,r-.019,28)
  body.iron.post(iron,p,floor+.215,floor+.296,.29,.315,18)
  for(const z of [.33,.517]){
    const radius=z===.33?.348:.377
    turnings(body.iron,iron,axis,x,-d,[[floor+z,radius-.028],[floor+z+.007,radius],
      [floor+z+.047,radius],[floor+z+.051,radius-.027]],20)
  }
  for(const s of sides){
    const u=x+s*.265
    body.wood.box(walnut,axis,u,floor+.101,-d,.082,.084,.815)
    for(const v of sides){
      const a=pos(x+s*.311,floor,d+v*.31)
      const b=pos(x+s*.263,floor+.391,d+v*.239)
      beam(body.wood,oak,a,b,.082,.088,.007)
      rod(trim.iron,iron,pos(u,floor+.114,d+v*.248),pos(u+.062*s,floor+.114,d+v*.248),.014)
    }
    const a=pos(x+s*.389,y-.119,d-.072),b=pos(x+s*.464,y-.071,d-.072)
    const c=pos(x+s*.464,y-.071,d+.072),end=pos(x+s*.389,y-.119,d+.072)
    for(const [l,q] of [[a,b],[b,c],[c,end]])rod(trim.iron,brass,l,q,.014,7)
    body.wood.box(oak,axis,x,floor+.187,-d+s*.128,.649,.092,.146)
  }
}

function counter({body,trim}:YardWork,wax:Batch){
  const f=along(point(3.873,1.148),point(1.624,1.148))
  const y=floor+.787
  body.wood.box(0x465854,f,1.124,y-.398,-.322,2.184,.761,.616)
  body.wood.box(0x90603a,f,1.12,y-.029,-.328,2.267,.066,.715)
  for(const i of [0,1,2]){
    const x=.429+i*.694
    raised(trim.wood,0x617169,f,x,y-.445,-.022,.663,.492,.031,.011)
    raised(trim.wood,0x344845,f,x,y-.146,-.023,.661,.153,.037,.012)
    trim.iron.box(brass,f,x,y-.139,.034,.107,.041,.039)
  }
  // The trade can be read through the two narrow street windows.
  for(const [i,x] of [2.099,3.456].entries()){
    const top=y+1.071
    for(const s of sides){
      body.wood.box(oak,axis,x+.453*s,y+.534,-.389,.034,1.072,.048)
    }
    rod(body.wood,walnut,pos(x-.447,top,.389),pos(x+.447,top,.389),.018,8)
    for(let k=0;k<11;k++){
      const u=x+(k-5)*.069,h=.423+.117*(1-Math.abs(k-5)*.2)
      taper(wax,i?cream:ivory,axis,u,top,-.391,h,.021)
    }
    for(const a of [-.274,.261]){
      const p=point(x+a,.65)
      wax.post(i?ivory:honey,p,y,y+.326,.071,.064,11)
      for(const v of [.059,.247])trim.wood.post(0x9d7042,p,y+v,y+v+.011,.074,.074,11)
      for(let j=0;j<7;j++){
        const u=x+a+.048*Math.cos(6.283*j/7),z=.65+.048*Math.sin(6.283*j/7)
        wax.post(i?ivory:cream,point(u,z),y,y+.339+.022*Math.sin(j),.022,.021,6)
      }
    }
  }
}

function cooling({body,trim}:YardWork,wax:Batch){
  const roll=random(2961),l=2.707,r=3.381
  for(const x of [l,r]){
    for(const d of [1.328,2.961,4.578]){
      beam(body.wood,oak,pos(x,floor,d),pos(x,floor+2.146,d),.071,.078,.006,axis)
    }
    for(const h of [.172,.839,1.462,2.093]){
      beam(body.wood,walnut,pos(x,floor+h,1.267),pos(x,floor+h,4.632),.071,.065,.006)
    }
  }
  for(const d of [1.328,4.578])for(const h of [.163,2.115])body.wood.box(oak,axis,(l+r)*.5,floor+h,-d,.719,.068,.071)
  for(let row=0;row<3;row++){
    const y=floor+[.888,1.509,2.141][row]
    for(let j=0;j<12;j++){
      if((j+row*4)%7===0||row===0&&j<5)continue
      const d=1.469+j*.264+roll()*.074
      rod(trim.wood,0xa06b3d,pos(l-.062,y,d),pos(r+.044,y,d),.014,6)
      const h=.294+roll()*.134,c=[cream,ivory,0xf0cd91][(j+row)%3]
      for(let k=0;k<7;k++){
        taper(wax,c,axis,l+.109+.074*k,y,-d,h+roll()*.024,.011+.005*roll(),5)
      }
    }
  }
  body.wood.box(oak,axis,3.049,floor+.178,-2.941,.719,.057,3.322)
}

function benches({body,trim}:YardWork,wax:Batch){
  const y=floor+.817
  for(const [x,d,w,t] of [[2.478,9.801,1.814,.602],[3.214,7.277,.485,2.537],[.384,3.258,.333,1.73]]){
    body.wood.box(oak,axis,x,y-.039,-d,w,.078,t)
    body.wood.box(walnut,axis,x,y-.119,-d,w-.104,.102,t-.049)
    body.wood.box(oak,axis,x,floor+.145,-d,w-.088,.042,t-.037)
    for(const s of sides)for(const v of sides){
      body.wood.box(walnut,axis,x+s*(w*.5-.089),floor+.379,-d+v*(t*.5-.067),.069,.758,.077)
    }
  }
  // Groups of hollow, tapering metal moulds sit mouth upwards, ready
  // for cotton to be drawn through their tips and held across a peg.
  for(const [x,d] of [[.389,3.72],[.392,3.006],[3.209,6.413],[2.074,9.821]]){
    for(const v of sides){
      body.wood.box(oak,axis,x,y+.242,-d+.201*v,.204,.486,.023)
      body.wood.box(walnut,axis,x,y+.041,-d+.164*v,.291,.082,.047)
    }
    for(const h of [.091,.413])trim.wood.box(0x986837,axis,x,y+h,-d,.232,.057,.408)
    for(const s of sides){
      const u=x+s*.051
      for(let i=0;i<5;i++){
        const z=d+(i-2)*.077
        turnings(trim.iron,lead,axis,u,-z,[[y+.048,.006],[y+.073,.019],[y+.458,.024],[y+.467,.032],[y+.471,.029],[y+.451,.019]],8)
        trim.iron.post(0x39352f,point(u,z),y+.448,y+.451,.023,.023,7)
      }
      rod(trim.wood,0x9b6b46,pos(u,y+.483,d-.232),pos(u,y+.483,d+.232),.007,5)
    }
  }
  for(const [x,d] of [[2.857,9.806],[3.234,8.096],[.399,2.589]]){
    body.wood.box(0x835533,axis,x,y+.015,-d,.293,.03,.533)
    for(const s of sides){
      trim.wood.box(walnut,axis,x+s*.144,y+.067,-d,.018,.112,.54)
      trim.wood.box(oak,axis,x,y+.064,-d+s*.264,.278,.106,.017)
    }
    for(let i=0;i<12;i++){
      const u=x+(i%6-2.5)*.041,v=y+.051+(i>5?.036:0)
      rod(wax,i%3?cream:ivory,pos(u,v,d-.206),pos(u,v,d+.223-.029*Math.cos(i)),.019,7)
    }
  }
}

export function furnish(work:YardWork){
  const wax=new Batch()
  tub(work,wax)
  counter(work,wax)
  cooling(work,wax)
  benches(work,wax)
  wax.mesh(work.trim.group,tallow)
}
