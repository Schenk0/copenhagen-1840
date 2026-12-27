import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame,type P,type V} from '../geometry'
import coast from '../langelinie/KMS3481.jpg'
import {sides} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import morning from '../strandvej/KMS844.jpg'
import {texture} from '../surfaces'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,ceil,floor,point,pos} from './site'
import {lamp} from './salon-plan'

export const mahogany=0x5e3325,cherry=0x8c4c30,brass=0xc69655,bronze=0x8f6633
const {cos,sin,PI}=Math,tau=PI*2

export function picture({body,trim}:YardWork,f:Frame,h:number,width:number,view:'coast'|'morning'){
  const a=width*.5,b=a*(view==='coast'?1058/1600:442/672)
  const p=(u:number,v:number,n:number)=>f.pos(u,floor+h+v,n)
  const canvas=new Batch()
  canvas.quad(0xfff5e1,p(a,-b,.081),p(a,b,.081),p(-a,b,.081),p(-a,-b,.081))
  canvas.mesh(body.group,new MeshStandardMaterial({map:texture(view==='coast'?coast:morning,true),
    vertexColors:true,side:DoubleSide,roughness:.569}),false)
  body.wood.box(0x392215,f,0,floor+h,.058,width+.204,b*2+.203,.043)
  // Recessed canvas, dark slip and two gilded steps, seen edge-on
  // as the player comes around the table.
  const profile=[[0,.08,0x563925],[.013,.111,brass],[.026,.108,0xe7bd7d],[.04,.086,bronze],
    [.082,.126,brass],[.098,.124,0xe3b56a],[.116,.072,0x604126]]
  for(let i=1;i<profile.length;i++){
    const [u,n]=profile[i-1],[v,m,c]=profile[i]
    for(const s of sides){
      trim.iron.quad(c,p(s*(a+u),b+u,n),p(s*(a+v),b+v,m),p(s*(a+v),-b-v,m),p(s*(a+u),-b-u,n))
      trim.iron.quad(c,p(a+u,s*(b+u),n),p(a+v,s*(b+v),m),p(-a-v,s*(b+v),m),p(-a-u,s*(b+u),n))
    }
  }
  for(const s of sides){
    rod(trim.iron,bronze,p(s*a*.884,b+.111,.073),p(0,b+.443,.018),.005,4)
    rod(trim.iron,brass,p(s*(a+.037),b+.028,.098),p(s*(a+.037),-b-.032,.098),.007)
  }
  rod(trim.iron,bronze,p(0,b+.443,.008),p(0,b+.443,.047),.022,8)
}

export function carpet({body,trim}:YardWork){
  const dye=paint(768,704,g=>{
    const wine='#842f25',dust='#b16a3a',straw='#ddac67',ink='#344250',flax='#e0cba3',moss='#68705a'
    const diamond=(x:number,y:number,r:number,c:string)=>{
      g.fillStyle=c
      g.beginPath()
      for(let i=0;i<32;i++){
        const a=tau*i/32,b=r*(i%2?.798:1)
        g.lineTo(x+b*cos(a),y+b*sin(a))
      }
      g.closePath()
      g.fill()
    }
    const flower=(x:number,y:number,r:number)=>{
      diamond(x,y,r,straw)
      diamond(x,y,r*.79,ink)
      for(let j=0;j<6;j++){
        const a=j*PI/3
        diamond(x+r*.455*cos(a),y+r*.455*sin(a),r*.209,j%2?dust:flax)
      }
      diamond(x,y,r*.208,wine)
    }
    for(const [b,c] of [[0,ink],[6,dust],[12,flax],[16,ink],[21,wine],[26,ink],[64,flax],[67,ink],[76,dust],[83,wine]] as const){
      g.fillStyle=c
      g.fillRect(b,b,768-b*2,704-b*2)
    }
    for(let i=0;i<22;i++)for(const y of [44,660])flower(46+i*32.19,y,18)
    for(let i=0;i<18;i++)for(const x of [44,724])flower(x,77+i*32.34,18)
    for(let i=0;i<9;i++)for(let j=0;j<9;j++){
      const x=109+i*68,y=109+j*60
      diamond(x,y,25,moss)
      diamond(x,y,19,wine)
      diamond(x,y,13,dust)
      diamond(x,y,8,(i+j)%2?ink:flax)
    }
    for(const x of [188,384,580])flower(x,352,x===384?104:76)
    for(let j=0;j<704;j+=2){
      g.fillStyle='rgba(40,18,8,.135)'
      g.fillRect(0,j,768,1)
    }
  },19)
  const cloth=new Batch()
  const p=(x:number,d:number)=>pos(8.151+x,floor+.012,2.911+d)
  cloth.quad(0xf6e6ca,p(-1.743,-1.568),p(-1.743,1.568),p(1.743,1.568),p(1.743,-1.568))
  cloth.mesh(body.group,new MeshStandardMaterial({map:dye,roughness:.968,vertexColors:true,side:DoubleSide}),false)
  for(const s of sides)for(let i=0;i<92;i++){
    const d=1.382+i*.0336,x=8.151+s*1.739
    trim.wood.quad(0xc3ac87,pos(x,floor+.011,d),pos(x+s*.053,floor+.006,d+.005),
      pos(x+s*(.05+.014*cos(i)),floor+.006,d+.022),pos(x,floor+.011,d+.024))
  }
}

