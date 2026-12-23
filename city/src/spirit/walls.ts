import {along,random,type Frame} from '../geometry'
import {sides,wall} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,iron} from '../latin/craft'
import {standing} from '../latin/drapery'
import {lettering} from '../latin/inscriptions'
import {Figure,Studio} from '../latin/studio'
import {ashlar,drab,shadow} from './lights'
import {tau} from './site'
import {gates,wallRuns} from './yardPlan'

const rough=0x9e8a73,white=0xe0c9a4,weathered=0xbfa07c,ochre=0xc99d61
const wallTop=2.431

function panels(w:Chapel){
  const {body,trim}=w
  const rng=random(1732)
  for(const {a,b,f} of wallRuns){
    const len=b-a,u=(a+b)*.5
    body.get('render').box(shadow,f,u,wallTop*.5-.057,-.182,len+.049,wallTop+.11,.364)
    wall(body.get('render'),white,f,a-.029,b+.017,.207,wallTop,.013)
    const back=along(f.point(b,-.381),f.point(a,-.381))
    wall(body.get('render'),drab,back,0,len,.231,wallTop,0)
    body.stone.box(rough,f,u,.163,-.193,len+.057,.414,.497)
    body.stone.box(shadow,f,u,.321,-.189,len+.066,.102,.492)
    body.stone.box(ashlar,f,u,wallTop-.096,-.18,len+.081,.246,.521)
    body.stone.box(white,f,u,wallTop-.192,-.189,len+.071,.059,.601)
    const count=Math.ceil(len/1.211)
    for(let i=0;i<count;i++){
      const v=len/count,x=a+(i+.5)*v
      trim.stone.box(rng()<.7?drab:ashlar,f,x,wallTop+.064,-.19,v-.013,.112,.622)
      trim.stone.box(rng()<.5?rough:grey,f,x,.111,-.192,v-.008,.322,.538)
    }
  }
}

function pillar(w:Chapel,f:Frame,x:number,h:number,bold:boolean){
  const {body,trim}=w
  const crown=h-.281
  body.stone.box(rough,f,x,h*.5,-.177,.697,h,.742)
  body.stone.box(rough,f,x,.206,-.157,.882,.551,.916)
  body.stone.box(ashlar,f,x,.547,-.161,.841,.149,.881)
  const count=bold?8:7
  for(let j=0;j<count;j++){
    const step=(crown-.603)/count
    body.stone.box(j%3?drab:0xd9c8ac,f,x,.603+(j+.5)*step,-.164,.791,step-.022,.839)
  }
  body.stone.box(white,f,x,h-.231,-.141,.886,.116,.92)
  body.stone.box(ashlar,f,x,h-.134,-.143,.918,.119,.916)
  body.stone.box(drab,f,x,h-.048,-.131,1.027,.1,1.008)
  trim.stone.box(white,f,x,h+.039,-.126,.739,.091,.738)
}

function urn(w:Chapel,f:Frame,x:number,y:number){
  const {body,trim}=w,n=-.157
  turnings(body.stone,ochre,f,x,n,[
    [y,.227],[y+.073,.25],[y+.128,.22],[y+.172,.131],[y+.247,.103],
    [y+.292,.193],[y+.346,.211],[y+.401,.281],[y+.499,.314],[y+.587,.253],
    [y+.639,.273],[y+.686,.322],[y+.736,.333],[y+.78,.231],[y+.893,.121],[y+.906,.061],
  ],14)
  sphere(trim.stone,weathered,f,x,y+.961,n,.096,9,.128)
  for(let i=0;i<14;i++){
    const a=i*tau/14
    const p=(r:number,h:number)=>f.pos(x+r*Math.sin(a),y+h,n+r*Math.cos(a))
    rod(trim.stone,weathered,p(.166,.339),p(.339,.514),.029,5)
    rod(trim.stone,weathered,p(.339,.514),p(.263,.596),.021,5)
  }
}

function openLeaf(w:Chapel,f:Frame,x:number,s:number,r:number,h:number){
  const hinges=f.point(x+s*(r-.068),-.447)
  const end=f.point(x+s*(r+.231),-.451-r)
  const g=along(hinges,end),length=Math.hypot(r,.299)
  const {body,trim}=w
  const count=Math.ceil(length/.123)
  for(let i=0;i<count;i++)body.wood.box(i%3===0?0x858270:0x7d7a67,g,length*(i+.5)/count,.5*h+.093,0,length/count-.007,h,.061)
  const p=g.pos
  for(const y of [.419,h-.216]){
    trim.wood.box(0x756d58,g,length*.5,y,s*.067,length-.017,.167,.093)
    trim.iron.box(0x372f2a,g,.287,y,-s*.059,.537,.064,.043)
    for(let i=0;i<3;i++)sphere(trim.iron,iron,g,.082+.219*i,y,-s*.086,.016,5)
  }
  rod(trim.wood,0x676044,p(.095,.493,s*.078),p(length-.074,h-.283,s*.078),.066,5)
  trim.iron.box(iron,g,length-.111,1.138,s*.051,.082,.141,.064)
  sphere(trim.iron,iron,g,length-.097,1.122,s*.109,.043,7)
}

