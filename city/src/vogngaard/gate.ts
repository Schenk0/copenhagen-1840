import {type Batch,random} from '../geometry'
import {arch,archFace,bead,sides,shifted,wall} from '../mason'
import {overheadGate} from '../world'
import {course,raised,rod} from '../moulding'
import {pierced,recess} from '../palace/masonry'
import type {YardWork} from '../wing'
import {court,edge,end,alley,gate,frame,span,trail} from './plan'

const {PI,cos}=Math
const plaster=0xbeb39a,stone=0xb9ae9a,base=0x9c9081
const oak=0x775337
const height=9.182
const head=3.922
const width=1.392
const front=frame(0,0,-1,0)

function centre(w:YardWork,skin:Batch){
  const {body,trim}=w
  const p=front.pos
  const a=archFace(front,0,head,gate,gate)
  const masonry=body.get('straw')
  for(let i=0;i<32;i++){
    const l=i*PI/32,r=l+PI/32
    for(const z of [0,-width])skin.quad(plaster,a(l,0,z),a(r,0,z),
      p(gate*cos(r),height,z),p(gate*cos(l),height,z))
    masonry.quad(0xd0bea4,a(l,0,0),a(r,0,0),a(r,0,-width),a(l,0,-width))
  }
  arch(body.stone,stone,a,-.033,.537,-.013,.253,17)
  bead(trim.stone,0xd3c3a9,a,.467,.235,.061,30)
  bead(body.stone,base,a,.106,-1.529,.154,20)
  for(const s of sides){
    const u=s*(gate+.251)
    for(let i=0;i<7;i++){
      const c=i<2?base:stone
      body.stone.box(c,front,u,(i+.5)*.546,-width*.5,.596,.534,width+.303)
    }
    body.stone.box(stone,front,u,3.862,-.667,.797,.152,width+.613)
    body.stone.box(base,front,u,3.674,-.662,.716,.189,width+.473)
    body.stone.box(0x756958,front,u,.257,.211,.61,.549,.61)
    body.stone.post(base,front.point(u,.46),.172,.846,.19,.132,8)
    body.stone.post(0xb3a38b,front.point(u,.46),.841,.916,.143,.062,8)
    // The hinges remain in the jamb after removal of the leaves.
    for(const y of [.861,3.367]){
      trim.iron.box(0x49453b,front,s*gate,y,-.149,.248,.082,.08)
      trim.iron.post(0x635548,front.point(s*(gate-.109),-.149),y-.112,y+.137,.043,.043)
    }
    const l=s*3.917
    body.stone.box(stone,front,l,4.162,.094,.791,7.531,.396)
    body.stone.box(base,front,l,.341,.11,1.079,.717,.597)
    body.stone.box(base,front,l,7.962,.051,1.089,.299,.724)
    raised(trim.stone,0xccbfa7,front,l,7.627,.264,.931,.217,.171,.033)
  }
  course(body.stone,stone,front,-4.75,4.75,8.514,[
    [-.48,.013],[-.422,.394],[-.12,.397],[-.047,.481],[.027,.639],[.123,.673],[.157,-.052]
  ])
  body.stone.box(0x968872,front,0,7.493,.069,4.868,.868,.237)
  raised(trim.stone,0xbfb398,front,0,7.49,.182,4.723,.739,.088,.05)
  overheadGate(trail([-gate,-.61],[gate,-.61],[gate,1.678],[-gate,1.678]),3.973)
}

