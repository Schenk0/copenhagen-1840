import {DoubleSide,MeshStandardMaterial} from 'three'
import {along,Batch,type Frame} from '../geometry'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {cellar,kohler,type Elevation} from './corners'
import {cream,gilt,type Houses,iron,sand} from './housework'
import {sides} from './masonry'

const {PI,cos,sin}=Math
const tau=2*PI
const solder=0x5d4935,bronze=0x955c2c

// An iron strip bent in the plane of the arm. Taper the return
// towards the cut end, as on the ironwork above the cellar.
function scroll(b:Batch,g:Frame,x:number,y:number,n:number,r:number,a:number,angle:number,d=.017){
  const count=Math.ceil(Math.abs(angle)*3)
  const p=(t:number)=>{
    const l=r*(1-.706*t)
    return g.pos(x+l*cos(a+t*angle),y+l*sin(a+t*angle),n)
  }
  for(let i=0;i<count;i++)rod(b,iron,p(i/count),p((i+1)/count),d*(1-.417*i/count),5)
}

// Four lobes of amber glass cut into a blue field, each individually
// leaded. The bar is fixed in the chamfer above the shop entrance.
function rosette(w:Houses){
  const {g,w:len}=kohler.faces[1]
  const x=len*.5,f=along(g.point(x,0),g.point(x,1))
  const b=w.goods.iron,m=w.metal,z=1.493,y=3.317,h=3.761
  raised(b,iron,g,x,h,.025,.191,.317,.082,.022)
  b.box(iron,f,1.036,h,0,2.053,.042,.042)
  b.box(iron,f,.418,h-.104,0,.801,.028,.034)
  b.box(iron,f,.792,h-.048,0,.032,.148,.037)
  scroll(b,f,2.052,h+.142,0,.142,-PI*.5,1.842*PI,.022)
  for(const s of sides){
    const u=z+s*.114
    outline(m,bronze,f,u,h-.038,0,.036,.068,.011,10)
    outline(b,iron,g,x,y+.318,u,.031,.061,.009,9)
    b.box(iron,f,u,y+.282,0,.041,.087,.042)
  }
  const panes=new Batch()
  const at=(a:number,r:number,n=0)=>f.pos(z+cos(a)*r,y+sin(a)*r,n)
  const radius=(a:number)=>.201-.074*cos(4*a)
  const colours=[0x527b81,0xd99042,0xf6d893,0x325574]
  for(let i=0;i<48;i++){
    const a=tau*i/48,e=a+tau/48
    const l=radius(a),r=radius(e)
    panes.tri(colours[3],f.pos(z,y,.011),at(a,.067),at(e,.067))
    panes.quad(colours[2],at(a,.066),at(e,.066),at(e,r*.758),at(a,l*.758))
    panes.quad(colours[1],at(a,l*.758),at(e,r*.758),at(e,r),at(a,l))
    panes.quad(colours[0],at(a,l),at(e,r),at(e,.292),at(a,.292))
    rod(m,solder,at(a,l),at(e,r),.008,4)
    if(i%12===0)rod(m,solder,at(a,.127),at(a,.292),.009,5)
    b.quad(iron,at(a,.3,-.038),at(e,.3,-.038),at(e,.3,.038),at(a,.3,.038))
  }
  const glass=new MeshStandardMaterial({
    vertexColors:true,transparent:true,opacity:.883,roughness:.232,metalness:.065,side:DoubleSide
  })
  glass.userData.outdoors=true
  panes.mesh(w.goods.group,glass,false)
  outline(m,solder,f,z,y,0,.068,.068,.011,16)
  for(const s of sides){
    outline(b,iron,f,z,y,s*.031,.291,.291,.02,36)
    outline(m,gilt,f,z,y,s*.017,.274,.274,.007,32)
    for(const k of sides){
      const u=z+s*.12,v=y+k*.12
      outline(m,bronze,f,u,v,0,.048,.048,.006,10)
      sphere(m,gilt,f,u,v,0,.018,7)
    }
    tongue(b,iron,f,z,y,0,[[s*.184,-.231],[s*.276,-.298],[s*.344,-.379]],.017)
    sphere(m,gilt,f,z+s*.348,y-.382,0,.032,7,.046)
  }
  for(let i=0;i<16;i++){
    const at=(j:number,t:number)=>{
      const u=j/8-1
      return f.pos(z+u*.205,y-.419+.181*u*u-t*(1-u*u),0)
    }
    m.quad(bronze,at(i,0),at(i+1,0),at(i+1,.066),at(i,.066))
    rod(b,iron,at(i,0),at(i+1,0),.014,5)
    rod(m,gilt,at(i,.065),at(i+1,.065),.012,5)
  }
}

function nameplates(w:Houses){
  const map=paint(512,320,g=>{
    g.fillStyle='#cec2a6'
    g.fillRect(0,0,512,320)
    g.lineWidth=4
    g.fillStyle=g.strokeStyle='#61513d'
    g.textBaseline='middle'
    g.textAlign='center'
    for(const y of [0,160])g.strokeRect(8,8+y,496,144)
    g.font='bold 69px Georgia, serif'
    g.fillText('Holmensgade',256,81,462)
    g.fillText('Viingaard-',256,209,452)
    g.fillText('stræde',256,273)
  },33)
  const b=new Batch()
  for(const e of [kohler.faces[0],kohler.faces[2]]){
    const x=e.i===0?e.w-.232:.224
    const p=(u:number,y:number)=>e.g.pos(x-u*.409,2.895+.182*y,.035)
    raised(w.goods.stone,sand,e.g,x,2.895,0,.443,.204,.031,.008)
    const v=e.i===0?0:.5
    b.tri(0xe4ddca,p(-.5,-.5),p(-.5,.5),p(.5,.5),[0,v],[0,v+.5],[1,v+.5])
    b.tri(0xe4ddca,p(-.5,-.5),p(.5,.5),p(.5,-.5),[0,v],[1,v+.5],[1,v])
  }
  b.mesh(w.goods.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.859}),false)
}

// Holm shows the middle three bays tied together by a pale frieze.
// Give the scroll a raised crest so the relief changes in low light.
function frieze(w:Houses,e:Elevation){
  const {g,w:len,count,step}=e
  const b=w.joinery.stone,x=len*.5,y=8.041,width=(count-2)*step-.457
  raised(b,sand,g,x,y,0,width+.087,.453,.053,.017)
  raised(b,0x9d7155,g,x,y,.048,width,.388,.013,.008)
  const size=width/Math.round(width/.41)
  for(let i=0;i<Math.round(width/size);i++){
    const u=x-width*.5+size*(i+.5)
    const p=g.pos(u,y,.091)
    for(let j=0;j<20;j++){
      const a=tau*j/20,z=a+tau/20
      const edge=(t:number,h:number)=>{
        const r=.103+.031*cos(t*6)
        return g.pos(u+r*cos(t),y+r*sin(t),h)
      }
      b.tri(cream,edge(a,.067),edge(z,.067),p)
      rod(b,cream,g.pos(u+.159*cos(a),y+.159*sin(a),.068),g.pos(u+.159*cos(z),y+.159*sin(z),.068),.012,4)
    }
    sphere(b,cream,g,u,y,.092,.032,6)
    for(const s of sides){
      const t=(a:number)=>g.pos(u+a*size*.5,y+s*(.155-.158*a*a),.07)
      for(let j=0;j<6;j++)rod(b,cream,t(j/6),t((j+1)/6),.013,5)
    }
  }
}

export function insignia(w:Houses){
  rosette(w)
  nameplates(w)
  frieze(w,cellar.faces[0])
}
