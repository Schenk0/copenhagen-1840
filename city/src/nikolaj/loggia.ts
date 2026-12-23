import {type Frame,type P} from '../geometry'
import {shifted} from '../mason'
import {course,raised} from '../moulding'
import {railing} from './ironwork'
import {type Tower,type Opening,carved,fired,head,line,panel,screen,sides,sill,surround} from './masonry'
import {axis,deck,end,face,flank,half,ledge,outer,porch,wing} from './site'
import {bench} from './station'
import {tiers} from './stair'
import {glass} from './windows'

const entrance:Opening={x:0,r:3.655,spring:4.491,y:.431,rise:5.086}
const oculus:Opening={x:0,r:.941,spring:12.469,y:11.528,round:true}

function hood(w:Tower,g:Frame,h:Opening){
  const b=w.dress.get('red')
  surround(b,0x985e46,g,h,0,[[0,-.213],[.087,-.146],[.128,-.129],[.128,-.037],[.19,.023],[.32,.023],[.364,-.051]])
  head(w.dress.stone,0x87634e,g,h,.148,.294,-.032,.076,17)
  w.dress.stone.box(carved,g,h.x,h.y-.066,.041,2*h.r+.326,.168,.247)
}

function cornice(w:Tower,g:Frame,r:number,y:number,count:number){
  course(w.body.stone,carved,g,-r-.28,r+.28,y,[[-.457,0],[-.377,.094],[-.296,.111],[-.246,.188],[-.161,.218],[-.135,.268],[-.024,.28],[0,0]])
  const step=(2*r-.608)/count
  for(let i=0;i<count;i++){
    const u=-r+.304+i*step
    const a=shifted(g,0,.151)
    const left:P[]=[[u,y-.269],[u,y-1.339],[u+.139,y-1.069],[u+.321,y-.786],[u+step*.5,y-.602],[u+step*.5,y-.269]]
    const b=w.dress.get('red')
    panel(b,0x8e5742,a,left)
    panel(b,0x8e5742,a,left.map(([x,v])=>[2*u+step-x,v]))
    for(const s of sides){
      for(let j=1;j<4;j++){
        const [x0,v0]=left[j],[x1,v1]=left[j+1]
        const x=s>0?x0:u*2+step-x0,l=s>0?x1:u*2+step-x1
        b.quad(0x754837,g.pos(x,v0,0),g.pos(l,v1,0),a.pos(l,v1,0),a.pos(x,v0,0))
      }
    }
    raised(w.dress.stone,sill,g,u,y-1.214,.022,.171,.187,.178,.038)
  }
}

function threshold(w:Tower){
  const b=w.body.stone
  for(let i=0;i<3;i++){
    const x=porch-i*.394+.99
    const y=(i+1)*deck/3
    b.box(sill,axis,x,y-.137,0,.426,.273,7.798)
    for(let j=-3;j<=3;j++){
      w.dress.stone.box(carved,axis,x+.017,y-.021,j*1.126,.429,.073,1.121)
    }
  }
  b.box(0x968470,axis,(end+porch)*.5,deck-.28,0,porch-end,.554,8.52)
  for(let i=0;i<8;i++)for(let j=0;j<12;j++){
    const width=(porch-end)/8
    w.room.stone.box(i%3===0?0xab9f90:0xb8a795,axis,end+width*(i+.5),deck-.028,(j-5.5)*.711,width-.009,.056,.704)
  }
}

