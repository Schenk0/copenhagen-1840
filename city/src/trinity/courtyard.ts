import {along,dist,frame,random} from '../geometry'
import {sash,shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {granite,gunmetal,ledge,sandstone,sphere,tongue,turnings} from './carving'
import {axis,tau} from './site'
import {fireWall as fire,raisedBeds,school,spring,stairHouse} from './workshops'

// Water from Emdrup Sø reached the first court under its own head.
function basin({body,trim}:YardWork){
  const f=frame(spring,axis.dx,axis.dz)
  const p=f.pos
  turnings(body.stone,granite,f,0,0,[[.001,1.156],[.123,1.153],[.169,.979],[.514,.91],[.537,.96],[.611,.939],[.622,.786],[.278,.746]],12)
  for(let i=0;i<12;i++){
    const a=tau*i/12
    rod(trim.stone,0x64594e,p(.962*Math.cos(a),.158,.962*Math.sin(a)),p(.901*Math.cos(a),.515,.901*Math.sin(a)),.009,4)
  }
  body.get('water').post(0x77938a,spring,.419,.483,.789,.789,12)
  turnings(body.wood,0x50442f,f,0,0,[[.375,.192],[.658,.181],[.705,.151],[1.655,.147],[1.813,.206],[1.858,.21],[1.952,.136],[2.028,.002]],8)
  for(const [h,r] of [[.692,.171],[1.063,.162],[1.357,.153],[1.783,.212]]){
    turnings(trim.iron,gunmetal,f,0,0,[[h-.044,r],[h+.047,r]],8)
  }
  tongue(trim.iron,0x66573e,f,0,1.241,0,[[0,0],[-.356,-.017],[-.427,-.061],[-.456,-.109]],.058)
  tongue(trim.iron,gunmetal,f,0,1.241,0,[[-.457,-.111],[-.459,-.154]],.073)
  rod(trim.get('crownGlass'),0x8cadaa,p(-.46,1.114,0),p(-.476,.483,0),.014,6)
  sphere(trim.get('honed'),sandstone,f,0,2.067,0,.099,9)
}

function firingWood({body,trim}:YardWork){
  const rand=random(262)
  for(let i=0;i<8;i++){
    for(let j=0;j<21;j++){
      const height=.14+.174*i
      const x=1.27+.198*j+(i%2?.088:0)
      const n=.957+rand()*.176
      const r=.075+rand()*.027
      const a=fire.pos(x+.057*(rand()-.5),height+.046*(rand()-.5),.152)
      const d=fire.pos(x,height,n)
      rod(body.wood,rand()<.34?0x69462e:0x7b5635,a,d,r,6)
      rod(trim.wood,rand()<.6?0xa5805c:0xc79568,d,fire.pos(x,height,n+.018),r*.844,6)
    }
  }
  for(const u of [1.124,5.532]){
    body.wood.box(0x68442d,fire,u,.781,.743,.122,1.579,.144)
    rod(trim.wood,0x876349,fire.pos(u,.848,.758),fire.pos(u,1.592,1.132),.057,5)
  }
  for(let j=0;j<7;j++){
    const n=.19*j+.153
    body.wood.box(0x65472f,fire,3.349,1.764-.141*n,n,4.783,.092,.218)
  }
}

// A manager's garden is described in the memoir. Its exact position and
// planting layout are unknown. Keep it to a sheltered corner of the last court.
function flowers({body,trim}:YardWork){
  const rand=random(4631)
  const plants=trim.get('chips')
  for(const [x0,x1,d0,d1] of raisedBeds){
    const x=(x0+x1)/2,d=(d0+d1)/2
    body.stone.box(0x5d452e,axis,x,.102,-d,x1-x0,.211,d1-d0)
    for(const s of sides){
      body.get('red').box(0x985e43,axis,x,.123,-d+s*(d1-d0)*.5,x1-x0+.128,.264,.141)
      body.get('red').box(0x965c42,axis,x+s*(x1-x0)*.5,.123,-d,.127,.256,d1-d0)
    }
    for(let a=x0+.203;a<x1-.096;a+=.291+rand()*.181){
      for(let b=d0+.195;b<d1-.069;b+=.306+rand()*.162){
        const bloom=rand()<.18?0xcc9149:0xe9e5d6
        const height=.418+rand()*.259
        for(let i=0;i<10;i++){
          const q=rand()*tau
          const c=Math.cos(q),s=Math.sin(q)
          const r=.146+.145*rand()
          const col=rand()<.58?0x738337:0x51682b
          const tip=axis.pos(a+r*c,height-.176*rand(),-b+r*s)
          const left=axis.pos(a+r*c*.53+.052*s,height-.082,-b+r*s*.53-.052*c)
          const right=axis.pos(a+r*c*.53-.052*s,height-.143,-b+r*s*.53+.052*c)
          plants.quad(col,axis.pos(a,.187,-b),left,tip,right)
        }
        rod(plants,0x657635,axis.pos(a,.211,-b),axis.pos(a,height+.096,-b),.013,4)
        for(let j=0;j<4;j++)sphere(plants,bloom,axis,a+.037*Math.cos(j*tau/4),height+.074-.027*j,-b+.032*Math.sin(j*tau/4),.026,4)
      }
    }
  }
}

function schoolCourt({body,trim}:YardWork){
  const wallColour=0xc4b49d
  const p=stairHouse
  for(let i=0;i<4;i++){
    const a=p[i],d=p[(i+1)%4]
    const f=along(a,d),w=dist(a,d)
    const b=body.get('render')
    let low=-.034
    for(const y of [1.252,4.441,7.665,10.384]){
      wall(b,wallColour,f,0,w,low,y)
      const h=y>10?1.266:1.923
      wall(b,wallColour,f,0,w*.5-.51,y,y+h)
      wall(b,wallColour,f,w*.5+.51,w,y,y+h)
      sash(body,trim,f,{x:w*.5,y,width:1.02,h,id:1963+i*8+Math.floor(y),frame:0xcfbfa3})
      low=y+h
    }
    wall(b,wallColour,f,0,w,low,12.254)
    body.stone.box(ledge,f,w/2,12.145,.099,w+.289,.224,.368)
  }
  pitched(body,p,12.242,2.446,0x825342,.484)
  for(const block of [school[1],school[2]]){
    const {p,high}=block
    const width=dist(p[0],p[1])
    const f=shifted(along(p[0],p[1]),width*.5,.047)
    body.get('render').box(wallColour,f,0,high+.774,-.197,2.311,2.144,.389)
    body.stone.box(sandstone,f,0,high-.183,.016,2.94,.229,.343)
    sash(body,trim,shifted(f,0,.191),{x:0,y:high+.256,h:1.567,width:1.123,id:753,frame:0xdfd5c6})
    for(let i=0;i<18;i++){
      const q=(j:number,n:number)=>f.pos(Math.cos(j*Math.PI/18)*1.194,high+1.827+.855*Math.sin(j*Math.PI/18),n)
      rod(body.stone,sandstone,q(i,.139),q(i+1,.139),.127,7)
      body.get('render').tri(wallColour,q(i,.025),q(i+1,.025),f.pos(0,high+1.771,.025))
      body.roof.quad(0x8e472d,q(i,.089),q(i,-3.162),q(i+1,-3.162),q(i+1,.089),1.656,.084)
    }
  }
}

export function courtyard(work:YardWork){
  basin(work)
  firingWood(work)
  flowers(work)
  schoolCourt(work)
}
