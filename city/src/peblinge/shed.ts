import type {Group} from 'three'
import {turn} from '../faelled/site'
import {random,type Frame} from '../geometry'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {cottage} from './cottage'
import {back,deck,entry,leaves,shed} from './site'

const tar=0x403229,oak=0x7f5a3d,iron=0x38332f,ash=0xb69b77
const pine=[0x67503f,0x775944,0x705543,0x7b6651,0x614d42]
const wash=[0xc0ad8e,0xcbbb9d,0xc6b696,0xc8b598,0xbda787]
const high=2.664,ridge=4.306

function boards({body,trim}:YardWork,f:Frame,left:number,right:number,bottom=0,top=high){
  const count=Math.ceil((right-left)/.199),step=(right-left)/count
  for(let i=0;i<count;i++){
    const x=left+(i+.5)*step,c=pine[i%pine.length]
    body.wood.box(c,f,x,(top+bottom)/2,-.057,step-.005,top-bottom,.093)
    // The keepers have washed the inside boards down to the kick rail.
    const b=Math.max(.351,bottom),a=x-step/2+.004,d=x+step/2-.004,p=f.pos
    if(top>b)body.wood.quad(wash[i%wash.length],p(d,b,-.113),p(d,top,-.113),p(a,top,-.113),p(a,b,-.113))
    if(i>0)trim.wood.box(0x735540,f,x-step/2,(top+bottom)/2,.003,.035,top-bottom,.033)
  }
}

function end(work:YardWork,s:number){
  const {body,trim}=work
  const f=turn(shed,2.994*s,-1.9,-s*Math.PI/2)
  // Narrow unglazed lights leave a clear view out over the water.
  boards(work,f,-1.9,1.9,0,1.324)
  boards(work,f,-1.9,1.9,2.037,high)
  boards(work,f,-1.9,-.802,1.324,2.037)
  boards(work,f,.802,1.9,1.324,2.037)
  for(const z of [-1,0,1])body.wood.box(tar,f,z*.797,1.686,-.053,.091,.803,.184)
  for(const y of [1.32,2.08])body.wood.box(ash,f,0,y,.003,1.886,.086,.211)
  for(const v of [-1,1]){
    for(const a of [-1,0,1])trim.wood.box(oak,f,v*.396+a*.191,1.671,-.04,.031,.629,.04)
    beam(body.wood,tar,f.pos(v*.743,1.293,-.167),f.pos(v*1.72,.249,-.167),.114,.114)
    beam(body.wood,tar,f.pos(v*1.88,2.604,-.088),f.pos(0,ridge,-.088),.16,.154)
  }
  for(let j=-10;j<=10;j++){
    const x=j*.18,h=1.592-Math.abs(x)*.829
    body.wood.box(pine[(j+12)%5],f,x,high+h/2,-.059,.177,h+.098,.094)
  }
  body.wood.box(tar,f,0,high,.018,3.98,.171,.111)
  body.wood.box(ash,f,0,2.551,.048,3.949,.044,.08)
  body.wood.box(0x2d251e,f,0,3.326,.024,.616,.598,.046)
  for(const y of [3.101,3.23,3.359,3.488]){
    trim.wood.box(oak,f,0,y,.082,.588,.063,.078)
  }
  for(const v of sides){
    body.wood.box(ash,f,v*.34,3.325,.039,.068,.66,.095)
    body.wood.box(ash,f,0,3.325+v*.31,.039,.752,.064,.095)
  }
}

function pair({body,trim}:YardWork){
  for(const [i,f] of leaves.entries()){
    const pad=i?1:-1
    for(let j=0;j<8;j++){
      const colour=[0x8c4333,0x803b2c,0x924936,0x863c2c][(i+j)%4]
      body.wood.box(colour,f,(j+.5)*.195,1.177,0,.191,2.169,.078)
    }
    for(const y of [.387,1.967]){
      body.wood.box(0x783a2b,f,.775,y,.063*pad,1.537,.148,.066)
      trim.iron.box(iron,f,.536,y,.108*pad,1.17,.063,.033)
      trim.iron.box(iron,f,.058,y,.096*pad,.098,.245,.088)
      for(const x of [.178,.532,1.012])
        rod(trim.iron,0x997d57,f.pos(x,y,.124*pad),f.pos(x,y,.141*pad),.018,6)
    }
    beam(body.wood,0x794334,f.pos(.079,.448,.072*pad),f.pos(1.465,1.893,.072*pad),.069,.113)
    body.wood.box(0xc8ae85,f,1.507,1.177,-.003,.064,2.163,.098)
    rod(body.iron,iron,f.pos(.024,.169,0),f.pos(.024,2.213,0),.026,7)
    ring(trim.iron,iron,f,1.354,1.046,.078*pad,.067,.009,0,10)
    trim.iron.box(iron,f,1.354,1.103,.059*pad,.075,.085,.106)
  }
}

