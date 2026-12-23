import {type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,dark,gilt,ivory} from './craft'
import {edge,field,pearl,rail} from './petriPews'
import {inside,side,sill} from './petriSite'

const loft=3.641
const mahogany=0x5e3d26,shadow=0x412c20

function platform(w:Chapel,f:Frame,span:number,depth:number,oak=false){
  const {body,trim}=w
  const p=span*.5
  body.wood.box(oak?mahogany:pearl,f,0,loft-.196,-depth*.5,span,.392,depth)
  course(body.wood,oak?0x815733:field,f,-p,p,loft,[[-.311,-.212],[-.319,.042],[-.214,.053],[-.162,.125],[-.135,.153],[-.024,.159],[.011,.023]])
  trim.iron.box(brass,f,0,loft-.128,.136,span,.032,.066)
  for(const s of sides)body.wood.box(oak?shadow:rail,f,s*(p-.131),loft-.411,-depth*.5,.259,.177,depth)
}

function lattice(w:Chapel,f:Frame,x:number,low:number,span:number,height:number,open:boolean,colour:number){
  const {body,trim}=w
  const p=f.pos
  const left=x-span*.5,right=x+span*.5,top=low+height
  if(!open)body.wood.box(0x443f38,f,x,(top+low)*.5,-.137,span,height,.092)
  body.get('crownGlass').quad(0xc9dad2,p(left,low,-.076),p(right,low,-.076),p(right,top,-.076),p(left,top,-.076))
  for(let i=0;i<3;i++)trim.wood.box(colour,f,left+.5*i*span,(low+top)*.5,-.047,.031,height,.076)
  for(let i=0;i<4;i++)trim.wood.box(colour,f,x,low+i*height/3,-.041,span,.039,.096)
}

function boxes(w:Chapel,f:Frame,half:number,gap:number,bays:number,depth:number){
  const {body,trim,fine}=w
  const span=(half-gap)/bays
  for(const s of sides){
    const u=s*(half+gap)*.5
    body.wood.box(pearl,f,u,(sill+loft-.272)*.5,-.16,half-gap,loft-.272-sill,.166)
    body.wood.box(rail,f,u,sill+.121,-.046,half-gap,.244,.134)
    body.wood.box(field,f,u,sill+1.179,-.022,half-gap,.113,.132)
    body.wood.box(edge,f,u,sill+1.255,.037,half-gap,.051,.172)
    body.wood.box(field,f,u,loft-.641,-.027,half-gap,.291,.143)
    body.wood.box(rail,f,u,loft-.811,.022,half-gap,.048,.081)
    body.wood.box(pearl,f,s*(gap+.046),1.703,-.5*depth,.095,3.073,depth)
    for(let k=0;k<=bays;k++){
      const d=(gap+span*k)*s
      trim.wood.box(edge,f,d,1.671,.039,.109,3.08,.153)
      trim.wood.box(field,f,d,2.983,.032,.198,.204,.224)
      if(k===bays)continue
      const x=d+s*span*.5
      raised(trim.wood,field,f,x,.876,-.074,span-.233,.723,.049,.043)
      fine.wood.box(pearl,f,x,.876,-.014,span-.329,.627,.027)
      const g=shifted(f,x,.124)
      if((k+1)%3!==0){
        lattice(w,g,0,1.492,span-.209,1.231,false,pearl)
      }else{
        raised(trim.wood,field,g,0,2.067,-.168,span-.197,1.229,.045,.032)
        fine.iron.box(brass,g,s*(span*.5-.211),1.577,-.126,.091,.143,.074)
        sphere(fine.iron,brass,g,s*(span*.5-.213),1.572,-.075,.034,7)
      }
    }
  }
}

function panel(w:Chapel,f:Frame,x:number,y:number,span:number,h:number,oak:boolean){
  const {body,trim,fine}=w
  body.wood.box(oak?mahogany:edge,f,x,y,-.089,span,h,.176)
  const c=oak?brass:field
  const a=span*.5-.097,d=h*.5-.119
  const at=(u:number,z:number)=>f.pos(x+u,y+z,.042)
  for(const s of sides){
    rod(trim.wood,c,at(-a+.097,s*d),at(a-.097,s*d),.026,5)
    rod(trim.wood,c,at(s*a,-d+.105),at(s*a,d-.105),.026,5)
    for(const k of sides)rod(trim.wood,c,at(s*(a-.097),k*d),at(s*a,k*(d-.105)),.026,5)
  }
  if(oak){
    sphere(fine.iron,brass,f,x,y,.048,.084)
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4
      const p=(u:number,d:number)=>f.pos(x+u*Math.cos(a)-d*Math.sin(a),y+u*Math.sin(a)+d*Math.cos(a),.089)
      fine.iron.tri(gilt,p(.046,0),p(.223,-.045),p(.29,0))
      fine.iron.tri(brass,p(.046,0),p(.223,.045),p(.29,0))
    }
  }
}

