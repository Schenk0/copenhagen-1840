import {theatregoers} from './visitors'
import {tympanumFigures} from './figures'
import {mezzanine,stateRoom} from '../../windows'
import type * as T from 'three'
import {doorLeaf,iron,pierce} from '../../holmen/stonework'
import {Work,sash,sides} from '../../mason'
import {dress} from '../../models'
import {course,raised,rod} from '../../moulding'
import {ionicColumn,pediment} from '../../order'
import type {YardWork} from '../../wing'
import {barrier} from '../../world'
import {marble,posters} from './bill'
import {theatre as f} from './plan'
import {porticoes} from './portals'
import {playhouse,lime,ochre,stone} from './stage'

function entrance(work:YardWork){
  const {body,trim}=work
  const door={x:0,y:.322,w:1.946,h:3.817}
  const windows=sides.flatMap(s=>[[2.372,1.321],[4.771,2.482],[8.892,.861]].map(([y,h])=>({x:s*3.893,y,h,w:1.567})))
  pierce(body.get('render'),f,-5.914,5.914,-.071,12.104,[door,...windows],ochre)
  for(const [i,{x,y,w,h}] of windows.entries()){
    sash(body,trim,f,{x,y,width:w,h,id:6121+i,frame:0x9d8b63,trim:stone,small:true,room:y<4?mezzanine:stateRoom})
  }
  doorLeaf(work,f,door,.276,0x6a4830)
  for(let i=0;i<2;i++){
    const y=door.y-.16*i
    body.stone.box(0x97856e,f,0,y*.5,.087+.313*i,2.718+.17*i,y,.397)
    trim.stone.box(0xc0ad8e,f,0,y-.029,.308+.313*i,2.723+.17*i,.058,.053)
  }
  for(const s of sides){
    raised(body.stone,lime,f,1.086*s,2.326,.009,.222,4.031,.134,.029)
    trim.stone.box(0xb59167,f,1.214*s,2.341,.14,.036,4.108,.061)
    for(const x of [1.209,1.088])trim.stone.box(lime,f,s*x,2.291,.164,.053,4.029,.065)
    body.stone.box(stone,f,s*3.642,.186,.033,4.544,.43,.144)
  }
  body.stone.box(lime,f,0,4.308,.061,2.473,.342,.254)
  body.stone.box(stone,f,0,4.729,.052,2.431,.589,.21)
  course(body.stone,lime,f,-1.554,1.554,5.041,[
    [-.116,-.036],[-.103,.21],[-.037,.256],[.053,.279],[.066,.457],[.131,.53],[.219,.548],[.241,.619],[.293,.621],[.334,.573],[.372,.574],[.373,-.046]
  ])
  dress(f)('latch',.132,1.449,-.131)
  for(const s of sides){
    const x=s*2.957
    trim.iron.box(iron,f,x,3.985,.081,.099,.612,.151)
    const p=f.pos
    rod(trim.iron,iron,p(x,4.182,.096),p(x,4.182,.818),.031)
    rod(trim.iron,iron,p(x,4.182,.799),p(x,3.748,.799),.022)
    rod(trim.iron,iron,p(x,3.774,.099),p(x,4.179,.559),.021)
    dress(f)('lantern',x,3.172,.801,0,1.281)
  }
  marble(work)
  posters(work)
}

function entablature({body,trim}:YardWork){
  body.stone.box(ochre,f,0,11.081,.319,11.921,2.041,.832)
  course(body.stone,lime,f,-6.094,6.094,10.06,[
    [0,.064],[0,.691],[.134,.704],[.149,.722],[.227,.727],[.233,.767],
    [.354,.767],[.368,.803],[.471,.803],[.491,.843],[.534,.847],[.541,.725]
  ])
  course(body.stone,lime,f,-6.441,6.441,11.612,[
    [-.119,.392],[-.102,.763],[-.025,.809],[.053,.854],[.115,.892],
    [.178,.917],[.203,1.061],[.282,1.085],[.316,1.162],[.401,1.168],[.441,1.231],[.504,1.234],[.516,.066]
  ])
  for(let i=-21;i<=21;i++){
    trim.stone.box(stone,f,i*.292,11.777,.988,.138,.136,.221)
  }
  pediment(body,f,0,12.071,.985,6.398,2.717,lime)
  // Carry both slopes and the tympanum back to the terrace.
  for(const s of sides){
    const a=6.391*s,p=f.pos
    body.stone.quad(0x948370,p(a,12.068,1.03),p(0,14.794,1.03),p(0,14.794,-1.417),p(a,12.068,-1.417))
    body.stone.tri(stone,p(a,12.068,-1.417),p(0,14.794,-1.417),p(0,12.068,-1.417))
    for(let i=0;i<22;i++){
      const t=(i+.28)/22
      trim.stone.box(0xcdba93,f,a*t,14.538-2.633*t,1.031,.139,.138,.167)
    }
  }
  for(const x of [-5.47,-1.919,1.919,5.47])ionicColumn(body,trim,f,x,.073,0,10.107,lime,1.316)
  course(body.stone,stone,f,-5.807,5.807,7.971,[[-.277,-.021],[-.271,.087],[-.228,.117],[-.17,.064],[.021,.067],[.052,.124],[.09,.127],[.096,-.011]])
  for(let i=-16;i<=16;i++)raised(trim.stone,lime,f,.33*i,7.908,.059,.118,.123,.064,.03)
  raised(trim.stone,stone,f,0,9.276,0,1.638,.932,.087,.043)
  for(const s of sides){
    const path=[[1.249,.866],[1.482,2.808],[2.217,4.674],[3.772,6.151],[5.503,7.151]].map(([x,n])=>f.point(s*x,n))
    for(const [i,p] of path.entries()){
      body.stone.post(0x92816d,p,0,.722,.111,.088,8)
      trim.iron.post(iron,p,.705,.79,.089,.092,8)
      trim.iron.post(iron,p,.79,.871,.081,.024,8)
      if(!i)continue
      const a=path[i-1]
      const at=(t:number):[number,number,number]=>[a[0]+(p[0]-a[0])*t,.734-.264*Math.sin(Math.PI*t),a[1]+(p[1]-a[1])*t]
      for(let j=0;j<16;j++)rod(trim.iron,iron,at(j/16),at((j+1)/16),.017,5)
    }
    for(let j=1;j<path.length;j++)barrier([path[j-1],path[j]],'rail')
  }
}

export function buildTheatre(parent:T.Group){
  const work={body:new Work(),trim:new Work()}
  playhouse(work)
  porticoes(work)
  entrance(work)
  entablature(work)
  tympanumFigures(work.body.group)
  theatregoers()
  const at=f.point(0,-18.244)
  work.body.finish(parent,'Det Kongelige Theater',at,558)
  work.trim.finish(parent,'Tilkjørsler og opslag',at,172)
}
