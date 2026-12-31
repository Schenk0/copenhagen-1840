import {archedLight} from '../amalienborg/windows'
import {through} from '../archway'
import {bond} from '../ashlar'
import {type Frame} from '../geometry'
import {mansard,stacks,slate} from '../holmen/yard/exterior'
import {face} from '../holmen/yard/plan'
import {archFace,cornice,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {casement,pierced,type Hole} from '../palace/masonry'
import {outline} from '../trinity/carving'
import {front as courtyard,type YardWork} from '../wing'
import {centre as cx,f,front,home,span,w} from './plan'

const grey=0xc9c6ba,stone=0xbcb3a1,light=0xe3dece,iron=0x343432
const spring=3.882,rise=1.386,eave=14.268
const {PI,sin,cos}=Math
const pitch=[0,2.973,5.878,8.29,10.673]

function balcony({body,trim}:YardWork){
  const half=4.616,n=1.249,top=6.063
  body.stone.box(stone,f,cx,top-.182,n/2,2*half,.346,n+.04)
  course(body.stone,light,f,cx-half,cx+half,top,[[-.327,n-.06],[-.264,n+.026],[-.163,n+.036],[-.123,n+.115],[.012,n+.119],[.012,n-.051]])
  for(const s of sides){
    for(const d of [1.476,2.972,4.324]){
      const x=cx+s*d
      raised(body.stone,stone,f,x,5.359,.029,d===2.972?.224:.425,.749,.689,.048)
      body.stone.box(light,f,x,5.618,.478,.406,.232,.941)
      trim.stone.box(light,f,x,5.137,.437,.338,.195,.812)
    }
    for(const y of [.07,.24,.907,1.022])body.iron.box(iron,f,cx+half*s,top+y,n/2,.055,.054,n)
    for(let i=0;i<6;i++)trim.iron.box(iron,f,cx+s*half,top+.524,n*(i+.52)/6,.026,.938,.026)
  }
  for(const y of [.07,.24,.907,1.022])body.iron.box(iron,f,cx,top+y,n,half*2+.051,.058,.061)
  // The railing bows away from the door and turns back into itself in
  // a narrow Greek key border. Its shadows run across the stone slab.
  for(let i=0;i<36;i++){
    const step=half/18,left=cx-half+step*i
    const post=left+(i%12<6?.27:.73)*step
    const angle=i%12<6?-1:1
    const point=(k:number)=>f.pos(post+angle*.121*sin(PI*k/3),top+.233+.113*k,n)
    for(let k=0;k<6;k++)rod(body.iron,iron,point(k),point(k+1),.019,4)
    for(const y of [.076,.91]){
      trim.iron.box(iron,f,left+.019,top+y+.055,n,.028,.132,.029)
      trim.iron.box(iron,f,left+.084,top+y+.074,n,.141,.029,.028)
    }
    if(i%12===0)body.iron.box(iron,f,left,top+.527,n,.077,1.039,.061)
  }
  body.iron.box(iron,f,cx+half,top+.527,n,.077,1.039,.061)
}

function panels({body,trim}:YardWork){
  const place=dress(f)
  for(const s of sides){
    const u=cx+s*4.479
    for(const outer of [u,cx+s*(w/2-.155)]){
      body.stone.box(grey,f,outer,9.886,.027,.221,7.672,.161)
    }
    for(const i of [2,3,4]){
      const x=cx+s*pitch[i],h=10.72
      for(let j=0;j<20;j++){
        const point=(k:number)=>f.pos(x+.477*cos(k*PI/10),h+.477*sin(k*PI/10),.097)
        body.stone.tri(light,point(j),f.pos(x,h,.097),point(j+1))
      }
      outline(trim.stone,stone,f,x,h,.077,.488,.488,.062,21)
      if(i<4)place('festoon',x+s*1.204,h+.256,.047,0,[.526,1.105,.742])
    }
    const x=cx+s*1.486
    place('urn',x,11.849,.056,0,[1.434,1.455,.606])
    raised(trim.stone,light,f,x,11.046,.043,.461,.891,.192,.041)
    place('oil',cx+s*1.899,2.758,.169,0,.828)
  }
  for(const x of [cx-pitch[1],cx,cx+pitch[1]])place('festoon',x,11.117,.068,0,[.712,1.095,.864])
  for(const y of [10.086,11.427,13.579])for(const s of sides){
    const l=y===10.086?4.493:.112
    const a=s<0?.028:cx+l,b=s<0?cx-l:w-.028
    course(body.stone,stone,f,a,b,y,[[-.064,-.015],[-.033,.133],[.029,.178],[.081,.169],[.117,-.011]])
  }
}

function fan({body,trim}:YardWork){
  const point=archFace(f,cx,spring,span/2,rise)
  const pin=f.pos(cx,spring,-.148)
  for(let i=0;i<24;i++){
    body.wood.tri(0x454947,f.pos(cx,spring,-.176),point(i*PI/24,0,-.176),point((i+1)*PI/24,0,-.176))
    if(i%3===0)rod(trim.iron,iron,pin,point(i*PI/24,.018,-.115),.031)
    rod(trim.iron,iron,point(i*PI/24,-.58,-.11),point((i+1)*PI/24,-.58,-.11),.027)
  }
  body.wood.box(iron,f,cx,spring-.081,-.187,span,.194,.173)
}

function street(work:YardWork){
  const {body,trim}=work
  const holes:Hole[]=[{x:cx,y:-.09,w:span,h:spring+rise+.09}]
  for(let i=-4;i<=4;i++){
    const order=Math.abs(i),x=cx+Math.sign(i)*pitch[order]
    if(i){
      const low={x,y:.447,w:1.393,h:1.516}
      const high={x,y:2.891,w:1.411,h:2.377}
      holes.push(low,high)
      casement(work,f,low,1832+i,'attic',light)
      casement(work,f,high,1842+i,'attic',light)
      for(const s of sides)trim.stone.box(stone,f,x+s*.596,2.529,.103,.208,.412,.317)
    }
    const centre=order<2
    const room={x,y:6.193,w:centre?1.621:1.414,h:centre?2.611:3.58}
    const attic={x,y:11.946,w:1.393,h:1.302}
    if(centre)archedLight(work,f,room,1852+i,.822,false)
    else casement(work,f,room,1852+i,'attic',light)
    casement(work,f,attic,1862+i,'attic',light)
    holes.push(centre?{...room,h:room.h+.822}:room,attic)
  }
  pierced(body.get('render'),f,w,grey,eave,holes)
  const cuts=holes.map(({x,y,w,h})=>({x,y,w,top:y+h})).sort((a,b)=>a.x-b.x)
  bond(body.stone,f,0,w,-.012,2.206,5,[0x94897a,0xa2968a,0x94887e],cuts,.071)
  bond(body.stone,f,cx-4.484,cx+4.484,2.207,5.712,8,[0xbdb9ae,0xc1bcb0,0xc6c0b3],
    cuts.filter(o=>Math.abs(o.x-cx)<4.4),.091)
  course(body.stone,light,f,0,w,5.967,[[-.298,-.011],[-.222,.123],[-.153,.146],[-.097,.231],[.065,.231],[.086,.041],[.086,-.013]])
  cornice(body,f,w,eave-.024,light,true)
  through(body,trim,front,spring,rise,true,iron)
  fan(work)
  panels(work)
  balcony(work)
}

function rear(work:YardWork,f:Frame){
  courtyard(work,f,w,eave,{family:'render',colour:0xd9cbb1,cap:light,bays:9,cellar:true,
    centres:Array.from({length:9},(_,i)=>cx+Math.sign(i-4)*pitch[Math.abs(i-4)]),
    rows:[[2.881,5.268],[6.369,9.272],[11.279,13.176]]},1563,{x:cx,w:span,top:spring+rise})
  course(work.body.stone,stone,f,0,w,5.923,[[-.072,-.02],[-.031,.137],[.04,.184],[.089,-.018]])
}

export function townhouse(work:YardWork){
  street(work)
  rear(work,face(home,2).f)
  for(const index of [1,3]){
    const {f,w}=face(home,index)
    wall(work.body.get('render'),grey,f,0,w,-.06,eave)
  }
  mansard(work,home,eave,2.621,4.18,slate,1.352)
  stacks(work,home,eave+4.18,[.27,.73],stone)
}