// The 1815 elevation by Meyer shows pairs of clipped panels beneath
// a mixture of sliding casements and shutters on the south gallery.
function southGallery(w:Chapel){
  const {body,trim}=w
  const f=side(0,-12.111,1,0),span=inside*2,depth=2.569
  platform(w,f,span,depth)
  boxes(w,shifted(f,0,-.725),inside,1.314,8,1.884)
  const top=6.273,high=loft+1.217
  body.wood.box(rail,f,0,high,-.022,span,.086,.221)
  body.wood.box(edge,f,0,top-.011,-1.288,span,.164,2.782)
  course(trim.wood,pearl,f,-inside,inside,top,[[.085,-.191],[.085,.11],[.012,.133],[-.104,.094],[-.173,.073],[-.226,-.083]])
  const k=11,d=span/k
  for(let i=0;i<=k;i++){
    const u=i*d-inside
    body.wood.box(edge,f,u,(high+top)*.5,-.056,.178,top-high,.217)
    trim.wood.box(field,f,u,top-.294,-.038,.252,.139,.264)
    if(i===k)continue
    for(const s of sides){
      const x=u+d*(s>0?.75:.25)
      panel(w,f,x,loft+.598,d*.499,1.19,false)
      const open=i===1&&s<0||i===2&&s>0||i===4||i===8&&s>0
      if(open)lattice(w,f,x,high+.04,d*.49-.108,top-high-.252,false,pearl)
      else{
        const y=(high+top-.146)*.5
        body.wood.box(field,f,x,y,-.097,d*.508,1.324,.102)
        raised(trim.wood,pearl,f,x,y,-.042,d*.5-.138,1.069,.043,.033)
      }
    }
  }
  for(const s of sides){
    const u=1.68*s
    body.wood.post(pearl,f.point(u,-.457),sill,loft-.339,.133,.119,14)
    turnings(trim.wood,edge,f,u,-.457,[[sill,.225],[sill+.158,.197],[sill+.288,.127]],11)
    turnings(trim.wood,edge,f,u,-.457,[[loft-.811,.121],[loft-.727,.192],[loft-.645,.152],[loft-.493,.219],[loft-.389,.227]],12)
    body.wood.box(pearl,f,u,loft-.407,-.457,.522,.171,.524)
  }
}

function dais(w:Chapel){
  const {body,trim,fine}=w
  const f=side(6.094,-6.027,1,0)
  const span=5.534,a=span*.5,depth=3.568,top=6.239
  platform(w,f,span,depth,true)
  const bay=span/5
  body.wood.box(shadow,f,0,top-.048,-depth*.5,span,.16,depth)
  body.wood.box(0x422f23,f,0,4.875,-depth,span,2.545,.092)
  for(const s of sides){
    body.wood.box(mahogany,f,s*a,4.918,-depth*.5,.127,2.593,depth)
    const outer=side(6.094+s*(a+.074),-6.027-depth*.5,0,-s)
    for(let i=-1;i<=1;i++){
      const u=i*depth/3
      panel(w,outer,u,4.173,depth/3,1.076,true)
      raised(trim.wood,0x765034,outer,u,5.403,-.013,1.095,1.316,.079,.053)
      raised(trim.wood,mahogany,outer,u,5.402,.079,.911,1.139,.046,.039)
      body.wood.box(rail,f,i*1.711,loft-.398,-depth*.5,.203,.152,depth)
    }
    for(const y of [loft,4.679,top]){
      body.wood.box(mahogany,outer,0,y,.041,depth+.187,.141,.184)
      trim.iron.box(brass,outer,0,y+.021,.113,depth+.176,.039,.096)
    }
    const p=f.pos
    rod(body.wood,mahogany,p(2.769*s,2.842,.064),p(2.181*s,3.376,-.161),.157,7)
  }
  for(let i=0;i<=5;i++){
    const x=i*bay-a
    body.wood.box(mahogany,f,x,4.877,.026,.097,2.531,.141)
    trim.iron.box(brass,f,x,4.894,.126,.041,2.409,.068)
    if(i===5)continue
    panel(w,f,x+bay*.5,4.162,bay,1.08,true)
    lattice(w,f,x+bay*.5,4.717,bay-.087,1.426,true,rail)
    const p=(k:number,t:number)=>{
      const u=k/18
      const q=1-.701*Math.sin(t*2.412)
      return f.pos(x+bay*(i<2?q*u:1-q*u),6.188-1.566*t-.044*Math.sin(u*Math.PI),-.166+q*.087*Math.cos(k*1.521))
    }
    for(let j=0;j<6;j++)for(let k=0;k<18;k++){
      body.get('chips').quad(j===5?0x823537:0x9d3b39,p(k,j/6),p(k,(j+1)/6),p(k+1,(j+1)/6),p(k+1,j/6))
    }
  }
  for(const y of [loft,4.673,top]){
    body.wood.box(mahogany,f,0,y,.077,span+.27,.146,.227)
    trim.iron.box(brass,f,0,y+.024,.188,span+.286,.063,.078)
  }
  for(const s of sides){
    const x=.479*s
    body.wood.box(ivory,f,x,4.741,-1.402,.717,1.263,.084)
    body.wood.box(0x933535,f,x,4.736,-1.327,.566,1.041,.099)
    for(const k of sides)fine.iron.box(brass,f,x+.323*k,4.819,-1.338,.047,1.126,.042)
    sphere(trim.iron,gilt,f,x,5.484,-1.364,.086,9)
  }
}

