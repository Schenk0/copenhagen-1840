import {clamp,dist,random,type Frame,type P,type V} from '../geometry'
import {jetty} from '../glacis/lots'
import {reeds} from '../lakebank/site'
import {waterline} from '../landing'
import {inlet,sound} from '../stadsgrav/site'
import {b} from '../strandvej/site'

export type Plant={p:V;w:number;h:number;azimuth:number;gain:number}

// The reed cutters already have a cut in the bank and two beds of
// their own. Leave the landing, the skiff and its two lines clear.
// The last two gaps let people see the sail and the geese at the shore.
const gaps:[P,number][]=[
  [reeds.point(0,7),26],[jetty,4.87],[sound.point(136.54,0),7.86],
  [inlet.point(163,0),5.13],[b(1.7,0),5.29]
]

// Reuse the bank survey's actual lip and toe. The flowers grow on
// the damp slope. Reeds and rushes rise from below the waterline.
export function reedBed(f:Frame,length:number){
  const rows:{[K in 'tagror'|'dunhammer'|'guliris'|'hestehov']:Plant[]}={
    tagror:[],dunhammer:[],guliris:[],hestehov:[]
  }
  function section(u:number,lip:number,foot:number,y:number){
    const p=f.point(u,0)
    const end=Math.min(u,length-u)
    if(end<2.8||gaps.some(([point,radius])=>dist(p,point)<radius))return
    const r=random(Math.imul(Math.floor(137*p[0]),2687)^Math.imul(Math.floor(219*p[1]),15973))
    const offset=r()-.5
    function add(row:Plant[],x:number,n:number,base:number,w:number,h:number){
      row.push({p:f.pos(x,base,n),w,h,azimuth:r()*Math.PI*2,gain:.81+.427*r()})
    }
    // Colonies spread along the shore in broken bands. The deep beds
    // collect at sheltered turns. Leave long, low stretches between.
    const {sin,cos}=Math
    const deep=.291+.583*sin(u*.139+f.z)+.207*cos(u*.331-f.x)+.094*sin(u*.867+f.x)
    const cover=clamp(deep+.963*clamp((20-end)/10,0,1),0,1)
    const stems=sin(u*.314-f.z)+.53*cos(u*.726+f.x)
    const rise=.141*sin(u*.277+f.x)+.064*cos(u*.937+f.z)
    for(let i=0;i<3;i++){
      const depth=cover-.29*i
      if(depth<.196||r()>.572+.711*depth)continue
      const x=u+r()-.5,n=foot+.176+i*1.41+r()*1.214
      // Narrow the outer rows before the next bank turns across them.
      if(n>end)continue
      const w=.813+r()*.841
      add(rows.tagror,x,n,waterline-.131,w,.761+.256*depth+.291*r()+rise)
    }
    if(cover>.223&&stems>.424){
      add(rows.dunhammer,u-offset,foot+.114+r()*.567,waterline-.089,.816+r()*.56,.687+.477*r()+rise)
    }
    if((stems>.78&&r()<.86)||(end<19&&r()<.39)){
      const t=.114+.209*r()
      add(rows.guliris,u,lip+(foot-lip)*t,y-.147-1.128*t,.936+.235*r(),.865+.291*r())
    }
    const broad=cos(.581*u+f.z)+.571*sin(.22*u-f.x)
    if(broad>.382&&r()<.935){
      add(rows.hestehov,u+.643*offset,Math.max(.06,lip-.411*r()),y-.061,
        .738+.362*r(),.594+.346*r())
    }
  }
  return {rows,section}
}
