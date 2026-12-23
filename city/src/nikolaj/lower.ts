import {type Frame} from '../geometry'
import {course,raised} from '../moulding'
import {type Opening,type Tower,carved,fired,head,pediment,screen,sides,sill,surround} from './masonry'
import {axis,balcony,deck,end,gate,half,inner,inset,ledge,outer,terraceDoor} from './site'
import {openLeaf} from './galleries'
import {hallDoor,tiers} from './stair'
import {glass} from './windows'

function portal(w:Tower,g:Frame,gate:Opening){
  const b=w.body.stone
  const h=gate.spring+gate.r
  const d=w.dress
  const p=w.close
  surround(b,0x854d38,g,gate,0,[[0,-.249],[0,-.097],[.072,-.063],[.072,.011],[.121,.051],[.313,.051],[.362,-.031]])
  head(w.dress.get('red'),0x8a523e,g,gate,.036,.311,.024,.083,23)
  for(const s of sides){
    const u=s*(gate.r+.242)
    w.body.get('red').box(0xa15f49,g,u,1.281,.073,.399,2.638,.218)
    raised(d.stone,sill,g,u,.288,.042,.442,.59,.22,.025)
    course(b,carved,g,u-.263,u+.263,gate.spring,[[-.215,.074],[-.186,.16],[-.149,.201],[-.049,.229],[-.036,.268],[.037,.278],[.071,.024]])
    raised(b,carved,g,u,h+.912,.031,.544,.473,.221,.055)
    raised(p.stone,sill,g,u,h+.928,.247,.406,.316,.061,.039)
    raised(d.stone,sill,g,u,h+.688,0,.272,.261,.243,.054)
    b.post(carved,g.point(u,.155),h+1.153,h+1.338,.121,.023,6)
  }
  course(b,carved,g,-1.944,1.944,h,[ [.191,0],[.191,.148],[.252,.224],[.279,.236],[.354,.259],[.369,.344],[.468,.364],[.523,0] ])
  const niche={x:0,r:.508,spring:h+1.691,y:h+.484}
  surround(b,0x9b8164,g,niche,.031,[[0,-.035],[0,.087],[.041,.121],[.085,.15],[.227,.129],[.238,-.04]])
  pediment(d,g,0,h+2.403,.838,carved,.037)
  b.post(carved,g.point(0,.122),h+2.799,h+3.452,.113,.029,4)
}

function southAndNorth(w:Tower,g:Frame,s:number){
  const lower:Opening[]=s===1?sides.map(i=>({x:i*2.613,r:.883,y:5.823,spring:10.225})):
    [{x:2.205,r:.211,y:5.145,spring:6.533}]
  screen(w,g,-end,end,-.124,ledge,half-inner,lower)
  for(const h of lower){
    glass(w,g,h,-.33,s===1?4:1)
    head(w.dress.get('red'),0x904933,g,h,.038,.187,-.055,.126,15)
    if(s===1)pediment(w.dress,g,h.x,h.spring+1.16,1.228)
  }
}

function lowerWall(w:Tower,g:Frame,west:boolean){
  const h:Opening={x:0,r:gate,y:west?.035:.383,spring:west?2.526:3.119}
  const windows:Opening[]=west?sides.map(s=>({x:s*.781,r:.562,y:8.51,spring:12.296})):[{x:0,r:hallDoor,y:tiers[2],spring:tiers[2]+1.931}]
  screen(w,g,-half,half,-.097,ledge,west?end-inset:1.084,[h,...windows],west?fired:0xb9795c)
  if(west){
    portal(w,g,h)
    pediment(w.dress,g,0,13.176,2.011)
    for(const light of windows)glass(w,g,light,-.362,2)
  }else{
    const above=windows[0]
    surround(w.room.wood,0x765030,g,above,0,[[0,-.12],[0,.06],[.125,.06],[.18,.022],[.18,-.086]])
    surround(w.dress.stone,carved,g,h,0,[[0,-.138],[0,.061],[.077,.123],[.244,.123],[.289,.056],[.296,-.049]])
    head(w.dress.stone,sill,g,h,.05,.255,.012,.139)
    pediment(w.dress,g,0,4.76,1.486)
    for(const s of sides){
      raised(w.dress.stone,sill,g,s*1.478,2.254,.096,.381,3.509,.28,.047)
    }
  }
}

function middleWall(w:Tower,g:Frame,r:number,i:number){
  const deep=i%2?half-inner:end-inset
  const lights:Opening[]=i%2?sides.map(s=>({x:s*2.608+(i===1&&s<0?.96:0),r:.834,y:18.135,spring:21.019})):
    sides.map(s=>({x:s*terraceDoor.x,r:terraceDoor.r,y:i===0&&s>0?ledge+.002:17.053,spring:20.771}))
  screen(w,g,-r,r,ledge,balcony,deep,lights)
  for(const h of lights){
    if(i===0&&h.x>0){
      openLeaf(w,g,h,deep)
      glass(w,g,{...h,y:h.y+2.212},-.157,2)
    }else glass(w,g,h,-.293,i%2?4:2)
    head(w.dress.get('red'),0x945943,g,h,.011,.197,-.037,.113,15)
    w.body.stone.box(sill,g,h.x,h.y-.059,.018,2*h.r+.251,.126,.269)
    if(i%2)pediment(w.dress,g,h.x,22.191,1.251)
  }
  if(!(i%2))pediment(w.dress,g,0,21.704,2.402)
}

export function lower(w:Tower){
  for(const [i,{g,r}] of outer(0,0,end,half).entries()){
    if(i%2)southAndNorth(w,g,i===1?-1:1)
    else lowerWall(w,g,i===2)
    if(i!==0){
      const spans=i===2?[[-r,-gate],[gate,r]]:[[-r,r]]
      for(const [l,k] of spans){
        course(w.body.stone,sill,g,l,k,0,[[-.104,.106],[.46,.106],[.591,.044],[.691,.043],[.705,0]])
      }
    }
    middleWall(w,g,r,i)
    course(w.body.stone,carved,g,-r-.156,r+.156,ledge,[[-.259,0],[-.159,.052],[-.137,.144],[-.03,.164],[.026,.156],[.064,0]])
  }
  const b=w.body.stone
  b.quad(0x958779,axis.pos(-end,.052,-inner),axis.pos(-end,.052,inner),axis.pos(end,deck,inner),axis.pos(end,deck,-inner))
}