function arms(w:YardWork,skin:Batch){
  const {body,trim}=w
  const brick=body.get('red')
  for(const s of sides){
    const l=s>0?gate:-edge,r=s>0?edge:-gate
    const f=shifted(front,l,0)
    const holes=Array.from({length:3},(_,i)=>({x:s*(6.892+i*4.476)-l,y:5.931,w:1.602,h:2.147}))
    for(const z of [0,-width])pierced(skin,shifted(f,0,z),r-l,plaster,height,holes)
    const rand=random(s+371)
    for(const [i,o] of holes.entries()){
      recess(brick,f,o,0xb7a58d,width)
      const u=l+o.x
      if(s>0||i>0){
        body.stone.box(stone,front,u,5.866,.031,1.939,.147,.311)
        trim.wood.box(0x785641,front,u,6.949,-.614,.108,2.081,.142)
        if(i!==2)trim.wood.box(0x705543,front,u,7.342,-.599,1.597,.098,.131)
      }
      if(i*2+s>1){
        for(let j=0;j<2;j++){
          rod(trim.wood,oak,front.pos(u-.852,6.134+.913*j,-.409),
            front.pos(u+.852,6.04+1.285*j,-.409),.097,4)
        }
      }
      // Sandy blockwork in the shallow niches at the old ground floor.
      const a=archFace(front,u,2.832,1.306,1.3)
      arch(body.stone,0xb6a890,a,0,.309,.006,.112,15)
      for(const q of sides){
        body.stone.box(0xb7a98f,front,u+q*1.448,1.446,.021,.284,2.793,.217)
        body.stone.box(stone,front,u+q*1.448,2.763,.111,.402,.129,.256)
      }
      body.get('straw').box(0xbfa88e,front,u,1.743,.018,2.555,2.064,.024)
      for(let j=0;j<3;j++){
        const x=u+(j-1)*.84
        if(rand()<.4)trim.iron.box(0x473e36,front,x,5.159,.063,.071,.495,.116)
      }
    }
    body.stone.box(base,front,(l+r)/2,.346,.023,r-l,.802,.263)
    course(body.stone,stone,front,l,r,4.906,[[-.093,-.064],[-.062,.129],[.045,.141],[.087,.018]])
    body.stone.box(0xc3b496,front,(l+r)/2,8.567,.069,r-l,.182,.264)
    brick.box(0xc2ae8f,front,(l+r)/2,height+.022,-.641,r-l,.113,1.336)
    for(let i=0;i<56;i++){
      const h=rand()>.739?.151:.064
      trim.stone.box(rand()>.36?0x9f6749:0xab957a,front,l+(i+.5)*(r-l)/56,height+.054+h*.5,-.136,.259,h,.193)
    }
    // A diagonal stay holds the unsupported outer wall above the old court.
    for(const d of [5.121,9.614,16.33]){
      const x=d*s
      rod(body.wood,oak,front.pos(x,.063,-7.849),front.pos(x,7.749,-1.457),.183,4)
      body.wood.box(0x825c40,front,x,6.169,-1.553,.322,4.186,.217)
    }
  }
}

function brokenEnd(w:YardWork,s:number){
  const {body,trim}=w
  const b=body.get('red')
  const rand=random(1963+s)
  for(const v of [alley+.421,edge-.541]){
    const f=frame(v*s,end,v*s,end+1)
    // Individual headers and stretchers on the ragged chapel side.
    for(let j=0;j<114;j++){
      const y=j*.083
      const t=1-j/114
      const wide=.26+.607*t+1.723*t**4+.341*rand()
      b.box(0xb58a6d,f,(wide-.056)*.5,y,0,wide,.082,.826)
      for(let k=0;k<4;k++){
        const dx=.132+rand()*.176
        trim.stone.box(k%2===0?0xaf7655:0xb6977d,f,wide+dx*.5-.045,y,(k-1.5)*.206,dx,.078,.199)
      }
    }
  }
  for(const d of [court+7.771,court+span*7.7]){
    const f=frame(s*alley,d,s*edge,d)
    body.wood.box(oak,f,4.852,8.533,0,10.01,.167,.216)
    rod(body.wood,0x775740,f.pos(.637,6.093,0),f.pos(3.683,8.593,0),.138,4)
  }
}

export function portal(w:YardWork,skin:Batch){
  centre(w,skin)
  arms(w,skin)
  for(const s of sides)brokenEnd(w,s)
}
