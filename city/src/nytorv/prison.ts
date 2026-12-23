import {along,dist,type Frame,type P} from '../geometry'
import {type Chapel,cutArch,grille,iron} from '../latin/craft'
import {sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pitched} from '../pitched'
import {mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {bronze} from './bronze'
import {breakAt,doorLeaves,hood,windows} from './lights'
import {ash,clay,crown,edge,ink,lead,plinth,roof,sky,slab,stained,steps,wash} from './order'
import {axis,enclosure,jail,prisonFront,pt,side,tau} from './site'

const eave=13.313,basement=3.281,screen=6.126
const low=-16.782,high=16.867
const lights=[-14.591,-9.769,-4.915,4.915,9.769,14.591]
const upper=[...lights,0].sort((a,b)=>a-b)

function porthole(w:Chapel,x:number){
  const {body,trim,fine}=w
  const p=jail.pos
  const h=1.861,r=.481
  const a=(i:number,d:number,n:number)=>p(x+Math.sin(i*tau/20)*d,h+Math.cos(i*tau/20)*d,n)
  for(let i=0;i<20;i++){
    body.wood.tri(0x191c1b,p(x,h,.164),a(i,r,.163),a(i+1,r,.163))
    trim.stone.quad(ash,a(i,r,.163),a(i,r,.263),a(i+1,r,.263),a(i+1,r,.163))
    trim.stone.quad(edge,a(i,r,.263),a(i,r+.076,.254),a(i+1,r+.076,.254),a(i+1,r,.263))
  }
  outline(trim.stone,edge,jail,x,h,.249,r+.045,r+.045,.047,20)
  outline(fine.stone,ash,jail,x,h,.181,r+.108,r+.108,.026,20)
  for(let i=-2;i<=2;i++){
    const u=i*.192,t=Math.sqrt(r*r-u*u)
    rod(trim.iron,lead,p(x+u,h-t,.213),p(x+u,h+t,.213),.021,5)
    rod(trim.iron,lead,p(x-t,h+u,.207),p(x+t,h+u,.207),.019,5)
  }
}

function lowerWall(w:Chapel,a:number,b:number,xs:number[]){
  const {body,trim}=w
  plinth(w,jail,a,b,.546)
  body.stone.box(stained,jail,(a+b)*.5,basement*.5,-.047,b-a,basement,.19)
  for(let j=0;j<5;j++){
    const v=j*.526+.878
    let x=a
    const n=j%2===0?.97:1.817
    for(let i=0;x<b-.031;i++){
      const end=Math.min(b,x+(i===0?n:1.878))
      if(end-x>.03)raised(trim.stone,i%2?0xb7a58d:0xc2b097,jail,(x+end)*.5,v,.038,end-x-.016,.341,.11,.036)
      x=end
    }
  }
  body.stone.box(edge,jail,(a+b)*.5,basement-.083,.113,b-a,.198,.259)
  for(const x of xs)porthole(w,x)
}

function lattice(w:Chapel,f:Frame,x:number,low:number,h:number,width:number,full:boolean){
  const {trim,fine}=w,p=f.pos,d=width/2
  const count=full?8:6
  for(let j=0;j<=count;j++){
    const u=x-d+width*j/count
    trim.iron.box(iron,f,u,low+h*.5,.091,j%4?.023:.049,h,.063)
  }
  const m=full?3:2
  for(let j=0;j<=m;j++){
    const y=low+h*j/m
    trim.iron.box(iron,f,x,y,.113,width+.051,.048,.067)
    for(const s of [-1,0,1]){
      const u=x+s*d
      sphere(fine.iron,lead,f,u,y,.148,.037,6)
      if(full)outline(fine.iron,ink,f,u,y,.136,.061,.061,.013,8)
    }
  }
  for(const s of sides)rod(trim.iron,iron,p(x+s*d,low,.113),p(x+s*d,low+h,.113),.028,5)
}

function windowsAbove(w:Chapel){
  const {body,trim}=w
  const b=body.get('render'),f=jail
  const h=screen-basement
  const d=.794
  const crownTop=7.878
  breakAt(w,f,low,high,basement,screen,[...lights.map(x=>({x,w:2*d})),{x:0,w:4.191}],sky)
  breakAt(w,f,low,high,screen,crownTop,[{x:0,w:4.191}],sky)
  for(const [i,x] of lights.entries()){
    sash(body,trim,f,{x,y:basement,width:2*d,h,id:312+i,room:9,small:true,frame:ink})
    lattice(w,f,x,basement,h,2*d,true)
    for(const s of sides)for(let k=0;k<6;k++){
      const y=basement+(k+.5)*.546
      raised(trim.stone,k%2?ash:edge,f,x+s*.997,y,-.041,.404,.521,k%2?.237:.171,.031)
    }
    const p=f.pos
    for(let j=-2;j<=2;j++){
      const a=j-.483,b=j+.483
      trim.stone.quad(j%2?ash:edge,p(x+a*.313,screen,.119),p(x+b*.313,screen,.119),
        p(x+b*.368,screen+.481,.161),p(x+a*.368,screen+.481,.161))
    }
    hood(w,f,x,screen+.661,2.733,.473)
  }
  wall(b,sky,f,low,high,crownTop,7.991)
  windows(w,f,low,high,upper,7.991,1.091,1.022,501,'attic')
  for(const x of upper){
    lattice(w,f,x,7.991,1.091,1.022,false)
    hood(w,f,x,9.199,1.574,.276)
  }
  wall(b,sky,f,low,high,9.082,10.741)
  windows(w,f,low,high,upper,10.741,1.097,.901,515,'attic')
  for(const x of upper)grille(trim.iron,f,x,11.284,.041,.901,1.116,6)
  wall(b,sky,f,low,high,11.838,eave)
  crown(w,f,low,high,eave)
}

function gate(w:Chapel){
  const {body,trim,fine}=w
  const f=jail,p=f.pos
  const r=1.026,spring=3.327,sill=.482
  const g=shifted(f,0,.393)
  cutArch(body.stone,edge,g,0,sill,r,spring,5.576,.049,-.343)
  body.wood.box(ink,g,0,2.347,-.271,2*r+.029,4.783,.151)
  doorLeaves(w,g,0,-.116,sill,2.458,r,0x354037)
  steps(w,f,sill,r+.041,.261,3,.853)
  const shape=pointed(g,0,spring,r,r)
  for(let j=-8;j<=8;j++){
    const u=j*.119
    rod(trim.iron,iron,g.pos(u,spring,-.039),g.pos(u,spring+Math.sqrt(r*r-u*u),-.039),.022,5)
  }
  for(let j=0;j<3;j++){
    const h=j*.355,u=Math.sqrt(r*r-h*h)
    trim.iron.box(iron,g,0,spring+h,-.009,2*u,.041,.049)
  }
  mould(trim.stone,ash,shape,[[.041,-.021],[.079,.088],[.167,.093],[.189,.137],[.197,-.037]],20)
  for(let k=-3;k<=3;k++){
    const u=k-.473,v=k+.473
    const a=shape(u/3.5,.024,.193),b=shape(v/3.5,.024,.193)
    trim.stone.quad(k%2?edge:ash,a,b,shape(v/3.5,.566,.267),shape(u/3.5,.566,.267))
    trim.stone.quad(k%2?edge:ash,a,b,shape(v/3.5,.024,.089),shape(u/3.5,.024,.089))
    trim.stone.box(ash,g,k*.291,3.126,.061,.272,.332,.259)
  }
  for(const s of sides){
    body.stone.box(ash,g,1.553*s,2.809,-.301,1.094,5.836,.986)
    for(let k=0;k<10;k++){
      const width=k%2?1.029:1.168
      const u=1.537*s
      raised(trim.stone,k%2?ash:edge,f,u,.279+.549*k,.217,width,.534,k%2?.391:.477,.041)
    }
    const x=1.557*s
    body.stone.box(slab,f,x,.297,1.042,.911,.619,1.147)
    const b:P[]=[[.531,.394],[.571,.456],[.659,.452],[.706,.391],[.749,.354],[.836,.433],[.888,.415],[.937,.357]]
    // The shafts are banded drums interrupted by the rustication courses.
    const n=1.119
    turnings(trim.stone,edge,f,x,n,b,18)
    body.stone.post(ash,f.point(x,n),.849,5.371,.329,.291,20)
    for(let j=0;j<5;j++){
      const y=.944+.87*j,t=.401-.013*j
      turnings(trim.stone,edge,f,x,n,[[y,t-.054],[y+.021,t],[y+.496,t],[y+.523,t-.014]],18)
    }
    turnings(trim.stone,edge,f,x,n,[[5.016,.303],[5.077,.323],[5.173,.361],[5.244,.387],[5.287,.422],[5.356,.451]],18)
    body.stone.box(wash,f,x,5.381,n,.918,.143,.921)
    for(let j=0;j<19;j++){
      const a=tau*j/19
      sphere(fine.stone,edge,f,x+Math.cos(a)*.368,5.196,n+Math.sin(a)*.368,.049,6,.086)
    }
  }
  // Splayed keystone above the iron fan and Hansen's terse inscription.
  raised(trim.stone,edge,f,0,4.872,.611,.539,.896,.491,.049)
  for(let j=-2;j<=2;j++)rod(trim.stone,ash,p(j*.083,4.493,.924),p(j*.119,5.317,1.116),.041)
  body.stone.box(edge,f,0,5.784,.711,4.173,.891,1.632)
  course(trim.stone,wash,f,-2.131,2.131,5.42,[
    [0,1.389],[0,1.569],[.129,1.601],[.147,1.578],[.181,1.456],
  ])
  bronze(trim.iron,0x403629,f,0,5.843,1.557,'FOR ALMEEN SIKKERHEDEN',.121)
  const gab=shifted(f,0,1.269)
  hood(w,gab,0,6.347,4.515,.893)
  for(let k=-7;k<=7;k++)trim.stone.box(edge,f,k*.278,6.226,1.491,.167,.176,.251)
  for(const s of sides){
    const t=s*2.081
    body.stone.tri(ash,p(t,6.334,1.423),p(0,7.223,1.423),p(0,7.223,-.164))
    body.stone.tri(ash,p(t,6.334,1.423),p(0,7.223,-.164),p(t,6.334,-.164))
    body.iron.quad(lead,p(t,6.582,.016),p(0,7.448,.016),p(0,7.448,1.727),p(t,6.582,1.727))
  }
  const upperWall=body.get('render')
  wall(upperWall,sky,f,-2.097,2.097,5.592,7.878)
}

function ends(w:Chapel){
  const {body,trim}=w
  const g=body.get('render')
  // Upright stair towers receive the bridges. Their blank flanks
  // enclose the ends of the narrow street in the 1831 painting.
  for(const s of sides){
    const edgeX=s>0?38.456:38.703,start=s>0?1.478:-38.298,length=s>0?6.151:6.211
    const f=side(edgeX,start-length,0,1)
    wall(g,sky,f,0,length,.027,eave)
    plinth(w,f,0,length)
    crown(w,f,-.011,length+.012,eave)
    const h=side(edgeX,s>0?start-length:start,s,0)
    const shoulder=(prisonFront-edgeX)*s
    wall(g,sky,h,Math.min(0,shoulder),Math.max(0,shoulder),.028,eave)
    plinth(w,h,Math.min(0,shoulder),Math.max(0,shoulder))
    crown(w,h,Math.min(0,shoulder),Math.max(0,shoulder),eave,false)
    const face=side(edgeX,s>0?start:start-length,s,0)
    const n=(s>0?56.137:42.71)-edgeX
    plinth(w,face,Math.min(0,n*s),Math.max(0,n*s))
    if(s>0){
      const xs=[3.881,8.802,13.725]
      const cuts=[.481,2.217,5.056,8.411,11.009]
      let y=cuts[0]
      for(let i=1;i<cuts.length;i++){
        const v=cuts[i],h=i===2?2.216:1.168
        wall(g,clay,face,0,n,y,v)
        windows(w,face,0,n,xs,v,h,1.257,541+i*3,'attic',clay)
        for(const x of xs)grille(trim.iron,face,x,v+h*.5,.067,1.217,h,8)
        y=v+h
      }
      wall(g,clay,face,0,n,y,eave)
    }else{
      wall(g,sky,face,-n,0,.049,eave)
      mould(trim.stone,edge,pointed(face,-n*.5,10.147,.574,.574),[[.004,-.027],[.045,.123],[.16,.128],[.191,-.036]])
    }
    crown(w,face,Math.min(0,n*s),Math.max(0,n*s),eave)
    const light=side(edgeX,s>0?start:start-length,0,1)
    if(s>0)for(let j=0;j<4;j++){
      const x=-.821,h=2.03+3.031*j
      body.wood.box(ink,light,x,h,.021,.744,1.29,.061)
      grille(trim.iron,light,x,h,.104,.717,1.247,5)
    }
  }
}

function yardGate(w:Chapel,f:Frame){
  const {body,trim,fine}=w
  const p=f.pos
  body.wood.box(ink,f,0,1.667,.236,2.788,3.376,.116)
  for(const s of sides){
    const u=s*.681
    for(let i=0;i<8;i++){
      const x=s*(i+.54)*.17
      trim.wood.box(i%2?0x524535:0x564738,f,x,1.658,.302,.163,3.293,.084)
      for(const y of [.356,1.442,2.929]){
        sphere(fine.iron,lead,f,x,y,.403,.023,6)
      }
    }
    for(const y of [.356,1.442,2.929]){
      trim.iron.box(iron,f,u+s*.129,y,.35,1.129,.068,.04)
      trim.iron.box(iron,f,s*1.365,y,.381,.097,.18,.082)
    }
    trim.wood.box(0x392e24,f,.053*s,1.675,.363,.087,3.341,.076)
    body.stone.box(ash,f,s*1.628,1.645,.193,.492,3.591,.458)
    for(let j=0;j<7;j++){
      raised(trim.stone,j%2?ash:stained,f,1.622*s,.238+.497*j,.342,.506,.49,.136,.029)
    }
    body.stone.box(slab,f,1.624*s,.271,.49,.674,.568,.486)
  }
  trim.iron.box(iron,f,-.187,1.432,.397,.311,.176,.066)
  outline(fine.iron,lead,f,-.137,1.323,.459,.093,.104,.019,10)
  body.stone.box(ash,f,0,3.481,.302,3.874,.34,.547)
  course(trim.stone,edge,f,-2.047,2.047,3.586,[
    [0,.063],[0,.512],[.089,.628],[.174,.701],[.253,.703],[.272,.071],
  ])
  rod(trim.iron,iron,p(-.294,1.469,.459),p(.233,1.469,.459),.038)
}

function backCourt(w:Chapel){
  const {body,trim}=w
  const b=body.get('render')
  const h=side(53.647,0,0,-1)
  wall(b,clay,h,4.673,39.377,.031,eave)
  const cap=side(64.664,-27.823,0,-1)
  wall(b,clay,cap,-11.625,0,.021,eave)
  for(const s of sides){
    const f=side(53.647,s>0?-16.198:-27.823,s,0)
    const xs=[2.534,5.371,8.292].map(x=>s*x)
    const l=s<0?-11.017:0,r=s<0?0:11.017
    wall(b,clay,f,l,r,.017,4.913)
    windows(w,f,l,r,xs,4.913,5.71,1.753,689,'court',clay)
    wall(b,clay,f,l,r,10.623,eave)
    crown(w,f,l,r,eave)
    wall(b,clay,f,l,r,-.09,.097)
  }
  for(let i=1;i<enclosure.length;i++){
    const a=pt(...enclosure[i-1]),d=pt(...enclosure[i]),g=along(a,d),l=dist(a,d)
    const height=4.837
    body.get('straw').box(0xb4946f,g,l*.5,height*.5,0,l+.227,height,.417)
    body.stone.box(ash,g,l*.5,height-.043,0,l+.331,.169,.558)
    body.stone.box(slab,g,l*.5,.09,0,l+.207,.268,.474)
    if(i===enclosure.length-1){
      const space=l/9
      yardGate(w,shifted(g,3*space,0))
      for(let j=0;j<7;j++){
        if(j===3)continue
        const x=.174+j*space
        trim.get('straw').box(0xb1936e,g,x,2.347,.215,.433,4.739,.224)
        trim.stone.box(slab,g,x,.309,.242,.566,.662,.298)
        trim.stone.box(ash,g,x,4.674,.224,.563,.241,.327)
        trim.stone.box(edge,g,x,4.811,.254,.617,.127,.34)
      }
      for(let i=0;i<84;i++){
        const x=(i+.5)*l/84
        trim.iron.box(iron,g,x,4.978,.021,.022,.274,.029)
        trim.iron.post(lead,g.point(x,.021),5.098,5.234,.049,.004,4)
      }
      trim.iron.box(iron,g,l*.5,5.046,.018,l,.029,.026)
    }
  }
  const a=pt(42.702,-44.486),v=pt(53.647,-39.435),rear=along(a,v),l=dist(a,v)
  for(const s of [0,1]){
    const f=s?along(v,a):rear
    wall(b,clay,f,0,l,.041,eave)
    crown(w,f,0,l,eave)
  }
  const ridge=pitched(body,[pt(prisonFront,1.478),pt(prisonFront,-44.443),v,pt(53.647,1.478)],eave+.041,3.627,roof,.396)
  for(const t of [.073,.451,.919])ridge(t)
  for(const [x,n,d] of [[38.456,1.478,-4.673],[38.703,-38.298,-44.509]]){
    pitched(body,[pt(x,n),pt(x,d),pt(48.957,d),pt(48.957,n)],eave+.041,2.437,roof,.411)
  }
  pitched(body,[pt(53.647,-16.198),pt(64.664,-16.198),pt(64.664,-27.823),pt(53.647,-27.823)],
    eave+.041,3.542,roof,.476)
  body.stone.box(ash,axis,54.46,6.751,-1.617,3.026,13.282,6.131)
}

export function prison(w:Chapel){
  const l=2.091
  lowerWall(w,low,-l,lights.slice(0,3))
  lowerWall(w,l,high,lights.slice(3))
  windowsAbove(w)
  gate(w)
  ends(w)
  backCourt(w)
}
