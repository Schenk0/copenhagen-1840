import {type Group} from 'three'
import {along,dist,type P} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {legend,sides,shifted,Work} from '../mason'
import {pitched} from '../pitched'
import {glass} from '../windows'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {backdrop,cottages,fences,inn,office,ticket} from './plan'
import {axis,pt} from './site'

const pine=0x886344,tar=0x4d3827,cream=0xe6cf9e,green=0x536152
const walls=[0xc9a67c,0xd1bb93,0xb47c55,0xd8c6a9,0xcdb883,0xb08461,0xcfac69]
const roofs=[0x86513d,0x684134,0xa44c34,0x875646,0x855045]

// In the distance the inns draw together into one uneven street wall.
// Keep the chimneys, gables and frontage openings beyond the playable area.
function beyond(main:Work){
  for(const [i,{face:f,p,w,d}] of backdrop.entries()){
    const height=i%3===0?4.142:6.714
    const bays=Math.round(w/2.956)
    main.get('render').box(walls[(2*i+1)%walls.length],f,w*.5,height*.5,-d*.5,w,height,d)
    main.stone.box(0x88755e,f,w*.5,.248,-d*.5,w+.108,.62,d+.111)
    const chimney=pitched(main,p,height,3.825,roofs[i%roofs.length],i%2?.077:.366)
    chimney(.256,0xba9d76,.868)
    chimney(.779,0xbba783,.754)
    for(let j=0;j<bays;j++){
      const x=w*(j+.5)/bays
      for(const y of height<6?[.886]:[.875,3.86]){
        if(j===1&&y<1){
          main.wood.box(tar,f,x,1.346,.058,1.286,2.669,.157)
          continue
        }
        const q=f.pos
        glass(main.panes,cream,327*i+j,q(x-.562,y,.038),q(x-.562,y+1.891,.038),
          q(x+.562,y+1.891,.038),q(x+.562,y,.038),-1,true)
        main.wood.box(cream,f,x,y+.952,.057,.058,1.931,.097)
        main.wood.box(cream,f,x,y+1.218,.059,1.227,.061,.092)
        main.stone.box(cream,f,x,y,.048,1.264,.131,.239)
      }
    }
  }
}

function boarding(w:YardWork,row:P[],garden:boolean){
  for(let i=1;i<row.length;i++){
    const a=pt(...row[i-1]),b=pt(...row[i]),f=along(a,b),d=dist(a,b)
    const n=Math.ceil(d/2.934),h=garden?1.749:1.142
    for(let j=0;j<=n;j++){
      const x=d*j/n
      w.body.wood.box(tar,f,x,h*.49,0,.194,h+.16,.192)
      if(j===n&&i<row.length-1)continue
      w.trim.wood.post(garden?cream:pine,f.point(x,0),h+.049,h+.227,.134,.043,4)
    }
    for(const y of [.311,h-.148])w.body.wood.box(pine,f,d*.5,y,0,d,.121,.129)
    if(!garden)continue
    for(let j=0;j<Math.ceil(d/.234);j++){
      const count=Math.ceil(d/.234),x=(j+.5)*d/count
      w.body.wood.box(j%3===0?0x786146:0x866b4d,f,x,h*.52,.094,d/count-.019,h-.097,.072)
    }
  }
}

function lodge(w:YardWork){
  const cloth=new MarketCloth()
  for(const [i,r] of [office,inn,...cottages].entries()){
    const {w:width,face:f}=r
    const tavern=r===inn,desk=r===office,booth=r===ticket
    const upper=tavern||i===4||i===7||i===10
    const y=upper?7.041:i===3||booth?3.499:4.162
    const bays=Math.max(3,Math.floor(width/3.031)|1)
    const door=bays>>1
    const front:Exterior={family:i===3||i===6?'straw':'render',bays,door:[door],
      colour:desk?0xd4bf9d:tavern?0xc88548:walls[i%walls.length],
      wood:i%2?green:0x6a4830,sash:i%2?cream:0xc2b69a,shutter:desk||tavern?[0,1,bays-2,bays-1]:[],
      rows:upper?[[.947,2.769],[4.156,6.163]]:[[.913,2.663]]}
    buildWing(w,r,{front,end:{...front,bays:3,door:[],shutter:[]},
      back:{...front,shutter:[]},roof:{high:y,rise:Math.min(4.863,r.d*.453),
        tile:roofs[(i+2)%roofs.length],hip:i%3===0?.406:.094,
        dormers:tavern||desk?[width*.287,width*.713]:[],stacks:booth?[]:upper?[.224,.778]:[.584]}},60413+i*31)
    if(tavern||desk){
      const x=width*.5
      legend(w.body,f,x,3.186,.191,tavern?5.713:6.219,.559,[tavern?'Gjæstgivergaard':'Consumtions-Contoir'],true)
      for(const u of [x-1.071,x+1.071]){
        w.trim.iron.box(0x46392e,f,u,2.579,.244,.065,.132,.468)
        w.trim.iron.box(0x413730,f,u,2.316,.418,.213,.409,.215)
        w.trim.get('crownGlass').box(0xddac77,f,u,2.317,.427,.246,.343,.264)
      }
      if(tavern)for(const s of sides)cloth.awning(w.body.wood,w.trim.iron,shifted(f,x+s*5.739,0),.132,5.142,3.095,18)
    }
    if(booth)legend(w.body,f,width*.5,2.978,.121,2.984,.394,['Billetter'])
  }
  cloth.mesh(w.body.group)
}

function waymark(w:YardWork,x:number,n:number,label:string){
  const f=shifted(axis,x,n)
  w.body.wood.post(tar,f.point(0,0),0,3.247,.166,.113)
  w.body.wood.post(cream,f.point(0,0),3.238,3.496,.158,.036)
  w.body.wood.box(pine,f,.669,2.616,0,1.951,.491,.176)
  beam(w.trim.wood,tar,f.pos(0,1.499,0),f.pos(.736,2.427,0),.106,.094)
  for(const s of sides)legend(w.trim,along(f.point(.652,0),f.point(.652+s,0)),0,2.603,.147,1.932,.446,[label])
}

export function approach(parent:Group){
  const w={body:new Work(),trim:new Work()}
  for(const [i,row] of fences.entries())boarding(w,row,i<5)
  waymark(w,86.671,-8.332,'Farimags Vei')
  waymark(w,-22.189,20.23,'Til Theatret')
  lodge(w)
  beyond(w.body)
  const at=pt(88,2.6)
  w.body.finish(parent,'Vesterbro · Gjæstgivergaarde og Huse',at,658)
  w.trim.finish(parent,'Vesterbro · Træværk',at,253)
}
