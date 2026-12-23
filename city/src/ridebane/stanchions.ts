import {Batch,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {boxes,floor,stalls} from './roomsPlan'

const f=stalls,p=f.pos
const {axis,line,spacing}=boxes
const {cos,sin,PI}=Math
const black=0x9b9791, grey=0xaea090, light=0xd4c4a4,iron=0x413b30,bronze=0x937244

// Turn the shaft, necking and vase from their measured sections.
function turn(b:Batch,c:number,centre:P,profile:P[],sides:number){
  const at=(i:number,j:number):[number,number,number]=>{
    const [y,r]=profile[i]
    const angle=j*(2*PI/sides)
    return [centre[0]+r*cos(angle),y,centre[1]+r*sin(angle)]
  }
  for(let i=1;i<profile.length;i++)for(let j=0;j<sides;j++)
    b.quad(c,at(i-1,j),at(i,j),at(i,j+1),at(i-1,j+1))
}

export function marblePier({body,trim}:YardWork,slab:Batch,u:number,v:number){
  const a=f.point(u,v)
  slab.box(grey,f,u,.347,v,.72,.658,.71)
  slab.box(black,f,u,.709,v,.758,.095,.739)
  turn(slab,black,a,[
    [.756,.326],[.811,.341],[.878,.318],[.914,.268],[.965,.267],
    [.986,.24],[1.883,.236],[2.978,.202],[3.157,.195],[3.17,.216],
    [3.217,.219],[3.239,.193],[3.329,.202],[3.406,.273],[3.473,.293],[3.508,.317]
  ],24)
  slab.box(grey,f,u,3.546,v,.666,.119,.659)
  body.stone.box(0xdacdb9,f,u,3.632,v,.699,.065,.692)
  turn(trim.stone,0x806f60,a,[[3.266,.203],[3.268,.216],[3.297,.214],[3.31,.2]],12)
  const long=4.107
  const side=Math.sign(v-axis)
  body.iron.box(0x736c5c,f,u,3.518,v+side*long*.5,.087,.089,long)
  trim.iron.box(0x786e60,f,u,3.431,v+side*long*.5,.044,.116,long)
}

function urn({body,trim}:YardWork,u:number,v:number){
  const a=f.point(u,v)
  turn(body.iron,bronze,a,[
    [2.129,.134],[2.221,.133],[2.236,.09],[2.293,.082],[2.336,.168],
    [2.474,.19],[2.553,.134],[2.571,.171],[2.618,.128],[2.692,.071],[2.781,.011]
  ],10)
  turn(trim.iron,light,a,[[2.659,.044],[2.741,.049],[2.834,.006]],7)
  for(let i=0;i<10;i++){
    const at=(y:number,r:number)=>p(u+r*cos(i*PI/5),y,v+r*sin(i*PI/5))
    rod(trim.iron,0xb38a54,at(2.301,.116),at(2.449,.191),.016,4)
    rod(trim.iron,0xb38a54,at(2.449,.191),at(2.537,.139),.012,4)
  }
}

// A shorter pier separates each pair of horses. Hyphen-shaped brackets
// return under the cross rail. The older layout has open fronts.
function divider({body,trim}:YardWork,slab:Batch,u:number,v:number){
  const a=f.point(u,v)
  slab.box(grey,f,u,.372,v,.342,.643,.34)
  turn(slab,black,a,[[.632,.14],[.693,.163],[.75,.113],[1.973,.104],
    [2.033,.151],[2.087,.167],[2.113,.124],[2.149,.124]],16)
  body.iron.box(0x544e42,f,u,2.139,v,.286,.073,.286)
  urn({body,trim},u,v)
  for(const s of sides){
    rod(trim.iron,iron,p(u+s*.07,1.874,v),p(u+s*.529,1.874,v),.023)
    const scroll=(i:number)=>{
      const r=.173*(1-i*.036)
      const t=i*.376
      return p(u+s*(.352+r*cos(t)),1.688+r*sin(t),v)
    }
    for(let i=0;i<17;i++)rod(trim.iron,0x47483c,scroll(i),scroll(i+1),.018,5)
    rod(trim.iron,iron,p(u+s*.077,1.289,v),p(u+s*.386,1.532,v),.027,6)
    body.iron.box(iron,f,u+s*.118,1.539,v,.032,.682,.107)
  }
}

function partition({body,trim}:YardWork,u:number,n:number,s:number){
  const a=n+s*.06,z=n+s*3.976
  const width=Math.abs(z-a)
  const low=floor+.082,h=1.419
  const wood=0x9d6943
  body.wood.box(0x684431,f,u,(h+low)*.5,(a+z)*.5,.111,h-low,width)
  for(let i=0;i<5;i++){
    const v=a+s*(i+.5)*width/5
    body.wood.box(i%2===0?wood:0x98603f,f,u,(h+low)*.5,v,.129,h-low,width/5-.011)
    trim.iron.box(0x4c3a2a,f,u,.336,v,.142,.028,.049)
    trim.iron.box(0x4c3a2a,f,u,1.238,v,.142,.028,.049)
  }
  trim.wood.box(0x684532,f,u,1.044,(a+z)*.5,.135,.014,width)
  body.wood.box(0xb28152,f,u,1.424,(a+z)*.5,.148,.096,width)
  body.iron.box(0x514433,f,u,.182,(a+z)*.5,.139,.044,width)
  // Half-height open bars by the feed, clear of the horse's hind legs.
  const pen=a+s*.846
  for(const h of [1.476,2.037])body.iron.box(iron,f,u,h,(pen+z)*.5,.069,.061,width-.842)
  for(let i=0;i<15;i++){
    const v=pen+s*(i+.5)*(width-.846)/15
    rod(trim.iron,0x51483c,p(u,1.46,v),p(u,2.058,v),.013,5)
  }
  rod(body.iron,iron,p(u,1.459,pen),p(u,2.077,pen),.038,6)
}

function feed({body,trim}:YardWork,slab:Batch,u:number,s:number){
  const n=axis+s*(boxes.width-.168),l=u-.801,r=u+.801
  const b=n-s*.308
  slab.box(black,f,u,.916,b,r-l,.244,.658)
  for(const x of [l,r])slab.box(grey,f,x,1.134,b,.093,.239,.694)
  for(const y of [n,n-s*.615])slab.box(grey,f,u,1.127,y,r-l,.194,.079)
  body.wood.box(0xb39660,f,u,1.042,b,r-l-.182,.107,.342)
  for(const t of sides){
    const x=u+t*.648
    rod(trim.iron,iron,p(x,.873,b-s*.173),p(x,.673,n),.041,6)
    rod(trim.iron,bronze,p(x,1.087,b-s*.379),p(x,1.087,b-s*.464),.039,6)
  }
  const rack=(j:number,t:number)=>p(u+.112*j,1.742+.656*t,n-s*(.084+.576*Math.sqrt(t)))
  for(let j=-5;j<=5;j++){
    for(let k=0;k<4;k++)rod(trim.iron,iron,rack(j,k*.25),rack(j,(k+1)*.25),.013,5)
  }
  for(const t of [.5,1])rod(body.iron,iron,rack(-5,t),rack(5,t),.024,6)
  for(const j of [-5,5])rod(body.iron,iron,rack(j,1),p(u+.112*j,2.38,n),.026,6)
}

export function pen(w:YardWork,slab:Batch,i:number,s:number){
  const u=i*spacing,v=axis+s*line
  divider(w,slab,u,v)
  for(const d of [0,spacing*.5])partition(w,u-d,v,s)
  for(const d of [-1,1])feed(w,slab,u+d*spacing*.25,s)
  if(i===6||i===-1)partition(w,u+spacing*.5,v,s)
}
