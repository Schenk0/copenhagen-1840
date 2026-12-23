import {along,type V} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,iron,mortar,sandstone} from './craft'
import {standing} from './drapery'
import {lettering} from './inscriptions'
import {leaf} from './openings'
import {composite} from './petriAltar'
import {sage} from './petriGlass'
import {sill,southFace as f} from './petriSite'
import {tau} from './site'
import {Figure,Studio,add,shade} from './studio'

const stone=0xcab394,weathered=0xb9a487,earth=0x9e8365,pale=0xd6c4a9

// Gercken’s Peter stood on the broken cornice, silhouetted against the
// middle window. His right hand has the key, the left steadies the book.
function patron(w:Chapel){
  const studio=new Studio()
  const fig=new Figure(studio,f,4.646,.889,0,.427,-.14)
  const hand:V=[-.43,1.429,.204],book:V=[.131,1.145,.256]
  standing(fig,{
    lean:.062,turn:.307,lead:-1,inclination:.157,hair:'curls',beard:.869,sash:.571,wrap:-1,cloth:'raised',
    right:[[-.28,1.188,.033],hand],left:[[.239,1.109,.112],book],
  })
  const pin=add(hand,[-.019,.318,0]),hilt=add(hand,[.018,-.226,0])
  fig.bar(cream,pin,hilt,.016)
  for(const d of [.208,.269]){
    const a=add(hand,[-.014,d,0])
    fig.bar(cream,a,add(a,[-.096,0,0]),.021)
  }
  for(let i=0;i<14;i++){
    const p=(j:number)=>add(hilt,[.071*Math.sin(j*tau/14),.078*Math.cos(j*tau/14)-.067,0])
    fig.bar(cream,p(i),p(i+1),.012)
  }
  const cover=(s:number,u:number,v:number)=>add(book,[u*.13-v*.03,v*.148+u*.026,s*.048-.09*v+.03*u])
  for(const s of sides){
    const c=cover(s,-1,-1),d=cover(s,-1,1),e=cover(s,1,1),g=cover(s,1,-1)
    fig.triangle(shade,c,d,g)
    fig.triangle(shade,d,e,g)
    fig.bar(cream,c,d,.017)
    fig.bar(cream,d,e,.013)
    fig.bar(cream,g,e,.011)
    fig.bar(cream,c,g,.011)
  }
  studio.finish(w.trim,'Sankt Petri · Gerckens Peter',0x907c60)
}

function arms(w:Chapel){
  const {body,trim,fine}=w
  const p=f.pos
  turnings(body.stone,stone,f,0,.429,[[4.139,.321],[4.248,.537],[4.452,.371],[4.609,.411],[4.681,.404]],12)
  const h=3.882
  body.stone.box(earth,f,0,h,.789,.604,.626,.174)
  outline(trim.stone,weathered,f,0,h,.901,.391,.363,.069)
  lettering(trim.stone,cream,f,0,h-.091,.933,'C VI',.171,.547)
  for(const s of sides){
    const q=s*.507
    tongue(trim.stone,weathered,f,0,h,.817,[[0,-.372],[.216*s,-.31],[q,-.333],[q*1.178,-.107],[q*.762,.241],[q,.267],[q*1.093,.138]],.061)
    for(let i=0;i<4;i++){
      const u=q*(.719+.179*i),v=h-.336+.169*i
      rod(trim.stone,pale,p(u,v,.827),p(u+s*.141,v+.096,.854),.051,5)
      sphere(fine.stone,stone,f,u+s*.167,v+.129,.838,.057,7)
    }
    tongue(trim.stone,earth,f,s*.106,h+.483,.889,[[0,-.117],[s*.17,-.021],[s*.132,.07],[0,.126],[-s*.106,.029]],.032)
  }
  sphere(trim.stone,weathered,f,0,h+.644,.881,.069)
  rod(fine.stone,weathered,p(0,h+.682,.88),p(0,h+.784,.881),.014)
  rod(fine.stone,weathered,p(-.047,h+.733,.884),p(.047,h+.733,.884),.014)
  patron(w)
}

