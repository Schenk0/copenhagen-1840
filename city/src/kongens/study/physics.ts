import {Batch,type Frame,type V} from '../../geometry'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import {print,printMesh} from '../../prints'
import {sphere} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import map from '../../../assets/kongens/1839.webp'
import {back,face,floor,front,light,point,pos,salon,school} from './site'

const {PI,sin,cos}=Math
const TAU=2*PI
const oak=0x613524,brass=0xc0934c,shadow=0x795124,gold=0xd4ad63,iron=0x47413c

function mountedMap({body,trim}:YardWork){
  const f=face(salon.right(back),back,salon.right(front),front)
  const p=f.pos
  const x=4.618,y=2.315,w=2.985,h=w*1538/1864
  const chart=new Batch()
  print(chart,f,x,y,.113,w,h,[.031,.029,.97,.971],.607,0xeee9d9)
  printMesh(body,chart,map)
  const high=y+h*.5,low=y-h*.5
  for(const z of [low,high]){
    rod(body.wood,oak,p(x-w*.5-.109,z,.106),p(x+w*.5+.109,z,.106),.035,12)
    for(const s of sides){
      const u=x+s*(w*.5+.103)
      sphere(trim.wood,0x845431,f,u,z,.106,.049)
      trim.iron.box(brass,f,u,z,.134,.02,.061,.019)
    }
  }
  for(const s of sides){
    const u=x+s*w*.338
    rod(trim.iron,iron,p(u,high,.113),p(u,high+.124,.056),.007,5)
    rod(trim.iron,iron,p(u,high+.124,.056),p(u,high+.124,0),.012,5)
  }
}

// A long focus refractor on a three-footed adjustable stand.
function refractor({body,trim}:YardWork){
  const x=light(5).x,d=1.829,h=floor+1.48
  const at=(a:number,b:number,q:number)=>pos(x+a,h+b,d+q)
  for(let i=0;i<3;i++){
    const a=TAU*(i+.353)/3
    const end=(l:number,y:number)=>at(l*sin(a),y,l*cos(a))
    rod(body.wood,0x9d6134,end(.574,-1.431),end(.063,-.183),.042,8)
    rod(body.wood,oak,end(.572,-1.42),end(.296,-.746),.05,9)
    rod(trim.iron,shadow,end(.591,-1.48),end(.561,-1.401),.038,10)
    rod(trim.iron,brass,end(.322,-.781),end(.289,-.71),.054,9)
    const b=a+TAU/3
    rod(trim.wood,oak,end(.41,-1.029),at(.41*sin(b),-1.029,.41*cos(b)),.02,6)
  }
  const stand=point(x,d)
  body.iron.post(shadow,stand,h-.247,h-.213,.146,.146,16)
  body.iron.post(brass,stand,h-.214,h-.13,.094,.052,16)
  body.iron.post(shadow,stand,h-.141,h-.114,.061,.079,16)
  for(const s of sides){
    rod(body.iron,brass,at(.058*s,-.141,0),at(.089*s,0,0),.016,10)
    rod(body.iron,brass,at(.057*s,0,0),at(.122*s,0,0),.036,16)
    sphere(trim.iron,gold,school,x+.122*s,h,-d,.031,10)
  }
  const tube=(q:number)=>at(q*.137,-q*.114,q)
  for(const [a,b,r,c] of [[-.842,-.765,.082,shadow],[-.834,-.808,.085,gold],[-.766,.227,.072,brass],
    [-.432,-.401,.076,shadow],[-.064,.067,.078,shadow],[.189,.246,.074,gold],[.246,.523,.057,shadow],
    [.519,.566,.061,brass],[.566,.742,.037,brass],[.733,.821,.04,iron],[.813,.833,.046,brass]]){
    rod(body.iron,c,tube(a),tube(b),r,21)
  }
  for(const [q,r] of [[-.817,.082],[.826,.036]]){
    const edge=(a:number)=>at(q*.137+r*cos(a),-q*.114+r*sin(a),q)
    for(let i=0;i<20;i++)trim.iron.tri(0x22404b,tube(q),edge(TAU*i/20),edge(TAU*(i+1)/20))
  }
}

