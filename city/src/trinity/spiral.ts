import {along, Batch,clamp,dist} from '../geometry'
import {type Work,arch,archFace,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {gunmetal,pointed} from './carving'
import {continuous,vault,brickRoad} from './finishes'
import {collections} from './history'
import {cellar,core,deck,floor,inside,landing,polar,ring,stair,tangent,tau} from './site'

function winding(b:Work){
  const pavement=new Batch(), lime=new Batch()
  const course=(turn:number,r:number)=>polar(turn,floor(turn),r)
  const lanes=[core-.046,core+.123,core+.32,inside-.39,inside-.147,inside+.061]
  const middle=(core+inside)*.5, half=(inside-core)*.5
  const head=(t:number,i:number)=>{
    const a=i/12*Math.PI
    const r=middle-half*Math.cos(a)
    const arch=Math.sin(a)
    const niche=Math.cos(t*tau*8)
    const edge=.131*clamp(niche*.5+.5,0,1)*clamp(i-8,0,4)*.25
    const height=floor(t)+2.257+.987*arch+edge
    const above=floor(t+1)-.243
    return polar(t,Math.min(height,above),r)
  }
  const courseEnd=stair.start
  const count=Math.ceil((courseEnd-cellar)*80)
  for(let j=0;j<count;j++){
    const t=cellar+(courseEnd-cellar)*j/count,u=cellar+(courseEnd-cellar)*(j+1)/count
    for(let i=1;i<lanes.length;i++){
      const l=lanes[i-1],r=lanes[i]
      const a=course(t,l),d=course(t,r),e=course(u,r),g=course(u,l)
      const colour=i===3?0xb18a68:i===1||i===5?0x77583e:0x9d7956
      pavement.tri(colour,a,d,e,[t,l],[t,r],[u,r])
      pavement.tri(colour,a,e,g,[t,l],[u,r],[u,l])
    }
    const last=stair.end-1
    if(t<last){
      for(let i=0;i<12;i++){
        const d=Math.min(u,last)
        const height=i*.477
        const a=head(t,i),b=head(t,i+1),c=head(d,i+1),e=head(d,i)
        const colour=i===0||i===11?0xe8dbc4:0xfff5dc
        lime.tri(colour,a,b,c,[t*25,height],[t*25,height+.477],[d*25,height+.477])
        lime.tri(colour,a,c,e,[t*25,height],[d*25,height+.477],[d*25,height])
      }
    }
    // A low dark arris remains where the floor meets the limewash.
    for(const r of [core+.017,inside-.009]){
      const high=.074
      const a=course(t,r),d=polar(t,floor(t)+high,r),e=polar(u,floor(u)+high,r),g=course(u,r)
      lime.quad(0x877761,a,d,e,g)
    }
  }
  // The blinded shaft encloses a separate stair reserved for observers.
  for(let i=0;i<88;i++){
    const a=i/88,d=(i+1)/88
    const at=(t:number,y:number)=>polar(t,y,core)
    const x=a*tau*core,z=d*tau*core
    lime.tri(0xffefd2,at(a,0),at(a,deck),at(d,deck),[x,0],[x,deck],[z,deck])
    lime.tri(0xffefd2,at(a,0),at(d,deck),at(d,0),[x,0],[z,deck],[z,0])
  }
  continuous(lime.mesh(b.group,vault))
  pavement.mesh(b.group,brickRoad)
}

function flight(b:Work){
  const plank=0x9c7653, paint=0x5c4230
  const {start,end,steps,inner,outer}=stair
  const step=(end-start)/steps
  for(let j=0;j<steps;j++){
    const t=start+step*j,u=t+step
    const h=floor(u),y=floor(t)
    b.wood.quad(plank,polar(t,h,inner),polar(t,h,outer),polar(u,h,outer),polar(u,h,inner))
    b.wood.quad(0x7d5739,polar(t,y,inner),polar(t,y,outer),polar(t,h,outer),polar(t,h,inner))
    rod(b.wood,0xb08e67,polar(t,h,inner),polar(t,h,outer),.025,5)
    b.wood.quad(paint,polar(t,y-.193,inner),polar(t,y-.193,outer),polar(u,h-.193,outer),polar(u,h-.193,inner))
    for(const r of [inner,outer]){
      b.wood.quad(paint,polar(t,y-.19,r),polar(t,h+.046,r),polar(u,h+.046,r),polar(u,h-.19,r))
      rod(b.wood,paint,polar(t,y+1.04,r),polar(u,h+1.04,r),.058)
      if(j%2===0)b.wood.post(0x735033,ring(t,r),y-.09,y+1.121,.045,.045,7)
    }
  }
  for(const s of sides){
    const edge=s<0?core:inside
    const r=s<0?inner:outer
    const a=start-.094
    const point=(t:number,y:number)=>polar(t,y,edge+(r-edge)*(t-a)/.094)
    for(let j=0;j<8;j++){
      const t=a+j*.094/8,u=a+(j+1)*.094/8
      const at=(turn:number,y:number)=>point(turn,y+landing)
      b.wood.quad(0x644630,at(t,-.173),at(t,1.04),at(u,1.04),at(u,-.173))
      rod(b.wood,plank,at(t,1.053),at(u,1.053),.057)
      if(j%2===0)rod(b.wood,plank,at(t,-.034),at(t,1.132),.05)
    }
  }
}

function storeRoom(b:Work){
  const start=ring(cellar,inside),end=ring(cellar,core)
  const f=along(start,end),span=dist(start,end)
  const x=span*.521
  wall(b.get('whitewash'),0xe5d6be,f,-.014,span+.036,0,3.396,-.019)
  const rx=.688, h=1.927
  const curve=pointed(f,x,h,rx,.287)
  for(const s of sides)b.stone.box(0x9f907c,f,x+s*(rx+.071),1.01,.04,.16,1.98,.092)
  const cap=archFace(f,x,h,rx,.287)
  arch(b.stone,0xad9981,cap,0,.138,0,.089,9,1)
  b.wood.box(0x403128,f,x,1.09,.043,rx*2,2.104,.083)
  for(let j=0;j<11;j++){
    const k=2*(j+.5)/11-1
    const u=rx*k
    const high=h+.284*Math.sqrt(1-k*k)
    b.wood.box(0x58432f,f,x+u,(high+.06)*.5,.081,.121,high-.06,.069)
  }
  for(const y of [.404,1.657]){
    b.iron.box(gunmetal,f,x-.311,y,.136,.689,.063,.029)
    b.iron.box(gunmetal,f,x-.687,y,.158,.069,.154,.082)
  }
  b.iron.box(gunmetal,f,x+.511,1.136,.16,.212,.109,.094)
  for(let i=0;i<12;i++){
    const a=i/6-1,d=(i+1)/6-1
    b.wood.tri(0x483622,curve(a,0,.044),curve(d,0,.044),f.pos(x,h,.044))
  }
}

function libraryDoors(b:Work){
  const f=tangent(0,-inside+.021)
  for(const t of [1.5,4.5,6.5]){
    const y=floor(t)
    const width=t===4.5?1.935:1.482
    const colour=t===4.5?0x735035:0x584932
    const h=2.131
    b.wood.box(0x382a23,f,0,y+h*.5,.014,width+.162,h+.159,.074)
    for(const s of sides){
      const x=s*width*.247
      b.wood.box(colour,f,x,y+h*.5,.061,width*.491,h,.103)
      for(const [u,v] of [[.421,.56],[1.403,1.035]]){
        raised(b.wood,0x443329,f,x,y+u,.087,width*.433,v+.097,.074,.022)
        raised(b.wood,colour,f,x,y+u,.114,width*.402,v,.062,.032)
      }
      b.wood.box(0x735939,f,s*(width*.5+.065),y+h*.51,.13,.14,h+.088,.145)
      b.wood.box(0x805b3b,f,s*.049,y+1.075,.145,.035,h,.113)
      b.iron.box(gunmetal,f,s*.118,y+.905,.167,.077,.188,.051)
      rod(b.iron,0xae894c,f.pos(s*.126,y+.93,.164),f.pos(s*.126,y+.93,.247),.049)
      for(let j=0;j<3;j++)b.iron.box(gunmetal,f,s*(width*.5-.087),y+.291+j*.759,.178,.317,.057,.024)
    }
    b.wood.box(0x7b6244,f,0,y+h+.066,.102,width+.343,.141,.186)
    b.stone.box(0xafa08b,f,0,y+.031,.098,width+.19,.11,.343)
  }
}

export function spiral(b:Work){
  winding(b)
  flight(b)
  storeRoom(b)
  libraryDoors(b)
  collections(b)
}
