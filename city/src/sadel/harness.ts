import {along,type Batch,type Frame,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {black,brass,buckle,chestnut,cordovan,oak,russet,steel,strap,walnut} from './leather'
import {floor,point,room} from './plan'

const {cos,sin,PI}=Math
const flax=0xe6be73

// Both cheek pieces hang from the same headstall. The bit carries the
// reins back up to their own peg, leaving a long loose bight below it.
function bridle(work:Work,hide:Batch,f:Frame,x:number,y:number,c:number,length:number){
  const {iron}=work
  const p=(u:number,v:number,n:number)=>f.pos(x+u,y+v,n)
  const bit=y-length
  strap(hide,c,f,[[x-.154,bit+.036,.19],[x-.184,bit+.246,.182],
    [x-.142,y-.297,.156],[x-.117,y-.094,.142],[x-.071,y+.006,.14],[x,y+.045,.14],
    [x+.066,y+.013,.14],[x+.123,y-.106,.149],[x+.152,y-.302,.161],
    [x+.161,bit+.259,.173],[x+.149,bit+.04,.185]],.04)
  for(const [h,w,n] of [[y-.224,.137,.163],[bit+.193,.171,.187]]){
    strap(hide,c,f,[[x-w,h,n],[x-.067,h-.019,n+.022],[x+.041,h-.022,n+.026],[x+w,h,n]],.049)
    strap(hide,flax,f,[[x-w,h-.012,n+.006],[x-.067,h-.031,n+.028],[x+.041,h-.034,n+.032],[x+w,h-.012,n+.006]],.004)
  }
  for(const s of sides){
    const u=x+.154*s
    buckle(iron,f,x+.157*s,y-.384,.183,.054,.064)
    sphere(iron,brass,f,x+s*.134,y-.225,.179,.033,7)
    sphere(iron,flax,f,x+s*.134,y-.225,.206,.014,5)
    ring(iron,steel,f,u,bit,.195,.054,.008,0,10)
    iron.box(brass,f,u,bit+.076,.198,.051,.016,.018)
    strap(hide,c,f,[[x+.2*s,bit+.016,.193],[x+.254*s,bit-.279,.212],[x+.233*s,bit-.411,.246],
      [x+.156*s,bit-.459,.253],[x+.092*s,bit-.405,.25],[x+.044*s,bit-.264,.254],
      [x+.028*s,y-.629,.235],[x+.031*s,y-.111,.214],[x+.013*s,y+.025,.194]],.026)
  }
  rod(iron,steel,p(-.15,-length,.195),p(-.006,-length-.032,.229),.014)
  rod(iron,steel,p(-.006,-length-.032,.229),p(.15,-length,.195),.014)
}

// A stuffed collar narrows at the poll. The hames sit in its outer
// groove, with a bright knob at the head and a trace ring on each side.
function collar(work:Work,hide:Batch,f:Frame,x:number,y:number,c:number){
  const {wood,iron}=work
  const center=y-.431
  const curve=(a:number,r:number,n:number)=>f.pos(x+sin(a)*(.298-.064*cos(a)+r),center+cos(a)*(.414+r),n)
  const skin=(i:number,j:number)=>curve(i*PI/12,.084*cos(j*PI/4),.183+.099*sin(j*PI/4))
  for(let i=0;i<24;i++){
    for(let j=0;j<8;j++)hide.quad(j===1?c:black,skin(i,j),skin(i+1,j),skin(i+1,j+1),skin(i,j+1))
    rod(hide,russet,skin(i,3),skin(i+1,3),.007,4)
  }
  for(const s of sides){
    const arc=(i:number)=>curve(s*(.154+i*.227),.037,.277)
    let top=f.pos(x+.064*s,y+.121,.263)
    sphere(iron,brass,f,x+.064*s,y+.136,.263,.031,7)
    for(let i=0;i<=12;i++){
      const end=arc(i)
      rod(wood,oak,top,end,.028)
      if(i===2||i===7||i===11)rod(iron,brass,top,end,.033)
      top=end
    }
    const u=x+.352*s
    ring(iron,brass,f,u,center-.157,.31,.053,.009,0,12)
    rod(iron,brass,arc(8),f.pos(u,center-.104,.31),.019)
  }
  strap(hide,chestnut,f,[[x-.141,y-.047,.307],[x,y-.014,.311],[x+.142,y-.043,.307]],.054)
  buckle(iron,f,x,y-.018,.32,.073,.061)
  strap(hide,black,f,[[x-.073,y-.856,.291],[x,y-.868,.306],[x+.073,y-.856,.291]],.055)
}

function traces(work:Work,hide:Batch,f:Frame,x:number,y:number,c:number){
  for(const s of sides){
    const u=x+.061*s,h=y-1.08+s*.139
    strap(hide,c,f,[[u-.042,h,.187],[u-.023,y-.245,.146],[u-.017,y-.064,.153],
      [x+.016*s,y+.04,.164],[u+.041,y-.065,.176],[u+.071,h+.241,.199],[u+.039,h-.186,.214]],.051)
    buckle(work.iron,f,u+.064,h+.212,.207,.066,.081)
    for(let j=0;j<4;j++)work.iron.box(black,f,u+.042+s*.001+j*.002,h-.126+.041*j,.22,.006,.009,.005)
  }
}

export function harness(work:Work,hide:Batch){
  const {left,right}=room
  const a=along(point(left,1.862),point(left,2.862)),b=along(point(right,5.061),point(right,4.061))
  for(const f of [a,b]){
    const y=floor+(f===a?2.104:2.182)
    work.wood.box(walnut,f,1.752,y,.051,3.492,.176,.092)
    raised(work.wood,oak,f,1.752,y,.096,3.472,.158,.028,.017)
    for(const [i,x] of [.364,.983,1.78,2.535,3.164].entries()){
      rod(work.wood,oak,f.pos(x,y-.023,.074),f.pos(x,y+.017,.26),.03,8)
      sphere(work.wood,walnut,f,x,y+.019,.259,.041,7)
      if(i===2)collar(work,hide,f,x,y,f===a?cordovan:chestnut)
      else if(i===1||i===(f===a?3:4))bridle(work,hide,f,x,y,f===a?black:cordovan,i===1?.881:1.034)
      else traces(work,hide,f,x,y,i===0?russet:black)
    }
  }
}
