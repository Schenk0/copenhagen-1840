import {type Range} from '../christianshavn/site'
import {along,dist} from '../geometry'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {sides} from '../mason'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {elevation,rows,plank} from '../holmen/yard/exterior'
import {pitched} from '../pitched'
import {pt} from '../frelsers/site'
import {stable,tarShed,officers,guard,mechanic,workshop,loft,office,pavilion,engine,horse,shed} from './site'

const dark=0x594334,iron=0x393631,slate=0x484441,clay=0x9f4f31
const red=0x884433,teal=0x42514b,plaster=0xe0cda0

// The officer and the foreman shared the long house by the street.
// To the right the pump keeper's cottage sits back from the corner.
function quarters(w:YardWork){
  const front:Exterior={family:'render',colour:0xe1c38f,bays:9,wood:teal,cap:0xd9ccb1,
    sash:0xdcd3c0,rows:[[1.139,3.126],[4.186,6.21]],door:[2,7],shutter:[0,1,6],surrounds:true}
  buildWing(w,officers,{front,back:{...front,door:[1,6],shutter:[7,8]},end:{...front,bays:3,door:[]},
    roof:{tile:clay,high:7.037,rise:3.853,stacks:[.16,.582,.893],dormers:[5.826,13.473,21.014]}},515)
  const plain:Exterior={family:'straw',colour:0xd8bc8b,bays:4,door:[2],rows:[[.912,2.77]],wood:0x69402d,sash:0xbeb092}
  buildWing(w,mechanic,{front:plain,back:plain,end:{...plain,bays:3,door:[]},
    roof:{tile:clay,high:3.642,rise:3.578,stacks:[.688]}},364)
  buildWing(w,guard,{front:{...plain,bays:2,door:[]},end:{...plain,door:[1],bays:2},
    back:{...plain,bays:2,door:[0]},roof:{tile:slate,high:3.177,rise:1.829,stacks:[.35]}},823)
  buildWing(w,shed,{front:{...plain,door:[1]},back:{...plain,closed:true},end:{...plain,bays:3},
    roof:{tile:clay,high:3.523,rise:2.899,hip:.07}},762)
}

function lattice(w:YardWork,r:Range,count:number,h:number,back:boolean){
  const f=back?along(r.p[2],r.p[3]):r.face,a=r.w/count
  const b=w.body.wood
  for(let i=0;i<=count;i++){
    const u=i<1?.103:i===count?r.w-.103:a*i
    b.box(dark,f,u,h*.5,.073,.157,h,.145)
    if(i===1||i===count-2)for(const y of [.461,h/2+.116]){
      const x=a*i
      beam(b,dark,f.pos(x,y,.068),f.pos(x+a,y+h*.43-.176,.068),.113,.176)
    }
  }
  for(const y of [.435,h/2,h-.184])b.box(dark,f,r.w*.5,y,.064,r.w,.169,.138)
}

function outbuilding(w:YardWork,r:Range,count:number,paint:number,seed:number){
  const bay=r.w/count,h=4.143
  for(let k=0;k<4;k++){
    const a=r.p[k],b=r.p[(k+1)%4],f=along(a,b),len=dist(a,b)
    const bays=k===0||k===2?count:Math.ceil(len/3.66)
    const store=k===0&&r!==workshop
    const openings=rows(len,bays,[[1.151,1.763]],1.269)
    for(const [i,t]of openings.entries()){
      if(i%3===1&&k%2===0){
        Object.assign(t,{type:'hatch',y:.034,h:3.243,w:Math.min(bay-.531,2.393),tone:i%2?red:dark})
      }else if(store||i%4===0)Object.assign(t,{type:'hatch',tone:teal})
    }
    elevation(w,f,len,{paint,eave:h,cap:dark,sash:0xc2b59b},openings)
    if(k%2===0)lattice(w,r,bays,h,k!==0)
  }
  const ridge=pitched(w.body,r.p,h,r.depth*.418,seed%2?clay:0x8e482f,.119)
  if(r===workshop)ridge(.141,red,.778)
}

