import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {dove} from './doors'
import {gold,nero,porphyry,rays,scroll,vase,verde} from './ornament'
import {loft,organ,side} from './site'

const f=side(4.723,0,0,-1),bottom=5.418
function rank(w:Chapel,x:number,z:number,width:number,low:number,high:number,count:number,depth:number,dip:number){
  const {body,trim,fine}=w,span=high-low
  const r=(width-.178)*.484/count
  body.wood.box(nero,f,x,low+span*.5,z-.657,width,span,1.017)
  for(let i=0;i<count;i++){
    const q=2*i/(count-1)-1
    const u=x+.5*(width-.16-2*r)*q
    const n=z+depth*Math.sqrt(1-q*q*.857)
    const foot=low+span*(.145+.035*Math.abs(q))+.113
    const top=high-.053-Math.abs(q)*dip,metal=i%3===0?0xc2b59b:0xd9d3c3
    body.iron.post(metal,f.point(u,n),foot,top,r,r,10)
    trim.iron.post(metal,f.point(u,n),low+.067,foot,.021,r,8)
    fine.iron.box(0x392c21,f,u,foot+r,n+r*.947,r*1.532,r*.881,r*.219)
    fine.iron.box(brass,f,u,foot+1.671*r,n+r,r*1.409,r*.403,r*.197)
    for(const h of [foot-r*.121,foot+2.057*r])fine.iron.post(cream,f.point(u,n),h,h+.019,r+.006,r+.008,8)
    if(i>0&&i<count-1&&depth>.01){
      const size=r*1.981
      const p=(v:number,a:number)=>f.pos(u+v*size,top+a,n+r+.033)
      trim.iron.tri(gold,p(-.672,.025),p(0,-size*(1.243+i%2)),p(.623,.025))
      fine.iron.tri(gilt,p(-.471,.036),p(0,-size*(1.433+i%2)),p(0,.026))
    }
  }
  for(const s of sides){
    const u=x+s*(width-.106)*.5
    trim.stone.box(porphyry,f,u,(low+high)*.5,z-.012,.121,span,.562)
    trim.iron.box(brass,f,u,(low+high)*.5,z+.251,.028,span,.064)
    for(const y of [low+.27,high-.311]){
      trim.stone.box(cream,f,u,y,z+.08,.159,.229,.496)
      trim.iron.box(gold,f,u,y+.063,z+.147,.186,.043,.461)
    }
  }
  const front=z+depth+r+.112
  for(const h of [low,high]){
    course(body.stone,verde,f,x-width*.5-.071,x+width*.5+.071,h,[
      [-.176,z-.841],[-.145,front-.05],[-.081,front],[.033,front],[.107,front+.097],[.169,front+.097],[.18,z-.983]
    ])
    trim.iron.box(brass,f,x,h+.065,front+.05,width+.105,.059,.093)
    trim.iron.box(gold,f,x,h-.104,front-.02,width+.089,.037,.076)
  }
  if(depth>.019)for(const s of sides){
    scroll(w,f,x,high-.127,front-.021,s*width*.438,-dip-.213)
    scroll(w,f,x,low+.137,front-.034,s*width*.363,(span*.084))
  }
}

// The 1733 Kastens instrument kept its 1749 marbling and gilded carving
// behind a new 1878 front. The proportions of the former ranks are inferred.
export function kastens(w:Chapel){
  const {body,trim}=w
  const span=bottom-loft
  body.wood.box(0x453531,f,0,loft+span*.5,-1.336,7.433,span,2.526)
  for(let i=-3;i<=3;i++){
    const x=i*1.024
    raised(trim.stone,verde,f,x,loft+.846,-.041,.991,1.412,.146,.119)
    raised(trim.iron,brass,f,x,loft+.846,.116,.842,1.29,.032,.031)
  }
  rank(w,0,.316,1.313,bottom,11.967,5,.394,.808)
  for(const s of sides){
    rank(w,s*1.19,-.039,1.135,bottom,7.749,11,.016,.309)
    rank(w,s*1.19,-.118,1.135,7.749,10.392,11,.011,.443)
    rank(w,s*2.293,.153,1.179,bottom,10.873,7,.257,.611)
    rank(w,s*3.277,-.089,.968,bottom,9.277,9,.027,.41)
    vase(w,f,s*2.292,11.037,.246,1.197,cream,true)
    vase(w,f,s*3.279,9.442,.077,.932,porphyry,true)
    scroll(w,f,0,12.284,.389,s*.751,.633)
    for(const y of [6.249,7.323,8.398])scroll(w,f,s*3.731,y,.043,s*.552,.962)
  }
  const p=f.pos
  body.stone.box(0x3f4e62,f,0,11.252,-1.043,3.407,2.074,.146)
  for(let i=-8;i<=8;i++){
    const u=i*.167
    sphere(trim.stone,0xd4c59f,f,u,12.073+.293*Math.cos(i*.974),-.89,.24+.025*(i%3),7,.24)
  }
  rays(w,f,0,12.59,.131,1.302,40)
  dove(w,f,0,12.59,.458,1.097,cream)
  const n=organ-4.723-.097
  for(let j=0;j<7;j++){
    const x=(j-3)*1.116
    const h=loft+1.039
    trim.wood.quad(0x815635,p(x-.551,h,n),p(x-.551,h+.235,n-.429),p(x+.551,h+.235,n-.429),p(x+.551,h,n))
    rod(trim.wood,nero,p(x-.551,h+.181,n-.417),p(x+.551,h+.181,n-.417),.032)
  }
}
