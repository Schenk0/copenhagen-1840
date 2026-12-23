import {frame,random,type Batch,type Frame} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,raised} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,light,sandstone,stone} from './craft'
import {lettering} from './inscriptions'
import {sideLine} from './kapelSite'
import {axis,side} from './petriSite'
import {enclosures} from './petriYardPlan'
import {head} from './portrait'
import {tau} from './site'
import {Figure,Studio} from './studio'

const granite=0x897566,lead=0x615244,pale=0xd4cac0
const inner=(f:Frame,u:number)=>frame(f.point(u,-.327),-f.dx,-f.dz)

function inscription(b:Batch,f:Frame,x:number,h:number,n:number,width:number,gap:number,text:string[]){
  for(const [i,row] of text.entries())if(row)lettering(b,granite,f,x,h-i*gap,n,row,gap*.497,width)
}

function roundTop(b:Batch,f:Frame,x:number,y:number,n:number,r:number,rise:number,c:number){
  const arc=archFace(f,x,y,r,rise)
  for(let i=0;i<16;i++){
    const a=Math.PI*i/16,d=Math.PI*(i+1)/16
    b.tri(c,f.pos(x,y,n),arc(a,0,n),arc(d,0,n))
  }
  bead(b,c,arc,0,n-.019,.051,16)
}

function profile(studio:Studio,f:Frame,x:number,y:number,n:number,turn:number,size=1){
  const a=new Figure(studio,f,y,size,x,n)
  a.rings(light,[[.039,-.104,0,.044,.036],[.021,-.177,0,.131,.054],[.017,-.212,0,0,0]],10)
  head(a,[0,0,0],{turn,inclination:.029,beard:0,hair:'curls'})
}

function munter(w:Chapel,sculptures:Studio){
  const {f:wall,sections}=enclosures[4]
  const f=inner(wall,sections[0][1]/6)
  const {body:{stone:b},trim:{stone:t},fine:{stone:d}}=w
  b.box(granite,f,0,.184,.174,1.37,.319,.615)
  for(let j=0;j<3;j++)b.box(pale,f,0,.387+j*.119,.163,1.249-j*.069,.129,.603-j*.063)
  raised(b,pale,f,0,1.227,-.038,.947,1.163,.223,.026)
  raised(t,cream,f,0,1.335,.181,.651,.972,.031,.011)
  for(const s of sides){
    b.box(light,f,s*.423,1.272,.181,.181,1.012,.259)
    for(const y of [.807,1.735]){
      t.box(cream,f,s*.423,y,.183,.216,.127,.301)
      t.box(light,f,s*.423,y+.041,.185,.238,.053,.324)
    }
  }
  lettering(d,lead,f,0,1.568,.216,'BALTHASAR',.053,.56)
  lettering(d,lead,f,0,1.481,.216,'MÜNTER',.063,.57)
  lettering(d,lead,f,0,1.359,.216,'1734   1793',.041,.507)
  inscription(d,f,0,1.277,.215,.538,.065,[
    'PREDIGER','ZU ST. PETRI','','GEB. 24. MART.','GEST. 5. OCT.'
  ])
  course(b,pale,f,-.564,.564,1.798,[[-.079,.054],[0,.331],[.049,.366],[.088,.371],[.113,.216],[.117,-.061]])
  b.box(cream,f,0,2.053,.104,.976,.345,.301)
  roundTop(b,f,0,2.207,.223,.307,.308,pale)
  outline(t,light,f,0,2.203,.258,.262,.256,.028,24)
  for(const s of sides){
    outline(t,pale,f,.365*s,2.043,.278,.078,.073,.018,10)
    sphere(t,light,f,.342*s,2.047,.286,.031)
    const q=s>.5?.229:.196,x=s*(sections[0][1]/6-.073)
    raised(b,granite,f,x,1.613,.201,q*2+.094,.943,.111,.022)
    raised(t,pale,f,x,1.688,.311,q*2,.643,.045,.009)
    t.box(cream,f,x,1.292,.339,q*1.89,.142,.046)
    for(const a of sides)sphere(d,stone,f,x+a*q*.763,1.329,.366,.022,6)
    lettering(d,lead,f,x,1.267,.366,s>0?'F. MÜNTER':'F. BRUN',.038,q*1.24)
    profile(sculptures,f,x,1.756,.366,-s*1.31,1.258)
  }
  profile(sculptures,f,0,2.235,.255,1.22,1.176)
}

