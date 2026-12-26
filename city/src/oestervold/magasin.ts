import type {Group} from 'three'
import {gun} from '../exercise/camp'
import {type Frame} from '../geometry'
import {Work} from '../mason'
import {dress} from '../models'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {aisle,at,axis,carriages,depth,doors,local,pt,signs,span,unit} from './site'

const oak=0x5c4232,iron=0x483e34,paint=0x6a4934,soot=0x897566,tiles=0x843622
const high=3.651,peak=7.633
const tones=[0xd6c6a9,0xcbbb9d,0xc4b494,0xdacdb4,0xd0bea1]

function leaves({body,trim}:YardWork,f:Frame,x:number,v:number,width:number,top:number){
  const k=width/2
  for(const s of signs){
    const l=x+s*(k+.19)
    body.wood.box(oak,f,l,top*.5,v,.281,top,.41)
    const m=l+s*(k/2-.121)
    body.wood.box(0x754533,f,m,top*.5,v+.312,k,top-.128,.08)
    for(const y of [.37,top*.5,top-.46])
      trim.iron.box(iron,f,m-s*.098,y,v+.366,k-.29,.069,.074)
    beam(trim.wood,paint,f.pos(m-.754*s,.358,v+.374),f.pos(m+.722*s,top-.432,v+.374),.112,.078)
  }
  body.wood.box(oak,f,x,top+.138,v,width+.681,.268,.469)
}

function shutter({body,trim}:YardWork,i:number,s:number,v:number){
  const x=(i+.5)*unit,f=axis
  const gap=.684,bottom=1.301,top=2.527
  const skin=body.get('whitewash'),wood=body.wood
  const colour=tones[(i+(s>0?3:0))%tones.length]
  skin.box(colour,f,x,(top+high)/2,v,unit,high-top,.218)
  skin.box(0xb49878,f,x,(.444+bottom)/2,v,unit,bottom-.444,.218)
  body.stone.box(soot,f,x,.186,v,unit,.517,.268)
  wood.box(oak,f,x,.501,v,unit,.149,.303)
  for(const d of signs){
    const r=(.5*unit-gap)
    skin.box(colour,f,x+d*(gap+r/2),(bottom+top)/2,v,r,top-bottom,.218)
    wood.box(paint,f,x+d*gap,(bottom+top)/2,v,.093,top-bottom,.285)
  }
  for(const y of [top,bottom])wood.box(paint,f,x,y,v,1.533,.134,.328)
  if(i%6===0||i%11===4){
    body.wood.box(i%2?0x684139:0x5c5b46,f,x,1.906,v,1.336,1.219,.136)
    trim.wood.box(oak,f,x,1.906,v,.031,1.219,.243)
    return
  }
  for(const d of signs){
    const panel=x+d*1.082
    body.wood.box(i%4?0x795044:0x706d51,f,panel,1.906,v+.177*s,.654,1.161,.089)
    for(const y of [1.546,2.284])trim.iron.box(iron,f,panel,y,v+.233*s,.587,.053,.037)
    trim.iron.box(iron,f,x+d*.345,1.923,v,.034,1.19,.038)
  }
  wood.box(oak,f,x,1.906,v,.064,1.181,.119)
  trim.iron.box(iron,f,x,2.107,v,1.342,.038,.041)
}

function frame({body,trim}:YardWork,x:number,brace:boolean){
  for(const s of signs){
    const v=s>0?depth:0
    body.wood.box(oak,axis,x,1.761,v,.201,3.664,.347)
    body.stone.box(0x978369,axis,x,.259,v,.34,.586,.431)
    if(brace){
      beam(trim.wood,oak,axis.pos(x,2.071,v-.121*s),axis.pos(x,3.206,v-1.189*s),.173,.167)
      trim.iron.box(iron,axis,x,2.771,v+.188*s,.283,.062,.047)
    }
  }
  body.wood.box(0x694839,axis,x,3.289,aisle,.219,.246,depth+.771)
}