function offices(w:YardWork){
  const h=7.923
  const white:Exterior={family:'render',colour:0xe3d5b9,bays:4,sash:0x504d45,cap:0xded7c7,wood:teal,door:[1],
    rows:[[1.147,3.203],[4.693,6.887]],surrounds:true}
  buildWing(w,pavilion,{front:{...white,door:[]},back:white,end:white,otherEnd:{...white,door:[]},
    roof:{tile:slate,high:h,rise:1.337,hip:.455}},178)
  const {p}=pavilion
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],f=along(a,b),span=dist(a,b)
    const m=Math.ceil(span/.251)
    for(const y of [h+.14,h+1.092])w.body.wood.box(teal,f,span/2,y,.072,span,.132,.179)
    for(let j=0;j<m;j++){
      const u=j*span/m
      w.trim.wood.box(teal,f,u,h+.581,.072,.077,.958,.079)
      if(j%9===0||j===m-1){
        w.body.wood.box(teal,f,u,h+.568,.074,.183,1.19,.186)
        w.body.wood.box(dark,f,u,h+1.202,.074,.237,.097,.238)
      }
    }
    w.body.stone.box(0xd7cbb2,f,span*.5,4.104,.078,span,.309,.239)
  }
  const side:Exterior={family:'render',colour:plaster,bays:11,wood:dark,door:[1,4,8],sash:teal,cap:dark,rows:[[.833,2.822],[4.37,6.163]]}
  buildWing(w,office,{front:side,back:{...side,door:[1,4,6,9]},end:{...side,bays:3,door:[1]},
    roof:{high:7.072,rise:3.764,tile:clay,dormers:[5.526,13.423,21.226,28.951],stacks:[.21,.764]}},818)
  for(const back of [false,true])lattice(w,office,11,7.072,back)
}

function pumps(w:YardWork){
  const h=8.637
  const pine:Exterior={family:'render',colour:0xc69657,wood:dark,cap:0x75533d,sash:teal,door:[2],bays:5,rows:[[1.811,3.317],[5.918,7.444]]}
  buildWing(w,engine,{front:pine,end:pine,back:pine,otherEnd:{...pine,door:[0,4],shutter:[1,2]},roof:{high:h,rise:5.453,tile:0x805039,hip:.027}},185)
  for(const k of [1,3]){
    const f=along(engine.p[k],engine.p[(k+1)%4])
    for(const s of sides){
      const x=engine.depth*(.5+s*.108)
      plank(w,f,{x,y:h+.736,w:1.189,h:1.611,tone:teal},.158)
    }
  }
  const annex={...pine,bays:2,door:[1],rows:[[.979,2.662]] as [number,number][]}
  buildWing(w,horse,{front:annex,back:annex,end:{...annex,bays:4},roof:{high:3.887,rise:2.73,tile:clay}},832)
}

function gate(w:YardWork){
  const {body,trim}=w
  const a=pt(89.36,298.121),b=pt(93.874,298.209),f=along(b,a),d=dist(a,b)
  for(const x of [0,d]){
    body.get('straw').box(0xcdad75,f,x,1.807,0,.837,3.681,.866)
    for(const [y,t,width]of [[.243,.532,1.002],[.523,.079,1.071],[3.391,.182,.941],[3.627,.192,1.111]])
      body.stone.box(0xc5b296,f,x,y,0,width,t,width)
    body.stone.post(0xb59e81,f.point(x,0),3.723,4.048,.396,.211,8)
    body.iron.post(iron,f.point(x,0),4.043,4.252,.119,.03,8)
    const s=x===0?1:-1
    for(const y of [.252,1.706,2.462])body.iron.box(iron,f,x+s*.391,y,-1.516,.114,.092,2.442)
    for(let i=0;i<17;i++){
      const n=-.419-i*.142
      const top=2.981-.46*i/16
      const at=(y:number)=>f.pos(x+s*.392,y,n)
      rod(trim.iron,iron,at(.15),at(top),.029)
      trim.iron.post(iron,f.point(x+s*.392,n),top,top+.237,.066,.002,5)
    }
  }
  for(const [u,v]of [[46.304,62.66],[76.519,89.359],[93.87,98.816],[125.754,130.493]]){
    const g=along(pt(v,297.198+(v-46.3)*.0223),pt(u,297.198+(u-46.3)*.0223))
    const len=v-u
    body.get('straw').box(0xc8aa76,g,len/2,1.199,0,len+.029,2.427,.391)
    body.stone.box(0x9c8671,g,len/2,.27,0,len,.595,.478)
    body.roof.box(clay,g,len/2,2.439,0,len,.141,.557)
    for(let i=1;i<len/4.42;i++)
      body.get('straw').box(0xc3a876,g,i*4.42,1.237,0,.435,2.538,.521)
  }
}

export function houses(w:YardWork){
  quarters(w)
  gate(w)
  outbuilding(w,stable,4,plaster,17)
  outbuilding(w,tarShed,4,0xd4ae7f,44)
  outbuilding(w,workshop,13,0xc3a474,68)
  outbuilding(w,loft,6,0xc8b183,65)
  offices(w)
  pumps(w)
}
