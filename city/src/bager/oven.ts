import {hearthLight} from '../embers'
import {Batch,random} from '../geometry'
import {archFace,sides,type Work} from '../mason'
import {course,rod} from '../moulding'
import {faber} from '../shopfront'
import {hearth} from './plan'

const {f,ceiling,floor}=faber
const {x,n,y}=hearth
const {pos}=f
const width=3.331,radius=.631,spring=y+.281,rise=.27,mantel=y+.902
const brickTones=[0xc16e48,0xb4603c,0x985032,0xad6c50,0x854431]

// Both the hearth and the store below it are vaulted. Individual wedge
// bricks sit proud of a continuous, smoke-darkened bed of mortar.
function vault(work:Work,base:number,h:number,rx:number,ry:number,top:number,ring:number){
  const brick=work.get('red'),at=archFace(f,x,h,rx,ry),stone=work.stone
  const rear=n-.684,face=n+.018,fire=base===y
  const rng=random(fire?32561:6354)
  brick.box(fire?0x532c20:0x432e24,f,x,(top+base)/2,rear-.051,width,top-base,.105)
  for(const s of sides){
    brick.box(0xd0a47d,f,x+s*(width/2+rx)/2,(top+base)/2,n-.333,width/2-rx,top-base,.702)
    stone.box(fire?0x763e27:0x623622,f,x+s*(rx+.058),(base+h)/2,n+.025,.115,h-base,.056)
  }
  const count=21
  for(let j=0;j<count;j++){
    const a=j*Math.PI/count,b=(j+1)*Math.PI/count
    brick.quad(0xd0a47d,at(a,0,face),at(b,0,face),
      pos(x+rx*Math.cos(b),top,face),pos(x+rx*Math.cos(a),top,face))
    stone.quad(fire?0x4c3025:0x513627,at(a,0,face),at(a,0,rear),at(b,0,rear),at(b,0,face))
    const d=face+.032+rng()*.012
    const l=a+.006,r=b-.006,c=brickTones[Math.floor(rng()*brickTones.length)]
    const tint=fire?0x5b3426:0x784c36
    stone.quad(c,at(l,0,d),at(r,0,d),at(r,ring,d),at(l,ring,d))
    stone.quad(c,at(l,ring,d),at(r,ring,d),at(r,ring,face),at(l,ring,face))
    stone.quad(tint,at(l,0,d),at(l,ring,d),at(l,ring,face),at(l,0,face))
    stone.quad(tint,at(r,0,d),at(r,ring,d),at(r,ring,face),at(r,0,face))
    stone.quad(tint,at(l,0,d),at(r,0,d),at(r,0,face),at(l,0,face))
    // The lip nearest the smoke is blacker than the fired ends.
    if(fire){
      const soot=.023+.04*Math.sin(a)+.022*rng()
      stone.quad(0x3e2d25,at(l,0,d+.002),at(r,0,d+.002),at(r,soot,d+.002),at(l,soot,d+.002))
    }
  }
}

function shutters({iron}:Work){
  const black=0x392f2a,hilt=0x986037
  // Each half door follows its own half of the segmental arch.
  for(const side of sides){
    const hinge=x+side*(radius+.012)
    const p=(u:number,v:number,z=0)=>pos(hinge+side*u,y+v,n+.109+u*.098+z)
    const top=(t:number)=>p(radius*(1-Math.cos(t)),spring-y+rise*Math.sin(t))
    for(let i=0;i<12;i++){
      const a=i*Math.PI/24,b=(i+1)*Math.PI/24
      const base=(t:number)=>p(radius*(1-Math.cos(t)),.008)
      iron.quad(0x60564a,base(a),top(a),top(b),base(b))
      rod(iron,black,top(a),top(b),.016,6)
    }
    for(const u of [0,radius])rod(iron,black,p(u,.007),p(u,u?rise+.281:.287),.017,7)
    for(const h of [.074,.263]){
      rod(iron,0x59402d,p(-.005,h),p(-.005,h+.082),.034,9)
      iron.quad(black,p(0,h-.025,.014),p(0,h+.025,.014),p(radius,h+.018,.014),p(radius,h-.018,.014))
      for(const u of [.079,.291,.544]){
        const v=p(u,h,.017)
        iron.post(0x9a7751,[v[0],v[2]],v[1]-.014,v[1]+.014,.016,.012)
      }
    }
    const u=radius-.093
    for(const a of [.177,.359])rod(iron,hilt,p(u,a),p(u,a,.077),.015,8)
    rod(iron,hilt,p(u,.162,.077),p(u,.374,.077),.018,9)
  }
}

