import {type Wing} from '../courts'
import {along,dist} from '../geometry'
import {sides,shifted} from '../mason'
import {dress} from '../models'
import {shaft,soffit} from '../palace/dressed'
import {course} from '../moulding'
import {beds,lunette,type Hole} from '../palace/masonry'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {overheadGate} from '../world'
import {groundContact} from '../traffic'
import {lantern} from '../svane/lamps'
import {rectangle,colonnade,axis,edge,lines,pillars,pavilion,road,span,pt,type Palace} from './site'
import {buff,cream,tile,paint} from './facade'

// Harsdorff's timber shafts were painted to resemble stone. Cut the
// flutes directly into the tapered shaft, keeping a narrow flat between
// the channels and leaving the volutes to the original Ionic capital.
function column({body,trim}:YardWork,u:number,n:number){
  const f=colonnade,p=f.point(u,n),cream=0xe8dec9
  body.stone.box(0xd0bea1,f,u,1.103,n,1.438,.283,1.438)
  shaft(trim.stone,cream,p,[[1.232,.68],[1.271,.735],[1.365,.738],[1.413,.649],
    [1.459,.589],[1.536,.582],[1.574,.618],[1.659,.657],[1.692,.633],[1.727,.598]],24)
  body.stone.post(buff,p,1.232,1.729,.652,.569,20)
  const neck=9.107
  for(let i=0;i<24;i++){
    const at=(k:number,t:number)=>{
      const a=(i+[0,.09,.335,.564,.846,1][k])*Math.PI/12
      const r=.598-.087*t+.015*Math.sin(t*Math.PI)-[0,0,.034,.044,.032,0][k]
      return f.pos(u+Math.cos(a)*r,1.716+t*(neck-1.716),n+Math.sin(a)*r)
    }
    for(let k=0;k<5;k++)for(const t of [0,.5]){
      body.stone.quad(k===0?0xf9ecd0:k===2?0xd4c9b2:cream,at(k,t),at(k,t+.5),at(k+1,t+.5),at(k+1,t))
    }
  }
  shaft(body.stone,cream,p,[[9.021,.515],[9.053,.56],[9.119,.56],[9.151,.516],[9.843,.602]],24)
  body.stone.box(cream,f,u,9.842,n,1.357,.224,1.379)
  dress(f)('ionic',u,neck,n,0,1.473)
}