function gable(w:YardWork,s:number){
  const {body,trim}=w
  const f=s>0?at(span,depth,span,0):at(0,0,0,depth)
  const p=f.pos
  leaves(w,f,aisle,0,3.823,3.057)
  for(const k of signs){
    const x=aisle+k*(aisle-.919)
    body.get('straw').box(0xba9e72,f,x,1.766,0,1.845,3.79,.245)
    trim.stone.box(soot,f,x,.252,.073,1.866,.54,.331)
    dress(f)('lantern',x,2.871,.593,0,1.142)
  }
  body.wood.box(0x584336,f,aisle,3.58,0,depth+.478,.516,.354)
  body.wood.tri(paint,p(0,high,0),p(aisle,peak,0),p(depth,high,0))
  for(let i=-9;i<=9;i++){
    const u=i*.369,h=(1-Math.abs(u)/aisle)*(peak-high)
    trim.wood.box(i%2?0x78523e:0x704836,f,aisle+u,high+h/2,.073,.352,h,.137)
  }
  for(const k of signs){
    const x=aisle+k*.74
    body.wood.box(0x47483d,f,x,4.889,.188,1.43,2.112,.169)
    for(const y of [4.23,5.537])trim.iron.box(iron,f,x,y,.278,1.123,.081,.037)
    beam(body.wood,oak,p(aisle+k*(aisle+.254),high-.201,.176),p(aisle,peak,.176),.211,.233)
  }
  body.wood.box(oak,f,aisle,6.17,.498,.203,.208,1.41)
  trim.iron.post(iron,f.point(aisle,1.049),5.584,6.21,.026)
}

function length(w:YardWork,start:number,stop:number){
  const {body}=w,f=axis
  const a=start*unit,b=stop*unit,x=(a+b)/2
  // Keep the granites and the overhead planks at a consistent scale
  // through all four sections, even where the gates admit direct light.
  for(const boards of [true,false]){
    const slab=body.get(boards?'floorboards':'graniteSetts')
    const start=slab.xyz.length
    if(boards)slab.box(0x715338,f,x,3.487,aisle,b-a,.143,depth)
    else slab.box(0xc3ac91,f,x,-.021,aisle,b-a,.088,depth-.08)
    for(let i=start,j=start*2/3;i<slab.xyz.length;i+=3,j+=2){
      const [u,v]=local([slab.xyz[i],slab.xyz[i+2]])
      slab.uv[j]=u*.331
      slab.uv[j+1]=v*.331
    }
  }
  body.roof.box(tiles,f,x,peak,aisle,b-a,.17,.285)
  for(const s of signs){
    const v=s>0?depth:0
    const outer=v+.358*s
    body.roof.quad(tiles,f.pos(a,high-.238,outer),f.pos(a,peak,aisle),
      f.pos(b,peak,aisle),f.pos(b,high-.238,outer),b-a,5.68)
    body.wood.box(0x49382f,f,x,3.486,v,(b-a),.264,.47)
    body.wood.box(0x7d6953,f,x,3.416,outer,(b-a),.213,.142)
    for(let i=start;i<stop;i++){
      const u=(i+.5)*unit
      if(doors.includes(i)&&(s>0||i===doors[0]||i===doors[3])){
        const g=s>0?axis:at(0,0,-1,0)
        leaves(w,g,u*s,v,3.587,3.086)
        body.wood.box(0x574232,f,u,3.443,v,unit,.333,.414)
      }else shutter(w,i,s,v)
      if(i%9===6){
        const d=1.86
        const fv=v-1.32*s
        body.get('sheet').quad(0x55504a,f.pos(u-.334,high+1.267,fv),f.pos(u-.334,high+1.362,fv),
          f.pos(u+.334,high+1.362,fv),f.pos(u+.334,high+1.267,fv),.668,.095)
        body.wood.box(0x4c433c,f,u,high+1.321,v-d*s,.691,.25,1.187)
      }
    }
  }
  for(let i=start;i<stop;i++)frame(w,i*unit,true)
  if(!start)gable(w,-1)
  if(stop===100){
    frame(w,span,false)
    gable(w,1)
  }
}

// The light bake calls this same entry point, including the field pieces.
export function buildMagasin(parent:Group){
  for(let i=0;i<100;i+=25){
    const body=new Work(),trim=new Work(),w={body,trim}
    const centre=pt((i+12.5)*unit,aisle)
    length(w,i,i+25)
    for(const [j,g] of carriages.entries()){
      const u=(g.f.x-axis.x)*axis.dx+(g.f.z-axis.z)*axis.dz
      if(u>=i*unit&&u<(i+25)*unit)gun(w,g.f,j%2?0:3)
    }
    body.finish(parent,'Reberbanen',centre,516)
    trim.finish(parent,'Reberbanen · beslag',centre,128)
  }
}
