import {random} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {groundContact} from '../traffic'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {memorial as f} from './bank'
import {yaw} from './kit'

// Schrødersee's broken lower mast. The square block, rings and jagged
// break follow the heritage survey. Scale estimated from the old photograph.
export function brokenMast({body,trim}:YardWork){
  const b=body.stone
  groundContact(f.point(0,0),yaw(f),1.661,1.661)
  b.box(0x9b816a,f,0,.117,0,1.291,.278,1.291)
  b.box(0xb19379,f,0,.261,0,1.238,.073,1.238)
  turnings(b,0x9e795c,f,0,0,[[.28,.559],[.363,.549],[.397,.469],[.43,.433],[.744,.427]],36)
  const r=.423
  turnings(b,0xc0ad8a,f,0,0,[[.741,r],[2.931,r]],48)
  for(const h of [.748,1.436,2.093,2.814]){
    turnings(b,0x937b60,f,0,0,[[h-.062,.416],[h-.044,.443],[h+.032,.442],[h+.048,.416]],36)
  }
  const rng=random(1804)
  const fracture=Array.from({length:48},(_,i)=>{
    const a=2*Math.PI*i/48,dx=Math.sin(a),dz=Math.cos(a)
    const p=(d:number,h:number)=>f.pos(d*dx,h,d*dz)
    const split=3.127+.099*Math.sin(5*a)+.164*(rng()-.5)+(i%2?.119:0)
    return [p(r,2.927),p(r-.034*rng(),split),p(.324,split-.094),p(.117,3.051+.047*rng())]
  })
  for(const [i,p] of fracture.entries()){
    const q=fracture[(i+1)%fracture.length]
    for(let j=0;j<3;j++)b.quad(j?0x927c62:0xb7a385,p[j],p[j+1],q[j+1],q[j])
    b.tri(0x856c55,p[3],q[3],f.pos(0,3.032,0))
  }

  // Abbreviated extracts in the original spelling, wrapped around the shaft.
  const drum={...f,pos:(x:number,y:number,n:number)=>f.pos(Math.sin(x/r)*n,y,Math.cos(x/r)*n)}
  for(const [height,lines] of [
    [2.581,['AFKRÆFTED','PAA LANGE SYGELEYE']],
    [1.894,['OPFLAMMET','VED ET BLIK AF','DANMARKS FREDRIK']],
    [1.197,['FOER I.C. SCHRØDERSEE','FRA DETTE STED']],
    [.541,['DEN 2. APRIL 1801']]
  ] as const){
    for(const [i,line] of lines.entries())lettering(trim.stone,0x4c3f31,drum,0,height-.135*i,.426,line,.054,1.12)
  }
}
