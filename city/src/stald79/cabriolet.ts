import {wheel} from '../exercits/coach'
import {MarketCloth} from '../marketCloth'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {court} from '../ridebane/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {chaise as f,contact,hood} from './kit'

const lacquer=0x28414a,oxblood=0x873327,leather=0x352621,brass=0xc38d49,iron=0x312c29
const {cos,sin,PI}=Math

// A raised leather head with its side irons locked. The fan-shaped
// cheeks are sewn to the curved edges of the Blender cut.
function head({body,trim}:YardWork){
  const {rows,cols,point}=hood
  const cloth=new MarketCloth()
  cloth.patch(cols,rows,1.332,{field:leather,trim:0x9c6d47,braid:4},(u,v)=>({
    p:point(f,Math.round(u*cols),Math.round(v*rows)),
    grain:[1.332*u,1.975*v],slack:0,hem:1.975*Math.min(v,1-v)
  }))
  cloth.mesh(trim.group)
  for(const s of sides){
    const hinge=f.pos(.052,1.46,.666*s)
    const edge=(j:number)=>point(f,s<0?0:cols,j)
    for(let i=0;i<rows;i++){
      body.wood.tri(i%6===0?0x44332e:leather,hinge,edge(i),edge(i+1))
      rod(trim.iron,0x6f4930,edge(i),edge(i+1),.019,5)
    }
    for(let j=0;j<=rows;j+=6)rod(trim.iron,j===rows?brass:iron,hinge,edge(j),.02,6)
    const pin=(x:number,y:number)=>f.pos(x,y,.693*s)
    rod(trim.iron,brass,pin(-.607,1.88),pin(-.065,1.811),.017)
    rod(trim.iron,brass,pin(-.065,1.811),pin(.246,1.907),.017)
    for(const [x,y] of [[.052,1.46],[-.065,1.811],[-.607,1.88],[.246,1.907]])
      rod(trim.iron,brass,f.pos(x,y,.65*s),f.pos(x,y,.712*s),.041,8)
  }
  for(const j of [0,6,12,18,24])for(let i=0;i<cols;i+=3)
    rod(body.wood,leather,point(f,i,j),point(f,i+3,j),.021,5)
}

// A two-seat body over a single axle. The hind C springs carry the
// seat on leather braces. The shafts are resting on a low stand.
export function cabriolet(w:YardWork){
  const {body,trim}=w,p=f.pos
  head(w)
  const shell=[[-.706,1.456],[-.723,1.272],[-.632,1.086],[-.431,.939],[-.113,.864],
    [.329,.839],[.677,.852],[.973,.972],[1.098,1.241],[1.059,1.416]]
  for(let i=1;i<shell.length;i++){
    const [u,h]=shell[i-1],[x,y]=shell[i]
    body.wood.quad(lacquer,p(u,h,-.633),p(x,y,-.633),p(x,y,.633),p(u,h,.633))
    for(const s of sides){
      const a=p(u,h,.633*s),b=p(x,y,.633*s)
      body.wood.tri(lacquer,a,b,p(.171,1.433,.633*s))
      rod(trim.iron,brass,a,b,.018,6)
    }
  }
  body.wood.box(oxblood,f,-.196,1.291,0,.842,.183,1.244)
  body.wood.box(0x612720,f,-.537,1.537,0,.191,.456,1.229)
  rod(body.iron,iron,p(0,.761,-.935),p(0,.761,.935),.052)
  for(const s of sides){
    const n=s*.873,at=(x:number,y:number)=>p(x,y,s*.603)
    wheel(w,f,0,.761,n,.756,oxblood,true)
    beam(body.wood,oxblood,at(-1.082,.892),at(1.37,.761),.108,.094)
    beam(body.wood,oxblood,at(1.37,.761),p(3.43,.646,s*.498),.079,.081)
    beam(trim.iron,brass,at(1.37,.804),p(3.43,.687,s*.498),.024,.008,.003)
    beam(body.wood,leather,at(.047,1.434),at(1.079,1.412),.074,.048)
    rod(trim.iron,brass,at(-.719,1.452),at(1.081,1.421),.023)
    beam(body.iron,iron,at(.607,.824),at(.831,1.289),.069,.048)
    rod(trim.iron,brass,at(.829,1.275),p(.819,1.277,s*.674),.044)
    const spring=(a:number)=>at(-.801-.221*sin(a),.889+.348*(1-cos(a)))
    for(let j=0;j<12;j++)
      beam(body.iron,iron,spring(j*PI/12),spring((j+1)*PI/12),.068,.044,.006)
    beam(body.wood,leather,spring(PI),at(-.461,1.063),.071,.043)
    beam(body.wood,oxblood,p(2.731,0,s*.581),p(2.731,.603,s*.386),.086,.092)
  }
  body.wood.box(oxblood,f,2.731,.589,0,.125,.085,1.284)
  body.wood.box(iron,f,-1.05,.859,0,.363,.061,1.269)
  for(const side of sides)rod(trim.iron,brass,p(-1.158,.862,side*.558),p(-1.083,1.47,side*.566),.021)
  rod(trim.iron,brass,p(-1.083,1.47,-.566),p(-1.083,1.47,.566),.027)
  contact(trim,shifted(f,.086,0),0,3.682,2.679)
  prop(court(f,-1.201,1.144,-1.011,1.011))
  prop(court(f,1.131,3.448,-.609,.609))
}
