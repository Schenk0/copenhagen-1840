import {type Plan} from '../courts'
import {entrance,hasEntry,surround} from '../entrances'
import {elevation,lights,windowWidth} from '../facade'
import {along,dist,type Frame,type P,random} from '../geometry'
import {type Work,sides,wall} from '../mason'
import {dormer,pitched} from '../pitched'
import {glass} from '../windows'
import {prop} from '../world'

const lime=[0xdec19a,0xd4b37b,0xcd9853,0xe3d5bd,0xcebba3,0xc99662,0xc6beb1,0xccc6a4]
const chalk=[0xe1d6be,0xcbbc9e,0xadb8a5,0xd6c6a9,0xc6b68e]
const doors=[0x37493d,0x4c5853,0x663e2b,0x5d3630,0x344446,0x4e4532]
const brick=[0xbf8b69,0xb87753,0xab6946,0xc5a075,0xb79a72]
const clay=[0x98422a,0xbc5933,0x83432f,0x96492b,0xa74d2b,0x735546,0x764331]
const beam=0x5a402f
const iron=0x3c3934

type Yard={body:Work;trim:Work;near:Work}

// Long, low ranges behind the street house. Some survive as an earlier
// timber frame, some have limewashed panels or a rebuilt brick façade.
// Use the wall openings for the main light and keep the wooden returns
// on a shorter draw distance than the silhouette.
export function backHouse({body,trim,near}:Yard,p:Plan,kind:number,seed:number){
  const [a,b,c,d]=p
  const w=dist(a,b),depth=dist(a,d)
  const f=along(a,b)
  const r=random(seed*1937+17),pick=(list:number[])=>list[Math.floor(r()*list.length)]
  const floors=kind===0?3:kind===1?2:kind===2&&r()<.83?2:kind===3&&r()<.4?2:1
  const base=.216+r()*.217,storey=2.451+r()*.527,top=base+floors*storey
  const render=pick(lime),oak=pick(doors),sash=pick(chalk)
  const bw=1.992+r()*.612
  const count=Math.max(2,Math.round(w/bw)),bay=w/count
  const door=r()<.281?Math.floor(count*.5):r()<.58?0:count-1
  const x=(door+.5)*bay
  const rise=depth*(.347+r()*.242)
  const lodgings=kind<3
  const framed=kind===2||kind===4||kind===6||kind===3&&r()<.42
  const slats=kind===5||kind===6
  const hearth=kind<3||kind===3&&r()>.39
  const red=kind===1&&seed%3===0||kind===3&&!framed&&r()<.47
  const tile=pick(clay)
  const plate=pitched(body,p,top,rise,tile,seed%4===0?.37:.057)
  if(hearth)plate(.194+r()*.602,pick(brick),.487+r()*.264)
  if(lodgings&&rise>2.219&&w>9.15&&r()<.45)dormer(trim,f,w*.5,top,-depth*.201,seed,seed%2===0,tile)
  const entry=entrance(bay,count,x,seed*9+4,base+storey+.12,base)
  const walls=body.get(red?'red':'render')
  const colour=red?pick(brick):render
  for(let i=0;i<4;i++){
    const u=p[i],v=p[(i+1)%4]
    const face=i?along(u,v):f
    const width=dist(u,v)
    const bays=i%2?Math.max(1,Math.floor(width/2.31)):count
    const blind=i!==0&&(i!==2&&!lodgings||seed%5===i||kind>=4)
    if(blind){
      wall(walls,colour,face,0,width,-.03,top)
      body.wood.box(beam,face,width*.5,.135,.043,width,.312,.107)
    }else{
      elevation(walls,body.panes,face,width,colour,sash,base,top,bays,floors,seed+7*i,0,
        i?undefined:'front',-1,2,i?undefined:entry)
    }
    const half=windowWidth(width/bays)
    if(framed){
      const o=face.pos
      for(let j=0;j<=floors;j++){
        const h=j?base+j*storey-.061:base
        trim.wood.box(beam,face,width/2,h,.054,width,.152,.126)
      }
      for(let j=0;j<=bays;j++)trim.wood.box(beam,face,width*j/bays,top*.5,.041,.139,top+.033,.158)
      if(blind)for(let j=0;j<bays;j+=2){
        const l=j*width/bays,t=l+Math.min(width/bays-.116,1.56)
        trim.wood.quad(beam,o(l,base,.124),o(l+.161,base,.124),o(t,base+storey-.074,.124),o(t-.16,base+storey-.074,.124))
      }
    }
    if(i||blind)continue
    for(let k=0;k<floors;k++){
      const {y,head}=lights(base,storey,k,floors)
      for(let j=0;j<bays;j++){
        const u=(j+.5)*bay
        if(k===0&&hasEntry(entry,u))continue
        trim.wood.box(sash,face,u,y-.044,-.039,2*half+.113,.099,.311)
        near.wood.box(sash,face,u,(y+head)/2,-.103,.046,head-y,.057)
        if(k||!slats&&seed%4!==2)continue
        for(const s of sides){
          const size=Math.min(.52,(bay-2*half)*.456)
          const centre=u+s*(half+size*.5+.042)
          trim.wood.box(oak,f,centre,(y+head)/2,.072,size,head-y,.075)
          for(const h of [y+.196,head-.196])near.iron.box(iron,f,centre,h,.123,size*.89,.052,.044)
        }
      }
    }
  }
  if(entry){
    surround(trim.wood,trim.stone,{face:f,entry,join:oak,edge:framed?beam:sash,seed})
    if(entry.steps)prop([f.point(x-entry.width,0),f.point(x+entry.width,0),f.point(x+entry.width,.32),f.point(x-entry.width,.32)])
  }
  if(floors>1&&seed%4===1)goodsLift(near,f,x,top,seed)
}

