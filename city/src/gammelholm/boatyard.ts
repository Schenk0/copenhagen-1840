import {type V} from '../geometry'
import {rope,pine,iron,oak,tar,contact} from './timber'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {bay,boats,box,half,shed,signs} from './layout'

// Elliptic floor timbers become fine near the stem. The open upper
// strakes of the launch let the player see through the frames.
export function hull({body,trim}:YardWork,{f,x,n,l,b,framed}:typeof boats[number]){
  const p=(u:number,y:number,d:number)=>f.pos(x+u,y,n+d)
  const offset=(u:number)=>Math.pow(Math.max(.003,1-u*u),.644)*(.96-.081*u)
  const point=(u:number,a:number,k=1):V=>{
    const foot=b*.39*u*u*u*u
    const h=(.618-.298*u*u)*b*k
    return p(u*l/2,.648+foot+h*(1-Math.cos(a)),.493*b*k*offset(u)*Math.sin(a))
  }
  const m=framed?24:16
  const head=1.537
  for(const s of signs){
    for(let i=0;i<m;i++){
      const u=2*i/m-1,v=2*(i+1)/m-1
      const k=framed?.857:1
      if(s===1)beam(body.wood,tar,point(u,0),point(v,0),.237,.211,.005)
      beam(body.wood,framed?oak:0x445848,point(u,s*head),point(v,s*head),.139,.149,.007)
      for(let j=0;j<9;j++){
        const a=s*head*j/9,c=s*head*(j+1)/9
        if(framed&&i!==0)beam(body.wood,j%2?0xa47644:0x93643d,point(u,a),point(u,c),.155,.171,.003)
        if(framed&&j>3&&j<8)continue
        const hue=j===8?0x5c4232:framed?0x977044:j===7?0xb57d46:j===6?0xcea777:j%2?0x5f4b39:0x674433
        body.wood.quad(hue,point(u,a,1.036),point(v,a,1.036),point(v,c,1.036),point(u,c,1.036))
        rod(trim.wood,j===7?tar:oak,point(u,a,1.036),point(v,a,1.036),.022,5)
      }
      if(i%4===2){
        const y=k===1?1.32:1.438
        const t=offset(u)*b*.426
        if(!framed&&s>0)body.wood.box(0x865f3f,f,x+u*l*.5,y,n,.337,.11,2*t)
        const z=point(u,s*1.161)
        beam(body.wood,tar,p(u*l*.5,.094,s*b*.523),z,.134,.137)
      }
    }
  }
  for(const s of signs){
    const u=s*l/2,peak=.724+b*.719
    body.wood.box(tar,f,x+u,peak-.743,n,.167,1.692,.184)
    rod(trim.iron,iron,p(u,peak-.291,-.177),p(u,peak-.291,.188),.039,6)
    for(const i of [-.25,.25])beam(body.wood,oak,p(u,.467,i),p(u*.476,.516,i),.127,.151)
  }
  for(let i=-1;i<=1;i++)body.wood.box(0x533926,f,x+i*l*.274,.264,n,.462,.552,b+.368)
  contact(f,x,n,l*.943,b*.837)
}

export function storehouse({body,trim}:YardWork){
  const f=shed,p=f.pos,b=body.wood
  const h=5.948,l=6*bay,rise=3.155
  for(const s of signs){
    b.box(0x683b2b,f,l*.5,h+.114,s*half,l+.744,.328,.294)
    const edge=s*(half+.538)
    body.roof.quad(0x93492f,p(-.418,h,edge),p(-.418,h+rise,0),p(l+.418,h+rise,0),p(l+.418,h,edge),4.634,l*.419)
    for(let i=0;i<5;i++){
      const t=(i+.391)/5
      b.box(oak,f,l/2,h+rise*t-.324,edge*(1-t),l+.452,.147,.188)
    }
    for(let j=0;j<=6;j++){
      const u=j*bay,n=s*half
      contact(f,u,n,.861,.873)
      body.stone.box(0xa58e74,f,u,.268,n,.555,.603,.573)
      b.box(0x704734,f,u,h/2,n,.354,h,.347)
      for(const y of [.692,4.217,5.547])
        trim.iron.box(iron,f,u,y,n,.387,.104,.402)
      beam(b,0x6a4834,p(u,h-.148,n*1.059),p(u,h+rise-.119,0),.243,.293)
      beam(b,oak,p(u,h-1.947,n),p(u,h-.151,n-s*1.957),.196,.212)
      beam(b,oak,p(u,h,n*.66),p(u,h+rise-.389,0),.169,.151)
      for(const side of signs)if(u+side>0&&u+side<l)
        beam(b,0x664635,p(u,h-1.47,n),p(u+1.471*side,h-.033,n),.167,.178)
      if(s<0)continue
      b.box(tar,f,u,h-.095,0,.313,.324,2*half+.213)
      b.box(oak,f,u,h+rise/2,0,.241,rise,.263)
      if(j===0||j===6){
        const out=j===0?-.182:l+.182
        for(let i=-23;i<=23;i++){
          const a=i/23.52,y=rise*(1-Math.abs(a))
          b.box(i%2?0x834932:0x783c28,f,out,h+y*.5,a*half,.146,y+.177,half/23.52-.009)
        }
        trim.wood.box(0xebd4ac,f,out+(j===0?-.101:.101),h,.03,.175,.186,2*half+.844)
      }
    }
  }
  for(const z of [-half+.661,-half+2.331]){
    b.box(tar,f,2.5*bay,z< -6?2.176:2.387,z,3*bay,.157,.21)
    for(const i of [1,2,3,4])beam(b,oak,p(i*bay,1.53,-half),p(i*bay,2.318,z),.133,.154)
  }
  for(let j=0;j<=15;j++){
    const u=8.763+j*.617,h1=2.276+j%2*.164
    const p0=p(u,h1,-half+.566),p1=p(u+.34,h1+.286,-half+2.641)
    rod(b,pine,p0,p1,.056)
    b.box(0x764027,f,u,h1,-half+.732,.154,.179,.489)
  }
  // Two purchases hang from the centre trusses over the timber cradle.
  for(const j of [2,4]){
    const x=j*bay,z=-.472
    b.box(oak,f,x,3.664,z,.166,.167,3.176)
    for(const s of signs){
      const n=z+s*1.422
      rod(trim.wood,rope,p(x,3.716,n),p(x,h,n),.039,5)
      rod(b,tar,p(x-.122,4.617,n),p(x+.122,4.617,n),.193,10)
      rod(trim.wood,rope,p(x,3.675,n),p(x,2.211,z+s*1.709),.037,6)
    }
  }
  rod(b,0x7f402c,p(-.511,h+rise,0),p(l+.511,h+rise,0),.113,8)
  overheadGate(box(f,l/2,0,l,2*half),h-.239)
}
