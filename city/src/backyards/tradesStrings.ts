import {type Batch,frame,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {bone,iron,oak,type Shop,umber} from './tradesFixtures'

type Shape=(x:number,y:number,n:number)=>V
// Rib outline in metres for the large instrument. The bouts tuck sharply
// into the four corners before sweeping around the lower, wider block.
const outline:P[]=[
  [0,.032],[.019,.124],[.059,.182],[.133,.214],[.198,.221],[.269,.207],[.321,.181],
  [.345,.194],[.366,.152],[.417,.135],[.474,.136],[.496,.169],[.529,.161],
  [.597,.178],[.665,.159],[.709,.112],[.737,.046]
]

function strings(b:Batch,p:Shape,coat:number,finished=true){
  const edge=(x:number,y:number,n:number,width:number,top:number,d:number,c:number)=>{
    const a=width*.5
    b.quad(c,p(x-a,y,n),p(x-a,y+top,n),p(x+a,y+top,n),p(x+a,y,n))
    for(const s of [-1,1])b.quad(c,p(x+s*a,y,n),p(x+s*a,y,n-d),p(x+s*a,y+top,n-d),p(x+s*a,y+top,n))
    b.quad(c,p(x-a,y+top,n),p(x-a,y+top,n-d),p(x+a,y+top,n-d),p(x+a,y+top,n))
  }
  for(const s of [-1,1]){
    for(let i=1;i<outline.length;i++){
      const [y0,r0]=outline[i-1],[y,r]=outline[i]
      const a=s*r0,x=s*r
      b.quad(0x743c1f,p(a,y0,0),p(a,y0,.121),p(x,y,.121),p(x,y,0))
      b.quad(coat,p(a,y0,.121),p(0,y0,.142),p(0,y,.142),p(x,y,.121))
      b.quad(0x985732,p(a,y0,0),p(0,y0,0),p(0,y,0),p(x,y,0))
      if(finished)b.quad(0x512915,p(a,y0,.122),p(x,y,.122),p(x*.968,y,.124),p(a*.968,y0,.124))
    }
    const cut:P[]=[[.109,.301],[.122,.318],[.094,.33],[.069,.434],[.055,.451],[.077,.462]]
    for(let i=1;i<cut.length;i++){
      const [a,y]=cut[i-1],[q,h]=cut[i]
      b.quad(0x2d1f15,p(s*a,y,.142),p(s*(a+.01),y,.142),p(s*(q+.01),h,.142),p(s*q,h,.142))
    }
  }
  edge(0,.718,.146,.048,.431,.071,oak)
  edge(0,1.121,.158,.057,.121,.081,umber)
  if(!finished)return
  edge(0,.556,.17,.066,.562,.026,0x211c18)
  edge(0,.052,.164,.058,.176,.024,0x201c19)
  edge(0,.369,.221,.103,.015,.022,bone)
  for(const s of [-1,1])edge(.036*s,.34,.211,.018,.036,.062,bone)
  for(let i=0;i<4;i++){
    const u=(i-1.5)*.021
    const a=p(u,.219,.164),m=p(u,.381,.222),c=p(.478*u,1.121,.176)
    rod(b,bone,a,m,.0026,3)
    rod(b,bone,m,c,.0026,3)
    edge(i%2?-.048:.048,1.123+i*.025,.137,.057,.016,.028,0x29211b)
  }
  rod(b,coat,p(-.038,1.247,.101),p(.038,1.247,.101),.049,7)
}

export function violinMaker(shop:Shop){
  const {work,f,s,x,side,n,rnd,put,set,table,actor,occupy}=shop
  const p=f.pos
  const lacquer=rnd()>.473?0xb0612d:0x9d4624
  const y=table(x,n,2.369,.898,.786)
  // Cant the trestle inwards so the sound boards catch the eye on
  // approach. A draped runner protects the varnish from the planks.
  const plinth=n+.082
  const c=Math.cos(.436),t=s*Math.sin(.436)
  const g=frame(f.point(side,plinth),f.dx*c+f.dz*t,f.dz*c-f.dx*t)
  const felt=rnd()<.48?0x772d24:0x314e42
  work.wood.box(umber,g,0,.423,0,1.29,.125,.69)
  work.wood.box(oak,g,0,1.439,-.194,1.214,.073,.118)
  const cloth=work.get('chips')
  cloth.box(felt,g,0,.493,.026,1.135,.018,.662)
  cloth.box(felt,g,0,.349,.36,1.135,.301,.02)
  cloth.box(0xc69b59,g,0,.247,.371,1.133,.018,.006)
  for(const d of [-1,1]){
    const a=.514*d
    work.wood.box(umber,g,a,.732,-.194,.094,1.464,.113)
    work.wood.box(oak,g,a,.057,0,.127,.116,.714)
    work.wood.box(umber,g,a,.192,.192,.094,.341,.113)
  }
  occupy(side,plinth,1.445,1.186)
  const cello=.244*s
  strings(work.wood,(u,h,v)=>g.pos(cello+u,.502+h,v-.072*h),lacquer)
  for(const d of [-1,1])work.wood.box(umber,g,cello+d*.089,1.445,-.088,.05,.074,.151)
  work.wood.box(umber,g,-s*.272,.931,-.113,.114,.959,.092)
  const small=-s*.272
  strings(work.wood,(u,h,v)=>g.pos(small+.741*u,.504+.741*h,.739*v),0xd1803d)
  const chip=work.get('chips')
  strings(chip,(u,h,v)=>p(x+s*(h-.631)*.493,y+v*.493,n+u*.493),0xe2b576,false)
  rod(work.wood,oak,p(x-.547,y+.019,n+.272),p(x+.367,y+.019,n+.272),.017,6)
  rod(work.iron,bone,p(x-.533,y+.02,n+.239),p(x+.357,y+.019,n+.25),.007,4)
  put('knife',x-.616*s,y,n,-.514*s,1.034)
  put('board',x-.786*s,y,n+.027,.087,.676)
  put('coffeeCup',x+.987*s,y,n+.215,1.264)
  put('saw',x+.706*s,y,n-.108,-.209*s,.856)
  put('books',x-.886*s,y,n-.223,.044,.811)
  actor(x-.078*s,n-.598,x,n,rnd()<.438?2:5,'browse')
  set('empireChair',x+1.527*s,-3.094,.256*s)
  set('chest',x-1.407*s,n-.511,.114*s)
  put('volumes',x-1.397*s,.477,n-.714,.269,.714)
  if(rnd()<.573)actor(side+.421*s,n+1.043,side,n,5,'watch')
  work.iron.box(iron,g,0,.42,.377,.129,.072,.013)
}