// A projecting beam, an iron sheave and two lengths of rope mark the
// upper receiving windows of the taller warehouses.
function goodsLift(w:Work,f:Frame,u:number,h:number,seed:number){
  w.wood.box(beam,f,u,h-.161,.788,.14,.181,1.673)
  w.wood.box(beam,f,u,h-.49,.122,.18,.79,.198)
  for(const s of sides)w.iron.box(iron,f,u+s*.066,h-.275,1.513,.047,.271,.068)
  w.iron.box(iron,f,u,h-.389,1.512,.113,.109,.131)
  const end=seed%2===0?1.531:2.536
  for(const s of sides)w.wood.box(0xa1865a,f,u,(h-.414+end)/2,1.52+s*.08,.018,h-.414-end,.018)
  w.iron.box(iron,f,u,end,1.52,.092,.127,.21)
}

// Sawn boards, split fuel and the covered bins holding them. Keep one
// end of a little store open so that there is a dark recess to look into.
export function woodStore({body,trim,near}:Yard,p:Plan,kind:number,seed:number){
  const [a,b,,d]=p
  const w=dist(a,b),depth=dist(a,d)
  const f=along(a,b),o=f.pos
  const y=kind===10?2.36:2.151
  const wood=0x60402a,bay=w*.38,back=-depth+.187,front=-.25
  const roof=seed%3?0x95472a:0x735640
  const outline:P[]=[f.point(.06,front),f.point(w-.06,front),f.point(w-.06,back),f.point(.06,back)]
  prop(outline)
  const high=y+.948
  body.wood.box(wood,f,w*.5,high*.5,back,w,high,.113)
  for(const x of [.086,w-.086]){
    body.wood.box(wood,f,x,(y+.162)*.5,(front+back)*.5,.153,y+.162,front-back)
    body.wood.tri(wood,o(x,y+.159,back),o(x,high,back),o(x,y+.166,front))
  }
  for(const u of [.057,w*.5,w-.057])trim.wood.box(0x483528,f,u,high*.5,back-.08,.103,high,.11)
  for(const h of [.282,high-.17])trim.wood.box(beam,f,w*.5,h,back-.119,w,.124,.113)
  body.wood.box(wood,f,w*.5,y+.104,front,w,.246,.191)
  body.roof.quad(roof,o(0,y+.183,-.029),o(0,y+.989,-depth),o(w,y+.989,-depth),o(w,y+.183,-.029),w/2,depth*.53)
  for(const x of [.076,bay,w-.076])trim.wood.box(beam,f,x,y*.5,front,.146,y,.146)
  for(const v of [0,.5,1,1.5,2])trim.wood.box(0x714e31,f,w/2,v+.107,back+.144,w,.166,.231)
  if(seed%3===0){
    const l=bay+.068,q=w-.171
    trim.wood.box(0x43332a,f,(l+q)/2,y/2,front-.058,q-l,y,.104)
    for(let j=0;j<12;j++)near.wood.box(j%3?wood:0x65472c,f,l+(j+.5)*(q-l)/12,y/2,front,(q-l)/12-.012,y,.033)
    for(const h of [.31,y-.32])near.wood.box(beam,f,(l+q)/2,h,front+.066,q-l,.094,.084)
  }else{
    const r=random(seed)
    for(let j=0;j<9;j++){
      const width=(w-bay-.278)*(.81+.18*r())
      trim.wood.box(j%2?0x815b39:0x96714a,f,bay+.149+width*.5,.174+j*.171,front-.744,width,.157,.975+r()*.182)
    }
  }
  if(kind===10){
    const x=bay*.5
    trim.wood.box(0x37291d,f,x,.923,-1.182,bay*.813,1.861,.903)
    for(let j=0;j<9;j++){
      const u=x+(j%3-1)*.274,h=.543+Math.floor(j/3)*.338
      near.wood.box(0x866242,f,u,h,-.83,.242,.311,.333)
    }
  }else{
    trim.wood.box(wood,f,bay/2,y/2,front-.126,bay-.12,y,.114)
    glass(trim.panes,0xd5c2a1,seed,o(.226,.914,front),o(.226,y-.232,front),o(bay-.245,y-.232,front),o(bay-.245,.914,front))
  }
}