function hood(work:Work){
  const {stone,iron}=work,lime=work.get('whitewash'),l=x-width/2,r=x+width/2
  // A limewashed breast slopes back to the flue. The projecting shelf
  // bears on two sandstone brackets clear of the door swing.
  const ledge=mantel+.097,high=ceiling-.315
  const corner=(s:number,t:number)=>pos(x+s*(width*.5-.574*t),ledge+(high-ledge)*t,n+.291-.413*t)
  lime.quad(0xe4cfab,corner(-1,0),corner(-1,1),corner(1,1),corner(1,0))
  for(const s of sides){
    const u=x+s*(width/2-.157)
    lime.quad(0xd6c4a4,corner(s,0),corner(s,1),pos(x+s*(width/2-.574),high,n-.763),pos(x+s*width/2,ledge,n-.763))
    course(stone,0x987554,f,u-.111,u+.111,mantel,[[-.405,n+.014],[-.381,n+.102],
      [-.329,n+.102],[-.231,n+.163],[-.178,n+.248],[-.114,n+.248],[-.111,n+.012]])
    for(const d of sides){
      const at=(h:number,z:number)=>pos(u+d*.111,mantel+h,n+z)
      stone.quad(0x785942,at(-.381,.018),at(-.114,.018),at(-.114,.231),at(-.381,.089))
    }
  }
  lime.box(0xd6c4a4,f,x,(ceiling+high)/2,n-.447,width-1.148,ceiling-high,.65)
  stone.box(0x614334,f,x,mantel-.05,n-.158,width+.047,.158,1.005)
  stone.box(0xab8865,f,x,mantel+.065,n-.168,width+.038,.064,1.007)
  course(stone,0x977559,f,l-.033,r+.033,mantel,[[-.134,n+.188],[-.111,n+.284],
    [-.073,n+.355],[-.024,n+.36],[.013,n+.397],[.036,n+.395],[.052,n+.328]])
  // Iron lintel and a sliding damper in the breast.
  iron.box(0x493933,f,x,mantel-.121,n+.197,width-.592,.048,.31)
  const vent=x-.759
  iron.box(0x554435,f,vent,ledge+.241,n+.221,.374,.109,.038)
  rod(iron,0x43332a,pos(vent,ledge+.241,n+.237),pos(vent,ledge+.241,n+.37),.02,8)
  rod(iron,0x8e5c37,pos(vent-.116,ledge+.241,n+.371),pos(vent+.116,ledge+.241,n+.371),.022,9)
}

