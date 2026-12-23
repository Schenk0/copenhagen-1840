import {type Frame,type P,random} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {head,surround} from '../nikolaj/masonry'
import {exposed} from './ash'
import {arch,breach,hole,type Mark} from './breaches'
import {grille,type Works} from './building'
import {canal,chapel,churchSide,depth,face,house,south,square,width} from './site'

const stone=0xb39b7e,brick=0x9a6b55
const levels=[[1.389,2.067],[4.881,2.031],[8.276,1.263]]
const offset=6.426

function lintel(w:Works,g:Frame,x:number,y:number,width:number){
  const n=width*.5
  const p=g.pos
  for(let i=0;i<11;i++){
    const a=2*i/11-1,b=a+2/11-.009
    const l=p(x+n*a,y,.009),r=p(x+n*b,y,.009)
    const t=y+.236
    const u=p(x+(n+.087)*a,t,.013),v=p(x+(n+.087)*b,t,.013)
    w.joinery.get('red').quad(i%3===0?0x9f7756:0xa55d43,l,u,v,r)
  }
}

function openings(w:Works,g:Frame,x:number,count:number,seal:boolean,width=1.219){
  const marks:Mark[]=[]
  for(let i=0;i<count;i++){
    const [y,h]=levels[i]
    marks.push(hole(x,y,width,h,i===0&&seal))
    if(i===0){
      w.main.stone.box(0x887568,g,x,y-.061,-.237,width+.094,.102,.727)
      if(!seal||x%2>1.3)grille(w,g,x,y,width,h,-.127)
    }
    if(i<2&&Math.cos(3*x+i)>.46)lintel(w,g,x,y+h,width)
  }
  return marks
}

function pilaster(w:Works,g:Frame,x:number,y:number){
  const b=w.main.stone,k=w.joinery.stone
  const c=x<0?0xb8a282:0xaa9073
  b.box(0x8b7b68,g,x,.448,.104,1.424,.984,.373)
  course(b,c,g,x-.744,x+.744,.963,[[-.148,0],[-.148,.331],[-.084,.378],[-.011,.38],
    [.031,.336],[.084,.327],[.13,.264],[.192,.264],[.269,.219],[.269,0]])
  b.box(c,g,x,(1.187+y)*.5,.063,1.061,y-1.159,.317)
  raised(k,0x897456,g,x,.544,.277,.864,.386,.033,.016)
  if(y>9.6){
    course(b,stone,g,x-.682,x+.682,y-.318,[[-.163,0],[-.163,.273],[-.088,.274],[-.061,.312],
      [.008,.307],[.193,.234],[.216,.39],[.292,.408],[.336,.296],[.337,0]])
    for(const s of sides){
      const p=(a:number)=>{
        const r=.159-a*.011
        return g.pos(x+s*(.508+r*Math.cos(a)),y-.197+r*Math.sin(a),.324)
      }
      for(let j=0;j<21;j++)rod(k,stone,p(j*.538),p((j+1)*.538),.035,5)
    }
  }else{
    for(let i=0;i<4;i++)k.box(i%2?0xa3694d:0x9b6249,g,x-.363+.227*i,y+.051,.11,.217,i%3?.114:.211,.221)
  }
}

function church(w:Works){
  const g=shifted(square,chapel,1.082)
  const door={x:0,y:.609,spring:3.72,r:1.034,rise:.654}
  const marks=[arch(door,true),hole(0,8.209,1.512,1.363)]
  for(const s of sides){
    const x=s*4.148
    const h={x,y:1.328,spring:6.048,r:.757}
    marks.push(arch(h),hole(x,8.287,1.188,1.266))
    head(w.joinery.get('red'),brick,g,h,0,.222,.002,.023,15)
    grille(w,g,x,h.y,h.r*2,h.spring-h.y,-.241)
    const z=s*offset
    const side=face(-1.082,chapel+z,-1.082+s,chapel+z)
    breach(w,side,[[s>0?0:-1.152,9.87],[s>0?1.152:0,10.122]],[],.422)
    pilaster(w,g,x<0?-5.813:5.813,s<0?9.792:8.182)
    pilaster(w,g,s*2.821,s<0?8.983:9.761)
  }
  breach(w,g,[[-offset,10.048],[-3.731,10.271],[-2.711,9.928],[-1.935,10.297],[-.17,10.749],
    [1.223,10.291],[3.484,10.013],[5.173,10.145],[offset,9.921]],marks,.813,.878)
  // The door is boarded up. The clock, lantern and mansard were lost
  // with the chapel, leaving the tall arched openings open to the sky.
  const b=w.main.stone
  surround(b,0x9b826b,g,door,0,[[-.03,-.051],[-.03,.095],[.09,.147],[.162,.138],
    [.182,.206],[.241,.208],[.312,.108],[.327,-.02]])
  const cornice={x:0,y:4.751,spring:4.761,r:1.821,rise:.669}
  surround(b,0xb29974,g,cornice,0,[[0,.003],[0,.182],[.063,.207],[.141,.186],
    [.163,.334],[.213,.321],[.285,.092],[.285,-.062]])
  for(const s of sides){
    const u=1.407*s
    b.box(0x998365,g,u,2.652,.12,.348,4.099,.366)
    b.box(stone,g,u,.712,.112,.611,.539,.429)
    for(const dy of [4.091,4.695]){
      course(b,0xb69b77,g,u-.271,u+.271,dy,[[-.101,0],[-.101,.342],[.031,.454],[.092,.449],[.097,0]])
    }
  }
  raised(w.joinery.stone,0x967f6a,g,0,4.448,.167,.427,.671,.226,.069)
  b.box(0x7d6953,g,0,.595,.071,3.376,.129,.312)
  for(const v of [.153,.307,.46,.613]){
    const width=3.765-v*.72
    const d=1.273-v*1.6
    b.box(0x817566,g,0,v*.5,d*.5,width,v,d)
  }
}