function armillary({body,trim}:YardWork,f:Frame,x:number,n:number){
  const pt=f.point(x,n),base=floor+.884,h=base+.71
  body.wood.post(oak,pt,base,base+.061,.262,.241,24)
  body.iron.post(shadow,pt,base+.061,base+.128,.179,.104,20)
  body.iron.post(brass,pt,base+.128,base+.319,.063,.071,20)
  sphere(body.iron,brass,f,x,h,n,.112,16)
  function ring(radius:number,tilt:number,yaw:number,c:number,r=.014){
    const edge=(a:number):V=>{
      const u=radius*cos(a),q=radius*sin(a)
      return f.pos(x+u*cos(yaw)-q*cos(tilt)*sin(yaw),
        h+q*sin(tilt),n+u*sin(yaw)+q*cos(tilt)*cos(yaw))
    }
    const count=51
    for(let j=0;j<count;j++)rod(trim.iron,c,edge(TAU*j/count),edge(TAU*(j+1)/count),r,6)
  }
  ring(.425,0,0,shadow,.023)
  ring(.451,PI/2,-.237,brass,.019)
  ring(.371,.424,.412,gold)
  ring(.376,1.971,.412,shadow)
  ring(.368,1.291,.609,brass)
  ring(.381,.162,.961,gold,.021)
  rod(trim.iron,shadow,f.pos(x-.178,h+.402,n-.084),f.pos(x+.178,h-.402,n+.084),.009)
  sphere(trim.iron,gold,f,x-.178,h+.402,n-.084,.035,9)
}

// A simple chalk construction of an inverted image at a screen. Place
// the object farther from the lens than the image and through the focus.
function optics({body,trim}:YardWork,f:Frame){
  const h=2.514,w=4.617
  body.wood.box(oak,f,0,h,.066,w,1.878,.116)
  body.get('whitewash').box(0x303d38,f,0,h,.133,w-.147,1.743,.028)
  for(const s of sides){
    body.wood.box(0x855531,f,s*(w*.5-.065),h,.127,.106,1.791,.051)
    body.wood.box(0x855531,f,0,h+s*.878,.128,w-.057,.094,.049)
  }
  body.wood.box(oak,f,0,h-.91,.202,w-.114,.06,.194)
  const p=(u:number,y:number)=>f.pos(u,h+y,.153)
  const line=(u:number,y:number,a:number,b:number,r=.006,c=0xdfd5af)=>rod(trim.stone,c,p(u,y),p(a,b),r,5)
  line(-2.015,0,2.035,0,.005)
  for(const s of sides){
    for(let i=-16;i<16;i++){
      const u=i/16,v=(i+1)/16
      line(s*(1-u*u)*.107,u*.761,s*(1-v*v)*.107,v*.761,.009)
    }
    for(const y of [-.38,-.192,.191,.38])line(s*.041,y-.048,s*.018,y+.048,.004)
  }
  line(1.807,0,1.807,.518,.018)
  for(const s of sides)line(1.807+s*.071,.41,1.807,.528,.014)
  line(-1.087,0,-1.087,-.31,.016)
  for(const s of sides)line(-1.087+s*.056,-.226,-1.087,-.318,.013)
  for(const y of [.518,0,-.309]){
    line(1.807,.518,0,y,.005)
    line(0,y,-1.087,-.309,.005)
  }
  for(const x of [-.682,.682])sphere(trim.stone,0xd4c59f,f,x,h,.158,.018,6)
  for(const x of [-.943,1.471,1.664])rod(trim.stone,0xe9ddb2,f.pos(x,h-.875,.221),f.pos(x+.091,h-.875,.221),.01,6)
}

export function physics(work:YardWork,f:Frame){
  refractor(work)
  mountedMap(work)
  optics(work,f)
  armillary(work,f,1.87,.608)
}
