import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {Chapel,pier} from '../latin/craft'
import {plankDoor,sash,shifted,sides} from '../mason'
import {course,rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {rect} from '../frelsers/site'
import {overheadGate} from '../world'
import {depth,doors,half,playhouse as f,stage,threshold} from './site'

const {sin,PI}=Math
const flax=0xceb68e,oak=0x7d5938,sill=0x574032,moss=0x5b6254,cream=0xeedcba,
  crimson=0x7e3029,bronze=0xb28248,gold=0xe5b16a
const post=10.382,ridge=13.437,wing=10.194,ledge=3.878

// The joins in the long horizontal boarding step over a stone plinth.
function boards(w:Chapel,g:Frame,l:number,r:number,b:number,t:number,shade=false){
  if(r<=l||t<=b)return
  const pine=w.body.wood,n=Math.ceil((t-b)/.243)
  if(b===0)pier(w.body.stone,0x94816c,g,l,r,-.024,.384,-.128,.311)
  const y=Math.max(b,.369)
  pier(pine,shade?0x75604a:0x93724f,g,l,r,y,t,-.152,.218)
  for(let i=0;i<n;i++){
    const step=(t-y)/n
    const c=shade?i%3?0x8b755c:0x827257:i%3===0?0xb39571:i%2?0xa78a69:0xa98b69
    pine.box(c,g,(l+r)*.5,y+step*(i+.5),-.014,r-l,step-.008,.089)
  }
}

function window(w:Chapel,g:Frame,x:number,b:number,t:number,width:number){
  const p=g.pos,h=t-b,l=x-width*.5,r=x+width*.5
  for(const a of [w.body.get('crownGlass'),w.windows])
    a.quad(a===w.windows?0xffffff:0xc9d1c9,p(l,b,-.104),p(l,t,-.104),p(r,t,-.104),p(r,b,-.104),4,6)
  for(let i=0;i<=4;i++)w.trim.wood.box(flax,g,l+i*width/4,(t+b)*.5,-.102,i%2?.023:.069,h,.097)
  for(let j=0;j<=6;j++)w.trim.wood.box(flax,g,x,b+j*h/6,-.094,width,j===4||!j||j===6?.084:.026,.092)
  for(const u of [l,r])w.body.wood.box(cream,g,u,(b+t)*.5,-.051,.109,h+.196,.452)
  for(const y of [b,t])w.body.wood.box(flax,g,x,y,-.031,width+.249,.126,.393)
  course(w.trim.wood,cream,g,l-.189,r+.189,t,[[0,-.076],[0,.119],[.089,.147],[.149,.264],[.192,.264],[.192,-.09]])
}

function entry(w:Chapel,x:number){
  const p=f.pos
  const top=3.321
  w.skylight.quad(0xffffff,p(x-1.11,threshold,0),p(x-1.11,top,0),p(x+1.11,top,0),p(x+1.11,threshold,0))
  for(const s of sides){
    const u=x+s*1.082
    w.body.wood.box(sill,f,u,1.743,-.811,.102,3.012,1.163)
    for(let i=0;i<3;i++){
      const y=.745+.971*i
      w.body.wood.box(moss,f,u,y,-.811,.123,.847,.992)
      for(const d of sides){
        w.trim.wood.box(0x71705a,f,u,y+d*.414,-.811,.156,.051,1.017)
        w.trim.wood.box(0x71705a,f,u,y,-.811+d*.478,.156,.82,.057)
      }
    }
    w.body.wood.box(oak,f,u,2.1,-.078,.124,3.935,.384)
    rod(w.trim.wood,flax,p(x+s*1.068,top,-.072),p(x-s*1.068,4.093,-.072),.032)
  }
  for(const y of [top,4.097])w.body.wood.box(sill,f,x,y,-.079,2.21,.117,.391)
  for(const a of [w.windows,w.body.get('crownGlass')])
    a.quad(a===w.windows?0xffffff:0xcac9a7,p(x-1.1,top,-.118),p(x-1.1,4.14,-.118),
      p(x+1.1,4.14,-.118),p(x+1.1,top,-.118),3,1)
  overheadGate(rect(f,x-1.184,x+1.184,-1.47,.714),top-.051)
}

function portals(w:Chapel){
  let l=-half
  for(const x of doors){
    boards(w,f,l,x-1.11,0,4.18)
    boards(w,f,l,x-1.11,5.641,post)
    boards(w,f,x-1.11,x-.694,5.641,post)
    boards(w,f,x-.694,x+.694,5.641,6.311)
    window(w,f,x,6.311,8.398,1.388)
    boards(w,f,x-.694,x+.694,8.398,post)
    boards(w,f,x+.694,x+1.11,5.641,post)
    l=x+1.11
    entry(w,x)
  }
  boards(w,f,l,half,0,4.18)
  boards(w,f,l,half,5.641,post)
  boards(w,f,-half,half,4.18,5.641)
  for(const x of [-4.695,-1.565,1.565,4.695]){
    turnings(w.body.wood,flax,f,x,.377,[
      [.166,.253],[.351,.253],[.391,.217],[.448,.217],[.485,.167],
      [3.683,.148],[3.714,.191],[3.752,.16],[3.969,.226],[4.011,.231]
    ],12)
    w.body.wood.box(cream,f,x,4.036,.377,.569,.136,.584)
    for(const s of sides)w.trim.wood.post(gold,f.point(x+s*.146,.468),3.798,3.971,.045,.086)
  }
  w.body.stone.box(0xb7a58d,f,0,.094,.582,10.431,.154,1.306)
  w.body.stone.box(0x978977,f,0,.041,1.318,10.722,.084,.368)
  w.body.wood.box(0x4c4940,f,0,5.02,.151,9.743,1.661,.394)
  for(const y of [4.154,5.902]){
    course(w.body.wood,flax,f,-5.08,5.08,y,[[-.128,.024],[-.128,.512],[-.056,.514],[.051,.697],[.112,.731],[.112,.016]])
  }
  for(const s of sides){
    w.body.wood.box(cream,f,s*6.992,5.433,.061,.163,10.236,.107)
    const v=paneFace(s)
    boards(w,v,0,wing-half,0,7.091,true)
    plankDoor(w.trim,v,1.491,1.148,.211,2.558,moss)
    sash(w.body,w.trim,shifted(v,0,.214),{x:1.482,y:4.988,h:1.798,width:1.086,id:1134,frame:flax})
  }
}

function paneFace(s:number){
  return shifted(f,s===1?half:-wing,-.771)
}

function shell(w:Chapel){
  const p=f.pos
  for(const s of sides){
    const g=s>0?along(f.point(half,0),f.point(half,-depth)):along(f.point(-half,-depth),f.point(-half,0))
    let l=0
    const step=depth/7
    for(let j=0;j<7;j++){
      const x=step*(j+.5)
      boards(w,g,l,x-.911,0,post,true)
      boards(w,g,x-.911,x+.911,0,5.871,true)
      window(w,g,x,5.871,8.801,1.822)
      boards(w,g,x-.911,x+.911,8.801,post,true)
      l=x+.911
      w.body.wood.box(oak,g,x-step*.5,5.041,-.367,.224,10.134,.256)
    }
    boards(w,g,l,depth,0,post,true)
    // The shallow wings stop behind the lobby. Clerestory light reaches
    // both sides of the house between the timber trusses.
    const a=along(f.point(s*wing,-.771),f.point(s*wing,-7.84))
    boards(w,a,0,7.084,0,7.024,true)
    w.body.wood.box(oak,f,s*8.679,3.516,-7.821,3.076,7.037,.214)
    for(const n of [-7.947,-.746])w.body.wood.tri(oak,p(s*7.179,7.019,n),p(s*7.179,8.61,n),p(s*10.227,7.019,n))
    w.body.roof.quad(0x76402c,p(7.13*s,8.633,-.59),p(7.13*s,8.633,-8.112),p(s*10.493,7.115,-8.112),p(s*10.493,7.115,-.59),3,2)
    w.body.roof.quad(0x725046,p(0,ridge,-depth-.47),p(0,ridge,.534),p(7.811*s,10.168,.534),p(7.811*s,10.168,-depth-.47),9,3)
    w.body.wood.box(sill,f,s*7.649,10.12,-depth*.5,.221,.173,depth+1.012)
    for(let i=0;i<8;i++){
      const n=-depth*i/7
      beam(w.body.wood,oak,p(0,13.314,n),p(7.751*s,10.011,n),.158,.183,0)
      beam(w.body.wood,sill,p(4.559*s,9.871,n),p(1.465*s,12.493,n),.118,.117,0)
      if(s>0)w.body.wood.box(sill,f,0,9.842,n,14.627,.242,.193)
    }
  }
  for(const n of [0,-depth]){
    w.body.wood.tri(n===0?0xaf8f68:oak,p(-half,post,n),p(0,ridge,n),p(half,post,n))
    for(const s of sides)beam(w.trim.wood,flax,p(0,ridge+.019,n+.137),p(s*7.737,10.146,n+.137),.153,.203)
  }
  sash(w.body,w.trim,shifted(f,0,.184),{x:0,y:10.573,h:1.321,width:1.083,id:14365,frame:flax})
  const back=along(f.point(half,-depth),f.point(-half,-depth))
  boards(w,back,0,half*2,0,post,true)
  plankDoor(w.trim,back,half,2.57,.196,3.498,sill)
  w.body.get('floorboards').box(0xc3a17b,f,0,threshold-.077,-depth*.5,2*half,.154,depth)
  overheadGate(rect(f,-half,half,-depth,0),9.687)
}

function benches(w:Chapel){
  const p=f.pos
  for(const s of sides){
    const x=3.061*s
    for(let j=0;j<10;j++){
      const n=-5.186-j*1.114
      const high=.619
      for(const u of [x-1.78,x,x+1.78]){
        for(const z of [-.134,.134])w.trim.wood.box(oak,f,u,.389,n+z,.102,.456,.082)
        w.trim.wood.box(sill,f,u,.377,n,.086,.078,.297)
      }
      w.body.wood.box(j%2?0x996c49:0x895935,f,x,high,n,4.112,.081,.423)
    }
    const u=s*5.739
    for(let i=0;i<5;i++){
      const n=-2.61-i*3.707
      w.body.wood.box(oak,f,u,2.016,n,.179,3.818,.181)
      beam(w.body.wood,oak,p(u,3.173,n+.028),p(u-s*.281,3.821,n+.767),.108,.104)
      for(const y of [.347,3.568])w.trim.wood.box(flax,f,u,y,n,.246,.151,.239)
    }
    w.body.wood.box(oak,f,6.17*s,ledge,-9.987,1.746,.253,15.77)
    w.body.wood.box(crimson,f,5.36*s,ledge+.519,-9.987,.133,1.013,15.77)
    for(const y of [3.919,4.806]){
      w.body.wood.box(bronze,f,5.34*s,y,-9.987,.216,.103,15.77)
    }
    for(let j=0;j<38;j++)w.trim.wood.box(gold,f,5.277*s,ledge+.507,-2.253-j*.417,.047,.641,.034)
    overheadGate(rect(f,s*5.247,s*half,-17.937,-2),3.738)
    turnings(w.body.wood,flax,f,s*4.716,-stage+.155,[
      [.177,.404],[1.113,.404],[1.118,.361],[1.263,.391],[1.371,.277],
      [6.821,.24],[6.947,.307],[7.142,.374],[7.293,.407]
    ],16)
    w.body.wood.box(crimson,f,5.908*s,4.167,-stage-.317,2.37,8.046,.428)
    for(let j=0;j<4;j++){
      const y=1.647+j*1.551
      for(const z of sides)w.trim.wood.box(gold,f,5.96*s,y+z*.592,-stage-.089,1.439,.064,.067)
    }
  }
  w.body.get('floorboards').box(0xac8053,f,0,.601,-21.723,14.177,1.042,8.476)
  w.body.wood.box(0x6a3726,f,0,.61,-stage+.053,9.763,1.026,.111)
  w.body.wood.box(gold,f,0,1.015,-stage+.105,9.62,.092,.153)
  w.body.wood.box(crimson,f,0,8.309,-stage,14.125,2.197,.316)
  for(const y of [7.322,7.457,8.993])w.body.wood.box(gold,f,0,y,-stage+.206,10.675,.113,.139)
  for(let i=0;i<14;i++){
    const x=(i-6.5)*.599
    w.trim.iron.box(bronze,f,x,1.216,-stage-.181,.371,.167,.237)
    w.trim.iron.post(gold,f.point(x,-stage-.189),1.284,1.34,.04)
  }
  for(let j=0;j<51;j++){
    const t=j/50,x=(t-.5)*8.295
    w.trim.wood.box(gold,f,x,8.054+.536*sin(PI*t),-stage+.198,.047,.077,.139)
  }
}

// Keep fixed apertures, rafters and furniture in the light bake. The painted
// scenery, posters and moving fabric are built only in the playable scene.
export function buildTheatre(parent:Group){
  const w=new Chapel()
  portals(w)
  shell(w)
  benches(w)
  w.sources()
  const at=f.point(0,-12.5)
  w.body.finish(parent,'Vesterbroes Nye Theater',at,512)
  w.trim.finish(parent,'Pettolettis Theater · Vinduer og Bænke',at,142)
}
