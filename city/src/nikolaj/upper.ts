import {type Frame,type P} from '../geometry'
import {shifted} from '../mason'
import {course,raised} from '../moulding'
import {clocks,railing} from './ironwork'
import {type Tower,carved,fired,head,line,panel,pediment,reveal,screen,sides,sill,surround} from './masonry'
import {balcony,clockDepth,clockWidth,crest,inset,inner,loft,outer,rail,roof,walkDoor,watch} from './site'
import {openLeaf,roofs} from './galleries'
import {glass} from './windows'

type Face=ReturnType<typeof outer>[number]
const faces=outer(0,0,clockWidth,clockDepth)
const pairs=sides.flatMap(s=>sides.map(t=>[s,t]))

// The corbel tables carry the medieval walk and the 1820 parapet.
// A curved soffit bridges each pair of projecting brackets.
function corbels(w:Tower,g:Frame,r:number,y:number,d:number,count:number){
  const pitch=2*r/count
  const a=w.body.get('red'),b=w.dress.stone
  const cut=pitch*.333,base=y-.558
  const shape:P[]=[[-.724,.045],[-.627,d*.27],[-.507,d*.393],[-.403,d*.436],[-.227,d*.651],[-.199,d*.839],[-.128,d*.896],[-.05,d],[.161,d],[.164,0]]
  for(let i=0;i<=count;i++){
    const u=pitch*i-r
    const l=u-pitch*.156,k=u+pitch*.156
    course(w.body.stone,sill,g,l,k,base,shape)
    for(const x of [l,k]){
      const root=g.pos(x,base+.159,0)
      for(let j=1;j<shape.length;j++){
        b.tri(sill,root,g.pos(x,shape[j-1][0]+base,shape[j-1][1]),g.pos(x,shape[j][0]+base,shape[j][1]))
      }
    }
    raised(b,carved,g,u,base-.112,d*.792,pitch*.398,.162,d*.247,.038)
    raised(b,carved,g,u,base-.442,d*.235,pitch*.273,.182,d*.236,.029)
    if(i===count)continue
    const h={x:u+pitch*.5,r:cut,spring:base-.041,y:base-.113}
    const arc=line(h).slice(1,-1)
    reveal(a,0x885749,g,arc,0,arc,d*.962)
    for(let j=1;j<arc.length;j++){
      const [x0,y0]=arc[j-1],[x1,y1]=arc[j]
      a.quad(fired,g.pos(x0,y0,d*.962),g.pos(x0,y-.132,d*.962),g.pos(x1,y-.132,d*.962),g.pos(x1,y1,d*.962))
    }
    head(w.dress.get('red'),0x985e4a,g,h,0,.089,d*.946,.033,9)
  }
}

function ledge(w:Tower,{g,r}:Face,side:number){
  const offset=1.416
  corbels(w,shifted(g,0,.516),r+.856,balcony-.352,.724,Math.round((r+.82)*1.78))
  course(w.body.stone,carved,g,-r-offset,r+offset,balcony,[[-.58,.517],[-.538,1.02],[-.498,1.157],[-.391,1.211],[-.38,1.296],[-.29,1.331],[-.236,1.356],[-.111,1.39],[-.093,offset],[0,offset],[0,0]])
  const l=side===1?-3.245:-r-rail,k=side===0?5.654:r+rail
  railing(w.body.iron,g,l,k,balcony,rail,1.038,Math.round((k-l)/2.3))
}

