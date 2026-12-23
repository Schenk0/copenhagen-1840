import {type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gable,gilt,ivory} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {leaf} from '../latin/openings'
import {Figure,Studio} from '../latin/studio'
import {gold,rays,scroll,vase} from './ornament'
import {putto,saint} from './putti'
import {base,hospital,infirmary,middle,side} from './site'

const west=hospital.a+1.224,east=hospital.b-1.217
const coal=0x332c28,ash=0x8f8b80,stone=0xb39f89,slate=0x514b44
const north=(x:number)=>side(x,infirmary[5]-.012,-1,0)
const south=(x:number)=>side(x,infirmary[0]+.021,1,0)
const toYard=(n:number)=>side(east,n,0,1)

function tablet(w:Chapel,f:Frame,x:number,h:number,n:number,width:number,high:number,names:string[],light=false,c=slate){
  const {body,trim,fine}=w
  const field=light?0xd4cabb:0x39312a
  body.stone.box(c,f,x,h,n-.021,width,high,.176)
  raised(trim.stone,c,f,x,h,n+.055,width+.061,high+.061,.083,.061)
  trim.stone.box(field,f,x,h,n+.129,width-.141,high-.138,.038)
  for(const s of sides)for(const d of sides)sphere(trim.iron,brass,f,x+s*(width*.5-.099),h+d*(high*.5-.099),n+.157,.024,6)
  const size=Math.min(.091,high/(2.117*names.length))
  for(const [j,l] of names.entries()){
    const y=h+((names.length-1)*.5-j)*size*1.691-size*.5
    lettering(fine.iron,light?0x564633:gilt,f,x,y,n+.157,l,Math.min(size,(width-.182)*1.107/l.length),width-.258)
  }
}

function plinth(w:Chapel,f:Frame,height:number,r:number,c:number){
  const {body,trim}=w
  body.stone.box(c,f,0,(height+base)*.5,.117,2*r,height-base,.276)
  course(body.stone,c,f,-r-.066,r+.066,height,[
    [-.124,.126],[-.103,.291],[-.057,.334],[.043,.356],[.049,-.017]
  ])
  const head=pointed(f,0,height-.447,r*.471,.279)
  body.stone.box(coal,f,0,(height+base-.45)*.5,.262,.959*r,height-base-.442,.041)
  for(let i=0;i<12;i++){
    body.stone.tri(coal,head(i/6-1,.013,.284),head((i+1)/6-1,.013,.284),f.pos(0,height-.45,.285))
  }
  mould(trim.stone,stone,head,[[0,.289],[.059,.364],[.096,.357],[.09,.176]],12)
  for(const s of sides){
    body.stone.box(stone,f,s*(r*.471+.045),(height+base-.45)*.5,.297,.096,height-base-.429,.166)
  }
  body.stone.box(stone,f,0,base+.073,.173,2*r+.197,.141,.428)
}
function cornice(w:Chapel,f:Frame,height:number,r:number,c:number){
  course(w.body.stone,c,f,-r,r,height,[[-.093,-.061],[-.093,.218],[-.02,.276],[.033,.317],[.117,.428],[.158,.438],[.161,-.029]])
  for(let i=-6;i<=6;i++)w.trim.stone.box(c,f,i*r*.143,height+.022,.305,r*.068,.048,.083)
}

function southWall(w:Chapel){
  const {trim}=w
  const f=south(-.457)
  plinth(w,f,1.37,.681,ash)
  tablet(w,f,0,2.218,.151,1.348,1.651,['JOHAN PETER','SCHNEIDER','1791','BENTE','ANDERSDATTER','1775'])
  cornice(w,f,3.073,.869,ash)
  rays(w,f,0,3.466,.032,.527,23)
  for(const s of sides){
    scroll(w,f,0,1.42,.273,s*.497,-.273,stone)
    for(let i=0;i<3;i++)sphere(trim.stone,cream,f,s*(.291-.077*i),3.207+.079*i,.236,.146,8,.117)
  }
  vase(w,f,0,3.516,.181,.799,ash)
  tablet(w,south(5.861),0,1.477,.121,.976,.746,['EGGERT','RASMUSSEN','1769'],true,stone)
}

