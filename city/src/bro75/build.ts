import {type Frame,type V} from '../geometry'
import {waterline} from '../landing'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam,ring,type Docks} from '../timbers'

const oak=0x6a4e34,iron=0x423930,tar=0x46382a

// The two sunken stone cribs are broad on the landward side. Their inner
// faces leave the same ten metres of water clear between the hinges.
export function stoneCrib(d:Docks,f:Frame,x:number,side:number,y:number,edge:number){
  const outer=x+side*1.325,inner=x-side*.324
  const centre=(outer+inner)*.5
  const half=edge+.137
  const bottom=waterline-.211,top=y-.493
  d.wall.box(0x988675,f,centre,(top+bottom)/2,0,1.622,top-bottom,2*half)
  d.wall.box(0xc3aa8c,f,centre,top+.077,0,1.722,.158,2*half+.101)
  for(const s of [-1,1]){
    const p=(u:number,h:number,n=0)=>f.pos(x+side*u,h,s*(half+n))
    // Battered timbers reinforce the ends, beyond the dressed cap.
    for(const u of [-.141,.544,1.226]){
      beam(d.pine,tar,p(u,waterline-.286,.33),p(u,top+.205,.078),.181,.175,.012)
      beam(d.iron,iron,p(u,top-.12,.109),p(u,top-.025,.1),.192,.191,.005)
    }
    for(const h of [top-.443,top-1.159]){
      const n=(top-h)*.088+.184
      beam(d.pine,oak,p(-.318,h,n),p(1.335,h,n),.158,.213,.012)
      for(const u of [-.141,.544,1.226]){
        rod(d.iron,iron,p(u,h,n+.045),p(u,h,n+.117),.037)
      }
    }
    // Iron rings on the faces of the crib, just above the waterline.
    const n=s*(half+.249)
    d.iron.box(iron,f,x+side*.546,top-.679,n,.162,.443,.078)
    ring(d.iron,iron,f,x+side*.546,top-.852,n+.03*s,.141,.022,-.269*s,12)
  }
}

// On Knippelsbro the high posts carry the upper blocks. On Langebro
// shorter cheek posts flank the leaves. Both spans stay down in play.
export function liftingTackle(d:Docks,f:Frame,mid:number,half:number,n:number,
  side:number,dir:number,top:(x:number)=>number,portal:boolean){
  const place=dress(f)
  const x=(t:number)=>mid+t*side
  const anchor=x(half),height=top(anchor),turn=dir>0?0:Math.PI
  const z=n+(portal?.345:.354)
  const sheave=height+(portal?4.472:2.156)
  const point=(u:number,h:number,offset=0)=>f.pos(x(u),h,dir*(z+offset))
  const steel=d.iron
  if(!portal){
    const post=(u:number,y:number)=>point(u,y,-.248)
    beam(d.pine,oak,post(half,-.617),post(half,sheave+.311),.271,.294,.014,f)
    beam(d.pine,oak,post(half+1.822,height-.181),post(half,sheave-.225),.163,.169)
    for(const h of [height+.34,sheave-.223,sheave+.219]){
      steel.box(iron,f,anchor,h,dir*(z-.248),.312,.081,.303)
    }
    beam(d.pine,0xc3a372,post(half,sheave+.297),post(half,sheave+.381),.345,.365,.011,f)
  }
  rod(steel,iron,point(half,sheave,-.449),point(half,sheave,.143),.056,8)
  for(const a of [-.062,.062])rod(steel,iron,point(half,sheave,a-.022),point(half,sheave,a+.022),.168,13)
  rod(steel,0x806544,point(half,sheave,-.05),point(half,sheave,.05),.128,12)

  const eye=.254,drum=half+(portal?1.193:1.04)
  const sill=top(x(drum))+.101
  const offset=portal?.299:-.299
  d.pine.box(oak,f,x(drum),sill-.102,dir*(z+offset),.936,.214,.594)
  place('hoejWindlass',x(drum),sill,dir*(z+offset),turn+(portal?Math.PI:0))
  // The fork lies against the outer face of the short projecting leaf beam.
  d.pine.box(oak,f,x(eye),top(x(eye))-.222,dir*(z-.303),.481,.412,.319)
  place('hoejEye',x(eye),top(x(eye)),dir*(z-.093),turn)
  // Follow the outside of the pulley. A little slack remains with the
  // span down. The spool is recessed under the small footway arch.
  const loop=(t:number):V=>point(half+.145*Math.sin(t),sheave+.145*Math.cos(t))
  for(let i=0;i<7;i++)rod(steel,iron,loop(-.78+.29*i),loop(-.78+.29*(i+1)),.021,5)
  function links(u:number,y:number,v:number,h:number,slack:number){
    const count=Math.ceil(Math.hypot(v-u,h-y))
    const at=(t:number)=>y+(h-y)*t-slack*4*t*(1-t)
    for(let i=0;i<count;i++){
      const delta=side*(v-u)/count,rise=at((i+1)/count)-at(i/count)
      place('hoejChain',x(u+(v-u)*i/count),at(i/count),dir*z,
        0,[Math.hypot(delta,rise),1,1],0,Math.atan2(rise,delta))
    }
  }
  links(eye,top(x(eye))+.149,half-.102,sheave+.105,.107)
  links(half+.142,sheave+.029,drum+.119,sill+.566,.024)
}