function west(w:Works){
  const l=chapel-offset,r=chapel+offset
  const left=[2,2,2,2,2,3,3,3,3,3],right=[3,3,3,2,2,2,1,1,1,1]
  for(const s of sides){
    const x=s<0?0:r
    const f=shifted(square,x,0)
    const guide:P[]=s<0?[[0,8.211],[1.323,7.708],[3.714,7.416],[7.512,7.671],[10.969,7.572],
      [11.168,10.068],[16.861,10.425],[21.815,10.166],[l,9.924]]:
      [[0,10.051],[3.574,9.963],[6.457,10.153],[6.967,7.605],[11.216,7.479],[13.516,7.361],
        [13.795,4.584],[18.906,4.126],[l,4.089]]
    const marks:Mark[]=[]
    for(let i=0;i<10;i++){
      const u=1.593+i*2.211
      const count=(s<0?left:right)[i]
      marks.push(...openings(w,f,u,count,i%4!==2))
    }
    breach(w,f,guide,marks,.738,.971)
    const u=s<0?.423:l-.423
    w.main.stone.box(0xa58f71,f,u,s<0?4.128:2.144,.059,.861,s<0?7.53:3.713,.196)
  }
  church(w)
}

function canalEnd(w:Works){
  const marks:Mark[]=[]
  // Six bays and a broken parapet descending towards the square.
  for(const [x,count] of [[1.863,1],[4.859,2],[8.268,2],[11.614,3],[14.738,3],[18.124,3]]){
    if(x===4.859){
      marks.push(hole(x,.616,1.429,2.869,true),hole(x,4.881,1.324,2.031))
      continue
    }
    marks.push(...openings(w,canal,x,count,x>6,1.314))
  }
  breach(w,canal,[[0,4.053],[2.311,4.668],[3.823,7.424],[8.844,7.793],[10.472,8.41],
    [10.774,10.432],[16.672,10.907],[house.west[0],10.678]],marks,.677,.99)
  const f=shifted(south,width-house.front,0)
  const end:Mark[]=[]
  for(let i=0;i<7;i++)end.push(...openings(w,f,1.632+i*2.786,i===3?2:i<3?1:2,i%3!==0))
  breach(w,f,[[0,4.379],[7.887,4.899],[9.141,7.592],[16.943,7.987],[house.front,8.221]],end,.65,.82)
}

function interior(w:Works){
  const a=face(churchSide,52.235,churchSide,0)
  const marks:Mark[]=[]
  for(let i=0;i<16;i++){
    const u=1.676+i*2.738
    const h=i>6&&i<12?2:1
    marks.push(...openings(w,a,u,h,false))
  }
  breach(w,a,[[0,4.462],[16.832,4.654],[17.093,7.987],[23.614,7.785],[31.047,7.302],
    [33.042,4.354],[44.668,4.348]],marks,.641,.887,0xbda288)
  const d=depth-52.235
  breach(w,face(house.west[0],depth,house.west[0],52.235),[[0,10.524],[2.681,10.182],[d,7.354]],
    [hole(1.572,1.336,1.313,2.109,true),hole(4.777,1.336,1.313,2.109,true)],.567,.92)
  breach(w,face(house.front,7.573,house.front,0),[[0,5.08],[7.573,4.461]],[],.543)
  breach(w,face(house.west[0],52.235,0,52.235),
    [[0,7.411],[3.021,5.775],[8.796,4.673],[house.west[0],4.057]],[],.553,.628)
  breach(w,face(0,7.573,house.front,7.573),[[0,5.034],[house.front,5.068]],[],.566,.624)
}

// A tall fence put up after the revolt separated the prisoners' yard
// from the damaged range. It is visible through the empty openings.
function fence(w:Works){
  const b=w.main.wood,f=face(15.017,7.231,15.017,52.51)
  const rng=random(842)
  for(let i=0;i<207;i++){
    const h=3.559+rng()*.164
    b.box(i%3?0x705543:0x806344,f,(i+.5)*.219,h*.5,0,.217,h,.072)
  }
  for(const y of [.68,2.989])b.box(0x60432f,f,22.621,y,.094,45.365,.143,.152)
  for(let i=0;i<20;i++)b.box(0x514031,f,i*2.367,1.874,.163,.189,3.811,.214)
}

export function burned(w:Works){
  west(w)
  canalEnd(w)
  interior(w)
  fence(w)
  const shell=w.shell.mesh(w.main.group,exposed())
  if(shell)shell.name='Tugthuset · brandtomt'
}
