import {resident} from '../crowd'
import {designs} from '../designs'
import {lights,windowWidth} from '../facade'
import {along,dist,random,type Frame,type P,type V} from '../geometry'
import {straw} from '../gutter'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {lines} from './linen'
import {pistol,pt} from './plan'

const granite=[0x756951,0x635e52,0x93806a,0x807467,0x686461]
function watercourse(work:Work,path:P[],wide:number,seed:number){
  const water=work.get('water'),chips=work.get('chips')
  const rng=random(seed)
  const [main,branch]=pistol.passages,fork=branch[0]
  const level=path===main?.015:.012
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],f=along(a,b),w=dist(a,b)
    const from=a===fork&&path!==main?.077:0
    // Bisect the corner so the water meets without a gap or doubled face.
    const start=i===1?f:along(path[i-2],b)
    const end=i===path.length-1?f:along(a,path[i+1])
    const edge=(x:number,g:Frame,n:number):V=>{
      const [u,z]=f.point(x,0)
      return [u+g.dz*n,level,z-g.dx*n]
    }
    water.quad(0xffffff,edge(from,start,-wide),edge(from,start,wide),
      edge(w,end,wide),edge(w,end,-wide),w,.995)
    for(const s of sides){
      const cut=path===main&&s>0
      let u=from>0?.169:cut&&a===fork?.178:0
      const end=cut&&b===fork?w-.178:w
      while(u<end-.008){
        const v=end-u<1.114?end:u+.435+.437*rng()
        const n=s*(wide+.034+rng()*.012)
        const c=granite[Math.floor(rng()*granite.length)]
        work.stone.box(c,f,(u+v)*.5,.012,n,v-u-.006,.048+rng()*.014,.084+.008*rng())
        if(rng()<.033)straw(chips,f,u,n,.516,rng)
        u=v
      }
    }
    // Removable, short planks give a dry crossing opposite a few doors.
    const u=i===4?9.362:i===6?1.176:i===8?4.658:0
    if(path===main&&u){
      for(let j=-1;j<3;j++){
        const d=u+.163*j
        work.wood.box(j%2?0x816146:0x624a35,f,d,.056,0,.157,.046,.528+rng()*.069)
        for(const s of sides)chips.post(0x483a2d,f.point(d,.179*s),.079,.086,.011,.009,4)
      }
    }
  }
}

function drains(work:Work){
  const [lane,branch]=pistol.passages
  watercourse(work,lane,.1,28744)
  const inlet=pt(.187,5.442)
  watercourse(work,[branch[0],pt(-14.179,4.692),pt(-7.176,4.836),inlet,pt(3.127,6.374),pt(3.32,8.52)],.079,28728)
  const f=along(pt(.187,.414),inlet),length=dist(pt(.187,.414),inlet)
  work.get('water').quad(0xffffff,f.pos(0,.01,-.054),f.pos(0,.01,.054),
    f.pos(length,.01,.054),f.pos(length,.01,-.054),length,.995)
  for(const s of sides)for(let i=0;i<6;i++){
    work.stone.box(granite[i%5],f,(i+.5)*length/6,.014,.078*s,length/6-.008,.034,.064)
  }
}

// A pair of slatted covers, one half unlatched. Use the actual openings
// of the neighbouring houses so a board never runs through a door.
function cover(work:Work,seed:number,bay:number,c:number,ajar:number){
  const house=designs.find(d=>d.seed===seed)
  if(!house)return
  const {face,bw,base,h,floors}=house
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const width=windowWidth(bw),height=(head-y)*.643
  const x=bw*(bay+.5),black=0x3e3a32
  for(const sign of sides){
    const u=x+sign*width
    const f=along(face.point(u,.083),face.point(u-sign,.083+(sign<0?ajar:.044)))
    for(let i=0;i<4;i++){
      work.wood.box(i===2?0x76604a:c,f,width*(i+.5)/4,y+height/2,0,width/4-.005,height,.047)
    }
    for(const dy of [.14,height-.178]){
      work.wood.box(c,f,width*.5,y+dy,-.037*sign,width,.097,.034)
      work.iron.box(black,f,width*.324,y+dy,-.066*sign,width*.681,.036,.027)
      work.iron.box(black,f,.015,y+dy,0,.047,.124,.091)
    }
    rod(work.iron,black,face.pos(x,y+.051,.006),f.pos(width-.058,y+.065,.005),.011,5)
  }
}

export function inLane(){
  const p:P=[261.631,-360.46]
  resident(p,Math.atan2(258.11-p[0],-363.869-p[1]),11,'watch')
}

export function lane(work:Work){
  drains(work)
  lines(work)
  cover(work,1947,1,0x637360,.257)
  cover(work,1950,2,0x536352,.061)
  cover(work,1992,1,0x755137,.338)
  const corner=along([250.3,-376.5],[256.2,-365.8])
  dress(corner)('oil',.417,3.686,.054,0,.973)
  const crates=along([243,-389],[248.6,-379.9])
  stand(crates)('case',3.981,.431,-.067,1.162)
  dress(crates)('waterPail',3.873,.409,.473,.353,.979)
  stand(crates)('pail',4.805,.417,.774)
}