export function bridge(work:YardWork){
  const {body,trim}=work,f=colonnade,m=65.891-edge
  const w=2*road,d=9.364
  overheadGate(rectangle(axis,-65.891,0,d,w),9.788)
  for(const a of pillars){
    const u=a+road
    for(const [y,h,r,c] of [[.391,.78,1.595,0x948677],[.106,.201,1.637,0x80766b],
      [.8,.127,1.62,0xb5a481],[.908,.138,1.667,cream]]){
      body.stone.box(c,f,u,y,m,r,h,d)
    }
    groundContact(f.point(u,m),Math.atan2(f.dz,f.dx),1.822,9.757,.879)
    for(const x of lines)column(work,u,x-edge)
    // A witness counted eight lights in October 1837. The brackets
    // and position on the two outer rows are reconstructed.
    for(const s of sides){
      const x=-65.891+s*4.454
      lantern(work,along(pt(x,a),pt(x,a-s)),0,3.357,.809,.821)
    }
    body.wood.box(buff,f,u,10.031,m,1.442,.367,d)
    for(const s of sides){
      for(const x of [1,3,5,7,9])trim.stone.box(0x756c61,f,u+s*.798,.469,x,.014,.512,.023)
      const g=along(f.point(u+s*.719,m-s*d/2),f.point(u+s*.719,m+s*d/2))
      course(trim.wood,cream,g,0,d,9.982,[[-.139,-.047],[-.139,.043],[-.087,.092],[.038,.106],[.112,.178],[.114,-.049]])
    }
  }
  body.wood.box(cream,f,road,10.642,m,w,1.113,d)
  body.get('sheet').box(0x706960,f,road,11.237,m,w,.138,d+.467)
  for(const v of lines)body.wood.box(cream,f,road,10.013,v-edge,w,.322,1.309)
  for(const s of sides){
    const v=m+s*d/2
    const front=along(f.point(road-s*road,v),f.point(road+s*road,v))
    course(body.stone,cream,front,0,w,10,[
      [-.143,-.1],[-.133,.191],[-.036,.203],[.008,.124],[.073,.161],
      [.091,.129],[.233,.131],[.268,.252],[.421,.298],[.464,.191],[.919,.177],
      [.99,.367],[1.083,.399],[1.113,.49],[1.202,.497],[1.222,-.023]
    ])
    course(body.wood,0x847564,front,0,w,10.859,[[0,.163],[.067,.33],[.093,.361],[.132,.167]])
    for(let i=0;i<107;i++)trim.stone.box(buff,front,(i+.5)*w/107,10.795,.193,.111,.169,.208)
    for(let i=0;i<8;i++)dress(front)('shellKey',w*(i+.5)/8,10.742,.34,0,.293)
  }
  // Returns on the pavilion walls preserve the two passages beside the
  // outer rows of columns. Keep the coffers above the carriage clearance.
  for(const side of sides){
    const g=along(f.point(road+side*road,m-side*d/2),f.point(road+side*road,m+side*d/2))
    for(const x of [.537,d-.537]){
      body.stone.box(buff,g,x,5.324,.063,.982,9.071,.188)
      body.stone.box(0xa8967d,g,x,.495,.095,1.089,1.005,.256)
      for(let j=0;j<20;j++)course(trim.stone,cream,g,x-.514,x+.514,1.026+j*.439,[
        [-.018,.126],[.021,.187],[.392,.187],[.418,.121]
      ])
    }
  }
  for(const i of [0,1,2])for(const j of [0,1]){
    const u=road+(pillars[i]+pillars[i+1])/2,v=(lines[j]+lines[j+1])/2-edge
    soffit(body.stone,f,u,10.082,v,pillars[i+1]-pillars[i]-1.658,lines[j+1]-lines[j]-1.312)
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
    const front:Exterior={family:'stone',colour:0xcebc9d,wood:paint,bays:3,rows:[[2.069,4.86],[7.065,10.145]],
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
      const bays=frame===c?2:3,cuts:Hole[]=[]
      for(let j=0;j<bays;j++){
        const x=(j+.5)*l/bays,gate=bays===3&&j===1
        if(gate)cuts.push({x,y:0,w:3.789,h:5.392})
        else{
          cuts.push({x,y:2.012,w:1.689,h:3.037},{x,y:.417,w:1.366,h:.814})
          course(stone,cream,frame,x-1.026,x+1.026,4.86,[
            [.097,.048],[.146,.174],[.266,.227],[.286,.211],[.302,-.006]
          ])
        }
        for(const s of sides)w.trim.stone.box(cream,frame,x+s*.822,10.094,.109,.163,.352,.137)
      }
      beds(w,frame,l,cuts,.269,.429,14)
      course(stone,cream,frame,0,l,5.864,[[-.139,-.016],[-.102,.165],[.013,.259],[.114,.311],[.119,-.02]])
      course(stone,cream,frame,0,l,height,[[-.389,.03],[-.317,.198],[-.193,.253],[-.108,.353],[.024,.391],[.074,.136]])
      stone.box(cream,frame,l/2,6.051,.095,l,.203,.382)
      stone.box(buff,frame,l/2,6.173,.067,l,.091,.249)
      stone.box(buff,frame,l/2,height+.221,.043,l,.506,.423)
      stone.box(cream,frame,l/2,height+.477,.089,l,.15,.551)
      for(const s of sides){
        const x=l*.5+s*(l*.5-.602)
        stone.box(buff,frame,x,8.409,.049,.427,4.397,.259)
        stone.box(cream,frame,x,6.368,.131,.574,.371,.342)
        stone.box(cream,frame,x,height-.51,.131,.593,.276,.373)
        dress(frame)('urn',l*.5+s*(l*.5-.808),height+.546,.112,0,1.423)
      }
    }
    stables(w,h,stable,id+40,true)
  }
  for(const [i,wing] of h.service.entries())stables(w,h,wing,h.number+250+30*i,false)
}