function roof({body,trim}:YardWork){
  const p=shed.pos
  for(const s of sides){
    const eave=-1.9+s*2.176
    const a=p(-3.286,2.481,eave),b=p(3.286,2.481,eave)
    const c=p(3.286,ridge,-1.9),d=p(-3.286,ridge,-1.9)
    body.roof.quad(0x6a4839,a,d,c,b,3.17,1.49)
    for(const t of sides){
      const x=t*3.253
      beam(body.wood,0x8d7154,p(x,2.423,eave),p(x,ridge-.039,-1.9),.121,.189)
      beam(trim.wood,0xc0ad8e,p(x+t*.061,2.455,eave),p(x+t*.061,ridge+.001,-1.9),.036,.046)
    }
    body.wood.box(tar,shed,0,2.397,eave,6.553,.135,.091)
    body.wood.box(oak,shed,0,2.64,-1.9+s*1.755,6.309,.149,.158)
    for(let j=-4;j<=4;j++){
      const x=j*.711
      beam(body.wood,oak,p(x,2.39,eave),p(x,4.234,-1.9),.102,.139)
    }
  }
  rod(body.wood,0x634130,p(-3.322,ridge,-1.9),p(3.322,ridge,-1.9),.092,8)
  body.wood.box(tar,shed,0,ridge-.137,-1.9,6.416,.171,.132)
  for(const x of [-2.848,0,2.848]){
    body.wood.box(oak,shed,x,2.571,-1.9,.129,.15,3.8)
    body.wood.box(tar,shed,x,3.354,-1.9,.101,1.558,.155)
    for(const s of sides){
      beam(trim.wood,oak,p(x,2.641,-1.87+s*1.203),p(x,3.514,-1.9+s*.061),.096,.089)
    }
  }
}

export function rescueHouse(work:YardWork){
  const {body,trim}=work,seed=random(4027)
  const rear=turn(shed,0,-3.8,Math.PI)
  for(const s of sides){
    end(work,s)
    for(const n of [-.118,-3.682])
      body.wood.box(tar,shed,2.872*s,high/2,n,.181,high+.06,.167)
  }
  for(const [f,left,right] of [[shed,-entry,entry],[rear,-back[1],-back[0]]] as const){
    boards(work,f,-3,left)
    boards(work,f,right,3)
    boards(work,f,left,right,2.318)
    for(const s of sides){
      const x=(s<0?left:right)+.055*s
      body.wood.box(tar,f,x,1.237,-.019,.129,2.464,.207)
      trim.wood.box(ash,f,x,.02+1.141,.089,.092,2.24,.044)
      beam(body.wood,oak,f.pos(x,1.927,-.194),f.pos(x+.528*s,2.548,-.194),.112,.1)
    }
    body.wood.box(tar,f,(left+right)/2,2.377,-.036,right-left+.317,.169,.217)
    body.wood.box(ash,f,(left+right)/2,2.304,.086,right-left+.27,.064,.105)
    body.wood.box(oak,f,(left+right)/2,.035,.01,right-left,.068,.135)
    for(const [a,b] of [[-3,left],[right,3]]){
      const w=b-a
      body.wood.box(tar,f,(a+b)/2,.129,.023,w,.227,.132)
    }
  }
  body.wood.box(0x382a22,shed,0,-.021,-1.9,5.917,.115,3.728)
  for(let i=0;i<27;i++){
    const x=(i-13)*.216
    body.wood.box([0xa98c68,0x997850,0xab8763,0xab8b6a][Math.floor(seed()*4)],shed,x,deck-.041,-1.9,.211,.082,3.813)
  }
  for(let i=0;i<4;i++){
    body.wood.box(i%2?0xbd9161:0xb78a58,shed,-2.513,.941,-2.845+.546*i,.721,.086,.541)
  }
  body.wood.box(tar,shed,-2.524,.272,-2.026,.612,.063,2.069)
  for(const s of sides){
    const x=-2.514+.272*s
    for(const t of sides){
      const n=-2.026+.967*t
      body.wood.box(oak,shed,x,.519,n,.092,.906,.094)
      trim.wood.box(ash,shed,x,.799,n,.093,.132,.224)
    }
    body.wood.box(oak,shed,x,.821,-2.026,.089,.161,2.01)
  }
  pair(work)
  roof(work)
}

// Include the neighbouring gable, which fills the west lights.
export function house(parent:Group){
  const work={body:new Work(),trim:new Work()}
  cottage(work)
  rescueHouse(work)
  work.body.finish(parent,'Peblingebroen',[shed.x,shed.z])
  work.trim.finish(parent,'Peblingebroen · detaljer',[shed.x,shed.z])
}