export function chandelier({body,trim}:YardWork){
  const {x,d}=lamp,gold=body.iron,pendants=new Batch()
  const profile:P[]=[[2.844,.005],[2.929,.114],[2.988,.125],[3.046,.072],[3.192,.048],
    [3.236,.115],[3.288,.114],[3.315,.047],[3.713,.021],[3.761,.085],[3.789,.073]]
  turnings(gold,brass,axis,x,-d,profile.map(([v,r])=>[floor+v,r]),16)
  const pt=point(x,d)
  gold.post(brass,pt,floor+3.717,ceil,.012,.012)
  gold.post(bronze,pt,ceil-.123,ceil,.064,.175,16)
  function crystal([u,h,z]:V,r:number,drop:number){
    const p=(i:number,b:number,q:number):V=>[u+q*r*cos(i*tau/6),h-b*drop,z+q*r*sin(i*tau/6)]
    for(let i=0;i<6;i++){
      const c=[0xc9d2c8,0xaabdc1,0xf1dfbb][i%3]
      pendants.tri(c,p(i,0,0),p(i,.383,1),p(i+1,.383,1))
      pendants.tri(c,p(i,.383,1),p(i,1,0),p(i+1,.383,1))
    }
  }
  crystal(pos(x,floor+2.903,d),.072,.228)
  for(let i=0;i<8;i++){
    const a=PI*i/4+.14
    const p=(r:number,h:number,b=a)=>pos(x+r*cos(b),floor+h,d+r*sin(b))
    const branch=(t:number)=>p(.079+.432*t,3.012+.254*t-.156*sin(PI*t))
    for(let j=0;j<9;j++)rod(gold,brass,branch(j/9),branch((j+1)/9),.012,6)
    const v=point(x+.511*cos(a),d+.511*sin(a))
    gold.post(brass,v,floor+3.238,floor+3.264,.038,.089,12)
    gold.post(0xe4c077,v,floor+3.264,floor+3.35,.034,.029)
    const end=floor+3.522+.041*cos(i*7)
    body.wood.post(0xefe0b3,v,floor+3.337,end,.02,.018)
    trim.iron.post(0x55452d,v,end,end+.016,.003)
    // Each string falls in a catenary-like arc, with a longer cut
    // pendant below the lowest bead.
    const string=(t:number)=>p(.503,3.247-.242*t*(1-t)*4,a+t*PI/4)
    for(let j=0;j<8;j++){
      const start=string(j/8)
      rod(trim.iron,bronze,start,string((j+1)/8),.0025,4)
      crystal(start,.014,j===4?.134:.041)
    }
    for(let j=1;j<=6;j++){
      const t=j/6
      crystal(p(.089+.388*t,3.759-.503*t-.103*sin(PI*t)),.016,.046)
    }
    rod(trim.iron,brass,p(.089,3.759),p(.283,3.404),.004,4)
    rod(trim.iron,brass,p(.283,3.404),p(.477,3.256),.004,4)
  }
  pendants.mesh(trim.group,new MeshStandardMaterial({metalness:.266,roughness:.149,vertexColors:true,side:DoubleSide}),false)
}