function organ(w:Chapel){
  const {body,trim,fine}=w
  const f=side(-7.186,0,0,-1)
  const d=1.981,half=4.863
  platform(w,f,2*half,d,true)
  boxes(w,shifted(f,0,-1.551),half,1.315,4,.631)
  for(const s of sides){
    for(const u of [1.617,3.711]){
      const x=u*s
      body.wood.box(shadow,f,x,loft-.413,-d*.5,.192,.139,d)
      rod(body.wood,rail,f.pos(x,2.744,-1.504),f.pos(x,loft-.398,-.357),.074,7)
    }
  }
  for(let i=-5;i<=5;i++)panel(w,f,i*.86,loft+.557,.86,1.109,true)
  body.wood.box(mahogany,f,0,loft+1.11,.041,half*2,.104,.239)
  body.wood.box(shadow,f,0,4.858,-1.036,7.728,2.427,1.351)
  const foot=4.986
  // The old organ survived the bombardment. Its case is conjectural.
  for(let i=-3;i<=3;i++){
    const x=i*1.119
    const outer=Math.abs(i),tower=outer%2===0
    const top=[9.512,8.398,8.748,7.316][outer]
    const high=top-foot
    const b=tower?.213:-.251
    body.wood.box(shadow,f,x,foot+high*.5,b-.753,1.117,high,1.094)
    for(const s of sides){
      const n=x+s*.528
      body.wood.box(mahogany,f,n,foot+high*.5,b,.081,high,.396)
      trim.iron.box(brass,f,n,foot+high*.5,b+.217,.026,high,.036)
      for(const y of [top-.173,foot+.194])body.wood.box(rail,f,n,y,b+.064,.128,.139,.357)
    }
    for(const y of [foot,top]){
      course(body.wood,mahogany,f,x-.617,x+.617,y,[[-.208,b-.684],[-.169,b+.192],[-.092,b+.334],[.012,b+.39],[.071,b+.271],[.099,b-.663]])
      trim.iron.box(brass,f,x,y-.102,b+.336,1.208,.058,.068)
    }
    if(tower){
      sphere(trim.iron,brass,f,x,top+.248,b+.041,.151,9)
      for(const s of sides){
        const p=(t:number)=>f.pos(x+s*t*.493,top+.121+.289*Math.cos(t*2.144),b+.05)
        for(let j=0;j<6;j++)rod(trim.iron,brass,p(j/6),p((j+1)/6),.033)
      }
    }
    const count=tower?7:11,r=.459/count
    for(let j=0;j<count;j++){
      const u=2*j/(count-1)-1
      const nx=x+.447*u,z=b+.093+(tower?.202*(1-u*u):0)
      const y=foot+.738+r*1.134+.101*Math.abs(u)
      const length=top-y-.172-(tower?.616*Math.abs(u):.735*(.5+.5*u*Math.sign(x)))
      const c=j%3===0?0xc0ad8e:0xd9d3c3
      body.iron.post(c,f.point(nx,z),y,y+length,r,r,10)
      trim.iron.post(c,f.point(nx,z),foot+.182,y,.014,r,8)
      fine.iron.box(0x3e3024,f,nx,y+.069,z+r,r*1.385,r,.028)
      fine.iron.box(brass,f,nx,y+.147,z+r,r*1.849,.032,.024)
      const p=f.pos(nx,top-.214,z+r+.021)
      rod(trim.iron,brass,p,f.pos(nx-.073*u,y+length-.079,z+r+.034),.024,5)
    }
  }
  for(const s of sides){
    const p=(k:number)=>f.pos(s*(4.209+.204*Math.sin(k*.319)),4.832+k*.168,-.265)
    for(let j=0;j<14;j++){
      const m=p(j+1)
      rod(trim.wood,mahogany,p(j),m,.067)
      trim.iron.tri(brass,p(j),m,f.pos(s*(4.437+.141*Math.cos(j)),4.926+j*.168,-.233))
    }
    body.wood.box(dark,f,4.022*s,5.979,-.703,.292,2.637,.911)
  }
}

export function galleries(w:Chapel){
  southGallery(w)
  dais(w)
  organ(w)
}