// Hauber’s epitaph fills the northernmost light of the west wing.
// The white northern hemisphere and the ouroboros are recorded in fig. 115.
function westGallery(w:Chapel,sculptures:Studio){
  const {f,length}=sideLine(true),x=length/16
  const {body:{stone:b},trim:{stone:t},fine:{stone:d}}=w
  b.box(granite,f,x,.548,.233,1.986,1.088,.611)
  b.box(0xab9987,f,x,1.216,.222,1.781,.254,.627)
  b.box(sandstone,f,x,2.479,.156,1.538,2.319,.362)
  b.box(0xb9a893,f,x,2.611,.277,1.088,1.784,.211)
  b.box(grey,f,x,1.796,.277,1.199,.116,.352)
  turnings(t,cream,f,x,.347,[[1.341,.278],[1.414,.27],[1.482,.24],[1.538,.196],[1.582,.138],[1.613,.066],[1.62,0]],21)
  lettering(d,lead,f,x,3.019,.389,'E. D. HAUBER',.066,.864)
  lettering(d,granite,f,x,2.893,.389,'1695   1765',.046,.791)
  inscription(d,f,x,2.743,.385,.884,.087,[
    'PREDIGER ZU ST. PETRI','','GEB. 27. MAY','GEST. 13. FEBR.','','DANKBARE FREUNDE','1779'
  ])
  for(const s of sides){
    const u=x+s*.722
    b.box(stone,f,u,1.848,.335,.327,3.549,.526)
    t.box(grey,f,u,1.569,.599,.261,.939,.029)
    for(let i=0;i<4;i++){
      const v=i%2===0?.054:-.054
      outline(d,pale,f,u+v,1.275+.184*i,.637,.053,.076,.013,8)
      sphere(d,pale,f,u-v,1.276+.184*i,.631,.047)
    }
    for(const h of [1.223,2.089,3.481])t.box(sandstone,f,u,h,.341,.367,.128,.541)
  }
  b.box(stone,f,x,3.677,.239,1.91,.191,.693)
  for(let i=-6;i<=6;i++)t.box(cream,f,x+i*.144,3.549,.54,.08,.096,.137)
  b.box(stone,f,x,3.967,.237,1.134,.383,.442)
  roundTop(b,f,x,4.141,.465,.424,.412,stone)
  outline(t,pale,f,x,4.123,.526,.193,.196,.034,22)
  const star=Array.from({length:13},(_,i)=>{
    const a=i*tau/12,r=i%2?.077:.157
    return f.pos(x+r*Math.sin(a),4.123+r*Math.cos(a),.512)
  })
  for(let i=1;i<star.length;i++)t.tri(cream,f.pos(x,4.123,.566),star[i-1],star[i])
  const u=-.517
  b.box(grey,f,u,1.196,.039,.934,2.368,.497)
  raised(b,pale,f,u,2.063,.143,.957,1.821,.216,.021)
  raised(t,cream,f,u,1.889,.351,.839,1.307,.072,.012)
  roundTop(b,f,u,2.939,.357,.444,.256,grey)
  lettering(d,lead,f,u,2.223,.43,'E. PONTOPPIDAN',.058,.697)
  inscription(d,f,u,2.109,.426,.706,.082,[
    'PROCANCELLARIUS','','AARHUS','24. AUG. 1698','','KIØBENHAVN','20. DEC. 1764','','JOHANNA M. HOFMAN','1722    1809'
  ])
  outline(t,light,f,u,2.838,.384,.277,.281,.021)
  profile(sculptures,f,u,2.903,.371,1.284,1.452)
  raised(t,stone,f,3*x,.992,.073,1.319,1.116,.104,.031)
  lettering(d,lead,f,3*x,1.271,.181,'A. C. ROHN',.063,1)
  inscription(d,f,3*x,1.137,.181,1.056,.094,[
    'GEB. 26. SEPT. 1696','GEST. 12. MAY 1774','','PREDIGER ZU ST. PETRI','SEIT 1729'
  ])
}