function clockRoom(w:Tower,{g,r}:Face,side:number,thickness:number){
  const groups=side%2?walkDoor.x:2.112
  const gate={...walkDoor,y:balcony+.002,spring:balcony+2.201}
  const holes=pairs.map(([s,t])=>({x:s*groups+t*.601,y:balcony+(side===1&&s>0?3.248:1.275),spring:balcony+4.839,r:.422}))
  screen(w,g,-r,r,balcony,watch,thickness,side===1?[...holes,gate]:holes)
  if(side===1){
    openLeaf(w,g,gate,thickness,true)
    head(w.dress.get('red'),0x995940,g,gate,.028,.247,-.033,.063,15)
  }
  for(const s of sides)pediment(w.dress,g,s*groups,balcony+5.632,1.386)
  for(const [i,h] of holes.entries()){
    // Most belfry lights were filled in during the 1820 conversion.
    const open=side===0?i===1||i===3:side===1?i>1:i===side
    if(!open){
      const p=line(h)
      panel(w.body.get('red'),0x855446,g,p,-.225)
      panel(w.body.get('whitewash'),0xbbb19a,g,p,-thickness+.01)
    }else glass(w,g,h,-.314,2)
    surround(w.dress.get('red'),0xa26352,g,h,.018,[[0,-.066],[0,.03],[.142,.03],[.166,-.05]])
    head(w.dress.stone,0x8e6752,g,h,.038,.16,.026,.057,11)
    w.body.stone.box(carved,g,h.x,h.y-.059,.055,1.155,.145,.22)
  }
  course(w.body.stone,carved,g,-r-.132,r+.132,watch,[[-.216,0],[-.18,.103],[-.145,.114],[-.036,.136],[0,.127],[.046,0]])
}

// The watch moved inside in the 1820s. Keep both openings in each
// wall clear right down to the iron rail, with a continuous view out.
function observatory(w:Tower,{g,r}:Face,side:number,depth:number){
  const mid=side%2?2.347:2.165
  const holes=sides.map(s=>({x:s*mid,r:1.101,y:watch+.124,spring:watch+4.035}))
  screen(w,g,-r,r,watch,loft,depth,holes)
  for(const h of holes){
    const l=h.x-h.r,k=h.x+h.r
    pediment(w.dress,g,h.x,watch+5.379,1.519)
    head(w.dress.get('red'),0x9c5e4d,g,h,.002,.249,-.015,.084,23)
    for(const u of [l,k]){
      const s=u<h.x?-1:1
      raised(w.dress.stone,carved,g,u+s*.136,h.spring,-.081,.315,.162,.26,.039)
      w.dress.stone.box(sill,g,u+s*.148,h.spring-.103,.026,.243,.07,.159)
    }
    raised(w.body.stone,carved,g,h.x,h.spring+h.r+.124,.019,.214,.39,.148,.019)
    w.body.stone.box(carved,g,h.x,watch+.071,.013-depth*.5,h.r*2.08,.181,depth+.381)
    railing(w.body.iron,g,l,k,watch+.127,-.093,1.045,9,true)
  }
}

function parapet(w:Tower,{g,r}:Face,side:number,depth:number){
  const holes=pairs.map(([s,t])=>({x:s*(side%2?2.5:2.173)+t*.558,r:.365,y:loft+1.234,spring:loft+2.505}))
  screen(w,g,-r,r,loft,roof,depth,holes,0xac6a55)
  for(const h of holes){
    glass(w,g,h,-.191,2)
    head(w.dress.get('red'),0x934e39,g,h,.014,.188,-.033,.079,11)
    w.body.stone.box(sill,g,h.x,h.y-.073,.02,h.r*2.277,.13,.24)
  }
  corbels(w,g,r-.029,roof-.327,.435,side%2?13:11)
  const b=w.body.stone
  course(b,sill,g,-r-.462,r+.462,roof,[[-.508,0],[-.493,.396],[-.417,.431],[-.332,.482],[-.279,.477],[-.252,.541],[-.172,.54],[-.105,.412],[-.069,.385],[0,0]])
  const k=r+.387,n=side%2?7:6,pitch=(k*2-1.036)/n
  w.body.get('red').box(fired,g,0,roof+.413,.03,k*2,.835,.714)
  b.box(sill,g,0,roof+.825,.043,k*2+.079,.101,.807)
  for(let i=0;i<=n;i++){
    const x=-k+.518+pitch*i
    w.body.get('red').box(fired,g,x,roof+(crest-roof+.873)*.5,.034,1.037,crest-roof-.866,.73)
    b.box(carved,g,x,crest+.006,.04,1.097,.098,.781)
  }
}

export function upper(w:Tower){
  roofs(w)
  for(const [side,f] of faces.entries()){
    const depth=side%2?clockDepth-inner:clockWidth-inset
    ledge(w,f,side)
    clockRoom(w,f,side,depth)
    observatory(w,f,side,depth)
    parapet(w,f,side,.969)
  }
  clocks(w,faces.map(f=>f.g),watch-1.213)
}
