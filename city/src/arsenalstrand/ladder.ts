import {Group,InstancedMesh,Matrix4,Sphere,Vector3,type Material} from 'three'
import {hemp,iron,light,line,oak,pine,red,tar} from '../fladen/kit'
import {Batch,frame,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {metal,stone,timber} from '../siding'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {deck} from './barge'
import {incline,sinceTip,type millMotion} from './motion'
import {hull} from './plan'

const {sin,cos,PI}=Math
const wheelX=6.627,height=1.687,radius=.59
const dx=cos(incline),dy=sin(incline)
const pitch=radius*PI/2
const local=frame([0,0],1,0)

// The separate handwheel winds up the tackle which sets the depth of cut.
// Its long spokes are handholds. The powered wheel aft turns the chain.
function tackle({body,trim}:YardWork){
  const f=hull,p=f.pos,b=body.wood
  const x=2.566,y=1.812
  const end=(a:number,r:number,n:number)=>p(x+r*cos(a),y+r*sin(a),n)
  for(const n of [-1.4,1.42,2.213]){
    for(const s of sides)beam(b,oak,p(x+s*.792,deck,n),p(x,y+.064,n),.153,.219)
    b.box(tar,f,x,y-.154,n,.671,.176,.223)
  }
  rod(b,tar,p(x,y,-1.621),p(x,y,2.872),.133,10)
  for(const n of [-.768,.768]){
    rod(b,hemp,p(x,y,n-.21),p(x,y,n+.21),.226,10)
    for(const s of sides)rod(b,oak,p(x,y,n+s*.201),p(x,y,n+s*.261),.319,12)
    for(let i=0;i<2;i++)rod(trim.wood,hemp,p(x+(i?-.198:.184),y,n),p(x-.481+i*.413,-1.236,n),.029)
  }
  for(let i=0;i<16;i++){
    const a=PI*i/8
    for(const n of [2.403,2.648]){
      beam(b,tar,end(a,1.142,n),end(a+PI/8,1.142,n),.086,.146,0)
      beam(b,pine,end(a,.057,n),end(a,1.529,n),.084,.092,0)
      rod(trim.iron,iron,end(a,1.156,n-.079),end(a,1.156,n+.079),.031)
    }
    if(i%2===0)rod(b,oak,end(a,.873,2.393),end(a,.873,2.669),.044)
  }
  rod(b,oak,p(x,y,2.327),p(x,y,2.742),.299,10)
  rod(trim.iron,iron,p(x,y,2.74),p(x,y,2.794),.206,10)
}

export function ladder(w:YardWork){
  tackle(w)
  const {body,trim}=w,f=hull,b=body.wood,p=f.pos
  for(const s of sides){
    const n=s*.772
    const rail=(u:number,h:number)=>p(wheelX+dx*u-h*dy,height+dy*u+h*dx,n)
    for(const y of [-radius,.004,radius])beam(b,y===.004?oak:tar,rail(-6.43,y),rail(0,y),.156,.136,0)
    for(let i=0;i<7;i++)beam(trim.wood,pine,rail(-.281-i*.891,-radius),rail(-.281-i*.891,radius),.082,.103,0)
    // Keep a gap beside the chain for the gear train and its bearings.
    for(const z of [.898,1.882]){
      const v=s*z
      b.box(oak,f,wheelX,height*.478,v,.241,height+.207,.196)
      b.box(tar,f,wheelX,height-.228,v,.807,.204,.239)
      trim.iron.box(iron,f,wheelX,height+.068,v,.435,.146,.227)
      for(const d of sides)beam(b,pine,p(wheelX+d*1.193,deck,v),p(wheelX,height-.214,v),.152,.18,0)
    }
    b.box(tar,f,wheelX,.247,s*1.872,.827,.414,.207)
    // A low stern chute empties between the transverse lighter's gunwales.
    beam(b,red,p(7.461,1.563,n),p(10.523,.513,n),.103,.202)
    for(const x of [7.714,8.649,9.578,10.367]){
      const y=1.563-.343*(x-7.461)
      beam(trim.iron,iron,p(x-.036,y-.103,n+s*.058),p(x+.031,y+.083,n+s*.058),.034,.073,0)
      rod(trim.iron,0xab8b62,p(x,y,n+s*.061),p(x,y,n+s*.103),.029,6)
    }
    for(const x of [7.849,8.489]){
      const n=s*.963
      b.box(oak,f,x,.67,n,.168,1.487,.151)
      b.box(iron,f,x,1.193,n,.185,.096,.177)
    }
    beam(b,tar,p(8.412,-.061,n),p(9.973,.564,n),.145,.136)
    beam(b,pine,p(8.24,.146,s*2.013),p(8.422,3.502,s*1.593),.159,.191)
    beam(b,oak,p(6.833,.16,s*2.154),p(8.36,2.919,s*1.671),.141,.163)
    line(trim.wood,hemp,p(8.416,3.334,s*1.438),p(10.343,.478,n),.026,.034)
    rod(trim.wood,hemp,p(8.414,3.327,n),p(8.242,.234,s*2.617),.017)
  }
  b.box(tar,f,8.437,3.429,0,.208,.2,3.813)
  beam(b,oak,p(7.486,1.461,0),p(10.519,.408,0),1.459,.114)
  for(const s of sides){
    const p0=p(8.42,3.335,s*1.434)
    rod(b,oak,p0,p(8.42,3.335,s*1.192),.157,10)
    rod(body.iron,iron,p(8.421,3.338,s*1.472),p(8.42,3.335,s*1.161),.052)
  }
  // Slim iron links emerge from the water on the upper side of the ladder.
  for(const s of sides)for(const d of sides){
    const q=(u:number)=>p(wheelX+dx*u-d*radius*dy,height+dy*u+d*radius*dx,.552*s)
    beam(body.iron,iron,q(-6.537),q(0),.058,.064,0)
  }
}

function gear(parent:Group,r:number,count:number){
  const main=count===36,b=new Batch(),m=new Batch()
  const g=new Group()
  g.position.set(wheelX,height-(main?0:4*r),-1.339)
  parent.add(g)
  const v=(a:number,d:number,z=0):V=>[d*cos(a),d*sin(a),z]
  const step=2*PI/count,web=main?.144:.083
  for(let i=0;i<count;i++){
    const a=i*step
    beam(b,tar,v(a,r-.086-web*.5),v(a+step,r-.086-web*.5),.227,web,0)
    beam(b,light,v(a,r-.147),v(a,r+.071),.157,.081,0)
    if(i%3===0)beam(b,oak,v(a,0),v(a,r-.114),.183,.116,0)
  }
  const length=main?1.981:.644
  rod(m,iron,[0,0,-.644],[0,0,length+.699],.104,9)
  rod(b,pine,[0,0,-.178],[0,0,.179],.229,12)
  rod(m,iron,[0,0,-.264],[0,0,-.177],.147,10)
  m.box(0x524839,local,0,0,.649,.178,.182,.111)
  m.box(0x947445,local,0,0,.711,.086,.093,.027)
  if(main)for(let i=0;i<12;i++){
    const a=i*PI/6
    rod(m,iron,v(a,.861,-.083),v(a,.861,-.139),.046,6)
    m.box(0xa7885d,local,.861*cos(a),.861*sin(a),.141,.053,.054,.023)
  }
  if(main){
    for(const z of [1.339-.535,1.339+.535]){
      rod(b,tar,[0,0,z-.093],[0,0,z+.093],radius-.082,12)
      for(let j=0;j<8;j++){
        const a=j*PI/4
        rod(m,iron,v(a,radius-.063,z-.067),v(a,radius-.063,z+.067),.082)
      }
    }
  }
  b.mesh(g,timber)
  m.mesh(g,metal)
  return g
}

// All returning shovels are the same piece of wood. Two moving batches
// keep the number of draws independent of chain length.
function repeated(parent:Group,b:Batch,material:Material){
  const mesh=b.mesh(new Group(),material)!
  const group=new InstancedMesh(mesh.geometry,material,16)
  group.boundingSphere=new Sphere(new Vector3(6.7,.437,0),6)
  group.castShadow=group.receiveShadow=true
  parent.add(group)
  return group
}

export function scoop(b:Batch,f=local,x=0,h=0){
  b.box(0x725335,f,x+.071,h+.032,0,.387,.063,1.161)
  b.box(0x563e2d,f,x-.098,h+.131,0,.077,.244,1.174)
  b.box(0x39362f,f,x-.098,h+.261,0,.089,.056,1.207)
  for(const s of sides){
    b.box(0x553f31,f,x+.062,h+.133,.527*s,.347,.153,.083)
    b.box(iron,f,x+.03,h-.019,s*.553,.214,.067,.117)
  }
}

// A load tips when the leading edge sweeps down past the drum. Free
// fall, an inclined slide, then a short ballistic arc into the lighter.
function slide(t:number,m:Matrix4){
  const hit=.289
  if(t<hit)return m.makeRotationZ(-.843+1.746*t)
    .setPosition(7.254+.935*t,2.122-.395*t-4.905*t*t,0)
  const u=t-hit
  const gravity=2.651,fall=1.179,s=Math.min(fall,u)
  const x=7.524+.935*s+.5*gravity*s*s
  const h=1.598-.347*(x-7.524)
  const v=Math.max(0,u-fall)
  return m.makeRotationZ(-.338-2.387*v)
    .setPosition(x+(.935+gravity*fall)*v,h-1.409*v-4.905*v*v,0)
}

export function drive(parent:Group){
  const wheel=gear(parent,1.062,36),pinion=gear(parent,.354,12)
  const b=new Batch(),c=new Batch(),m=new Matrix4()
  scoop(b)
  const paddles=repeated(parent,b,timber)
  const lip=(k:number,h:number,r:number):V=>{
    const a=k*PI/5
    const scale=r*(1+.132*sin(3*a+.717))
    return [.203*scale*cos(a),h+.024*sin(a*4),.462*scale*sin(a)]
  }
  for(let i=0;i<10;i++){
    const a=lip(i,-.088,1),d=lip(i+1,-.088,1)
    const e=lip(i,.091,.781),f=lip(i+1,.091,.781)
    c.quad(0x503b2c,a,d,f,e,.133,.16)
    c.tri(0x563f2f,e,f,[.041,.182,.104])
    c.tri(0x49372c,a,d,[0,-.112,0])
  }
  const loads=repeated(parent,c,stone)
  return (time:number,{angle,release}:ReturnType<typeof millMotion>,range:number)=>{
    wheel.rotation.z=-angle
    pinion.rotation.z=3*angle+PI/12
    paddles.visible=range<83
    loads.visible=range<52
    if(!paddles.visible)return
    const shift=angle*radius%pitch
    const tipped=Math.floor(angle*2/PI)-Math.floor(release)
    let ip=0,im=0
    for(let i=-8;i<8;i++){
      const s=i*pitch+shift
      let x:number,y:number,a:number
      if(s<=0){
        x=wheelX+s*dx-radius*dy
        y=height+s*dy+radius*dx
        a=incline
      }else if(s<PI*radius){
        a=incline-s/radius
        x=wheelX-radius*sin(a)
        y=height+radius*cos(a)
      }else{
        const t=PI*radius-s
        x=wheelX+t*dx+radius*dy
        y=height+t*dy-radius*dx
        a=incline-PI
      }
      if(y<-1.656)continue
      m.makeRotationZ(a).setPosition(x,y,0)
      paddles.setMatrixAt(ip++,m)
      if(!loads.visible||i> -tipped)continue
      if(i< -tipped)m.setPosition(x+.092*cos(a)-.168*sin(a),y+.092*sin(a)+.168*cos(a),0)
      else{
        const age=sinceTip(time,release)
        if(age>1.786)continue
        slide(age,m)
      }
      loads.setMatrixAt(im++,m)
    }
    paddles.count=ip
    loads.count=im
    paddles.instanceMatrix.needsUpdate=true
    loads.instanceMatrix.needsUpdate=true
  }
}
