import {plankSpans} from './garden/site'
import {greenSpan} from './rosenborg/water'
import {marbleBridge} from './ridebane/bridge'
import * as T from 'three'
import {Batch,along,type Frame,dist,type V,random} from './geometry'
import {barrier,bridges,highDeck,prop} from './world'
import {rod} from './moulding'
import {Docks,ring,beam} from './timbers'
import {stone} from './siding'
import {waterline} from './landing'

const iron=0x343338
const pins=0x675343
const timber=0x746048
const sides=[-1,1]
const halfSpan=4.535

function winch(b:Batch,f:Frame,u:number,h:number,n:number,s:number){
  const at=(x:number,y:number,v:number)=>f.pos(u+x,h+y,n+v*s)
  for(const z of [-.106,.108]){
    for(const dir of sides)rod(b,iron,at(dir*.22,.013,z),at(dir*.047,.461,z),.045)
    rod(b,iron,at(-.112,.384,z),at(.118,.384,z),.052)
  }
  rod(b,pins,at(0,.388,-.20),at(0,.388,.196),.072,12)
  rod(b,iron,at(0,.388,-.09),at(0,.388,.09),.123,16)
  for(const j of [-3,-2,-1,0,1,2,3]){
    rod(b,0x523f30,at(0,.388,.025*j),at(0,.388,.025*j+.019),.132,12)
  }
  const a=at(0,.388,-.169)
  ring(b,iron,f,u,h+.388,n-.169*s,.331,.033,0,24)
  for(let i=0;i<8;i++){
    const t=i*Math.PI*.25+.31
    const x=.33*Math.sin(t),y=.388+.33*Math.cos(t)
    rod(b,iron,a,at(x,y,-.169),.016)
    if(i===5)rod(b,timber,at(x,y,-.156),at(x,y,-.333),.026,9)
  }
}

function pillar(b:Batch,f:Frame,u:number,h:number,n:number){
  const a=(r:number,y:number)=>[f.pos(u-r,h+y,n-r),f.pos(u+r,h+y,n-r),
    f.pos(u+r,h+y,n+r),f.pos(u-r,h+y,n+r)]
  const levels=[[.387,0],[.387,.148],[.324,.184],[.324,.573],[.301,.592],[.224,4.087],
    [.251,4.122],[.251,4.176],[.302,4.206],[.323,4.276],[.323,4.359],[.187,4.406]]
  for(let i=1;i<levels.length;i++){
    const low=a(levels[i-1][0],levels[i-1][1]),high=a(levels[i][0],levels[i][1])
    for(let j=0;j<4;j++)b.quad(i===3?0xab9d86:0xd9c7a6,low[j],high[j],high[(j+1)%4],low[(j+1)%4])
    if(i===levels.length-1)b.quad(0x95836b,high[0],high[1],high[2],high[3])
    if(i===1)prop(low.map(([x,,z])=>[x,z]))
  }
}

function leafChain(b:Batch,f:Frame,base:number,n:number,u:number,y:number){
  const h=base+3.983
  const p=(s:number)=>f.pos(u*s+basePosition*(1-s),h*(1-s)+y*s-.247*s*(1-s),n)
  const basePosition=Math.sign(u)*halfSpan
  for(let i=0;i<11;i++)rod(b,iron,p(i/11),p((i+1)/11),.014,6)
}

