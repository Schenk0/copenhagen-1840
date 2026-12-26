import type {Batch} from '../geometry'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {tradeCue} from './tradesCalls'
import {animate,brass,component,iron,oak,type Shop,umber,unit} from './tradesFixtures'

const {sin,cos,PI}=Math

function finch(feather:number,breast:number,wing:number){
  const body=component(b=>{
    const p=unit.pos
    const section=[[-.071,.009,.048],[-.038,.031,.047],[.004,.041,.046],[.035,.029,.054],[.053,.012,.073]]
    function contour(i:number,j:number){
      const [x,r,h]=section[i],a=PI*j/4
      return p(x,h+r*cos(a),r*.831*sin(a))
    }
    for(let i=0;i<4;i++)for(let j=0;j<8;j++){
      b.quad(j>=2&&j<=5?breast:feather,contour(i,j),contour(i+1,j),contour(i+1,j+1),contour(i,j+1))
    }
    for(const s of [-1,1]){
      b.tri(wing,p(-.099,.054,s*.014),p(.006,.078,s*.021),p(.021,.042,s*.039))
      b.tri(wing,p(-.099,.054,s*.014),p(.021,.042,s*.039),p(-.036,.031,s*.029))
      b.tri(0xe4c99d,p(-.058,.048,s*.027),p(-.018,.06,s*.034),p(-.031,.057,s*.034))
      b.tri(wing,p(-.046,.058,0),p(-.121,.072,s*.019),p(-.122,.064,0))
      rod(b,0xb68253,p(.004,.033,s*.012),p(-.005,0,s*.012),.003,3)
    }
  })
  const head=component(b=>{
    const p=unit.pos
    sphere(b,feather,unit,0,0,0,.032,7,.034)
    for(const s of [-1,1]){
      sphere(b,0x211d16,unit,.014,.006,s*.027,.005,4)
      b.tri(0xefd196,p(.023,.011,0),p(.055,-.006,0),p(.023,-.007,s*.011))
      b.tri(0xbb8352,p(.023,-.014,0),p(.055,-.006,0),p(.023,-.007,s*.011))
    }
  })
  return {body,head}
}

const birds=[finch(0xffcf44,0xffe379,0xa78124),finch(0x423e38,0xc45e38,0x302e2e),finch(0x9ea14b,0xeed878,0x5b572d)]

function perch(shop:Shop,u:number,h:number,n:number,larger:boolean,index:number){
  const {f,work,phase,s}=shop
  const seg=larger?.387:.322
  rod(work.wood,oak,f.pos(u-seg,h-.008,n),f.pos(u+seg,h-.008,n),.017,6)
  animate(shop,u,h,n,(root,q)=>{
    const bird=birds[index]
    const b=bird.body(root)
    const head=bird.head(b,.041,.079)
    b.scale.setScalar(larger?1.27:1.04)
    const period=5.81+phase*.286
    const start=phase+(larger?0:3.26)
    return (time,dt,d2)=>{
      const t=time+start
      const lap=t%period
      const hop=lap<.31?lap/.31:lap<2.741?1:Math.max(0,1-(lap-2.741)/.31)
      const sings=larger&&lap>.807&&lap<1.677
      const inspect=d2<8?.521:0
      b.position.x=s*(hop-.5)*.298
      b.position.y=.009+.098*sin(PI*hop)
      b.rotation.y=PI*hop+.412+.3*sin(t*.614)
      b.rotation.z=.091*sin(4*t)+.079*sin(PI*hop)
      head.rotation.z=sings?.69+.153*sin(t*42):.211*cos(t*4.3)-.361*Math.max(0,sin(t*1.737))
      head.rotation.y=.443*Math.tanh(3.38*sin(t*3.64))+inspect
      if(larger&&d2<187&&lap>=.807&&lap-.807<Math.min(dt,.188)){
        tradeCue(time,q,'chirp',.244,1.128+index*.081,13.6)
      }
    }
  })
}