function windbreak(w:Chapel){
  const {body,trim}=w
  const timber=body.wood
  const roof=body.get('sheet')
  const h=2.375,r=1.014
  const arch=pointed(f,0,h,r,.741)
  for(const s of sides){
    const g=along(f.point(s*1.179,s<0?0:1.986),f.point(s*1.179,s<0?1.986:0))
    timber.box(0x443825,g,.993,1.72,.085,2.046,3.187,.176)
    for(let i=0;i<3;i++)for(let j=0;j<2;j++){
      const x=.289+i*.674,y=.918+j*1.542
      raised(trim.wood,sage,g,x,y,.164,.574,1.419,.08,.048)
    }
    leaf(w,g,.951,-.036,sill+.022,1.321,2.651,0x43523d)
    timber.box(sage,f,s*1.139,h*.5+.09,1.984,.239,h-.122,.21)
    for(let j=0;j<3;j++)trim.iron.box(iron,f,1.188*s,.544+j*.746,2.099,.123,.114,.081)
    const p=f.pos
    roof.quad(0x628372,p(1.465*s,2.985,-.108),p(0,3.554,-.108),p(0,3.554,2.262),p(1.465*s,2.985,2.262),2.37,1.58)
    timber.tri(sage,p(s*1.331,2.968,1.997),p(0,2.968,1.997),p(0,3.525,1.997))
    rod(trim.iron,0x748879,p(s*1.432,2.96,2.263),p(0,3.543,2.263),.037)
    for(let j=0;j<10;j++){
      const a=arch(j*s/10,0,1.997),b=arch((j+1)*s/10,0,1.997)
      timber.quad(sage,a,[a[0],3.145,a[2]],[b[0],3.145,b[2]],b)
    }
    timber.box(sage,f,1.125*s,2.767,1.993,.277,.837,.181)
  }
  mould(trim.wood,0x495440,arch,[[.048,1.883],[0,2.053],[.073,2.108],[.168,2.099],[.178,1.906]],18)
  trim.stone.box(grey,f,0,sill*.5,2.139,2.618,sill+.013,.243)
  body.stone.box(0x95816e,f,0,sill*.244,2.419,2.795,sill*.483,.354)
}

export function portal(w:Chapel){
  const {body,trim}=w
  for(const s of sides){
    const x=1.579*s
    body.stone.box(stone,f,s*1.906,1.937,.138,.42,3.685,.41)
    body.stone.box(weathered,f,s*1.414,1.927,.186,.513,3.71,.454)
    body.stone.box(sandstone,f,x,.398,.518,.74,.763,.653)
    body.stone.box(weathered,f,x,.844,.522,.791,.137,.742)
    composite(w,f,x,.531,.913,3.673,.164,stone)
    for(const y of [.261,.754,3.353,3.531]){
      body.stone.box(mortar,f,s*1.928,y,.229,.564,.153,.456)
    }
    const a=s*1.733
    body.stone.box(stone,f,a,3.937,.386,.933,.577,.729)
    course(body.stone,pale,f,a-.519,a+.519,4.197,[[-.092,-.088],[-.074,.744],[-.014,.821],[.096,.899],[.182,.859],[.196,-.134]])
    turnings(trim.stone,weathered,f,x,.399,[[4.355,.204],[4.487,.207],[4.515,.113],[4.571,.109]],10)
    sphere(body.stone,earth,f,x,4.728,.413,.18,12)
    tongue(trim.stone,weathered,f,0,4.325,.494,[[1.403*s,.012],[.742*s,.238],[.513*s,.263],[.401*s,.123],[.549*s,.061],[.643*s,.132]],.071)
  }
  body.stone.box(stone,f,0,3.901,.242,3.251,.576,.713)
  const outer=pointed(f,0,2.206,1.127,1.141)
  mould(trim.stone,sandstone,outer,[[0,-.078],[0,.089],[.064,.139],[.098,.193],[.197,.184],[.213,.013]],21)
  course(body.stone,cream,f,-1.333,1.333,4.067,[[-.057,.296],[-.032,.591],[.097,.728],[.174,.728],[.196,-.211]])
  windbreak(w)
  arms(w)
}
