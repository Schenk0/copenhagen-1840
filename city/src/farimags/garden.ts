import * as T from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {cottage} from '../faelled/village'
import {Yard,floor,rail,stand} from '../faelled/yard'
import {Batch,frame,random,type P} from '../geometry'
import {sprig} from '../lakebank/flowers'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {timber} from '../siding'
import {ash,block,cargo,iron,oak,tar} from '../stadsgrav/kit'
import {beam,ring} from '../timbers'
import {gardeners,nurseryman as f,shed} from './site'

const {PI,sin,cos}=Math
const teal=0x355846,moss=0xa9bb74
function hotbeds(w:Yard){
  const r=random(6297)
  const glass=w.trim.get('crownGlass')
  for(let i=0;i<8;i++){
    const x=-3.437-i*1.387,n=2.442,h=floor(f,x,n)
    const p=(u:number,y:number,v:number)=>f.pos(x+u,h+y,n+v)
    const open=i%3===1
    w.body.wood.box(0x5b4530,f,x,h-.056,n,1.381,.538,1.994)
    w.body.wood.box(teal,f,x,h+.477,n-.976,1.379,.603,.062)
    w.body.wood.box(teal,f,x,h+.257,n+.951,1.399,.263,.077)
    for(const s of sides){
      const u=s*.663
      w.body.wood.quad(teal,p(u,.1,-.974),p(u,.781,-.974),p(u,.381,.974),p(u,.1,.974))
    }
    const loft=open?1.433:.391
    const front=open?.912:.974
    glass.quad(0xa6c8c0,p(-.672,.792,-.974),p(-.672,loft,front),p(.672,loft,front),p(.672,.792,-.974),3,4)
    for(const u of [-.658,-.218,.218,.658])beam(w.trim.wood,ash,p(u,.798,-.976),p(u,loft,front),.036,.047)
    beam(w.body.wood,teal,p(-.669,loft,front),p(.671,loft,front),.058,.061)
    beam(w.trim.wood,teal,p(-.669,.793,-.972),p(.673,.793,-.972),.066,.058)
    if(open)rod(w.trim.wood,ash,p(.612,.367,.933),p(.626,loft,.741),.022)
    for(const s of sides)for(let j=0;j<3;j++)
      leafy(w.body,f,x+s*.331,n-.714+j*.618,h+.18,.644,.228+.129*r(),moss)
  }
  block(f,-8.332,2.447,11.18,2.124)
  for(const s of sides){
    const tones=[0xefe6d3,0xe1b957,0xbc4d43,0xf8dcc2]
    for(let i=0;i<24;i++){
      const x=s*(2.413+.524*i),n=5.34
      const y=floor(f,x,n)
      leafy(w.body,f,x,n,y,.874,.67+.291*r(),moss)
      for(let j=0;j<4;j++)sprig(w,f,x+.421*r()-.184,n+.542*r()-.217,y,.349+.314*r(),.046+.044*r(),tones[(Math.floor(i/4)+j%2)%4])
    }
    block(f,8.52*s,5.34,12.42,.817)
  }
  const fruit=[0xc9d590,0xa9bb7c,0xacc684,0xc0c26e]
  for(let k=0;k<4;k++){
    const n=-15.618-1.387*k
    for(let j=0;j<25;j++){
      const x=-8.47+.711*j
      leafy(w.body,f,x,n,floor(f,x,n),.817,.561+.313*r(),fruit[k])
    }
  }
}

// A pair of bent willow hoops holds the young roses up over the walk.
function roseArch(w:Yard){
  const n=4.773,h=floor(f,0,n),r=random(41794)
  const at=(i:number,d:number)=>{
    const a=PI*i/18
    return f.pos(1.831*cos(a),h+2.037+1.462*sin(a),n+d)
  }
  for(const s of sides){
    const u=s*1.831
    for(const t of sides){
      const v=n+t*.334
      w.body.wood.box(teal,f,u,h+.837,v,.092,2.573,.089)
      for(let j=0;j<5;j++){
        const d=h+j*.457
        rod(w.trim.wood,ash,f.pos(u,d,n-.364),f.pos(u,d,n+.364),.022,5)
        leafy(w.body,f,u+.171*sin(1.447*j),v,d,.939,.917,moss)
        sprig(w,f,u+.12*cos(j),v+.176,d,.596,.096,j%2?0xb54d4e:0xe9aa91)
      }
    }
    block(f,u,n,.271,.849)
    for(let i=0;i<18;i++)rod(w.body.wood,oak,at(i,s*.334),at(i+1,s*.334),.043)
  }
  for(let i=0;i<=18;i++){
    rod(w.body.wood,ash,at(i,-.412),at(i,.412),.029,5)
    const a=PI*i/18,u=1.831*cos(a),y=h+2.037+1.462*sin(a)
    for(const s of sides){
      leafy(w.body,f,u,n+.284*s,y-.165,.791+.186*r(),.563+.286*r(),0xadc075)
      sprig(w,f,u+.207*r()-.119,n+.33*s,y-.127,.073+.234*r(),.088+.036*r(),i%3?0xcb665c:0xedccb7)
    }
  }
}