// Two vaulted openings in each approach. The stone arches can be seen
// below the yellow edge beams in Petersen and a later Budtz Müller view.
function approach(d:Docks,f:Frame,s:number,w:number,mid:number,y:(u:number)=>number){
  const n=w*.5-.116
  const p=(u:number,h:number,t:number)=>f.pos(s*u,h,t)
  const faces=[
    [6.25,10.75,.403],
    [11.53,15.78,-.043]
  ]
  const base=waterline-.928
  const ash=0xaa967b
  const archThickness=.256
  const top=(u:number)=>y(u)-.273
  for(const [a,b] of [[6.05,6.259],[10.742,11.538],[15.771,mid]]){
    const rising=top(a)
    for(const dir of sides){
      const z=dir*n
      d.wall.quad(ash,p(a,base,z),p(b,base,z),p(b,top(b),z),p(a,rising,z))
      d.wall.quad(ash,p(a,rising,z),p(b,top(b),z),p(b,top(b),-z),p(a,rising,-z))
    }
    for(const u of [a,b])d.wall.quad(0x95836b,p(u,base,n),p(u,base,-n),p(u,top(u),-n),p(u,top(u),n))
  }
  for(const [a,b,high] of faces){
    const u=(a+b)*.5,r=(b-a)*.5,spring=high-r
    const count=21
    const m=(angle:number,extra:number,z:number)=>p(u+(r+extra)*Math.cos(angle),spring+(r+extra)*Math.sin(angle),z)
    for(let i=0;i<count;i++){
      const lo=Math.PI*i/count,hi=Math.PI*(i+1)/count
      d.wall.quad(0x86765f,m(lo,0,-n),m(hi,0,-n),m(hi,0,n),m(lo,0,n))
      for(const dir of sides){
        const z=dir*n
        const rise=(t:number)=>{
          const x=u+r*Math.cos(t)
          return p(x,top(x),z)
        }
        d.wall.quad(ash,m(lo,0,z),m(hi,0,z),rise(hi),rise(lo))
        const j=z+dir*.036
        const c=i%4===0?0xc1b090:0xb39c81
        d.wall.quad(c,m(lo+.002,0,j),m(hi-.002,0,j),m(hi-.002,archThickness,j),m(lo+.002,archThickness,j))
        d.wall.quad(ash,m(lo,0,z),m(hi,0,z),m(hi,0,j),m(lo,0,j))
      }
    }
  }
  for(const dir of sides){
    const z=dir*(n+.013)
    const v=(u:number)=>p(u,y(u)-.253,z)
    beam(d.pine,0xc3ac77,v(6.78),v(mid-1.43),.248,.279)
    beam(d.pine,0xb7a06b,v(mid-1.43),v(mid),.248,.268)
    for(const u of [8.52,10.11,11.97,13.68,15.86]){
      d.iron.box(0x625442,f,u*s,y(u)-.247,z,.116,.289,.27)
    }
  }
}

// In Neubourg's 1840 photograph the two halves meet on a ridge. Four
// tapered uprights flank the moving leaves, each beside an exposed windlass.
function hoejbro(g:T.Group,d:Docks,axis:Frame,l:number,w:number){
  const mid=l*.5
  const f=along(axis.point(mid,0),axis.point(l,0))
  const p=f.pos
  const ashlar=new Batch()
  const at=(u:number)=>highDeck(mid+u,l)
  for(const side of sides){
    const u=side*halfSpan,h=at(u),v=side*4.881
    approach(d,f,side,w,mid,at)
    d.wall.box(0x887c67,f,v,(waterline+h-.6)*.5,0,2.894,h-.6-waterline,w+.62)
    for(let i=0;i<6;i++){
      const delta=(h-.55-waterline)/6
      const y=waterline+(i+.5)*delta
      const count=i%2?4:5
      const size=(w+.78)/count
      for(let j=0;j<count;j++){
        d.wall.box((j+i)%3?0x948975:0xa69b88,f,v,y,(j+.5-count*.5)*size,
          3.016-.026*i,delta-.011,size-.015)
      }
    }
    d.wall.box(0xc3b091,f,v,h-.497,0,3.18,.208,w+.993)
    d.wall.box(0xa89984,f,v,h-.364,0,3.026,.111,w+.874)
    for(const s of sides){
      const n=s*(w*.5-.155)
      pillar(ashlar,f,u,h,n)
      rod(d.iron,iron,p(u,h+3.933,n-.257),p(u,h+3.933,n+.257),.048,9)
      leafChain(d.iron,f,h,n+s*.088,side*.272,at(.272)+.143)
      const crank=u+side*1.142
      winch(d.iron,f,crank,at(crank),n-.216*s,s)
      rod(d.iron,iron,p(u+side*.151,h+3.948,n-.13*s),p(crank,at(crank)+.39,n-.216*s),.024)
      for(const height of [.74,2.914,3.39]){
        rod(d.iron,pins,p(u,h+height,n-.318),p(u,h+height,n+.318),.024)
      }
      const lock=(x:number)=>p(x,at(x)+.082,n)
      rod(d.iron,iron,lock(u+side*.483),lock(u+side*2.311),.077)

    }
    for(const i of [-3,-2,-1,0,1,2,3]){
      const n=i*(w-.392)/6
      for(const [a,b] of [[.021,4.676],[4.681,mid]]){
        const y=(s:number)=>at(s)-.276
        beam(d.pine,i===-3||i===3?0xd3b576:0x5d4933,p(side*a,y(a),n),p(side*b,y(b),n),.292,.304)
      }
    }
    for(const s of sides){
      const n=s*(w*.5-.108)
      for(let j=0;j<21;j++){
        const x=side*(.326+.873*j)
        rod(d.iron,iron,p(x,at(x)-.242,n),p(x,at(x)-.242,n+.105*s),.024)
      }
    }
  }
  ashlar.mesh(g,stone)
}

