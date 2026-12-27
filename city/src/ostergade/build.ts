import * as T from 'three'
import page from '../../assets/papers/front.webp'
import {Batch,along,type Frame} from '../geometry'
import {legend,sides,Work} from '../mason'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {brass,oak} from '../nyhavn/lodging/joinery'
import {texture} from '../surfaces'
import {house} from './house'
import {papers} from './office'
import {green,iron} from './parcel'
import {axis,centre,desk,entry,floor,gate,pos,street} from './plan'
import {exchange} from './reading'

function plaque(w:Work,f:Frame,x:number,y:number,n:number,width:number,h:number,text:string){
  legend(w,f,x,y,n,width,h,[text])
  for(const s of sides){
    w.wood.box(oak,f,x+s*(width*.5-.132),y,n*.5,.118,h*.909,n)
    w.wood.box(0x39251a,f,x,y+s*(h*.5+.031),n-.043,width+.122,.066,.148)
    w.iron.box(brass,f,x,y+s*(h*.5+.024),n+.037,width+.083,.009,.018)
  }
}

// A gilt pen seen in profile turns the eye towards the low carriage arch.
function quill(w:Work){
  const u=4.802,y=3.867
  const p=along(street.point(u,0),street.point(u+.219,1)).pos
  raised(w.iron,iron,street,u,y-.281,.049,.156,.842,.091,.022)
  rod(w.iron,iron,p(.05,y,0),p(1.605,y,0),.032,8)
  rod(w.iron,iron,p(.082,y-.673,0),p(.634,y,0),.019,7)
  const curl=(i:number)=>{
    const a=3.07-i*.286,r=.279-i*.011
    return p(1.091+r*Math.cos(a),y-.279+r*Math.sin(a),0)
  }
  for(let i=0;i<22;i++)rod(w.iron,iron,curl(i),curl(i+1),.012,5)
  rod(w.iron,brass,p(1.573,y,0),p(1.67,y,0),.046,9)
  const stem=(t:number,s:number,n=0)=>p(.437+1.101*t+s*.711,2.214+1.072*t-s*.713+.103*Math.sin(t*3.1416),n)
  for(const t of [.264,.909]){
    const [x,z,r]=stem(t,0)
    rod(w.iron,brass,[x,y,r],[x,z,r],.013,7)
  }
  for(let i=0;i<24;i++){
    const a=i/24,b=a+1/24
    rod(w.wood,0xf4cb79,stem(a,0),stem(b,0),.018,6)
    if(i<5)continue
    for(const s of sides){
      const offset=(v:number)=>.193*s*Math.pow(Math.max(0,Math.sin((v-.191)*3.901)),.681)
      const l=i%6===0?.73:1
      const shade=i%3===0?0xc58531:s>0?0xd4a048:0xf6d88c
      w.wood.quad(shade,stem(a,0),stem(Math.min(1,a+.063),l*offset(a),.035),stem(Math.min(1,b+.058),offset(b),.036),stem(b,0))
    }
  }
}

function tariff(w:Work){
  const map=paint(384,480,g=>{
    g.fillStyle='#efe2b9'
    g.fillRect(0,0,384,480)
    g.lineWidth=2
    g.fillStyle=g.strokeStyle='#34251b'
    g.strokeRect(12,13,360,451)
    g.textAlign='center'
    g.font='bold 44px Georgia, serif'
    g.fillText('T a x t',192,69)
    g.font='23px Georgia, serif'
    g.fillText('for Avertissementerne',192,104)
    g.fillText('om Leie, Tjenester ledige,',192,144)
    g.fillText('bortkomne og fundne Sager',192,171)
    g.fillText('med almindelig Stiil eller Petit.',192,198)
    g.fillRect(49,214,287,2)
    g.font='bold 22px Georgia, serif'
    g.fillText('i Sølv.',192,249)
    g.font='24px Georgia, serif'
    const rows=[['1 — 2','8 Sk.'],['3','12 Sk.'],['4','1 Mk.'],['5','1 Mk.   4 Sk.'],['6 — 7','1 Mk.   8 Sk.']]
    for(const [i,[lines,cost]] of rows.entries()){
      g.textAlign='left'
      g.fillText(lines+' Linier',39,289+i*35)
      g.textAlign='right'
      g.fillText(cost,345,289+i*35)
    }
  },10)
  const x=6.746,d=3.976,y=floor+desk.h
  w.wood.box(oak,axis,x,y+.409,-d,.675,.813,.061)
  for(const s of sides){
    w.wood.box(green,axis,x+s*.319,y+.414,-d+.036,.049,.816,.027)
    w.wood.box(green,axis,x,y+.412+s*.392,-d+.037,.678,.041,.027)
    w.wood.box(oak,axis,x+s*.232,y+.016,-d+.035,.079,.031,.176)
  }
  const b=new Batch(),at=(s:number,t:number)=>pos(x-s*.304,y+.41+t*.379,d-.035)
  b.quad(0xffffff,at(-1,-1),at(-1,1),at(1,1),at(1,-1))
  b.mesh(w.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.833}),false)
}

function sheets(w:Work){
  const map=texture(page,true),b=new Batch()
  for(const [x,d,h,width,v] of papers){
    const p=(s:number,t:number)=>pos(x-s*width*.5,floor+desk.h+h+.006,d+t*v*.5)
    b.quad(0xffedcd,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
  }
  for(const [y,x,n] of [[1.608,5.064,.259],[1.592,12.188,.127]]){
    const f=x<7?street:axis
    w.wood.box(green,f,x,y,n-.076,.586,.808,.152)
    const p=(s:number,t:number)=>f.pos(x-s*.246,y+t*.352,n+.002)
    b.quad(0xffecc8,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
    for(const s of sides)for(const t of sides)
      rod(w.iron,brass,p(s*.911,t*.93),f.pos(x-s*.224,y+t*.326,n+.014),.012,7)
  }
  b.mesh(w.group,new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.895}),false)
  return map
}

export function buildOstergade(parent:T.Group){
  house(parent)
  const w=new Work()
  plaque(w,street,8.795,3.795,.193,5.202,.633,'ADRESSE-CONTOIRET')
  plaque(w,street,gate.x,3.406,.277,1.116,.37,'Nº  63')
  for(const s of sides)rod(w.iron,iron,street.pos(gate.x+s*.402,3.596,.219),street.pos(gate.x+s*.402,3.885,.129),.017,7)
  plaque(w,axis,entry.x,3.482,.173,2.904,.51,'ADRESSE-CONTOIRET')
  quill(w)
  tariff(w)
  const map=sheets(w)
  w.finish(parent,'Avisens Hoved',centre,53)
  return exchange(parent,map)
}
