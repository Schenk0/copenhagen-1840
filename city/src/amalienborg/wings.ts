import {type Wing} from '../courts'
import {along,dist} from '../geometry'
import {sides,shifted} from '../mason'
import {dress} from '../models'
import {ionicColumn} from '../order'
import {lunette} from '../palace/masonry'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {overheadGate} from '../world'
import {groundContact} from '../traffic'
import {rectangle,colonnade,axis,edge,lines,pillars,pavilion,road,span,type Palace} from './site'
import {buff,cream,tile,paint} from './facade'

export function bridge({body,trim}:YardWork){
  const f=colonnade,m=65.891-edge
  const w=2*road,d=9.364
  overheadGate(rectangle(axis,-65.891,0,d,w),9.788)
  for(const a of pillars){
    const u=a+road
    for(const [y,h,r] of [[.433,.862,1.595],[.904,.136,1.667]]){
      body.stone.box(y<.45?0x998b7c:buff,f,u,y,m,r,h,d)
    }
    const p=f.point(u,m)
    groundContact(p,Math.atan2(f.dz,f.dx),1.822,9.757,.879)
    for(const x of lines)ionicColumn(body,trim,f,u,x-edge,.964,8.991,cream,1.473)
    body.wood.box(buff,f,u,10.031,m,1.442,.367,d)
    for(const s of sides){
      for(const x of [1,3,5,7,9])trim.stone.box(0x756c61,f,u+s*.798,.421,x,.014,.814,.023)
    }
  }
  body.wood.box(cream,f,road,10.642,m,w,1.113,d)
  body.get('sheet').box(0x706960,f,road,11.237,m,w,.138,d+.467)
  for(const v of lines)body.wood.box(cream,f,road,10.013,v-edge,w,.322,1.309)
  for(const s of sides){
    const v=m+s*d/2
    for(const [h,y,r] of [[9.982,.236,.127],[10.272,.138,.214],[10.441,.143,.313],
        [10.977,.197,.693],[11.123,.191,.887]]){
      body.wood.box(cream,f,road,h,v,w,y,r)
    }
    for(let i=0;i<107;i++)trim.wood.box(buff,f,(i+.5)*w/107,10.805,v,.118,.187,.426)
    for(let i=0;i<8;i++)dress(f)('shellKey',w*(i+.5)/8,10.742,v+s*.415,s>0?0:Math.PI,.224)
  }
  for(const v of [3.1,6.928]){
    for(const u of [road-5.451,road,road+5.451]){
      for(const s of sides){
        trim.wood.box(buff,f,u+1.689*s,10.04,v,.172,.143,1.949)
        trim.wood.box(buff,f,u,10.04,v+s*.888,3.319,.143,.181)
      }
    }
  }
}

function stables(w:YardWork,h:Palace,b:Wing,id:number,street:boolean){
  const p=b.p,f=along(p[0],p[1]),length=dist(p[0],p[1])
  const bays=Math.round(length/3.386)
  const door=[1,bays-2]
  const side:Exterior={family:'render',colour:h.t>0?0xd4c19e:0xcbac82,bays,rows:[[1.197,3.137]],
    surrounds:true,wood:paint,door,shutter:[0,bays-1]}
  const yard={...side,colour:0xd9c298,door:[0,Math.floor(bays*.5)]}
  buildWing(w,b,{front:street?{...side,closed:true}:side,back:street?yard:undefined,
    end:{...side,bays:2,door:[]},otherEnd:{...side,bays:2,door:[]},
    roof:{high:4.883,rise:3.182,tile:h.s>0?0x774938:tile,hip:.096,stacks:[.203,.713],
      dormers:street?[]:[length*.32,length*.65]}},id)
  if(street){
    // Slit fanlights in the blind courtyard enclosures on Amaliegade.
    const spacing=length/bays
    for(let i=0;i<bays;i++){
      const x=spacing*i
      w.body.stone.box(buff,f,x+.235,2.447,.041,.354,4.494,.202)
      if(i%2!==1)continue
      const u=x+spacing*.5+.164
      lunette(w,shifted(f,0,.307),{x:u,y:3.245,h:.684,w:1.393},id+i,buff)
      w.body.stone.box(cream,f,u,3.183,.213,1.768,.104,.364)
    }
  }
}

export function ranges(w:YardWork,h:Palace){
  for(const [i,{port,cap,stable,heads:f}] of h.fronts.entries()){
    const id=h.number+78*i
    const front:Exterior={family:'stone',colour:buff,wood:paint,bays:3,rows:[[2.069,4.86],[7.065,10.145]],
      surrounds:true,cellar:true}
    const capDesign={...front,bays:2}
    const office:Exterior={...front,family:'render',colour:0xd8c6a9}
    buildWing(w,port,{front,back:office,entry:{spring:4.216,rise:.468,colour:paint},
      roof:{high:10.951,rise:.291,tile,hip:.217}},id)
    const capSide={...front,bays:3}
    buildWing(w,cap,{front:capDesign,back:{...office,bays:2,door:[1]},end:capSide,otherEnd:capSide,
      roof:{high:11.298,rise:3.014,tile,stacks:[.5]}},id+28)
    const c=along(cap.p[0],cap.p[1]),stone=w.body.stone
    dress(f)('shellKey',span*.5,4.984,.167,0,1.043)
    for(const [frame,l,height] of [[c,pavilion,11.298],[f,span,10.951]] as const){
      stone.box(cream,frame,l/2,6.051,.095,l,.203,.382)
      stone.box(buff,frame,l/2,6.173,.067,l,.091,.249)
      stone.box(buff,frame,l/2,height+.221,.043,l,.506,.423)
      stone.box(cream,frame,l/2,height+.477,.089,l,.15,.551)
      for(const s of sides){
        const x=l*.5+s*(l*.5-.492)
        stone.box(buff,frame,x,8.409,.049,.427,4.397,.182)
        dress(frame)('urn',l*.5+s*(l*.5-.808),height+.546,.112,0,1.423)
      }
    }
    stables(w,h,stable,id+40,true)
  }
  for(const [i,wing] of h.service.entries())stables(w,h,wing,h.number+250+30*i,false)
}