function fuel({wood}:Work){
  const rng=random(84721)
  const bark=[0x563928,0x412c20,0x653d27],cut=[0x996238,0xcb9558,0xac774b,0x92613b]
  // Split billets, end grain and a few deep drying checks. The store
  // is deliberately part empty on the side closest to the water pail.
  for(const [j,count] of [10,9,7,5].entries())for(let i=0;i<count;i++){
    const u=x+.736-.121*i-.057*j,v=floor+.145+.097*j+.014*rng()
    const z=n+.123-.216*rng(),size=.054+.023*rng(),angle=rng()*Math.PI
    const centre=pos(u,v,z),tone=cut[Math.floor(4*rng())]
    const rim=Array.from({length:7},(_,k)=>{
      const a=angle+k*.796,r=size*(.87+.28*rng())
      return [r*Math.cos(a),r*Math.sin(a)]
    })
    for(let k=0;k<rim.length;k++){
      const [a,b]=rim[k],[c,d]=rim[(k+1)%rim.length]
      const p=pos(u+a,v+b,z),q=pos(u+c,v+d,z)
      wood.quad(k===6?tone:bark[k%3],p,q,pos(u+c-.035,v+d,n-.514),pos(u+a-.035,v+b,n-.514))
      const A=pos(u+a*.86,v+b*.86,z+.001),B=pos(u+c*.86,v+d*.86,z+.001)
      wood.quad(bark[(k+1)%3],p,A,B,q)
      wood.tri(tone,A,centre,B)
      if(k===1||k===4)
        wood.tri(0x482d1d,pos(u+.21*a,v+.21*b,z+.002),pos(u+a,v+b,z+.002),pos(u+.91*a+.09*c,v+.91*b+.09*d,z+.002))
    }
  }
}

function embers(work:Work){
  const bed=new Batch(),rng=random(2732)
  // Under the spent ash the live embers are contiguous. Let them show
  // between the individual scraps of charcoal as the fire dies down.
  const level=(u:number,z:number)=>y+.007+(.061+.024*Math.cos(8*u-1.9)+.013*Math.sin(z*12+u*6))*Math.sin(z*Math.PI)
  const spot=(u:number,z:number)=>pos(x+u,level(u,z),n-.114-.541*z)
  for(let j=0;j<7;j++)for(let i=0;i<23;i++){
    const u=(i-11.5)*.05,a=j/7,b=(j+1)/7
    const c=j===0?0x554638:j===6?0x823822:rng()<.34?0xa03215:0xc24417
    bed.quad(c,spot(u,a),spot(u,b),spot(u+.05,b),spot(u+.05,a))
  }
  for(let i=0;i<274;i++){
    const u=(rng()-.5)*1.116,z=rng(),sz=.017+.044*rng()
    const [a,v,b]=spot(u,z)
    const tone=z<.13?0x65594b:rng()<.18?0xa94920:rng()<.5?0x453731:0x312c29
    const centre=pos(x+u,v+sz*.493,n-.114-.541*z)
    const rim=Array.from({length:6},(_,k)=>{
      const r=sz*(.74+.45*rng()),t=k*Math.PI/3
      return pos(x+u+r*Math.sin(t),v+sz*(.32*rng()-.09),n-.114-.541*z+.689*r*Math.cos(t))
    })
    for(let k=0;k<6;k++){
      const q=rim[(k+1)%6]
      bed.tri(tone,rim[k],centre,q)
      bed.tri(0x82341c,rim[k],q,[a,y,b])
    }
  }
  bed.mesh(work.group,hearthLight(pos(x,y+.194,n-.301),.217))
}

export function oven(work:Work){
  const {stone}=work
  // Break the run of boards with a small apron of stone flags where
  // the hot ash is drawn out of the oven.
  const flags=[0x8e7c68,0x917d69,0x817364,0x968575,0x7d695b]
  for(let j=0;j<5;j++)for(let i=0;i<7;i++){
    const u=x-.007+(i-3)*.478,z=n+.053+j*.472
    stone.box(flags[(3*i+2*j+j*i)%5],f,u,floor-.01,z,.472,.032,.466)
  }
  vault(work,floor+.069,floor+.393,.837,.143,y-.198,.111)
  stone.box(0x645142,f,x,floor+.035,n-.287,width,.07,.87)
  fuel(work)
  stone.box(0x816a54,f,x,y-.071,n-.183,width+.075,.142,1.003)
  stone.box(0x614c3a,f,x,y-.173,n-.177,width+.019,.062,.814)
  course(stone,0x927c63,f,x-width/2-.041,x+width/2+.041,y,[
    [-.137,n+.311],[-.114,n+.324],[-.038,n+.324],[-.012,n+.319],[0,n+.301]])
  vault(work,y,spring,radius,rise,mantel-.128,.171)
  shutters(work)
  hood(work)
  embers(work)
}