function hanging(shop:Shop,x:number,n:number,base:number,c:number){
  const {work,f}=shop,p=f.pos,b=work.wood,metal=work.iron
  const r=.417,top=base+.584
  turnings(b,c,f,x,n,[[base,0],[base,.429],[base+.121,.429],[base+.124,0]],18)
  b.post(0x927951,f.point(x,n),base+.119,base+.132,.392,.392,15)
  for(const [y,s]of [[base+.044,.442],[base+.121,.438],[top,.423]]){
    turnings(metal,brass,f,x,n,[[y-.014,s],[y+.013,s]],18)
  }
  const cap=top+.376
  const rib=(i:number,j:number)=>{
    const theta=i*PI/12,a=j*PI/8
    return p(x+r*sin(theta)*cos(a),top+.373*sin(a),n+r*cos(theta)*cos(a))
  }
  for(let i=0;i<24;i++){
    const a=PI*i/12
    const u=x+r*sin(a),v=n+r*cos(a)
    rod(metal,iron,p(u,base+.117,v),p(u,top,v),.006,3)
    if(i%2===0)for(let j=0;j<4;j++)rod(b,oak,rib(i,j),rib(i,j+1),.012,3)
  }
  turnings(metal,brass,f,x,n,[[cap-.034,.077],[cap+.007,.067],[cap+.068,.026]],9)
  rod(metal,iron,p(x,cap+.044,n),p(x,2.489,n),.016,6)
  perch(shop,x,base+.316,n,true,shop.rnd()<.526?0:2)
}

function boxCage(b:Batch,shop:Shop,x:number,n:number,h:number){
  const {work,f,paint}=shop
  b.box(umber,f,x,h+.044,n,.793,.087,.438)
  b.box(paint,f,x,h+.578,n,.811,.092,.464)
  for(const s of [-1,1]){
    b.box(paint,f,x+.373*s,h+.317,n,.048,.495,.418)
    for(let i=0;i<12;i++){
      const u=x+(i-5.5)*.06,v=n+s*.198
      rod(work.iron,iron,f.pos(u,h+.061,v),f.pos(u,h+.549,v),.006,3)
    }
    b.tri(oak,f.pos(x-.397,h+.617,n+s*.201),f.pos(x,h+.78,n+s*.201),f.pos(x+.397,h+.617,n+s*.201))
    b.quad(0x764331,f.pos(x,h+.78,n-.234),f.pos(x,h+.78,n+.234),f.pos(x+s*.409,h+.611,n+.234),f.pos(x+s*.409,h+.611,n-.234))
  }
  perch(shop,x,h+.237,n,false,1)
}

export function birdSeller(shop:Shop){
  const {work,f,x,s,n,side,rnd,put,set,table,actor,paint}=shop
  const base=table(x,n,2.514,.857,.896)
  for(const dir of [-1,1]){
    work.wood.box(umber,f,x+dir*1.109,1.653,n,.098,1.693,.133)
    work.iron.box(brass,f,x+dir*1.109,2.379,n,.108,.056,.145)
  }
  work.wood.box(oak,f,x,2.456,n,2.584,.103,.119)
  hanging(shop,x-s*.556,n,1.033,paint)
  const other=table(side,n-.277,1.033,.718,.65)
  boxCage(work.wood,shop,side,n-.277,other)
  put(rnd()<.5?'daisies':'roseTray',x+s*.623,base,n,.046,.818)
  put('bowl',x,base,n+.163,.471,.784)
  const pos=x+s*.184
  actor(pos,n-.772,x+s*.253,n,rnd()>.5?6:5,'browse')
  if(rnd()<.621)actor(side,n+.539,x,n,19,'watch')
  set('wicker',x-s*1.567,n+.449,.331)
  set('sack',x-s*1.422,n-.568,.381)
  set('plantpot',side+s*.273,n-1.446,.134,1.644)
  put('posy',side+s*.273,.314,n-1.446,.441,1.382)
}
