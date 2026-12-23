import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame} from '../geometry'
import {paint} from '../materials'
import {shifted,sides,wall} from '../mason'
import {raised,rod,course} from '../moulding'
import {line,panel,head,surround,reveal} from '../nikolaj/masonry'
import {iron,base,type Works} from './building'
import {canal,house,south,width} from './site'

function closed(w:Works,g:Frame,span:number,h:number,main=false){
  const r=main?1.365:1.482,y=main?2.506:2.632
  const f=shifted(g,span*.5,0),b=w.main.stone,t=w.trim.iron
  const p=f.pos
  const shape={x:0,r,y:-.04,spring:y,rise:.914}
  const outline=line(shape)
  const d=-.363
  for(const z of [0,-.619]){
    panel(w.main.get('render'),main?0xd4bf92:0xc2a876,f,
      [[-span*.5,-.043],...outline,[span*.5,-.043],[span*.5,h],[-span*.5,h]],z)
  }
  reveal(b,0x94826e,f,outline,0,outline,-.624)
  panel(w.main.wood,0x31271e,f,outline,d-.037)
  const n=20
  const offset=(shape.rise*shape.rise-r*r)/(2*r)
  for(let i=0;i<n;i++){
    const u=r*(2*(i+.5)/n-1)
    const v=y+Math.sqrt((r+offset)**2-(Math.abs(u)+offset)**2)
    const c=main?[0x4c513f,0x494836,0x525141][i%3]:[0x704b36,0x6f4a38,0x68432e][i%3]
    w.main.wood.box(c,f,u,v*.5,d+.026,r*2/n-.008,v+.08,.087)
  }
  for(const s of sides){
    const l=s<0?-span*.5:r,high=s<0?-r:span*.5
    base(w,f,l,high)
    for(const level of [.284,1.321,2.38]){
      w.joinery.iron.box(iron,f,r*s*.668,level,d+.096,r*.684,.085,.064)
      for(const q of [.423,.729,.897])rod(t,0x75503b,p(r*s*q,level,d+.112),p(r*s*q,level,d+.155),.022)
    }
    const a=1.583*s
    w.main.stone.post(0x756556,f.point(a,.252),.021,.651,.151,.116,8)
    w.joinery.iron.post(iron,f.point(a,.252),.566,.634,.127,.123,8)
    b.box(0x907c66,f,r*s,y*.5,.014,.219,y,.126)
  }
  head(b,0xa18b71,f,shape,.023,.276,0,.123,19)
  surround(b,0x967c5f,f,shape,0,[[.113,0],[.113,.086],[.167,.137],[.209,.137],[.209,-.041]])
  w.main.wood.box(0x594630,f,0,(y+.91)*.5,d+.104,.112,y+.884,.093)
  raised(w.joinery.iron,iron,f,.289,1.247,d+.107,.452,.152,.045,.009)
  raised(t,0x705238,f,.391,1.366,d+.113,.157,.102,.069,.021)
  course(b,0xb3a081,f,-span*.5,span*.5,h,[
    [-.223,0],[-.139,.091],[-.057,.171],[.003,.171],[.003,-.749],[-.122,-.749],[-.168,-.587]
  ])
  w.main.roof.quad(0x8c5340,p(-span*.5,h,.236),p(-span*.5,h+.26,-.734),p(span*.5,h+.26,-.734),p(span*.5,h,.236),span*.453,.475)

  if(!main)return
  raised(b,0xb7a381,f,0,4.189,.021,1.77,.609,.147,.053)
  raised(w.joinery.stone,0x978064,f,0,4.203,.161,1.417,.431,.039,.037)
  const map=paint(512,144,g=>{
    g.fillStyle='#372822'
    g.font='bold 102px serif'
    g.textAlign='center'
    g.fillText('Nº 183',256,108)
  },17)
  const number=new Batch()
  number.quad(0xffffff,p(.633,4.031,.207),p(.633,4.378,.207),
    p(-.633,4.378,.207),p(-.633,4.031,.207))
  number.mesh(w.trim.group,new MeshStandardMaterial({map,side:DoubleSide,alphaTest:.28}))
  raised(w.joinery.wood,0x615744,f,.719,1.88,d+.083,.687,.451,.086,.036)
  w.main.wood.box(0x171411,f,.719,1.88,d+.174,.522,.311,.024)
  for(let i=-1;i<=1;i++)w.joinery.iron.box(iron,f,.719+.125*i,1.88,d+.211,.033,.377,.043)
  for(const q of [-1,1])w.joinery.iron.box(iron,f,.719,1.88+.149*q,d+.204,.547,.041,.046)
}

export function gates(w:Works){
  const [a,b]=house.west
  closed(w,shifted(canal,a,0),b-a,4.816,true)
  const r=house.crossing[1]
  closed(w,shifted(canal,r,0),house.east[0]-r,3.985)
  closed(w,shifted(south,width-house.south[1],0),house.south[1]-r,4.282)
  const rest=house.south[0]-house.front,f=shifted(south,width-house.south[0],0)
  wall(w.main.get('red'),0x8c5342,f,0,rest,-.18,3.852,.041)
  wall(w.main.get('red'),0x8c5342,f,0,rest,-.18,3.852,-.64)
  w.main.stone.box(0xa3886f,f,rest*.5,3.864,-.283,rest,.149,.866)
}
