import {type P,random} from '../geometry'
import {type Farm,lakeCoordinates,point,properties,strips} from './lots'

export function bleachery(p:P){
  const [u,n]=lakeCoordinates(p)
  return u> -408&&u<975&&n>0&&n<247
}

// Red is the proportion of beaten soil, blue the shadow in the surface.
// Mown ground keeps the short sward, loose straw and dust, but no seed heads.
export function tending(g:CanvasRenderingContext2D){
  const rand=random(847),r=()=>rand()-.5
  g.save()
  function track(trail:P[],width:number,tone:string){
    g.beginPath()
    for(const p of trail)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  function yard({w,d,f}:Farm){
    const east=f.point(w*.5,0),west=f.point(-w*.5,0)
    track([east,west],d+4.23,'#49002a')
    track([east,west],d+1.79,'#71005b')
  }
  function road(p:P[],w:number){
    track(p,w+2.2,'#4c0028')
    track(p,w+.73,'#76002e')
    track(p,w,'#ca001e')
  }
  for(const {frame:f,farms} of properties){
    for(const farm of farms){
      const door=farm.f.point(0,farm.d*.5)
      const foot=f.point(3*r(),3*r())
      road([foot,door],2.65+rand())
    }
    track([f.point(-7,1),f.point(6,1)],12,'#69001d')
    for(let i=0;i<38;i++){
      const anchor=f.point(17*r(),14*r())
      track([anchor,[anchor[0]+2*r(),anchor[1]+1.7*r()]],.71+rand()*2.21,
        rand()<.55?'#60002a':'#980044')
    }
    for(const farm of farms)yard(farm)
  }
  g.globalCompositeOperation='lighten'
  for(const {u,left,width,deep,buildings} of strips){
    if(!buildings.length)continue
    for(let j=0;j<width-6;j+=4){
      const x=left+j+3
      track([point(x,47+4*r()),point(x,167+6*r())],6.1,'#3e0003')
    }
    const x=left+2.4
    road([point(x,16),point(x+.477,98),point(x-.611,181),point(x,227)],1.231)
    road([point(x,deep-8),point(u+2,deep-9.11),point(u+5,deep-2)],2.09)
    road([point(u+width*.382,227),point(u+width*.35,deep+8.23),point(u+4,deep+5.687)],2.41)
    for(const house of buildings)yard(house)
  }
  road([point(-386,17),point(150,16),point(375,18),point(730,19),point(938,23)],2.784)
  road([point(217,.01),point(217.46,6),point(220,18)],2.83)
  road([point(-394,223),point(-130,225),point(438,227),point(941,229)],4.81)
  g.restore()
}

type Tree=(at:P,scale:number,tall?:boolean,placed?:boolean)=>void
type Bush=(at:P,scale:number,placed?:boolean)=>void
export function banks(tree:Tree,bush:Bush){
  const r=random(183609),d=()=>r()-.5
  for(const {u,left,width,deep,i} of strips){
    const x=left-.831
    if(i!==11&&i!==12)for(let k=45;k<176;k+=5+8*r()){
      if(r()>.84)tree(point(x+.31*d(),k),1+r()*.52,true,true)
      if(r()>.327)for(let j=0;j<5;j++)bush(point(x+.79*d(),k+j*1.723),1.496+.9*d(),true)
    }
    for(let j=0;j<4;j++)tree(point(u-width*.47+d()*7,deep+10+6*d()),1.2+.67*r(),true,true)
    for(let j=0;j<width;j+=2.21){
      const q=left+j
      if(q>211&&q<241)continue
      if(r()<.654)bush(point(q,3.54+5.74*d()),1.6+.7*d(),true)
      if(r()<.117)tree(point(q,6.17+8*d()),1.137+r()*.787,true,true)
    }
  }
  for(const [u,n] of [[201,7],[208,4],[214,9],[227,8],[237,11],[242,3]])
    tree(point(u,n),1.422+.52*r(),true,true)
  for(const u of [208,241])for(let i=0;i<18;i++)bush(point(u+9*d(),4.465+7*d()),1.433+.641*d(),true)
}

// A knotted edge of woody plants and small broad crowns, especially where
// the line of sight spans open water. Leave gaps for the open common.
export function spinneys(tree:Tree,bush:Bush){
  const r=random(12742)
  function clump(cx:number,cz:number,size:number,count:number){
    for(let i=0;i<count;i++){
      const radius=size*Math.sqrt(r()),a=r()*6.283
      const x=cx+radius*Math.cos(a),z=cz+.743*radius*Math.sin(a)
      const scale=1.289+r()*1.073-.713*radius/size
      tree([x,z],scale,r()<.157)
      if(i%3)for(let k=0;k<2;k++)bush([x+4*r()-2,z+4*r()-2],1.28+1.611*r())
    }
  }
  for(const [x,z,radius,count] of [
    [-464,-1284,24,28],[-324,-1442,41,38],[-577,-1009,16,19],[-703,-902,11,8],
    [-614,-1133,18,21],[-448,-1169,42,38],[-216,-1479,39,45],[-78,-1644,23,23],
    [96,-1705,31,34],[295,-1716,24,27],[487,-1835,31,30],[675,-1907,19,21],
    [-485,-1890,47,37],[-296,-1991,48,31],[-843,-1582,44,31],[-922,-1515,52,47],
    [-1050,-1439,25,26],[-997,-1242,34,32],[-1254,-1183,43,38],[-1134,-985,27,21],
    [-1168,-745,31,26],[-1268,-489,35,22],[-1116,-240,46,43],[-1033,-386,22,18],
    [-1005,-175,31,37],[-983,-44,27,21],[-1146,152,26,21],[-1087,81,39,32],
    [-1278,246,18,25],[-1291,432,26,31],[-1122,435,31,24],[-1020,261,23,27],
    [-809,309,39,37],[-916,365,19,29],[-647,507,34,38],[-566,567,25,23],
    [-475,631,29,25],[-825,597,43,36],[-748,689,34,27],[-591,753,41,43],
    [1085,878,31,23],[1192,995,23,25],[1247,865,23,19],[1322,970,22,17],
    [1390,766,21,21],[1437,803,16,21],[1537,837,30,23],[1645,688,37,41],
    [1699,936,47,45],[1783,827,23,26],[1992,816,31,25],[2011,686,31,29],
    [2056,955,44,36],[1831,592,21,28]
  ])clump(x,z,radius,count)
}
