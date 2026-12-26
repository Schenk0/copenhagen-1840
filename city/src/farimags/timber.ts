import * as T from 'three'
import {turn} from '../faelled/site'
import {Yard,floor,stand} from '../faelled/yard'
import {Batch,frame,random,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {timber} from '../siding'
import {ash,block,cargo,iron,oak,tar} from '../stadsgrav/kit'
import {beam,ring} from '../timbers'
import {yard as f,sawpit} from './site'

const {PI,cos,sin}=Math
const pitch=0x5b412f,wood=[0x724c33,0x93603c,0xa27950,0x926443,0x755137]
const rope=0xbd9a65

function timberStack(w:Yard,x:number,n:number,l:number,courses:number){
  const r=random(Math.round(436+x*17+n*2)),h=floor(f,x,n)+.212
  const b=w.body.wood
  for(const s of sides)b.box(tar,f,x+s*l*.31,h-.236,n,.217,.527,1.687)
  for(let i=0;i<courses;i++){
    const y=h+i*.196
    for(let j=0;j<4;j++){
      const d=(j-1.5)*.352+n,length=l-.319*r()
      const a=x+.263*r()-.136
      b.box(wood[(j+i*3)%wood.length],f,a,y,d,length,.113,.336)
      for(const s of sides)w.trim.wood.box(0xc69b6b,f,a+s*length*.5,y,d,.013,.105,.328)
    }
    for(const s of sides)b.box(oak,f,x+s*l*.391,y+.084,n,.11,.08,1.539)
  }
  block(f,x,n,l,1.563)
}

function coveredYard(w:Yard){
  const a=sawpit.f,{body,trim}=w
  const y=floor(a),eave=y+3.46
  for(const s of sides){
    body.wood.box(tar,a,s*8.15,y+1.233,0,.147,4.417,4.691)
    body.wood.tri(pitch,a.pos(s*8.15,eave,-2.323),a.pos(s*8.15,eave+1.533,0),a.pos(s*8.15,eave,2.323))
    body.roof.quad(0x9d4732,a.pos(-8.471,eave-.11,s*2.813),a.pos(-8.471,eave+1.729,0),
      a.pos(8.463,eave+1.729,0),a.pos(8.463,eave-.11,s*2.813),8.56,1.764)
    for(let j=0;j<5;j++){
      const x=(j-2)*4.024
      body.wood.box(pitch,a,x,y+1.367,s*2.232,.196,4.316,.206)
      beam(body.wood,tar,a.pos(x,eave,2.237*s),a.pos(x,eave+1.614,0),.141,.186)
    }
    body.wood.box(ash,a,0,eave-.049,s*2.36,16.734,.184,.198)
    body.wood.box(tar,a,0,eave-.318,s*2.236,16.411,.263,.213)
  }
  body.wood.box(pitch,a,0,y+1.412,-2.209,16.597,4.218,.142)
  for(let j=0;j<3;j++){
    const x=(j-1)*5.044
    for(let i=0;i<15;i++){
      const u=x+.254*i-1.908
      const tone=wood[(j+i)%wood.length]
      const b=floor(a,u,.86)
      beam(trim.wood,tone,a.pos(u,b,.87),a.pos(u+.357,eave-.074-.37*cos(i*.927),-.112),.084,.237)
    }
  }
}

function derrick(w:Yard,parent:T.Group){
  const centre=turn(f,-5.644,.741),p=centre.pos
  const y=floor(centre),b=w.body.wood
  b.post(oak,centre.point(0,0),y-.312,y+6.484,.284,.221,9)
  for(const h of [.46,1.538,4.268,6.192])w.body.iron.post(iron,centre.point(0,0),y+h,y+h+.13,.301,.303,9)
  for(let i=0;i<4;i++){
    const a=PI*.5*i+.25
    const u=1.152*cos(a),n=1.152*sin(a)
    const foot=floor(centre,u,n)
    w.body.stone.box(0x8e7961,centre,u,foot+.14,n,.696,.483,.617)
    beam(b,pitch,p(u,foot+.2,n),p(0,y+1.825,0),.197,.242)
  }
  block(centre,0,0,2.631,2.533)
  const swivel=new T.Group(),load=new Batch(),jib=new Batch(),drum=new Batch()
  const g=frame([0,0],1,0)
  const arm=4.449,top=5.636
  for(const s of sides){
    const u=.32*s
    beam(jib,tar,g.pos(u,top,-.411),g.pos(u,top,arm+.256),.159,.209)
    beam(jib,oak,g.pos(u,2.196,0),g.pos(u,top,arm-.291),.174,.187)
    beam(jib,pitch,g.pos(u,2.066,0),g.pos(u,top,.731),.179,.205)
    rod(jib,iron,g.pos(u,6.136,-.17),g.pos(u,top+.033,arm-.029),.043)
    rod(jib,iron,g.pos(u,top-.192,arm),g.pos(u,top+.228,arm),.061)
  }
  jib.box(oak,g,0,top-.302,.483,.889,.161,.137)
  jib.box(ash,g,0,2.139,.224,.921,.146,.151)
  rod(jib,tar,[-.246,top,-arm],[.246,top,-arm],.222,11)
  rod(jib,rope,[0,top+.226,-arm],[0,2.396,.639],.021)
  rod(drum,oak,[-.691,0,0],[.648,0,0],.191,10)
  const side=frame([0,0],0,1)
  for(const d of sides){
    ring(drum,ash,side,0,0,.617*d,.587,.052,0,14)
    ring(drum,tar,side,0,0,.617*d,.646,.028,0,14)
    for(let j=0;j<6;j++){
      const a=j*PI/3
      rod(drum,oak,[.617*d,0,0],[.617*d,.756*cos(a),.756*sin(a)],.034)
    }
  }
  for(let j=-5;j<=5;j++)ring(drum,rope,side,0,0,.049*j,.214,.025,0,9)
  for(const s of sides)beam(jib,oak,g.pos(s*.322,2.271,0),g.pos(s*.372,2.183,-.826),.139,.222)
  const winch=drum.mesh(swivel,timber)!
  winch.position.set(0,2.298,.611)
  for(let j=0;j<3;j++)load.box(wood[j+2],g,.052*j,.23*j,0,5.117-.103*j,.212,.367)
  for(const s of sides){
    const x=1.612*s
    for(const d of sides){
      const n=.213*d
      rod(load,rope,[x,-.128,n],[x,.573,n],.029)
      rod(load,rope,[x,.573,n],[0,1.472,0],.023)
    }
    rod(load,rope,[x,-.128,-.214],[x,-.128,.213],.028)
  }
  ring(load,iron,g,0,1.57,0,.143,.029)
  const timberLoad=load.mesh(swivel,timber)!
  const strand=new Batch()
  rod(strand,rope,[0,0,0],[0,1,0],.027,6)
  const cable=strand.mesh(swivel,timber)!
  jib.mesh(swivel,timber)
  swivel.position.set(...p(0,y,0))
  swivel.userData.moving=true
  swivel.name='Kellermanns tømmerkran'
  parent.add(swivel)
  const angle=-Math.atan2(centre.dz,centre.dx)
  return (time:number,[x,z]:P)=>{
    if(!(swivel.visible=(x-centre.x)**2+(z-centre.z)**2<206**2))return
    const a=time*.276
    const height=2.457+.73*(.5-.5*cos(2*a))
    swivel.rotation.y=angle+.731*cos(a)
    timberLoad.position.set(0,height,-arm-.219)
    cable.position.set(0,height+1.68,-arm-.219)
    cable.scale.y=top-height-1.68
    winch.rotation.x=height/.216
  }
}

export function lumber(parent:T.Group){
  const w=new Yard()
  coveredYard(w)
  const work=derrick(w,parent)
  timberStack(w,7.866,3.713,6.163,7)
  timberStack(w,8.634,.613,6.341,13)
  timberStack(w,8.381,-2.328,7.743,9)
  timberStack(w,-7.428,-5.646,8.133,11)
  timberStack(w,-7.568,-3.176,7.034,5)
  cargo(f,'roundwood',-10.243,2.611,.137)
  cargo(f,'hawser',-2.156,-1.266,.201)
  cargo(f,'case',-.415,-5.448)
  stand(f,-6.483,-.974,-6.129,.737,3,'ram')
  stand(f,-3.869,1.422,-5.346,2.841,8,'watch')
  stand(f,-5.819,7.952,-6.011,5.641,3,'talk')
  stand(f,-4.429,7.116,-5.772,7.498,2,'watch')
  stand(f,5.183,5.147,5.513,3.334,8,'tend')
  w.finish(parent,'Kellermanns Tømmerplads',f,324)
  return work
}
