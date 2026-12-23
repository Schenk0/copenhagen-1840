import {type P} from '../geometry'
import {type Chapel,brass,coffer,cutArch,grille,iron,rake} from '../latin/craft'
import {sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {mould,pointed,sphere,tongue} from '../trinity/carving'
import {bronze} from './bronze'
import {breakAt,door,windows} from './lights'
import {anta,ash,edge,green,ink,ionic,lead,pink,roof,sky,slab,steps,wash} from './order'
import {at,axis,back,bars,columns,court,doorway,face,pitch,shaftZ,side,stage,step,top} from './site'

function platform(w:Chapel){
  const {body,trim,fine}=w
  const {width,rise,edge:e,run,count}=stage
  for(let i=0;i<count;i++){
    const h=rise*(1-i/count),v=run*(i+1)/count
    const l=width+v,d=e+v
    const x=body.stone
    x.box(ash,axis,0,h-.101,(d+face)*.5,l*2,.216,d-face+.084)
    const b=side(0,d,1,0)
    course(trim.stone,slab,b,-l,l,h,[[-.081,-.214],[-.079,.024],[-.028,.051],[-.008,.051],[.011,.036],[.019,-.253]])
    for(let j=-7;j<=7;j++){
      const u=(j+(i%2?.38:-.12))*1.639
      trim.stone.box(0x73684e,b,u,h-.041,-.119,.009,.127,.327)
    }
  }
  const low=stage.rise,t=step.edge,d=t+step.run
  body.stone.box(pink,axis,0,low-.261,(doorway+face)*.5,2*step.width,.521,face-doorway+.023)
  body.stone.box(slab,axis,0,(top+low)*.5,(t+doorway)*.5,2*step.width,top-low,t-doorway+.042)
  // Large granite flags run as far as the first riser.
  for(let i=0;i<5;i++){
    const x0=i? -width:-step.width
    const n0=i? face+(i-1)*(e-face)/4:d
    const n1=i? face+i*(e-face)/4:face
    const m=i?14:7
    for(let j=0;j<m;j++){
      const x=x0*(1-2*(j+.5)/m),l=-2*x0/m
      const c=[0xbba998,0xae9e88,0xb1a38f,0xb6ab99][(i+j*7)%4]
      trim.stone.box(c,axis,x,low-.026,(n0+n1)*.5,l-.012,.067,n1-n0-.017)
    }
  }
  steps(w,axis,step.rise,step.width,step.edge,step.count,step.run,low)
  for(const x of bars){
    const gap=step.run/step.count
    const b=(i:number,above:number)=>at(x,top-step.rise*(i/step.count)+above,t+gap*(i+.411))
    for(let i=0;i<step.count;i++){
      const n=t+gap*(i+.411),y=top-step.rise*i/step.count
      const p=axis.point(x,n),r=i%4?.016:.031
      trim.iron.post(iron,p,y-.041,y+.841,r,r,8)
      for(const h of [.142,.703])fine.iron.post(i%4?ink:brass,p,y+h,y+h+.064,r+.012,r+.015,7)
      if(i%4===0){
        trim.iron.post(ink,p,y,y+.121,r+.026,r+.036,8)
        sphere(fine.iron,brass,axis,x,y+.869,n,.057)
      }
    }
    rod(trim.iron,iron,b(0,.847),b(8,.847),.033)
    rod(trim.wood,0x71412c,b(0,.898),b(8,.898),.049,9)
    const g=side(x,t,0,1)
    tongue(trim.wood,0x71412c,g,8.411*gap,low+step.rise/9+.898,0,
      [[0,0],[.093,-.061],[.119,-.143],[.083,-.187],[.04,-.149]],.045)
  }
}

function niche(w:Chapel,x:number){
  const f=court,p=f.pos,b=w.body.get('whitewash')
  const r=.791,spring=5.013,low=2.234
  // The unfilled recesses for Solon and Lycurgus have masonry half-domes.
  const at=(k:number,j:number)=>{
    const a=k*Math.PI/16,t=j*Math.PI/14
    return p(x+r*Math.cos(a)*Math.cos(t),spring+r*Math.sin(t),-.76*Math.sin(a)*Math.cos(t))
  }
  const down=(k:number)=>p(x+r*Math.cos(k*Math.PI/16),low,-.76*Math.sin(k*Math.PI/16))
  for(let k=0;k<16;k++){
    b.quad(0xd0c7b5,down(k),down(k+1),at(k+1,0),at(k,0))
    for(let j=0;j<7;j++)b.quad(0xd3cbbb,at(k,j),at(k+1,j),at(k+1,j+1),at(k,j+1))
  }
  cutArch(w.body.get('whitewash'),sky,f,x,low,r,spring,spring+r+.067,-.007,.001,24)
  w.body.stone.box(ash,f,x,low-.086,-.281,1.679,.173,1.037)
  const g=pointed(f,x,spring,r,r)
  mould(w.trim.stone,edge,g,[[.012,-.021],[.012,.063],[.071,.058],[.082,-.041]])
  for(const s of sides)w.trim.stone.box(edge,f,x+s*(r+.046),(low+spring)*.5,.012,.069,spring-low,.069)
}

function exedrae(w:Chapel,s:number){
  const x=s*8.179,l=s>0?step.width:-11.183,r=s>0?11.183:-step.width
  const b=w.body.get('render')
  const y=5.871
  wall(b,sky,court,l,r,.316,2.234)
  breakAt(w,court,l,r,2.234,y,[{x,w:1.582}])
  wall(b,sky,court,l,r,y,pitch)
  niche(w,x)
  for(const k of [6.182,10.251])anta(w,court,s*k,stage.rise,pitch,1.283)
  // Roundel above each niche, between the fluted flanking pilasters.
  const h=11.252
  const panel=pointed(court,x,h,.712,.712)
  const b0=w.body.stone
  for(let i=0;i<32;i++){
    const q=(j:number)=>court.pos(x+.734*Math.cos(j*Math.PI/16),h+.734*Math.sin(j*Math.PI/16),.017)
    b0.tri(0xb5afa3,court.pos(x,h,.021),q(i),q(i+1))
  }
  mould(w.trim.stone,edge,panel,[[.003,.016],[.012,.122],[.097,.138],[.169,.047],[.184,-.02]])
  const u=side(x,face,-1,0)
  mould(w.trim.stone,edge,(a,d,n)=>{const [m,y,z]=pointed(u,0,h,.712,.712)(a,d,-n);return [m,2*h-y,z]},
    [[.003,.016],[.012,.122],[.097,.138],[.169,.047],[.184,-.02]])
  const g=side(step.width*s,0,0,s)
  const a=s>0?doorway:-face,d=s>0?face:-doorway
  wall(b,sky,g,a,d,0,pitch)
  w.body.stone.box(ash,g,(a+d)*.5,pitch-.476,.113,d-a,.431,.258)
  for(let j=0;j<10;j++){
    const y0=stage.rise+.075+j*.176
    const a0=(step.edge+step.run*(1-j/9))*.999
    w.trim.stone.box(ash,g,(a0+doorway)*.5*s,y0,.042,a0-doorway,.185,.083)
  }
}

function mainDoors(w:Chapel){
  const {body,trim}=w
  const f=back,d=step.width,r=.924
  const positions=[-3.579,0,3.579]
  const spring=5.159,head=spring+r+.367
  const b=body.get('render')
  wall(b,sky,f,-d,d,.051,top)
  breakAt(w,f,-d,d,top,head,positions.map(x=>({x,w:2*r})))
  for(const x of positions){
    cutArch(body.stone,sky,f,x,top,r,spring,head,0,-.394)
    door(w,f,x,top,r,spring,green,x===0)
    if(x===0)continue
    for(const s of sides){
      const u=x+s*r*.5
      for(let j=0;j<3;j++){
        const h=top+.58+j*.957
        const point=(k:number)=>f.pos(u+.369*Math.sin(k*Math.PI/2),h+.416*Math.cos(k*Math.PI/2),-.031)
        for(let i=0;i<4;i++)rod(trim.wood,0x283733,point(i),point(i+1),.033,5)
      }
    }
  }
  wall(b,sky,f,-d,d,head,8.087)
  windows(w,f,-d,d,positions,8.087,3.643,1.529,771,'main')
  for(const x of positions){
    grille(trim.iron,f,x,8.368,.349,2.173,.627,12)
    for(const s of sides)trim.stone.box(edge,f,x+s*1.011,8.367,.189,.217,.745,.403)
    trim.stone.box(edge,f,x,8.728,.242,2.228,.116,.346)
  }
  wall(b,sky,f,-d,d,11.73,pitch+.522)
  for(const x of bars){
    const h=5.534
    const a=f.pos
    trim.iron.box(ink,f,x,h-.213,.105,.165,.756,.203)
    rod(trim.iron,ink,a(x,h-.471,.141),a(x,h-.052,.558),.044)
    rod(trim.iron,ink,a(x,h-.107,.077),a(x,h-.058,.621),.031)
    const p=f.point(x,.541)
    trim.iron.post(ink,p,h-.127,h+.013,.129,.15,6)
    trim.get('crownGlass').post(0xe4c889,p,h,h+.438,.133,.204,6)
    trim.iron.post(ink,p,h+.433,h+.588,.251,.041,6)
    sphere(w.fine.iron,brass,f,x,h+.634,.541,.058)
    for(const s of sides)for(const z of sides)
      rod(w.fine.iron,iron,a(x+s*.092,h,.541+.091*z),a(x+s*.145,h+.446,.541+.145*z),.013)
  }
}

function ceiling(w:Chapel){
  const {body,trim}=w
  const y=pitch+.003,k=shaftZ+.943
  body.get('whitewash').box(wash,axis,0,y+.794,(k+doorway)*.5,22.335,1.164,k-doorway)
  const p:P[]=[[0,0],[.06,0],[.061,.051],[.105,.111],[.13,.122],[.131,.194],[.152,.221]]
  // The architrave is thicker over the pilasters, carrying the ceiling ribs.
  for(const x of columns){
    const len=Math.abs(x)>5?face:doorway
    body.stone.box(edge,axis,x,y+.119,(k+len)*.5,1.323,.237,k-len)
    for(const s of sides)trim.stone.box(wash,axis,x+.63*s,y+.048,(k+len)*.5,.147,.117,k-len)
  }
  for(let i=0;i<10;i++){
    const x=-10.231+i*2.0462
    for(let j=0;j<5;j++){
      const a=doorway+(k-doorway)*j/5
      if(a<.99&&(i<2||i>7))continue
      coffer(trim.get('whitewash'),wash,(u,v,d)=>at(x+u*2.047,y+d,a+(k-doorway)*v/5),p,ash)
    }
  }
  body.stone.box(edge,axis,0,y+.325,k-.789,22.266,.653,1.673)
  course(trim.stone,edge,axis,-11.263,11.263,y,[
    [.047,k-.19],[.047,k+.06],[.198,k+.118],[.209,k+.182],[.323,k+.184],[.352,k+.26],
    [.49,k+.272],[.566,k+.324],[.69,k+.337],[.731,k-.029],
  ])
}

function pediment(w:Chapel){
  const {body,trim,fine}=w
  const n=6.551,y=16.763,r=3.719,d=11.923
  const g=side(0,n,1,0)
  body.stone.box(edge,g,0,15.486,-2.671,22.327,1.687,5.389)
  body.stone.box(ash,g,0,16.372,-2.661,22.982,.662,5.227)
  bronze(trim.iron,0x4c3f31,g,0,15.097,.061,'MED LOV SKAL MAN LAND BYGGE',.344)
  const profile:P[]=[[-.963,-.039],[-.97,.108],[-.901,.137],[-.869,.216],[-.813,.26],[-.608,.276],
    [-.501,.813],[-.383,.847],[-.311,.834],[-.284,.921],[-.208,.946],[-.096,1.091],[.088,1.097],[.125,-.278]]
  course(body.stone,edge,g,-d,d,y,profile)
  const p=g.pos
  body.get('whitewash').tri(0xd9d3c3,p(-d,y,.047),p(d,y,.047),p(0,y+r,.047))
  const slope:P[]=[[-.074,-.039],[-.061,.081],[.072,.226],[.108,.264],[.194,.643],[.253,.744],
    [.356,.761],[.409,.839],[.49,.861],[.53,-.214]]
  for(const s of sides){
    const root:P=[(d+.494)*s,y-.141],apex:P=[0,y+r]
    rake(body.stone,edge,g,s<0?root:apex,s<0?apex:root,slope)
    body.roof.quad(roof,p(s*(d+.493),y+.51,.883),p(0,y+r+.551,.883),
      p(0,y+r+.551,-8.022),p(s*(d+.493),y+.51,-8.022),6.766,4.522)
    body.stone.box(edge,axis,s*11.016,15.458,(face+n)*.5,.613,2.787,n-face+.091)
    const fg=side(s*11.292,0,0,-s)
    const l=Math.min(-face*s,-n*s),u=Math.max(-face*s,-n*s)
    course(trim.stone,edge,fg,l-.253,u+.249,y,profile)
    for(let j=0;j<19;j++){
      const x=(j+.5)*d/19
      const h=y+r*(1-x/d)
      trim.stone.box(wash,g,s*x,y-.679,.484,.248,.291,.616)
      trim.stone.box(edge,g,s*x,y-.511,.516,.312,.074,.647)
      trim.stone.box(wash,g,s*x,h+.096,.419,.233,.234,.526)
      fine.stone.box(ash,g,s*x,h+.179,.461,.317,.082,.574)
    }
  }
  body.iron.box(lead,axis,0,y+r+.557,n-3.417,.181,.113,9.194)
}

export function portico(w:Chapel){
  platform(w)
  for(const x of columns)ionic(w,side(0,shaftZ,1,0),x,stage.rise,pitch,1.972,true)
  for(const s of sides)exedrae(w,s)
  mainDoors(w)
  ceiling(w)
  pediment(w)
}