function statues(w:Chapel,f:Frame,x:number,r:number){
  const figures=new Studio()
  for(const s of sides){
    const u=x+s*(r+.181)
    const top=2.964
    w.body.stone.box(0xdac6a6,f,u,top*.5,-.174,.447,top,.829)
    w.body.stone.box(0xb59f87,f,u,.303,-.151,.484,.644,.942)
    w.body.stone.box(drab,f,u,top-.073,-.147,.537,.143,.959)
    const j=new Figure(figures,f,top+.051,.634,u,-.146,-s*.161)
    w.body.stone.box(weathered,f,u,top+.051,-.131,.421,.123,.617)
    standing(j,{
      lean:.027*s,lead:s,wrap:s,turn:.163*s,hair:'long',beard:s>0?.079:.151,
      inclination:.137,sash:.572,cloth:'fall',
      right:[[-.321,1.144,.137],s>0?[-.321,1.437,.264]:[-.091,1.147,.353]],
      left:[[.311,1.094,.023],s>0?[.134,.927,.191]:[.304,1.136,.302]],
    })
    if(s<0){
      const p=(x:number,y:number,z:number)=>j.world([x,y,z])
      for(const q of sides){
        const x=.141+.114*q
        w.trim.stone.quad(0xd0b698,p(x-.119,.912,.311),p(x-.119,1.397,.33),p(x+.113,1.403,.33),p(x+.114,.934,.311))
        for(let i=0;i<5;i++){
          const h=1.338-.066*i
          rod(w.fine.stone,0x786755,p(x-.066,h,.345),p(x+.061,h,.344),.006,4)
        }
      }
    }else{
      j.bar(cream,[.146,.212,.167],[.139,1.749,.197],.023)
      j.bar(cream,[-.061,1.492,.202],[.344,1.482,.213],.021)
    }
  }
  figures.finish(w.trim,'Helliggeistes · Loven og Evangeliet',0xd8b37e)
}

function notices(w:Chapel,f:Frame,x:number){
  const b=w.trim.wood
  b.box(0x695343,f,x,1.441,.067,1.126,.938,.102)
  for(const s of sides)rod(b,0x503b28,f.pos(x+s*.638,1.89,.114),f.pos(x,2.139,.114),.079,6)
  b.tri(0x594234,f.pos(x-.571,1.886,.112),f.pos(x,2.127,.112),f.pos(x+.571,1.886,.112))
  lettering(w.fine.iron,cream,f,x,1.806,.127,'HELLIGGEISTES KIRKE',.053,.941)
  for(const [x0,h,d] of [[-.265,1.314,.431],[.004,1.544,.374],[.311,1.334,.306],[-.387,1.603,.213]]){
    w.trim.stone.box(0xd5c8ae,f,x+x0,h,.128,d*.734,d,.016)
    for(let k=0;k<8;k++)w.fine.wood.box(0x836951,f,x+x0,h+d*(.344-k*.104),.14,d*(k===0||k===7?.347:.57),d*(k===0?.049:.018),.006)
  }
}

export function enclosure(w:Chapel){
  panels(w)
  for(const {f,x,half:r,kind} of gates){
    const cart=kind==='carriage',plain=kind==='yard'
    const h=cart?3.182:plain?2.699:kind==='linen'?4.116:2.914
    for(const s of sides){
      const u=x+s*(r+(cart?.798:.356))
      pillar(w,f,u,h,cart)
      if(!plain)urn(w,f,u,h+.067)
      else sphere(w.trim.stone,0xbca385,f,u,h+.184,-.117,.143,8)
      openLeaf(w,f,x,s,r,h-.361)
    }
    if(cart)statues(w,f,x,r)
    if(kind==='torv'&&x>31)notices(w,f,x+8.721)
    const step=w.body.stone
    step.box(0x837668,f,x,.019,-.253,2*r+.076,.089,.991)
    for(let i=-4;i<=4;i++)step.box(grey,f,x+i*r*.221,.043,-.19,r*.208,.066,.829)
  }
}
