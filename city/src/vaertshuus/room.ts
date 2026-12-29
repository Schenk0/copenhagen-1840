import type {Group} from 'three'
import {along} from '../geometry'
import {Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {panelling,room,storefront} from '../openShop'
import {vaertshuus} from '../shopfront'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {bar,table,hearth} from './plan'

const {f,w,pt,ceiling,floor,depth,thickness:d}=vaertshuus
export const side=along(pt(d,0),pt(d,-depth))
export const opposite=along(pt(w-d,-depth),pt(w-d,0))
const oak=0xa97042,elm=0xc49765,walnut=0x643920,brass=0xe6b55f
const green=0x425955,pine=0x718476,edge=0x273c38

function walls(b:Work){
  const {wood,iron}=b
  room(b,vaertshuus,0xe4cfa6,0xd4a379)
  const sill=storefront(b,vaertshuus,0x314d46,0xe8e5d7,[])
  panelling(b,pt(d,-.341),pt(d,-4.271),floor,.963,pine,green)
  panelling(b,pt(w-d,-5.911),pt(w-d,-.341),floor,.963,pine,green)
  panelling(b,pt(4.44,-.346),pt(d,-.346),floor,.747,pine,green)
  panelling(b,pt(d,-6.387),pt(d,-depth),floor,.963,pine,green)
  for(const [wall,l,r] of [[side,.347,4.27],[opposite,depth-5.91,depth-.34]] as const){
    course(wood,oak,wall,l,r,floor+.962,[[0,.079],[0,.124],[.019,.13],[.026,.117],[.026,0]])
    wood.box(0x51341f,wall,(l+r)/2,ceiling-.273,.038,r-l,.089,.092)
  }
  // The deep window boards overhang the low panelling.
  const street=along(pt(2*vaertshuus.bay,-.346),pt(0,-.346))
  for(const x of [vaertshuus.bay*.5,vaertshuus.bay*1.5]){
    course(wood,0xb7af8e,street,x-.839,x+.839,sill,[
      [-.127,.059],[-.103,.087],[-.103,.129],[-.084,.163],[-.058,.169],[-.052,.15]])
  }
  for(const s of sides)wood.box(walnut,f,w/2+s*(w/2-d),ceiling-.133,-depth/2,.222,.212,depth)
  for(let i=0;i<7;i++){
    const n=-.721-1.225*i
    beam(wood,i%3?0x744429:0x603e28,f.pos(d,ceiling-.085,n),f.pos(w-d,ceiling-.085,n),.158,.183)
    for(const s of sides){
      const u=w/2+s*(w/2-d-.166)
      wood.box(walnut,f,u,ceiling-.227,n,.353,.104,.171)
      wood.box(oak,f,u-s*.066,ceiling-.193,n,.426,.053,.184)
    }
  }
  // The door to the yard stays shut behind the set of casks.
  const x=1.909
  wood.box(edge,f,x,floor+1.073,-depth+.02,1.271,2.146,.083)
  for(const s of sides){
    const u=x+s*.572
    wood.box(pine,f,u,floor+1.063,-depth+.073,.117,2.126,.103)
    iron.box(0x413323,f,x-.459,floor+1.016+s*.666,-depth+.096,.142,.054,.047)
  }
  for(const [h,y] of [[.453,.697],[1.457,1.094]]){
    raised(wood,green,f,x,floor+h,-depth+.063,.903,y,.049,.015)
    raised(wood,pine,f,x,floor+h,-depth+.097,.788,y-.105,.043,.027)
  }
  wood.box(green,f,x,floor+2.106,-depth+.078,1.317,.124,.151)
  course(wood,pine,f,x-.711,x+.711,floor+2.153,[
    [-.055,-depth+.153],[-.045,-depth+.173],[-.026,-depth+.173],[.028,-depth+.219],
    [.053,-depth+.219],[.053,-depth+.007]])
  iron.box(0x43372d,f,x+.471,floor+.982,-depth+.117,.048,.154,.034)
  rod(iron,brass,f.pos(x+.471,floor+1.014,-depth+.124),f.pos(x+.471,floor+1.014,-depth+.18),.026)
  rod(iron,brass,f.pos(x+.481,floor+1.014,-depth+.18),f.pos(x+.356,floor+1.011,-depth+.19),.017,8)
  sphere(iron,brass,f,x+.357,floor+1.011,-depth+.19,.021)
}

function oakTable({wood,iron}:Work){
  const {x,n,width,depth,top,seat}=table
  for(let i=-1;i<=1;i++){
    const at=n+i*depth/3
    beam(wood,[0xb58756,0xc49966,0xbe9060][i+1],
      f.pos(x-width/2,top-.026,at),f.pos(x+width/2,top-.026,at),depth/3-.001,.052,.006)
    for(const s of sides)wood.post(walnut,pt(x+s*(width/2-.157),at),top-.01,top+.001,.009,.009,8)
  }
  for(const s of sides){
    const leg=x+s*(width/2-.157)
    wood.box(oak,f,leg,top-.104,n,.055,.12,depth-.203)
    wood.box(0x946139,f,x,top-.104,n+s*.332,width-.283,.118,.053)
    for(const t of sides){
      wood.box(oak,f,leg,floor+.372,n+t*.332,.089,.744,.088)
      iron.box(0x44332a,f,leg,top-.106,n+t*.378,.016,.016,.009)
    }
    const at=n+s*seat
    beam(wood,elm,f.pos(x-width/2+.083,floor+.419,at),f.pos(x+width/2-.083,floor+.419,at),.325,.056,.009)
    wood.box(walnut,f,x,floor+.328,at,width-.478,.129,.054)
    // Each end board has the little inverted V cut out at its foot.
    for(const t of sides){
      const u=x+t*(width/2-.247)
      wood.box(oak,f,u,floor+.255,at,.062,.293,.276)
      for(const a of sides){
        const p=f.pos
        const base=(h:number,z:number)=>p(u+a*.031,floor+h,at+z)
        for(const k of sides){
          wood.quad(oak,base(0,k*.068),base(0,k*.138),base(.11,k*.138),base(.11,0))
          wood.quad(oak,base(0,k*.068),base(0,k*.138),p(u,floor,at+k*.138),p(u,floor,at+k*.068))
        }
        wood.quad(oak,base(0,a*.138),base(.11,a*.138),p(u-a*.031,floor+.11,at+a*.138),p(u-a*.031,floor,at+a*.138))
      }
    }
  }
}

export const cabinet={left:2.86,right:5.937,front:-7.936,top:floor+.867}

// A pierced apron below the cornice. Leave the middle of each bay high
// enough to see the dishes, with a deeper return against the end boards.
function apron({wood}:Work,l:number,r:number,y:number,n:number){
  const at=(i:number)=>{
    const t=i/24,x=l+(r-l)*t
    const drop=.046+.036*Math.cos(t*6*Math.PI)+.132*(2*t-1)**8
    return {x,h:y-drop}
  }
  for(let i=0;i<24;i++){
    const a=at(i),b=at(i+1)
    const bottom=f.pos(a.x,a.h,n),end=f.pos(b.x,b.h,n)
    wood.quad(walnut,bottom,f.pos(a.x,y,n),f.pos(b.x,y,n),end)
    wood.quad(oak,bottom,end,f.pos(b.x,b.h,n-.038),f.pos(a.x,a.h,n-.038))
    rod(wood,oak,bottom,end,.009)
  }
}

function serving({wood}:Work){
  const {l,r,n,depth:d,top}=bar,u=(l+r)/2,front=n+d/2
  wood.box(walnut,f,u,floor+.452,n,r-l-.119,.887,d-.153)
  for(let i=0;i<5;i++){
    const span=(r-l-.113)/5,x=l+.056+span*(i+.5)
    raised(wood,edge,f,x,floor+.453,front-.082,span-.008,.654,.044,.01)
    raised(wood,green,f,x,floor+.453,front-.046,span-.059,.607,.035,.016)
    raised(wood,pine,f,x,floor+.453,front-.015,span-.165,.501,.031,.023)
  }
  wood.box(oak,f,u,floor+.074,front-.036,r-l,.148,.116)
  for(let i=-1;i<=1;i++){
    const v=n+i*d/3
    beam(wood,[0xad7142,0xb87f48,0xb57640][i+1],f.pos(l,top-.036,v),f.pos(r,top-.036,v),d/3-.002,.072,.005)
  }
  course(wood,walnut,f,l+.024,r-.024,top,[[-.183,front-.092],[-.145,front-.014],[-.124,front-.014],[-.104,front+.013],[-.073,front+.013],[-.073,front-.083]])
  course(wood,elm,f,l,r,top,[[-.063,front],[-.056,front+.006],[-.031,front+.006],[-.026,front]])
}

function dresser(b:Work){
  const {wood,iron}=b
  const {left:a,right:r,front:z,top:h}=cabinet
  const mid=4.369
  wood.box(0x543726,f,(a+r)/2,floor+.425,-8.302,r-a,.858,.628)
  for(let i=0;i<4;i++){
    const x=a+(r-a)*(i+.5)/4
    raised(wood,oak,f,x,floor+.468,z-.058,.736,.628,.034,.023)
    raised(wood,green,f,x,floor+.468,z-.032,.635,.53,.019,.016)
    iron.box(brass,f,x,floor+.594,z,.072,.076,.031)
  }
  wood.box(oak,f,(a+r)/2,h-.036,z-.328,r-a+.058,.072,.691)
  for(const [l,end] of [[a,mid],[mid,r]]){
    apron(b,l,end,h+1.416,-8.018)
    for(let i=0;i<7;i++){
      const span=(end-l)/7
      wood.box(i%3?0x839085:0x788780,f,l+span*(i+.5),h+.739,-8.556,span-.003,1.485,.116)
    }
    for(const y of l===a?[h+.931]:[h+.432,h+.931]){
      wood.box(oak,f,(l+end)/2,y-.027,-8.271,end-l,.054,.465)
      course(wood,elm,f,l,end,y,[[-.048,-8.042],[-.043,-8.029],[-.024,-8.029],[-.009,-8.016],[0,-8.016],[0,-8.04]])
    }
  }
  for(const x of [a,mid,r]){
    wood.box(walnut,f,x,h+.717,-8.284,.073,1.434,.461)
    for(const [start,end] of [[h,h+.931],[h+.931,h+1.439]]){
      turnings(wood,oak,f,x,-8.024,[
        [start,.059],[start+.041,.059],[start+.05,.041],[start+.077,.052],[start+.109,.036],
        [end-.123,.031],[end-.079,.049],[end-.06,.04],[end-.044,.06],[end,.06]
      ],10)
      iron.post(brass,pt(x,-8.024),start+.053,start+.066,.049,.049,10)
    }
  }
  wood.box(walnut,f,(a+r)/2,h+1.472,-8.288,r-a+.113,.126,.598)
  course(wood,oak,f,a-.081,r+.081,h+1.533,[
    [-.124,-8.025],[-.113,-7.973],[-.091,-7.973],[-.066,-7.991],[-.027,-7.929],[0,-7.929],[0,-8.021]])
  wood.box(elm,f,(a+r)/2,h+1.541,-8.261,r-a+.164,.034,.685)
  for(const s of sides){
    const z=-8.213+s*.196
    wood.box(walnut,f,3.613,h+.132,z,1.421,.264,.127)
    for(const x of [3.234,3.953])
      wood.box(oak,f,x,h+.263,z,.411,.061,.14)
  }
}

// A broad plaster smoke hood above a cold brick hearth.
function chimney(b:Work){
  const {x,width,depth}=hearth,{stone,iron,wood}=b
  const p=side.pos,red=b.get('red'),wash=b.get('whitewash')
  const h=floor+1.857
  stone.box(0x8e7561,side,x,floor+.042,.496,width+.064,.082,.997)
  red.box(0x5c4234,side,x,floor+.812,.102,width-.155,1.601,.214)
  for(const s of sides){
    const u=x+s*(width/2-.145)
    red.box(0xab6846,side,u,floor+.909,.441,.246,1.693,.882)
    wash.box(0xe4cfa8,side,u,floor+.896,.812,.253,1.661,.146)
    stone.box(0x805d40,side,u,floor+1.63,.469,.32,.151,.948)
  }
  beam(wood,walnut,p(x-width/2-.039,h-.14,.427),p(x+width/2+.039,h-.14,.427),depth,.201)
  wood.box(oak,side,x,h-.039,.432,width+.17,.078,depth+.106)
  course(wood,0x96603b,side,x-width/2-.07,x+width/2+.07,h,[
    [-.174,.909],[-.152,.935],[-.125,.935],[-.098,.962],[-.062,.971],[-.062,.941]])
  const l=width/2,r=.564
  const base=(s:number,n:number)=>p(x+s*l,h,n)
  const crown=(s:number,n:number)=>p(x+s*r,ceiling,n)
  wash.quad(0xd2bd98,base(-1,.693),crown(-1,.444),crown(1,.444),base(1,.693))
  for(const s of sides)wash.quad(0xceae86,base(s,-.044),base(s,.693),crown(s,.444),crown(s,-.044))
  rod(iron,0x3c3028,p(x-.883,h-.381,.595),p(x+.883,h-.381,.595),.021,8)
  // The shallow board and iron rail on the chimney wall carry the pans.
  const end=4.076,start=2.469,top=floor+2.059
  beam(wood,oak,p(start,top-.027,.121),p(end,top-.027,.121),.244,.054,.007)
  wood.box(walnut,side,(start+end)/2,top-.131,.029,end-start-.103,.18,.062)
  rod(iron,0x453731,p(start+.066,top-.162,.146),p(end-.066,top-.162,.146),.014,8)
  for(const u of [start+.113,end-.113]){
    beam(wood,walnut,p(u,top-.289,.007),p(u,top-.044,.192),.071,.083)
    sphere(iron,brass,side,u,top-.162,.146,.024)
  }
}

export function tavernRoom(group:Group){
  const body=new Work()
  walls(body)
  oakTable(body)
  serving(body)
  dresser(body)
  chimney(body)
  body.finish(group,'Kochs Værtshuus',vaertshuus.centre,96)
}
