import type * as T from 'three'
import {Batch,type Frame} from './geometry'
import {Work,shifted,legend,sides} from './mason'
import {raised,rod} from './moulding'
import {prop} from './world'
import {rectangle} from './placement'
import {print,printMesh,pictureFrame} from './prints'
import {porticoHeight as level,exchangeAxis as axis,stage,auctionStart,hallStart} from './boursePlan'
import {across,down} from './bourseInside'
import {dress} from './models'
import {counter,shadeCounters} from './display'
import {darkOak,teak,panel,balusters} from './joinery'
import {resident} from './crowd'
import visit from '../assets/interiors/visit.webp'
import issue from '../assets/papers/10.webp'
import previous from '../assets/papers/09.webp'

const {point}=axis

function bench(b:Work,t:Work,f:Frame,w:number){
  const seat=level+.462
  b.wood.box(teak,f,0,seat-.031,0,w,.054,.394)
  b.wood.box(darkOak,f,0,seat-.114,.121,w-.033,.125,.061)
  for(const s of sides){
    const x=(w/2-.138)*s
    b.wood.box(teak,f,x,level+.493,-.152,.061,.987,.072)
    b.wood.box(darkOak,f,x,level+.224,.137,.062,.441,.067)
    b.wood.box(teak,f,x,level+.132,0,.056,.069,.336)
    t.wood.post(darkOak,f.point(x,-.152),level+.977,level+1.013,.051,.041)
    t.wood.post(teak,f.point(x,-.152),level+1.007,level+1.047,.042,.016)
    rod(t.wood,teak,f.pos(x,level+.673,-.17),f.pos(x,level+.644,.191),.032,8)
    rod(t.wood,darkOak,f.pos(x,seat,.094),f.pos(x,level+.651,.127),.024)
  }
  b.wood.box(teak,f,0,level+.859,-.156,w-.093,.119,.047)
  const rails=Math.ceil(w/.209)
  for(let i=1;i<rails;i++)t.wood.box(0x714931,f,(w-.267)*(i/rails-.5),level+.643,-.151,.053,.379,.043)
  prop(rectangle(f,0,0,w-.039,.379))
}

// L.N. Hvidt's gift stood between the two doors, behind an iron rail.
// The dated Eckersberg print represents the subject, not Høyer's canvas.
function gift(b:Work,t:Work){
  const f=shifted(across(auctionStart),.396,.179)
  const y=level+2.797,h=2.65,w=h*1360/1302
  const n=pictureFrame(b,f,0,y,.048,w,h,.192)
  const image=new Batch()
  print(image,f,0,y,n,w,h)
  printMesh(b,image,visit)
  for(const s of sides){
    rod(t.iron,0x7d6241,f.pos(s*w*.389,y+h*.54,.117),f.pos(s*.177,level+4.553,.142),.009)
    t.iron.post(0xb59256,f.point(s*.177,.142),level+4.535,level+4.587,.032)
  }
  legend(t,f,0,level+1.187,.251,1.97,.297,['L. N. Hvidt, Ridder af Dannebrog','til Prydelse for Børsen.  1815.'],true)
  const half=2.659
  balusters(b,t,shifted(f,-half,1.099),half*2,level,level,.794)
  for(const s of sides)balusters(b,t,shifted(down(.396+s*half),auctionStart-1.279,0),1.038,level,level,.794)
  prop(rectangle(f,0,.577,half*2+.09,1.132))
}

function billboards(b:Work,t:Work){
  const today=new Batch(),yesterday=new Batch()
  for(const side of sides){
    const f=shifted(across(hallStart,-1),-side*5.671,0)
    const y=level+1.829
    b.wood.box(darkOak,f,0,y,.068,2.411,1.31,.091)
    raised(b.wood,0x635040,f,0,y,.109,2.271,1.182,.016,.009)
    for(const s of sides)b.wood.box(teak,f,0,y+.619*s,.119,2.457,.093,.083)
    legend(t,f,0,y+.82,.147,1.578,.245,[side===1?'Bekjendtgjørelser.':'Efterretninger.'])
    // The printed steamship vignette and sailing notice are from the June 10 issue.
    print(today,f,.735,y+.086,.131,.561,.521,[.106,.371,.383,.558],-.498,0xfff6e1)
    print(yesterday,f,-.726,y-.038,.133,.666,.911,[.039,.014,.96,.978],.796,0xf5ebca)
    print(side>0?today:yesterday,f,-.071,y+.031,.139,.584,.806,[.077,.046,.967,.957],-.661,0xfef1d4)
    print(today,f,.491,y-.318,.151,.527,.323,[.397,.192,.658,.304],1.037,0xe4ddca)
    for(const [x,h] of [[.717,.299],[-.729,.358],[-.071,.381],[.526,-.182]]){
      for(const s of sides)t.iron.box(0x8e6341,f,x+s*.188,y+h,.163,.012,.014,.023)
    }
  }
  printMesh(t,today,issue)
  printMesh(t,yesterday,previous)
}