function northWall(w:Chapel,figures:Studio){
  const {body,trim}=w
  const f=north(-.598)
  plinth(w,f,1.293,.624,ash)
  tablet(w,f,0,1.946,.156,1.239,1.257,['CHRISTIAN','SAMUEL','KAALUND','1782'],true,ash)
  cornice(w,f,2.603,.719,ash)
  for(const s of sides){
    scroll(w,f,0,3.014,.204,.494*s,.472,cream)
    const p=f.pos
    body.stone.quad(ash,p(0,2.694,.302),p(0,3.867,.153),p(s*.217,3.867,.153),p(s*.646,2.694,.302))
    body.stone.tri(ash,p(s*.217,3.856,.143),p(s*.644,2.695,.302),p(s*.661,2.697,-.079))
    trim.stone.box(cream,f,s*.423,1.29,.182,.169,.373,.241)
    trim.stone.quad(cream,p(0,.419,.173),p(s*.184,.496,.173),p(s*.194,.421,.412),p(0,.362,.371))
  }
  const g=north(4.278)
  plinth(w,g,1.044,1.161,ash)
  for(const s of sides){
    tablet(w,g,s*.541,1.771,.126,1.057,1.366,s>0?['PETER','AAGAARD','1718','1790']:['BOLETTE S.','HERSLEB','1728','1765'],false,stone)
  }
  cornice(w,g,2.512,1.234,stone)
  body.stone.box(ash,g,0,2.814,.183,1.489,.327,.581)
  body.stone.box(cream,g,0,2.975,.182,1.597,.079,.692)
  const widow=new Figure(figures,g,2.916,.914,.061,.284,-.462)
  widow.rings(ivory,[[.341,.046,.314,.144,.171],[.315,.331,.24,.188,.169],[.107,.419,.073,.247,.171],
    [.008,.517,.033,.198,.177],[-.107,.714,.086,.165,.117],[-.196,.774,.144,.054,.056]],12,
    ([x,y,z],a)=>[x+.031*Math.sin(a*6),y,z+.034*Math.cos(a*6)])
  widow.oval(cream,[-.193,.863,.218],.101,.113,.109)
  widow.curve(ivory,[[-.212,.293,.156,.036],[-.341,.451,.14,.071],[-.301,.826,.236,.048]])
  widow.oval(cream,[-.298,.313,.193],.112,.113,.131)
  widow.curve(ivory,[[-.031,.754,.14,.061],[.132,.55,.213,.053],[.324,.558,.107,.041]])
}

function freese(w:Chapel){
  const {body,trim}=w,f=toYard(38.971)
  const head=pointed(f,0,2.133,.838,.837)
  body.wood.box(coal,f,0,1.269,.046,1.792,2.128,.101)
  for(let i=0;i<16;i++){
    body.wood.tri(coal,head(i/8-1,0,.126),head((i+1)/8-1,0,.126),f.pos(0,2.129,.128))
  }
  mould(trim.stone,stone,head,[[0,.133],[.049,.276],[.127,.251],[.211,.117]],17)
  for(const s of sides){
    leaf(w,f,s*.421,.101,base,.831,1.962,0x423930,3)
    const u=s*.954
    body.stone.box(stone,f,u,1.681,.173,.253,2.918,.407)
    trim.stone.box(cream,f,u,1.904,.373,.128,2.19,.041)
    for(const d of sides)outline(trim.stone,cream,f,u+d*.091,2.952,.409,.077,.068,.026,10)
    for(const y of [.491,3.048])trim.stone.box(ash,f,u,y,.197,.341,.127,.494)
    scroll(w,f,s*.529,3.879,.131,s*.481,-.543,stone)
  }
  cornice(w,f,3.169,1.193,ash)
  tablet(w,f,0,3.791,.18,1.283,.947,['CHRISTIAN P. FREESE','MARIA J. LUND','1785'],false,stone)
  gable(body,f,0,4.282,.199,.849,.279,stone,.42)
  vase(w,f,0,4.576,.129,.538,ash,true)
  outline(trim.stone,cream,f,0,3.044,.381,.264,.216,.047)
  const hersleb=toYard(34.733)
  for(const s of sides){
    leaf(w,hersleb,s*.427,.087,base,.841,2.437,0x59665b,3)
    body.stone.box(ash,hersleb,s*.973,1.481,.121,.177,2.576,.243)
  }
  cornice(w,hersleb,2.782,1.123,ash)
}