function sweep(w:Yard,parent:T.Group){
  const {body,trim}=w
  const x=6.073,n=-.376,reach=3.342
  const y=floor(f,x,n)
  const pivot=x+reach
  const lip=(k:number,t:number,d:number)=>f.pos(x+d*cos(k*PI/9),y+t,n+d*sin(k*PI/9))
  for(let j=0;j<18;j++){
    const c=j%3?0x8e816b:0x736855
    const l=j+.024,h=j+.991
    body.stone.quad(c,lip(l,-.117,.867),lip(l,.836,.867),lip(h,.836,.867),lip(h,-.117,.867))
    body.stone.quad(0x4c4940,lip(l,.836,.672),lip(l,-.077,.672),lip(h,-.077,.672),lip(h,.836,.672))
    body.stone.quad(c,lip(l,.838,.672),lip(h,.838,.672),lip(h,.838,.867),lip(l,.838,.867))
  }
  body.get('water').post(0x535f55,f.point(x,n),y+.061,y+.069,.686,.685,18)
  ring(trim.iron,iron,f,x,y+.647,n,.866,.029,PI/2,18)
  block(f,x,n,1.734,1.716)
  const h=y+3.098
  for(const s of sides){
    const v=n+.157*s
    body.wood.post(oak,f.point(pivot,v),floor(f,pivot,v)-.143,h+.172,.116,.087,7)
    beam(body.wood,oak,f.pos(pivot+.847*s,floor(f,pivot+.847*s,v)-.032,v),f.pos(pivot,y+1.23,v),.112,.139)
  }
  block(f,pivot,n,1.694,.587)
  rod(trim.iron,iron,f.pos(pivot,h,n-.334),f.pos(pivot,h,n+.334),.047)
  const stem=new Batch(),bucket=new Batch()
  const g=frame([0,0],1,0)
  rod(stem,oak,[-reach-.214,0,0],[2.718,0,0],.073,7)
  stem.box(tar,g,2.334,0,0,.681,.287,.293)
  for(const s of sides)stem.box(iron,g,2.334+s*.212,0,0,.041,.316,.329)
  rod(bucket,ash,[0,0,0],[0,-2.36,0],.021,5)
  ring(bucket,iron,g,0,-2.551,0,.191,.018,0,12)
  bucket.post(oak,[0,0],-2.936,-2.547,.136,.221,12)
  for(const [a,d] of [[-2.639,.212],[-2.871,.157]])
    ring(bucket,iron,g,0,a,0,d,.016,PI/2,12)
  const root=new T.Group()
  root.name='Farimagsveien · Brøndvippen'
  root.position.set(...f.pos(pivot,h,n))
  root.rotation.y=-Math.atan2(f.dz,f.dx)
  root.userData.moving=true
  parent.add(root)
  const arm=stem.mesh(root,timber)!,pail=bucket.mesh(root,timber)!
  return (time:number,[u,v]:P)=>{
    if(!(root.visible=(u-f.x)**2+(v-f.z)**2<146**2))return
    const a=-.137+.257*sin(time*.516)
    arm.rotation.z=a
    pail.position.set(-reach*cos(a),-reach*sin(a),0)
    pail.rotation.z=.041*sin(time*1.876)
  }
}

export function gardens(parent:T.Group){
  const w=new Yard()
  cottage(w,gardeners,4)
  cottage(w,shed,7)
  hotbeds(w)
  roseArch(w)
  const draw=sweep(w,parent)
  const put=dress(f)
  const h=cargo(f,'table',-5.719,-.423,.04,1.512)
  put('daisies',-5.211,h,-.384)
  put('roseTray',-6.107,h,-.461,.387,.874)
  cargo(f,'barrelBasket',-7.12,-.419)
  cargo(f,'plantpot',-4.213,-.441,.122,1.433)
  cargo(f,'waterPail',3.94,-.661,.347)
  cargo(f,'washTub',11.892,2.251)
  cargo(f,'cask',12.954,1.964,.237)
  stand(f,11.618,.224,11.264,-.432,8,'ram')
  stand(f,5.684,1.208,6.163,-.112,11,'tend')
  stand(f,-6.27,-1.318,-5.641,-.272,7,'flowers')
  stand(f,-3.589,4.026,-3.993,3.126,3,'stoop')
  stand(f,2.934,4.533,3.172,5.421,10,'browse')
  for(const s of sides){
    rail(w,f.point(17.426*s,5.126),f.point(17.426*s,-2.618),'hurdle')
    rail(w,f.point(17.431*s,-12.972),f.point(17.431*s,-22.611),'hurdle')
    rail(w,f.point(17.431*s,-22.611),f.point(3.018*s,-22.611))
  }
  finishDomestic(w.body)
  promenade([f.point(-19,7.618),f.point(-6,7.678),f.point(12,7.29),f.point(18,7.147),
    f.point(14,8.93),f.point(6,9.096),f.point(-11,9.391),f.point(-20,9.721)],84,
    [{at:13,clothes:[2,5],pause:[22,8]},{at:62,clothes:[11]}])
  w.finish(parent,'Gartnerhaven ved Vester Farimagsvei',f,331,122)
  return draw
}