export function crossings(g:T.Group){
  const r=random(1839)
  for(const [i,[x,z,u,v,w]] of bridges.entries()){
    if(bridges[i]===greenSpan||plankSpans.includes(bridges[i]))continue
    if(i===3){marbleBridge(g);continue}
    const d=new Docks(),b=d.pine
    const l=dist([x,z],[u,v]),f=along([x,z],[u,v])
    const gate=i===21||i===23,main=i===0,y=(s:number)=>main?highDeck(s,l):.109
    const count=Math.ceil(l/(main?.553:.81))*2
    for(let j=0;j<count;j++){
      const t=l*(j+.5)/count,width=l/count
      const h=y(t)-.065
      const colour=[0x8c785f,0x998365,0x967f63,0x8f7a5e,0x83684b][Math.floor(r()*5)]
      beam(b,colour,f.pos(t,h,-w*.5),f.pos(t,h,w*.5),width-(j===count/2||j===count/2-1?.026:.004),.132,main?.008:0)
      if(main){
        for(const s of sides){
          for(const n of [.083,1.49,w*.5-.124]){
            d.iron.post(pins,f.point(t+.059*s,n*s),y(t)-.003,y(t)+.005,.017,.017,6)
          }
        }
      }
    }
    for(const s of sides){
      const n=(w/2-.16)*s
      barrier([f.point(0,n),f.point(l,n)],'rail')
      const posts=Math.ceil(l/(main?3.7:4.7))*2
      for(let j=0;j<=posts;j++){
        const t=l*j/posts
        const base=y(t)
        if(main){
          if(Math.abs(Math.abs(t-l*.5)-halfSpan)<.46||Math.abs(Math.abs(t-l*.5)-5.67)<.373)continue
          d.iron.post(iron,f.point(t,n),base,base+1.013,.028,.021,7)
          d.iron.post(iron,f.point(t,n),base+.01,base+.118,.054,.047)
          d.iron.post(iron,f.point(t,n),base+1.021,base+1.09,.043,.018)
        }else b.box(gate?0x754133:0x4c4236,f,t,base+.341,n,.16,1.629,.16)
      }
      for(const h of [.207,.581,1.023]){
        if(main){
          for(let j=0;j<2;j++){
            const start=l*j*.5,end=start+l*.5
            for(const [a,c] of [[start,start+1.47],[start+1.47,end-1.47],[end-1.47,end]]){
              rod(d.iron,iron,f.pos(a,y(a)+h,n),f.pos(c,y(c)+h,n),h>1?.026:.014)
            }
          }
        }else beam(d.pine,gate?0x804632:0x6a543f,f.pos(0,.109+h,n),f.pos(l,.109+h,n),.127,.106)
      }
      if(!main){
        beam(b,0x594734,f.pos(0,-.17,n),f.pos(l,-.17,n),.304,.331)
        const spans=Math.max(2,Math.round((l-6.2)/5.8))
        for(let j=0;j<spans;j++){
          const t=3.1+(j+.5)*(l-6.2)/spans
          if(gate&&t<59)continue
          for(const v of [n,n*.32]){
            beam(b,0x57412f,f.pos(t,-1.774,v),f.pos(t,-.353,v),.312,.317,0,f)
            for(const dir of sides){
              beam(b,0x735233,f.pos(t,-1.089,v),f.pos(t+dir*1.84,-.176,v),.162,.172,0)
            }
          }
        }
      }
    }
    if(main)hoejbro(g,d,f,l,w)
    d.finish(g)
  }
}
