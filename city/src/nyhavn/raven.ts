import {random,type Frame} from '../geometry'
import {cream,iron,lime} from '../holmen/stonework'
import {pine,plank,tar} from '../holmen/yard/exterior'
import {face,type House} from '../holmen/yard/plan'
import {shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam,ring} from '../timbers'
import {outline,sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {casement,winch} from './storehouse'

const oak=0x513627,stone=0xd8c6a9
const panels=[0xc8854d,0xc1894e,0xd3984f,0xcb8d54,0xd6a164,0xc68349]
const {sin,cos,PI}=Math

function medallion({body,trim}:YardWork,f:Frame,x:number,y:number,d:number){
  const at=(u:number,v:number,n:number)=>f.pos(x+u*d,y+v,n)
  for(let i=0;i<24;i++){
    const a=PI*i/12,b=a+PI/12
    body.stone.tri(stone,at(.426*cos(a),.426*sin(a),.101),at(0,0,.101),at(.426*cos(b),.426*sin(b),.101))
  }
  outline(body.stone,cream,f,x,y,.113,.43,.43,.043,22)
  ring(trim.stone,stone,f,x,y,.144,.352,.019,0,23)
  sphere(trim.stone,cream,f,x,y+.086,.112,.128,9,.159)
  sphere(trim.stone,cream,f,x+.123*d,y+.044,.151,.034)
  sphere(trim.stone,cream,f,x-.033*d,y-.099,.141,.064,8,.121)
  trim.stone.tri(cream,at(-.203,-.214,.157),at(-.036,-.048,.191),at(.147,-.254,.147))
}

export function frieze(work:YardWork,f:Frame,w:number,y:number){
  const {body,trim}=work
  for(const s of sides){
    const x=w*(.5+s*.392)
    medallion(work,f,x,y,-s)
    for(const a of sides)sphere(trim.stone,stone,f,x+a*.694,y,.049,.107)
  }
  raised(body.stone,stone,f,w*.5,y,.04,w*.531,.757,.114,.045)
  for(let i=0;i<13;i++){
    const x=w*.5+(i-6)*.328
    trim.stone.box(lime,f,x,y,.173,.177,.383,.082)
    for(const s of sides)rod(trim.stone,cream,f.pos(x,y+s*.131,.18),f.pos(x+.179,y+s*.288,.179),.039,6)
  }
}

export function raven({body,trim}:YardWork,f:Frame,x:number,y:number){
  const black=0x292621,p=(u:number,v:number)=>f.pos(x+u,y+v,.339)
  raised(body.stone,stone,f,x,y,.133,.548,.702,.163,.053)
  raised(trim.stone,cream,f,x,y,.219,.463,.619,.082,.043)
  for(const s of sides)rod(trim.iron,iron,p(.046*s,-.022),p(.08*s,-.169),.016)
  sphere(body.iron,black,f,x-.027,y+.038,.327,.088,7,.116)
  sphere(body.iron,black,f,x+.039,y+.143,.335,.064)
  trim.iron.tri(black,p(.089,.147),p(.176,.099),p(.077,.095))
  trim.iron.tri(black,p(-.061,.051),p(-.197,-.134),p(-.018,-.003))
  trim.iron.box(0x46392e,f,x,y-.176,.311,.314,.029,.028)
}

// A gridded field of ochre infill, black joinery and dark load doors.
// The taller gable carries two levels of loft windows above the eaves.
export function store(work:YardWork,h:House,bays:number,tall:boolean){
  const {body}=work,{w,f,depth}=h
  const rng=random(tall?512:731),wallHeight=tall?8.103:8.61
  const ground=.177,step=(wallHeight-ground)/3
  const colour=()=>panels[Math.floor(rng()*panels.length)]
  const brick=body.get('straw')
  for(let s=0;s<4;s++){
    const {w,f}=face(h,s),p=f.pos
    const n=s%2===0?bays:5,bay=w/n
    body.stone.box(0x776955,f,w*.5,.037,.014,w,.264,.198)
    for(let i=0;i<n;i++){
      const left=bay*i
      const bayFace=shifted(f,left,0)
      for(let j=0;j<3;j++){
        const y=ground+step*j
        const window:Hole={x:bay*.5,y:y+.86,w:.543*bay,h:step*.526}
        if(!s&&i===Math.floor(n/2)){
          const door={x:bay*.5,y:y+.106,w:bay*.845,h:step-.244}
          pierced(brick,bayFace,bay,colour(),y+step,[door],y)
          recess(body.wood,bayFace,door,oak,.102)
          plank(work,bayFace,{...door,tone:0x433e31},-.034)
        }else if(!s&&i%3!==0||s===1&&i===2){
          pierced(brick,bayFace,bay,colour(),y+step,[window],y)
          casement(work,bayFace,window,13*i+7*j+s,0x443928)
        }else{
          wall(brick,colour(),f,left,left+bay,y,y+step)
          if((i+j)%3===1)beam(body.wood,oak,p(left,y,.059),p(left+bay,y+step,.059),.123,.133)
        }
      }
    }
    for(let j=0;j<=3;j++){
      const y=ground+step*j
      body.wood.box(oak,f,w*.5,y,.048,w,.171,.143)
      if(j<3){
        if(!s){
          const l=(w-bay)*.5
          for(const d of sides)body.wood.box(oak,f,w*.5+d*(bay+l)*.5,y+.766,.052,l,.115,.118)
        }else body.wood.box(oak,f,w*.5,y+.766,.052,w,.115,.118)
      }
    }
    for(let j=0;j<=n;j++)body.wood.box(oak,f,j*bay,wallHeight*.5,.053,.138,wallHeight,.153)
  }
  const cap=wallHeight+(tall?4.008:2.17),peak=cap+1.452
  const tile=tall?0x994526:0x80462e
  pitched(body,h.p,wallHeight,tall?5.812:4.216,tile,.188)
  const half=tall?2.466:1.792,x=w*.5,p=f.pos
  const levels=tall?2:1,span=(cap-wallHeight)/levels
  const n=.283
  const front=shifted(f,x-half,n)
  const windows=Array.from({length:levels},(_,j)=>({
    x:half,y:wallHeight+j*span+.316,w:1.221,h:1.418
  }))
  pierced(brick,front,2*half,colour(),cap,windows,wallHeight)
  for(const [j,g] of windows.entries()){
    casement(work,front,g,859+j,0x4a3b2b)
    body.wood.box(oak,f,x,g.y-.289,n+.053,half*2,.141,.157)
  }
  brick.tri(colour(),p(x-half,cap,n),p(x,peak,n),p(x+half,cap,n))
  body.wood.box(oak,f,x,cap,n+.067,half*2,.167,.143)
  for(const s of sides){
    const u=x+half*s
    for(const a of [u,x+.747*s])body.wood.box(oak,f,a,(cap+wallHeight)*.5,n+.06,.131,cap-wallHeight,.138)
    brick.quad(colour(),p(u,wallHeight,n),p(u,cap,n),p(u,cap,-depth*.5),p(u,wallHeight,-depth*.5))
    body.roof.quad(tile,p(u,cap,n+.201),p(u,cap,-depth*.5),p(x,peak,-depth*.5),p(x,peak,n+.201),1.29,depth*.276)
    beam(body.wood,pine,p(u+s*.176,cap,n+.178),p(x,peak+.05,n+.178),.138,.118)
  }
  winch(work,f,x,peak-.817,1.437)
  const y=peak-1.071
  for(const s of sides)rod(body.wood,pine,p(x+s*.118,y,1.437),p(x+s*.033,y-1.318,1.408),.019)
  ring(body.iron,tar,f,x,y-1.399,1.408,.113,.023)
}
