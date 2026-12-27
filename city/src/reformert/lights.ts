import type {Batch,Frame} from '../geometry'
import type {Workshop} from '../latin/craft'
import {sides,wall} from '../mason'
import {archTop,mould,pointed} from '../trinity/carving'
import {fanlight,glass} from '../windows'

export const brick=0xab5c48,sand=0xcbb69a,light=0xe1ceb2,granite=0x938577
export const iron=0x3c3934,bar=0x544e42
const red=[0xa35440,0xb1624b,0x985442,0xa35b43,0x944632,0xb86a4d]
const recess=-.209,r=.955,spring=9.322

// The glazing shader's undivided mode takes the reflections. Sashes
// and leading stand in front of it and terminate against the reveal.
function pane(w:Workshop,f:Frame,x:number,low:number,high:number,half:number,id:number){
  const p=f.pos
  glass(w.body.panes,iron,id,p(x-half,low,recess),p(x-half,high,recess),
    p(x+half,high,recess),p(x+half,low,recess),fanlight)
}

// A run of narrow radial bricks, with hairline beds between their faces.
function ring(b:Batch,f:Frame,x:number,y:number,rx:number,ry:number,width:number,full=false){
  const count=full?54:35,step=(full?2:1)*Math.PI/count
  const p=(a:number,k:number)=>f.pos(x+(rx+k)*Math.cos(a),y+(ry+k)*Math.sin(a),.012)
  for(let i=0;i<count;i++){
    const a=step*i+.004,d=step*(i+1)-.004
    b.quad(red[(i*5+(i>>2))%red.length],p(a,0),p(d,0),p(d,width),p(a,width))
  }
}

export function oval(w:Workshop,f:Frame,x:number,y:number,rx:number,ry:number,id:number,blind=false,rose=false){
  const {body,trim,fine}=w,p=f.pos,b=body.get('red')
  const n=blind?-.071:recess
  const k=rose?32:24
  // Fill the four corners outside the ellipse, leaving a continuous
  // brick return to the glass even when seen from right underneath.
  const at=(i:number,d:number,z:number,corner=false)=>{
    const a=Math.PI*2*i/k,c=Math.cos(a),s=Math.sin(a)
    const span=corner?1/Math.max(Math.abs(c),Math.abs(s)):1
    return p(x+c*(rx+d)*span,y+s*(ry+d)*span,z)
  }
  for(let i=0;i<k;i++){
    const a=at(i,0,0),e=at(i+1,0,0)
    b.quad(brick,a,e,at(i+1,.086,0,true),at(i,.086,0,true))
    b.quad(0x834638,a,e,at(i+1,0,n),at(i,0,n))
    if(!blind)trim.iron.quad(iron,at(i,0,n+.019),at(i,-.046,n+.019),at(i+1,-.046,n+.019),at(i+1,0,n+.019))
  }
  if(!rose)ring(trim.stone,f,x,y,rx,ry,.162,true)
  if(blind){
    wall(b,0x95513e,f,x-rx,x+rx,y-ry,y+ry,n)
    return
  }
  pane(w,f,x,y-ry,y+ry,rx,id)
  for(let j=-4;j<=4;j++){
    const u=j/5,h=Math.sqrt(1-u*u)
    const a=x+u*rx,v=y+u*ry
    if(j%2){
      wall(fine.iron,bar,f,a-.007,a+.007,y-h*ry,y+h*ry,n+.034)
      wall(fine.iron,bar,f,x-h*rx,x+h*rx,v-.007,v+.007,n+.052)
    }else{
      trim.iron.box(bar,f,a,y,n+.027,.032,2*h*ry,.028)
      if(rose||Math.abs(j)<=3)trim.iron.box(bar,f,x,v,n+.049,2*h*rx,.032,.025)
    }
  }
  if(rose)for(let i=0;i<k;i++){
    trim.iron.quad(iron,at(i,-.492,n+.074),at(i,-.543,n+.074),at(i+1,-.543,n+.074),at(i+1,-.492,n+.074))
  }
}

// A heavy central light with a second, narrow semicircle under the arch.
function highWindow(w:Workshop,f:Frame,x:number,low:number,id:number){
  const {body,trim,fine}=w,p=f.pos,at=pointed(f,x,spring,r,r)
  const b=body.get('red'),z=recess+.032
  archTop(b,brick,at,0,11.38)
  mould(b,0x864432,at,[[0,recess],[0,0]])
  ring(trim.stone,f,x,spring,r,r,.204)
  for(const s of sides){
    const u=x+r*s
    b.quad(0x914932,p(u,low,0),p(u,spring,0),p(u,spring,recess),p(u,low,recess))
    trim.iron.box(iron,f,u-s*.023,(low+spring)*.5,z,.059,spring-low,.069)
  }
  body.stone.box(0xa58e74,f,x,low-.072,-.021,2*r+.165,.146,.414)
  trim.stone.box(sand,f,x,low-.056,.167,2*r+.213,.079,.102)
  pane(w,f,x,low,spring+r,r,id)
  mould(trim.iron,iron,at,[[0,z-.019],[-.006,z+.016],[-.055,z+.02],[-.057,z-.039]])
  for(let j=-3;j<=3;j++){
    const t=j/4,hi=spring+r*Math.sqrt(1-t*t)
    const major=j%2===0
    if(major)trim.iron.box(iron,f,x+r*t,(low+hi)*.5,z,.042,hi-low,.048)
    else wall(fine.iron,bar,f,x+r*t-.008,x+r*t+.008,low,hi,z+.004)
  }
  const rows=low>6?8:16
  for(let j=0;j<=rows;j++){
    const y=low+(spring-low)*j/rows
    if(j%4===0)trim.iron.box(iron,f,x,y,z+.023,r*2,.056,.053)
    else wall(fine.iron,bar,f,x-r,x+r,y-.011,y+.011,z+.018)
  }
  for(let j=1;j<=3;j++){
    const y=spring+r*j/4,a=r*Math.sqrt(1-(j/4)**2)
    wall(fine.iron,bar,f,x-a,x+a,y-.013,y+.013,z+.017)
  }
  const inner=pointed(f,x,spring,r/2,r/2)
  mould(trim.iron,iron,inner,[[0,z+.054],[-.038,z+.054]],10)
}

export const sill=4.518
export function bay(w:Workshop,f:Frame,x:number,id:number,rear=false,door=false){
  const b=w.body.get('red'),low=rear&&x===0?6.941:sill
  if(!door){
    const y=3.003,ry=.613
    wall(b,brick,f,x-r,x+r,.582,y-ry-.086)
    oval(w,f,x,y,r-.086,ry,id+21,rear)
    wall(b,brick,f,x-r,x+r,y+ry+.086,low)
  }
  highWindow(w,f,x,low,id)
}