function pastryTable(b:Work,t:Work,shadows:Batch){
  const f=down(1.43,-1)
  const x=60.784
  const put=dress(f)
  put('table',x,level,0,0,[1.311,1.08,1.047])
  prop(rectangle(f,x,0,1.478,.732))
  const h=level+.87
  put('tableLinen',x,h,0)
  const cakes=counter(shadows,f,h+.001,0)
  cakes('biscuits',x-.477,.146,.039,1.074)
  cakes('oranges',x+.456,.061,.321,1.145)
  cakes('rye',x-.103,-.194,-.092,.682)
  cakes('biscuits',x-.048,.165,-.226,.822,0xffe6c6)
  cakes('ewer',x-.586,-.207,-.481,.996)
  put('basket',x+.444,level,-.461,.339,1.306)
  resident(f.point(x-.058,-.712),Math.atan2(f.dz,-f.dx)+.043,9,'tend')
  put('stool',x-.585,level,-.682,.302)
  prop(rectangle(f,x-.587,-.682,.395,.397))
}

// The raised reading desk across from the amphitheatre is shown on the
// 1855 plan. The exact profile and the working papers are staging.
function rostrum(b:Work,t:Work,shadows:Batch){
  const f=shifted(axis,stage,-8.493)
  const put=dress(f)
  for(let i=0;i<3;i++){
    b.wood.box(darkOak,f,0,level+.087*(i+1),.598,4.812-i*.684,(i+1)*.174,1.154)
    b.wood.box(teak,f,0,level+.174*(i+1)-.023,.598,4.837-i*.684,.047,1.182)
  }
  const span=1.746,a=level+.522
  b.wood.box(teak,f,0,a+.489,1.231,span*2,.978,.506)
  for(let i=-1;i<=1;i++)panel(t.wood,f,i*1.127,a+.477,1.48,1.034,.731,0x754a2b,0x895734)
  for(const s of sides){
    b.wood.box(teak,f,1.68*s,a+.437,.628,.123,.87,.831)
    b.wood.box(0x724729,f,1.68*s,a+.897,.623,.173,.073,.861)
  }
  for(const [h,w,c] of [[.904,1.784,darkOak],[.941,1.805,teak],[.986,1.839,0x7a4d2e]]){
    b.wood.box(c,f,0,a+h,1.246,w*2,.041,.593)
  }
  const y=a+1.008
  const stock=counter(shadows,f,y,1.246)
  stock('ledger',.592,.011,3.37,1.16)
  stock('bell',.081,.162,.148)
  stock('ink',.117,-.092,-.041)
  stock('stationery',-.507,.034,.106,1.323)
  stock('books',-1.151,-.025,-.017,1.182)
  stock('lampChimney',1.415,-.036)
  put('stool',.591,a,.447,.072)
  b.wood.box(darkOak,f,0,level+.219,1.22,3.53,.453,.541)
  b.wood.box(0x725335,f,0,level+.459,1.274,3.639,.118,.537)
  prop(rectangle(f,0,.71,4.838,1.614))
  // Waiting for the room to open. No particular sale is assumed.
  for(const [x,r,d] of [[-2.248,.405,.148],[-2.413,.983,-.208]]){
    put('case',x,level,1.94+r,d,.929)
    prop(rectangle(f,x,1.94+r,.729,.381,d))
  }
  put('case',-2.206,level+.325,2.37,.014,.926)
  const a0=point(stage-4.951,-6.356),a1=point(stage-5.997,-6.095)
  resident(a0,Math.atan2(a1[0]-a0[0],a1[1]-a0[1]),5,'watch')
  resident(a1,Math.atan2(a0[0]-a1[0],a0[1]-a1[1]),2,'talk')
}

export function meeting(parent:T.Group){
  const b=new Work(),t=new Work(),shadows=new Batch()
  gift(b,t)
  pastryTable(b,t,shadows)
  billboards(b,t)
  rostrum(b,t,shadows)
  for(const s of sides){
    for(const x of (s<0?[-54.52,-45.212,-40.421]:[-54.713,-50.148,-45.304,-40.363])){
      bench(b,t,shifted(down(8.296*s,-s),-x*s,0),3.041)
    }
  }
  resident(point(-56.193,6.057),Math.atan2(-axis.dx,-axis.dz)-.124,2,'watch')
  const a=point(-48.364,-3.597),d=point(-49.597,-3.281)
  resident(a,Math.atan2(d[0]-a[0],d[1]-a[1]),5,'talk')
  resident(d,Math.atan2(a[0]-d[0],a[1]-d[1]),10,'watch')
  shadeCounters(t.group,shadows)
  b.finish(parent,'Børsen furniture',point(-44,0),68)
  t.finish(parent,'Exchange rooms, prints and hardware',point(-44,0),48)
}
