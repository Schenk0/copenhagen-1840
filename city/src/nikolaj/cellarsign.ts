import {Color,InstancedMesh,Matrix4,MeshStandardMaterial,Quaternion,SphereGeometry,Vector3} from 'three'
import {along,type Batch,type Frame,type V,random} from '../geometry'
import {raised,rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {cellar,type Elevation} from './corners'
import {type Houses,gilt,iron} from './housework'
import {sides} from './masonry'

const {PI,cos,sin}=Math,tau=2*PI
const yellow=0xf1c576,patina=0x9a6f36,umber=0x795133

// The grapes, ringlets and carved limbs are round even when the
// viewer stands directly below the sign. Share a single turned form.
class Roundwork {
  private parts:{colour:number;matrix:Matrix4}[]=[]
  private up=new Vector3(0,1,0)

  bead(colour:number,p:V,r:number,h=r){
    this.parts.push({colour,matrix:new Matrix4().makeScale(r,h,r).setPosition(...p)})
  }

  limb(colour:number,p:V,q:V,r:number){
    const b=new Vector3(...q),a=new Vector3(...p),along=b.clone().sub(a)
    const length=along.length()*.5+.62*r
    const turn=new Quaternion().setFromUnitVectors(this.up,along.normalize())
    this.parts.push({colour,matrix:new Matrix4().compose(a.lerp(b,.5),turn,new Vector3(r,length,r))})
  }

  attach(w:Houses){
    const gilding=new MeshStandardMaterial({metalness:.488,roughness:.371})
    gilding.userData.outdoors=true
    const mesh=new InstancedMesh(new SphereGeometry(1,10,7),gilding,this.parts.length)
    this.parts.forEach(({colour,matrix},i)=>{
      mesh.setMatrixAt(i,matrix)
      mesh.setColorAt(i,new Color(colour))
    })
    mesh.castShadow=mesh.receiveShadow=true
    w.goods.group.add(mesh)
  }
}

// Pressed metal vine leaves. A tuck down the middle catches a different
// light from the lobes, even high up against a bright summer sky.
function leaf(b:Batch,g:Frame,x:number,h:number,n:number,s:number,a:number){
  const at=(u:number,t:number,d:number)=>{
    const y=h-s*(t*.14+u*.026)
    const v=s*(.098+t*.143+.027*d)
    return g.pos(x+v*cos(a)-u*s*.115*sin(a),y,n+v*sin(a)+u*s*.115*cos(a))
  }
  for(const k of sides){
    const l=at(0,.01,1),v=at(0,.663,1),p=at(0,1.341,0)
    const f=at(k*1.056,.13,0),m=at(k*.688,.406,0),t=at(k*.882,.857,-1)
    b.tri(gilt,l,v,f)
    b.tri(patina,v,f,m)
    b.tri(gilt,v,m,t)
    b.tri(0xc79540,v,t,p)
    rod(b,yellow,v,t,.006*s,4)
  }
  rod(b,yellow,at(0,0,1),at(0,.663,1),.008*s,4)
  rod(b,yellow,at(0,.663,1),at(0,1.341,0),.006*s,4)
}

function bunch(form:Roundwork,b:Batch,g:Frame,x:number,h:number,n:number,s:number,seed:number){
  const rand=random(seed)
  const tones=[0xd6a952,0xeeba60,0xc08637,0xf5c574,0xc79847]
  const tiers=[7,10,9,8,7,5,4,3,1]
  for(const [j,count] of tiers.entries()){
    const r=(count===1?0:count*.0141)*s
    const u=x+.032*s*sin(j*.589)
    const y=h-(.081+j*.069)*s
    for(let i=0;i<count;i++){
      const a=tau*i/count+j*.317+(rand()-.5)*.117
      const size=(.046+.013*rand())*s
      const colour=tones[Math.floor(tones.length*rand())]
      form.bead(colour,g.pos(u+r*cos(a),y+.024*s*rand(),n+r*sin(a)),size,size*1.078)
    }
  }
  rod(b,patina,g.pos(x,h-.433*s,n),g.pos(x,h+.033*s,n),.047*s)
  for(let i=0;i<6;i++)leaf(b,g,x,h-.025*s,n,s*(.75+rand()*.31),i*tau/6+.3)
}

function bracket(w:Houses,e:Elevation,x:number,y:number,n:number){
  const {g}=e,f=along(g.point(x,0),g.point(x,1)),b=w.goods.iron
  const p=(u:number,h:number)=>f.pos(u,y+h,0)
  raised(b,iron,g,x,y-.208,0,.128,.554,.061,.018)
  for(const d of [0,-.415])sphere(w.metal,patina,f,.077,y+d,0,.027,6)
  const at=(j:number)=>p(.084+(n-.084)*sin(j*PI*.5),.111*sin(j*PI)-.209*j*j)
  rod(b,iron,p(0,0),at(0),.022)
  for(let i=0;i<14;i++)rod(b,iron,at(i/14),at((i+1)/14),.022,5)
  const returnAt=(t:number)=>{
    const a=PI*t*1.48,r=.118-t*.084
    return p(n-.118+.01*t+cos(a)*r,-.208-r*sin(a))
  }
  for(let j=0;j<14;j++)rod(b,iron,returnAt(j/14),returnAt((j+1)/14),.016,5)
  outline(b,iron,g,x,y-.367,n-.043,.039,.079,.011,10)
  const brace=(t:number)=>p(.041+n*.621*sin(t*PI*.5),-.416+.455*t-.081*sin(t*PI))
  for(let j=0;j<10;j++)rod(b,iron,brace(j/10),brace((j+1)/10),.018,5)
  for(const s of sides)rod(b,iron,g.pos(x+s*.241,y+.237,.02),at(.487),.009,5)
}

// The little flying sign above the wine cellar. A pleated gilt tunic
// gathers at the belt and billows over bent knees. Each wing fans out
// in overlapping rows of chased feathers.
function angel(form:Roundwork,w:Houses,g:Frame,x:number,y:number,n:number){
  const b=w.metal
  const p=(u:number,h:number,d:number)=>g.pos(x+u,y+h,n+d)
  const knob=(u:number,h:number,d:number,r:number,c=gilt,l=r)=>form.bead(c,p(u,h,d),r,l)
  const cut=[
    [-.262,-.013,.105,.093],[-.256,-.013,.171,.144],[-.221,-.007,.172,.143],
    [-.113,.011,.158,.14],[-.032,.04,.109,.115],[.054,.043,.125,.129],
    [.132,.065,.154,.122],[.206,.093,.074,.081],
  ]
  const at=(j:number,a:number)=>{
    const [d,h,r,l]=cut[j]
    const taper=1+.053*cos(a*9-d*6)
    return p(r*taper*cos(a),h+l*taper*sin(a),d+.007*cos(a*6))
  }
  for(let j=1;j<cut.length;j++){
    for(let i=0;i<36;i++){
      const a=tau*i/36,e=tau*(i+1)/36
      b.quad(j===1?yellow:i%4===0?0xc79247:gilt,at(j-1,a),at(j-1,e),at(j,e),at(j,a))
    }
  }
  for(let i=0;i<36;i++)rod(b,patina,at(4,tau*i/36),at(4,tau*(i+1)/36),.016,5)
  knob(0,.119,.207,.076)
  knob(0,.152,.27,.11,yellow,.12)
  knob(0,.126,.369,.021,gilt,.027)
  knob(0,.09,.359,.016,patina,.006)
  knob(0,.183,.247,.118,patina,.108)
  for(let i=0;i<18;i++){
    const a=i/18*tau
    const h=.143+.086*sin(a)+.016*sin(7*a)
    knob(cos(a)*.098,h,.25+sin(a)*.098,.039,i%2?0xc68a42:0xae7938,.044)
  }
  for(const s of sides){
    knob(s*.036,.145,.372,.012,umber,.008)
    knob(s*.05,.118,.342,.027,yellow,.018)
    knob(s*.101,.123,.261,.021,gilt,.03)
    form.limb(gilt,p(s*.019,.158,.372),p(s*.066,.168,.358),.011)
    const knee=p(s*.118,s*.058-.031,-.283)
    const ankle=p(s*.144,.054+s*.096,-.414)
    form.limb(gilt,p(s*.076,0,-.185),knee,.071)
    form.limb(yellow,knee,ankle,.048)
    knob(s*.118,s*.058-.031,-.283,.048)
    knob(s*.144,.054+s*.096,-.414,.035)
    form.limb(gilt,ankle,p(s*.138,.012+s*.096,-.505),.031)
    const d=s>0?.491:.354,h=s>0?-.064:-.019,u=s*.193
    const shoulder=p(s*.125,.065,.128),elbow=p(s*.209,-.018,.258)
    knob(s*.125,.065,.128,.066)
    form.limb(gilt,shoulder,elbow,.053)
    knob(s*.209,-.018,.258,.047)
    form.limb(yellow,elbow,p(u,h,d),.043)
    knob(u,h,d,.044)
    knob(u-s*.035,h+.013,d,.017)
    bunch(form,b,g,x+u,y+h-.031,n+d,s>0?.492:.388,s+33)
    const wing=(t:number,k:number)=>{
      const u=.065+.183*t+.021*sin(t*PI)-k*.061*t
      return p(s*u,.103+.238*sin(t*PI*.823)-k*.168*t,.122-.376*t-k*.057)
    }
    form.limb(gilt,p(s*.066,.134,.09),wing(.31,.28),.061)
    for(let i=0;i<11;i++){
      const a=i/11,e=(i+1)/11
      b.quad(patina,wing(a,0),wing(a,1),wing(e,1),wing(e,0))
      form.limb(yellow,wing(a,0),wing(e,0),.021)
      const tip=wing(e,1)
      form.limb(i%2?gilt:0xd9a656,wing(a,.181),tip,.029)
      form.bead(yellow,wing(a,.174),.031,.034)
    }
  }
}

export function wine(w:Houses){
  const form=new Roundwork()
  const e=cellar.faces[1],x=e.w*.5
  const g=e.g,f=along(g.point(x,0),g.point(x,1))
  bracket(w,e,x,4.145,1.177)
  outline(w.goods.iron,iron,f,1.133,3.669,0,.054,.084,.013)
  tongue(w.goods.iron,iron,f,1.133,3.666,0,[[0,0],[-.079,-.219],[.041,-.488]],.024)
  angel(form,w,g,x,3.412,1.099)
  bunch(form,w.metal,g,x,3.348,1,1.108,843)
  const side=cellar.faces[0],u=side.step*4
  bracket(w,side,u,3.701,.641)
  bunch(form,w.metal,side.g,u,3.278,.593,1.018,214)
  form.attach(w)
}