// Schmidt kept only the westernmost bay of the nave and the two
// adjoining aisle bays. The smaller side rooms were living quarters.
function vestibule(w:Tower){
  const a=face(porch,0,porch,-1),b=w.body.stone
  screen(w,a,-half,half,0,ledge,1.19,[entrance,oculus])
  const h=entrance
  surround(w.body.get('red'),0x8a5443,a,h,0,[[0,-.374],[.114,-.208],[.154,-.21],[.154,-.066],[.23,.008],[.584,.008],[.604,-.101]])
  surround(w.dress.stone,sill,a,h,0,[[.146,-.113],[.172,-.113],[.172,.028],[.211,.059],[.249,.063],[.272,.013]])
  head(w.dress.get('red'),0x794736,a,h,.291,.342,-.011,.089,49)
  for(const s of sides){
    const u=s*(h.r+.169)
    course(b,carved,a,u-.324,u+.324,h.spring,[[-.295,0],[-.29,.072],[-.217,.107],[-.209,.181],[-.167,.215],[-.045,.24],[0,0]])
    b.box(0x837466,a,s*(h.r+1.106),.482,.032,2.284,.998,.179)
    for(let j=0;j<3;j++){
      const n=-.26-j*.327
      b.box(sill,a,s*(h.r+.04),h.spring-.13,n,.351,.245,.396)
    }
  }
  const rim=w.dress.get('red')
  surround(rim,0x935844,a,oculus,0,[[0,-.32],[.081,-.226],[.081,-.139],[.104,-.083],[.124,.045],[.273,.043],[.312,-.022]])
  surround(w.dress.stone,sill,a,oculus,0,[[.051,-.23],[.051,-.145],[.095,-.112],[.137,-.123]])
  glass(w,a,oculus,-.278,5)
  cornice(w,a,half,ledge,9)
  railing(w.body.iron,a,-half-.218,half+.218,ledge,.218,.894,10)
  const span=porch-end,mid=end+span*.5
  for(const s of sides){
    const g=face(mid,s*half,mid+s,s*half)
    const h:Opening={x:s*.486,r:1.168,spring:12.91,y:10.663,rise:1.51}
    screen(w,g,-span*.5,span*.5,.02,ledge,1.642,[h])
    hood(w,g,h)
    glass(w,g,h,-.396,6)
    cornice(w,g,span*.5,ledge,5)
    railing(w.body.iron,g,-span*.5-.218,span*.5+.218,ledge,.218,.894,6)
  }
  w.body.get('sheet').box(0x53594e,axis,mid,ledge-.175,0,span+.16,.351,2*half+.219)
  for(const s of sides){
    const g=face(9.143,s*4.219,9.143-s,s*4.219)
    const h={x:0,y:deck,r:.971,spring:3.353,rise:1.591}
    surround(w.room.stone,carved,g,h,0,[[0,.087],[.084,.176],[.112,.21],[.224,.21],[.293,.026]])
    panel(w.room.wood,0x463b2e,g,line(h),.027)
    for(const u of sides){
      const b=w.room.wood
      raised(b,0x60645a,g,u*.443,deck+1.113,.047,.876,2.184,.101,.017)
      for(const z of [.621,1.677]){
        raised(b,0x4a4b41,g,u*.443,deck+z,.149,.689,.894,.039,.017)
        raised(b,0x676758,g,u*.443,deck+z,.173,.601,.781,.049,.022)
      }
      w.fittings.iron.box(0x9d703c,g,u*.089,deck+1.064,.231,.065,.201,.058)
    }
    w.room.stone.box(carved,g,0,deck+2.227,.113,2.123,.174,.198)
    w.room.wood.box(0x8c785a,g,0,deck+3.082,.071,.074,1.607,.058)
    bench(w.room,g,-s*2.243,.315,deck,1.824)
    w.body.wood.box(0xb3a38c,axis,mid,tiers[2]-.137,s*4.021,span,.271,.486)
  }
  threshold(w)
}

function sideWing(w:Tower,s:number){
  const span=wing-end
  const depth=flank-half
  const x=end+span*.5,n=s*(half+depth*.5)
  const h=6.273,top=7.712
  const faces=outer(x,n,span*.5,depth*.5)
  for(const i of [0,s===1?3:1,2]){
    const {g,r}=faces[i]
    const hole:Opening={x:0,r:i===2?.755:.992,spring:4.091,y:1.809,rise:1.383}
    screen(w,g,-r,r,-.09,h,.858,[hole],0xb37656)
    hood(w,g,hole)
    glass(w,g,hole,-.299,6,0x574e44)
    panel(w.body.wood,0x302a25,g,line(hole),-.868)
    const b=w.body.stone
    course(b,sill,g,-r-.038,r+.038,0,[[-.088,.025],[.542,.025],[.593,0]])
    course(b,sill,g,-r-.246,r+.246,h,[[-.278,0],[-.169,.177],[-.158,.213],[-.073,.241],[.011,.243],[.033,0]])
    for(let j=0;j<11;j++)w.dress.get('red').box(0x844b3b,g,r*((j+.5)/5.5-1),h-.344,.039,.266,.156,.198)
    if(i===2)continue
    for(const side of sides){
      if(i===0&&s===side)continue
      const u=side*(r-.491)
      const brick=w.body.get('red')
      const d=i===0?.266:1.04
      brick.box(fired,g,u,2.648,d*.472,.969,5.48,d)
      b.box(sill,g,u,.363,d*.5,1.024,.744,d+.14)
      w.body.get('sheet').quad(0x827567,g.pos(u-.591,h-.24,0),g.pos(u+.591,h-.24,0),
        g.pos(u+.591,5.372,d+.14),g.pos(u-.591,5.372,d+.14),1.182,d+.58)
      for(const q of sides){
        brick.tri(fired,g.pos(u+q*.481,h-.239,0),g.pos(u+q*.481,5.353,d*.972),g.pos(u+q*.481,5.268,0))
      }
    }
  }
  const roof=w.body.get('sheet'),clay=0x8c8170
  const p=(u:number,z:number,y=h)=>axis.pos(u,y,z*s)
  const l=end-.274,r=wing+.274,b=half-.096,f=flank+.264
  const hip=p(x,flank-2.774,top),ridge=p(x,b,top)
  roof.tri(clay,p(l,f),p(r,f),hip,[0,0],[r-l,0],[(r-l)*.5,3.52])
  for(const u of [l,r])roof.quad(clay,p(u,b),p(u,f),hip,ridge,r-l,3.94)
  const g=faces[s===1?3:1].g
  w.body.stone.box(sill,g,0,.135,.289,3.719,.27,.604)
  w.dress.stone.box(carved,g,0,.254,.289,3.782,.065,.623)
}

export function loggia(w:Tower){
  vestibule(w)
  sides.forEach(s=>sideWing(w,s))
}