// Two of the numbered niche graves between the Nørregade gates.
// Damage in 1807 left the first bay without Eigtved’s original tablet.
function oldGarden(w:Chapel){
  const {f,sections}=enclosures[10],[a,b]=sections[1]
  const span=(b-a)/10
  const m=inner(f,a+span*1.5),p=inner(f,a+span*6.5)
  const {body:{stone:base},trim:{stone:t},fine:{stone:d}}=w
  const c=0xb3a38e
  base.box(granite,m,0,.285,.041,1.331,.256,.487)
  base.box(c,m,0,1.153,.014,1.193,1.479,.247)
  raised(t,grey,m,0,.773,.146,.947,.563,.052,.022)
  lettering(d,lead,m,0,.831,.202,'N. H. WEINWICH',.048,.81)
  lettering(d,lead,m,0,.728,.202,'ANNA MARIA',.046,.797)
  lettering(d,lead,m,0,.623,.202,'1829    1835',.041,.771)
  raised(t,stone,m,0,1.486,.144,1.151,.731,.051,.011)
  for(const x of [-.024,.118,.254,.392])t.box(cream,m,x,1.414,.233,.047,.397,.097)
  t.tri(cream,m.pos(-.13,1.613,.291),m.pos(.501,1.613,.291),m.pos(.197,1.77,.291))
  sphere(t,pale,m,-.314,1.567,.234,.078,8)
  sphere(t,pale,m,-.339,1.38,.257,.107,8,.152)
  tongue(t,cream,m,-.344,1.382,.268,[[0,.079],[.103,.119],[.26,.251]],.039)
  tongue(t,cream,m,-.357,1.411,.267,[[-.059,.061],[-.147,-.093],[-.09,-.181]],.042)
  t.box(stone,m,0,1.936,.117,1.231,.095,.379)
  turnings(t,pale,m,0,.111,[[1.98,.202],[2.034,.201],[2.161,.073],[2.237,.18],[2.38,.207],[2.543,.097],[2.591,.133],[2.667,0]],14)
  base.box(c,p,0,1.341,.021,1.306,2.107,.182)
  roundTop(base,p,0,2.393,.116,.627,.251,c)
  lettering(d,lead,p,0,2.091,.119,'CHRISTIAN WOHLERT',.053,1.069)
  inscription(d,p,0,1.975,.118,1.039,.094,[
    'FAMILIE','','METTE CHRISTINA','1768','CHRISTIAN','1777','HANS FRIDERICH','1786',
    'J. NØRAGER','1790','HEDVIG NØRAGER','1792','FRIDERIKA CAROLINE','1807',
  ])
  for(const s of sides)t.box(pale,p,s*.642,1.366,.119,.052,2.073,.056)
  base.box(grey,p,0,.297,.089,1.471,.178,.378)
}

function floorStones(w:Chapel){
  const rnd=random(1754),b=w.body.stone,t=w.trim.stone
  const slabs=[
    [-62.313,46.122,1.35,1.95,0xb68776],[-62.455,44.411,1.25,1.87,grey],
    [-55.963,48.087,.9,1.55,0xb4a690],[-55.328,52.94,.97,1.77,stone],
    [-54.743,43.017,.78,1.491,0xad8577],[-55.948,35.881,1.17,1.98,pale],
    [-60.342,36.64,.971,1.807,grey],[-64.016,50.761,1.347,2.1,0xc0b1a3],
    [-53.554,74.632,1.246,1.967,sandstone],[-53.121,72.813,1.186,1.793,stone],
    [-66.408,59.547,1.244,1.89,grey],[-65.973,57.911,1.216,1.674,sandstone],
    [-64.287,65.793,1.303,1.941,pale],[-64.048,63.711,1.141,1.841,stone],
    [20.218,11.148,1.202,1.934,grey],[20.418,9.444,1.306,1.769,sandstone],
  ]
  for(const [x,n,width,length,c] of slabs){
    const a=-.132+.159*rnd(),f=side(x,n,Math.cos(a),Math.sin(a))
    b.box(granite,f,0,.027,0,length+.097,.041,width+.156)
    b.box(c,f,0,.049,0,length,.046,width)
    b.box(c,f,0,.071,0,length-.086,.014,width-.084)
    for(const s of sides){
      t.box(0x887567,f,0,.079,s*(width*.5-.124),length-.293,.009,.017)
      t.box(0x887567,f,s*(length*.5-.151),.079,0,.017,.009,width-.246)
      for(const q of sides)t.post(stone,f.point(s*(length*.5-.153),q*(width*.5-.126)),.076,.091,.069,.061,9)
    }
    for(let i=0;i<9;i++){
      const gap=.074+.148*rnd()
      for(const q of sides)t.box(0x897566,f,.348-.086*i,.079,q*width*gap*.757,.014,.004,width*gap)
    }
  }
  b.box(granite,axis,-50.921,.221,54.127,2.68,.431,2.75)
  b.box(grey,axis,-50.921,.489,54.127,2.42,.133,2.512)
  b.box(0xc5b6a4,axis,-50.921,.642,54.127,1.98,.202,1.3)
  for(const s of sides)b.box(0xb9a892,axis,-50.921,.724,54.127+s*.603,1.932,.056,.091)
}

export function memorials(w:Chapel){
  const portraits=new Studio()
  munter(w,portraits)
  westGallery(w,portraits)
  portraits.finish(w.fine,'Sankt Petri · portrætter',0xd1c2b5)
  oldGarden(w)
  floorStones(w)
}