function eastern(w:Chapel){
  freese(w)
  tablet(w,toYard(36.863),0,1.532,.176,1.037,1.256,['SØREN','PEDERSEN','1773'],true,slate)
  const f=toYard(23.931)
  tablet(w,f,0,2.109,.219,.934,1.183,['CHRISTIAN P.','GETREUER','MARIA T.','RIIS','1780'],false,ash)
  cornice(w,f,2.735,.542,ash)
  w.body.stone.box(slate,f,0,1.298,.176,.864,.429,.203)
  for(let j=-4;j<=4;j++)w.trim.stone.box(ash,f,j*.089,1.318,.291,.031,.286,.036)
  outline(w.trim.iron,brass,f,0,1.29,.329,.158,.157,.021)
  vase(w,f,0,2.917,.234,.731,stone,true)
  sphere(w.trim.stone,ivory,f,0,2.936,.326,.091,10)
}

function printer(w:Chapel,figures:Studio){
  const {body,trim}=w
  const f=side(west,32.931,0,-1),p=f.pos
  tablet(w,f,0,1.683,.221,1.419,1.011,['NICOLAUS C.','HØPFFNER','1721','1782'],false,coal)
  cornice(w,f,2.241,.888,coal)
  body.stone.box(coal,f,0,1.019,.194,1.277,.423,.419)
  for(const s of sides){
    body.stone.tri(coal,p(s*.717,2.242,.223),p(0,4.951,.079),p(-s*.024,2.227,.39))
    body.stone.tri(coal,p(s*.712,2.24,.222),p(0,4.95,.079),p(s*.739,2.241,-.056))
    scroll(w,f,0,2.529,.412,s*.47,-.201,gold)
    scroll(w,f,s*.591,2.071,.39,s*.231,-.638,gold)
    sphere(trim.stone,coal,f,s*.499,.774,.317,.153,9)
    putto(new Figure(figures,f,1.121,.488,.87*s,.399,s*.712),true,s,false)
  }
  for(let i=0;i<9;i++){
    const a=3.023+i*.229,x=.416*Math.sin(i*1.042)*(1-i/9)
    sphere(trim.iron,brass,f,x,a,.234,.076,7)
  }
  turnings(trim.stone,coal,f,0,.407,[[2.459,.204],[2.603,.183],[2.817,.18],[2.94,.322],[3.307,.188],[3.44,.244],[3.509,0]],11)
  outline(trim.iron,gold,f,0,2.622,.613,.167,.214,.027)
  saint(new Figure(figures,f,4.712,.671,0,.213),1)
  putto(new Figure(figures,f,.38,.731,0,.326,.381),true,-1)
  rod(trim.iron,brass,p(.269,.419,.488),p(.492,1.281,.479),.017)
  trim.iron.tri(brass,p(.498,1.283,.482),p(.443,1.211,.481),p(.754,1.116,.466))
}

function western(w:Chapel,figures:Studio){
  printer(w,figures)
  tablet(w,side(west,19.612,0,-1),0,.719,.112,.976,.601,['ANDREAS A. BUCH','1760'],true,ash)
  const f=side(middle-.703,infirmary[2],0,1)
  plinth(w,f,1.314,.443,ash)
  tablet(w,f,0,2.369,.184,.917,1.136,['AGNETE','LUNDING','1734','1779'],false,ash)
  outline(w.trim.stone,cream,f,0,1.506,.337,.238,.238,.031,16)
  sphere(w.trim.stone,ivory,f,0,1.515,.242,.212,11)
  const relief=new Figure(figures,f,1.339,.331,0,.444)
  saint(relief,1)
  const rim=pointed(f,0,2.977,.492,.204)
  mould(w.trim.stone,ash,rim,[[0,.071],[.041,.374],[.139,.417],[.162,.173]])
  vase(w,f,0,3.254,.224,.461,cream)
}

export function memorials(w:Chapel){
  const figures=new Studio()
  southWall(w)
  northWall(w,figures)
  eastern(w)
  western(w,figures)
  figures.finish(w.trim,'Helliggeistes · mindetavler',0xd7c6a9)
}
