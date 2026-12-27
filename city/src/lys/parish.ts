import type {Group} from 'three'
import {along,dist,type Frame} from '../geometry'
import {Work,sash,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {broad,court,east,face,far,gate,near,west,yard} from './plan'
import {passage} from './portal'

const eave=10.724,clay=0x9d5033,brick=0xcab287,light=0xd9c699
const green=0x374b40,oak=0x493a2d,iron=0x423e34,stone=0xb3a38b
const upper=[[4.912,1.971],[8.216,1.442]]

function cellar({body,trim}:YardWork,f:Frame,o:Hole,id:number){
  const {x,w,h,y}=o,p=f.pos,b=w*.5
  recess(body.stone,f,o,0x897d6b,.166)
  glass(body.panes,0x4c4940,id,p(x-b,y,-.149),p(x-b,y+h,-.149),p(x+b,y+h,-.149),p(x+b,y,-.149),mezzanine)
  for(let i=1;i<6;i++)rod(trim.iron,iron,p(x+w*(i/6-.5),y,-.017),p(x+w*(i/6-.5),y+h,-.017),.013,5)
  body.stone.box(0x9d8c76,f,x,y+h+.044,.013,w+.169,.078,.147)
}

// The brick pilasters stand forward for all three storeys. Small
// returns near the head and foot give a stepped ear to each panel.
function ears({body,trim}:YardWork,f:Frame,w:number){
  const stone=body.get('straw')
  for(let i=0;i<6;i++){
    const u=i*w/5
    const l=Math.max(0,u-.254),r=Math.min(w,u+.254)
    stone.box(light,f,(l+r)*.5,5.527,.043,r-l,9.824,.129)
    for(const s of sides){
      const x=u+.384*s
      if(x<0||x>w)continue
      for(const y of [.889,10.031]){
        stone.box(light,f,x,y,.048,.314,.407,.132)
        trim.get('straw').box(brick,f,x+s*.101,y,.052,.147,.242,.112)
      }
    }
    body.stone.box(0xab997f,f,(l+r)*.5,.447,.072,r-l+.034,.451,.119)
  }
  for(const [x,w] of [[.244,.466],[(gate.x+gate.w*.5+broad)*.5,broad-gate.x-gate.w*.5]]){
    stone.box(light,f,x,.802,.023,w,.211,.119)
  }
}

function elevation(work:YardWork,f:Frame,w:number,x:number,street:boolean){
  const {body,trim}=work
  const windows:Hole[]=[],barred:Hole[]=[]
  const head=gate.head+(street?gate.rise:0)
  const portal={x,w:gate.w,y:-.094,h:head+.094}
  for(let i=0;i<5;i++){
    const u=w*(i+.5)/5
    if(Math.abs(x-u)>gate.w*.5){
      windows.push({x:u,w:1.425,y:1.384,h:2.036})
      barred.push({x:u,w:1.031,y:.127,h:.382})
    }
    for(const [y,h] of upper)windows.push({x:u,y,h,w:1.422})
  }
  const id=street?2920:2940
  pierced(body.stone,f,w,0x9d907c,.683,[...barred,portal])
  pierced(body.get(street?'straw':'render'),f,w,street?brick:0xcebc90,eave,[...windows,portal],.683)
  for(const [l,r] of [[0,x-gate.w*.5],[x+gate.w*.5,w]]){
    course(body.stone,stone,f,l,r,.636,[[-.072,0],[-.072,.125],[-.042,.157],[.01,.165],[.036,.123],[.058,-.014]])
  }
  for(const [i,o] of barred.entries())cellar(work,f,o,id+15+i)
  for(const [i,o] of windows.entries()){
    sash(body,trim,f,{...o,width:o.w,id:id+i,frame:green,small:true,room:(i+2)%5})
    if(!street)continue
    for(const s of sides){
      body.stone.box(0xdacdb1,f,o.x+s*(o.w*.5+.068),o.y+o.h*.5,.014,.137,o.h+.171,.121)
      trim.stone.box(0xb7a990,f,o.x+s*(o.w*.5+.122),o.y+o.h*.5,.069,.028,o.h+.126,.047)
    }
    body.stone.box(0xe4d6b9,f,o.x,o.y+o.h+.067,.017,o.w+.276,.146,.123)
    trim.stone.box(stone,f,o.x,o.y-.119,.014,o.w+.361,.062,.214)
    trim.get('straw').box(0xbca276,f,o.x,o.y+o.h+.232,.001,o.w+.14,.191,.018)
  }
  if(street)ears(work,f,w)
  // The wooden cornice predates the rebuilding of the corner in 1859.
  course(body.wood,0x796148,f,0,w,eave,[[-.338,-.014],[-.335,.139],[-.317,.172],[-.236,.176],
    [-.193,.218],[-.158,.315],[-.062,.364],[.023,.375],[.023,-.038]])
  course(trim.wood,0xa18b69,f,0,w,eave,[[-.291,.159],[-.288,.216],[-.237,.221],[-.219,.177]])
  const u=street?w-.18:.165
  rod(body.iron,0x716757,f.pos(u,.267,.209),f.pos(u,eave-.152,.209),.058,8)
  rod(trim.iron,0x716757,f.pos(u,.277,.209),f.pos(u,.089,.415),.062,8)
  for(let h=.572;h<eave-.386;h+=1.686)trim.iron.box(iron,f,u,h,.141,.161,.043,.257)
}

// A baking business occupied the former school after 1783. Keep the
// redundant hoisting beam, but leave the loading doors shut.
function loft({body,trim}:YardWork,f:Frame,x:number,hoist:boolean){
  const h=hoist?3.619:2.044,half=hoist?1.667:1.368,top=eave+h,peak=top+(hoist?1.362:1.207)
  const p=f.pos,colour=hoist?light:0xd9c394
  const n=.227,depth=hoist?5.671:4.08
  wall(body.get(hoist?'straw':'render'),colour,f,x-half,x+half,eave-.168,top,n)
  body.get('straw').tri(colour,p(x-half,top,n),p(x,peak,n),p(x+half,top,n))
  for(const s of sides){
    const u=x+s*half
    body.stone.quad(colour,p(u,eave-.012,n),p(u,top,n),p(u,top,-depth),p(u,eave-.012,-depth))
    const edge=u+s*.146
    body.roof.quad(clay,p(edge,top-.026,.482),p(x,peak+.116,.482),
      p(x,peak+.116,-depth),p(edge,top-.026,-depth),1.041,depth*.476)
    beam(body.wood,oak,p(edge,top-.064,.419),p(x,peak+.049,.419),.139,.152)
    beam(trim.wood,0xbca47c,p(edge,top-.128,.454),p(x,peak-.015,.454),.062,.068)
    body.get('straw').box(colour,f,u-.111*s,eave+h*.5,.191,.271,h+.097,.189)
  }
  rod(body.wood,clay,p(x,peak+.111,.501),p(x,peak+.111,-depth),.101)
  for(const y of hoist?[eave+.102,eave+1.893]:[eave+.129]){
    const h=hoist?1.587:1.816
    body.wood.box(0x292a22,f,x,y+h*.5,.254,1.553,h,.068)
    body.stone.box(stone,f,x,y-.047,.216,1.828,.088,.427)
    for(const s of sides){
      raised(body.wood,green,f,x+s*.377,y+h*.5,.273,.742,h-.044,.071,.019)
      trim.wood.box(0x4d6353,f,x+s*.673,y+h*.5,.341,.109,h-.049,.047)
      for(const a of [.247,h-.252])trim.iron.box(iron,f,x+s*.524,y+a,.371,.584,.061,.043)
    }
  }
  if(!hoist)return
  body.wood.box(oak,f,x,top+.128,.823,.209,.204,1.921)
  rod(trim.iron,iron,p(x,top+.216,1.684),p(x,top+.968,.154),.021,6)
  for(const s of sides)trim.iron.box(iron,f,x+.085*s,top-.113,1.603,.028,.341,.132)
  rod(trim.wood,oak,p(x-.085,top-.217,1.603),p(x+.085,top-.217,1.603),.112,12)
}

export function parish(parent:Group){
  const work={body:new Work(),trim:new Work()}
  const {body,trim}=work
  const back=along(far,near),w=dist(far,near)
  elevation(work,face,broad,gate.x,true)
  elevation(work,back,w,dist(far,yard(gate.x)),false)
  for(const [a,b] of [[west,far],[near,east]]){
    const f=along(a,b),w=dist(a,b)
    wall(body.stone,0x96836c,f,0,w,-.094,.723)
    wall(body.get('straw'),brick,f,0,w,.723,eave)
    for(const x of [.28,w-.28])body.get('straw').box(light,f,x,eave*.5,.026,.467,eave,.113)
    for(const x of [1.971,w*.5,w-1.971])for(const y of [3.934,7.434,10.031]){
      rod(trim.iron,iron,f.pos(x,y-.25,.033),f.pos(x,y+.246,.033),.022,6)
      trim.iron.box(iron,f,x,y,.053,.131,.112,.075)
    }
  }
  const flue=pitched(body,[east,west,far,near],eave,5.363,clay,.311)
  for(const q of [.136,.846])flue(q,0xc29969,.793)
  loft(work,face,broad*.5,true)
  loft(work,back,w*.5,false)
  passage(work)
  body.finish(parent,'Vor Frelsers Arbeidshuus',court,264)
  trim.finish(parent,'Stiftelsen af 1760',court,69)
}
