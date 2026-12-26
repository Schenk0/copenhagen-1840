import {type Frame,along,dist} from '../geometry'
import {arch,archFace,cornice,wall} from '../mason'
import {rod} from '../moulding'
import {dress} from '../models'
import {pediment} from '../palace/masonry'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {annex,fence,galley,gatehouse,library,log,shed,sheds,stores,tools,turrets,yards} from './layout'
import {front,pt,signs,sidesOf,width} from './site'

const chalk=0xe0d0b3,red=0x9c4832,wood=0x694736,iron=0x3d3630
const entry={spring:3.076,rise:.938,colour:0x65402e}

// Plank leaves and a masonry ring. The through gates are cut separately in
// the wing mesh. These ones are shut, with dark fanlights above each pair.
function door({body,trim}:YardWork,f:Frame,x:number,r:number,h:number,tone:number){
  const at=archFace(f,x,h,r,.711)
  const l=x-r,k=x+r
  body.wood.box(0x362620,f,x,h/2,.081,2*r,h,.146)
  for(let j=0;j<12;j++){
    const u=l+(j+.5)*r/6
    trim.wood.box(tone,f,u,h/2,.154,r/6-.009,h-.032,.065)
    body.wood.tri(0x332a21,f.pos(x,h,.137),at(j*Math.PI/12,0,.137),at((j+1)*Math.PI/12,0,.137))
    if(j%2)rod(trim.iron,iron,f.pos(x,h,.159),at(j*Math.PI/12,0,.159),.019,5)
  }
  arch(body.stone,0x99846d,at,0,.253,.023,.24,13)
  for(const s of signs){
    const u=s>0?k:l
    body.stone.box(0x93806b,f,u+s*.118,h/2,.134,.247,h,.231)
    for(const y of [.253,h*.54,h-.231])trim.iron.box(iron,f,u-s*r*.35,y,.21,r*.834,.087,.044)
    for(let i=0;i<6;i++)trim.stone.box(i%2?0xa29381:0xb1a089,f,u+s*.126,h*(i+.5)/6,.24,.261,h/6-.017,.056)
  }
}

function crowns(w:YardWork,f:Frame,x:number,h:number,size:number){
  pediment(w,f,x,h,size,2.486,4.234,chalk)
  dress(f)('giltCrown',x,h+.431,.114,0,1.131)
}

export function books(w:YardWork){
  const lib:Exterior={family:'straw',colour:0xc2aa88,bays:19,sash:0xc7b99f,rows:[[4.658,7.618],[9.139,11.305]]}
  buildWing(w,library,{front:lib,back:lib,roof:{high:12.539,rise:6.25,tile:red,hip:.161}},1603)
  for(const {f,length} of sidesOf(library).filter((_,i)=>!(i%2))){
    for(let i=0;i<lib.bays;i++)door(w,f,(i+.5)*length/lib.bays,1.017,2.211,i%3?0x5c4235:0x554539)
    for(let i=0;i<4;i++){
      const n=(i+.5)*.436
      w.body.stone.box(0x8c7f71,f,length*.5,n,.043,length,.424,.141)
    }
    for(const x of [26.038,53.561,80.717])
      rod(w.body.iron,0x64513c,f.pos(x,.288,.173),f.pos(x,12.328,.173),.074,8)
  }
  const minor:Exterior={...lib,bays:4,rows:[[1.328,3.713],[5.763,7.919]],door:[0]}
  buildWing(w,annex,{front:minor,back:minor,end:{...minor,bays:3},roof:{high:8.986,rise:4.553,tile:red,stacks:[.236]}},1654)
  const port:Exterior={...minor,bays:3,rows:[[1.318,3.76],[5.263,7.788]],door:[],surrounds:true}
  buildWing(w,gatehouse,{front:port,back:port,entry,end:{...port,bays:5},otherEnd:{...port,bays:5},
    roof:{high:9.113,rise:4.069,tile:red,hip:.24}},1712)
  crowns(w,front(gatehouse),width(gatehouse)/2,9.12,11.085)
}

export function provisions(w:YardWork){
  for(const [i,h] of stores.entries()){
    const mid=i===1,l=width(h),bays=mid?5:13
    const store:Exterior={family:'straw',colour:mid?0xd4bd94:0xd9c8a9,wood:0x624531,sash:0x635748,bays,
      rows:[[3.99,6.703],[8.568,11.301]],cap:chalk}
    const high=mid?14.031:12.984
    buildWing(w,h,{front:store,back:store,entry:mid?entry:undefined,end:{...store,bays:5,closed:i>0},
      otherEnd:{...store,bays:5,closed:i<2},roof:{high,rise:mid?7.915:8.861,tile:0xa7573c,hip:0}},1664+i*78)
    const f=front(h)
    if(mid)crowns(w,f,l*.5,high,l)
    for(const [j,{f}] of sidesOf(h).entries()){
      if(j%2)continue
      w.body.stone.box(0xb7a58d,f,l/2,7.653,.063,l,.235,.294)
      for(let k=0;k<bays;k++){
        const x=(k+.5)*l/bays
        for(const y of [6.695,11.294]){
          if(mid&&k===2&&y<8)continue
          const a=archFace(f,x,y,.69,.575)
          arch(w.trim.get('straw'),0xb89c77,a,0,.145,-.009,.061,9)
          for(let j=0;j<10;j++)w.body.wood.tri(0x534539,f.pos(x,y,.014),a(j*Math.PI/10,0,.014),a((j+1)*Math.PI/10,0,.014))
        }
        if(!mid&&k%4===2){
          door(w,f,x,1.373,2.605,0x593927)
          for(const s of signs){
            const u=x+s*1.903,p=f.pos
            rod(w.body.wood,wood,p(u,1.976,.088),p(u,3.086,1.66),.114,5)
            rod(w.body.wood,wood,p(u,3.761,.085),p(u,2.964,1.99),.106,5)
          }
          w.body.roof.quad(red,f.pos(x-2.214,3.881,0),f.pos(x+2.214,3.881,0),
            f.pos(x+2.214,3.063,2.16),f.pos(x-2.214,3.063,2.16),2.134,1.108)
        }
      }
    }
  }
}

export function stairTowers({body,trim}:YardWork){
  for(const v of turrets){
    const centre=pt(-18.349,v),r=2.953
    const point=(j:number)=>pt(-18.349+r*Math.cos((j-.5)*Math.PI/4),v+r*Math.sin((j-.5)*Math.PI/4))
    for(let j=-2;j<=2;j++){
      const f=along(point(j),point(j+1)),l=dist(point(j),point(j+1))
      wall(body.get('red'),0xa55439,f,0,l,0,13.775)
      cornice(body,f,l,13.702,0xb0997e)
      body.stone.box(0x998873,f,l/2,.334,.036,l,.737,.153)
      if(!j)door({body,trim},f,l/2,.766,2.337,0x5a4034)
      for(const y of [4.656+j*.682,10.367+j*.682]){
        body.wood.box(0x483a2d,f,l/2,y,.03,.621,1.539,.106)
        body.stone.box(chalk,f,l/2,y-.796,.069,.826,.122,.221)
        for(const h of [-.374,0,.374])trim.wood.box(0xb3a38b,f,l/2,y+h,.097,.634,.048,.061)
      }
    }
    body.roof.post(0x90412e,centre,13.681,17.458,3.317,.31,8)
    body.iron.post(iron,centre,17.42,19.103,.089,.047,7)
    body.iron.post(0xb49154,centre,17.468,17.857,.217,.138,9)
  }
}

export function stables(w:YardWork){
  const h=yards[0],l=width(h)
  const home:Exterior={family:'render',colour:0xd9b78c,sash:0x725947,bays:29,rows:[[1.522,3.816],[5.371,8.094]],cellar:true,
    surrounds:true,door:[4,24],wood:0x674438}
  buildWing(w,h,{front:home,back:{...home,surrounds:false},end:{...home,bays:3},otherEnd:{...home,bays:3},entry,
    roof:{high:9.453,rise:5.278,tile:0x75655c,stacks:[.091,.342,.651,.923],dormers:[5,16,27,38,64,75,86,97]}},1587)
  const f=front(h)
  crowns(w,f,l/2,9.453,15.822)
  for(const x of [1.124,l*.5-8,l*.5+8,l-1.124])w.body.stone.box(chalk,f,x,4.553,.135,.696,9.104,.326)
  for(const x of [l*4.5/29,l*24.5/29])dress(f)('festoon',x,4.183,.231)
}

export function workshops(w:YardWork,region:'north'|'west'|'south'){
  const group=region==='north'?[log,shed]:region==='south'?[galley,...sheds]:[...yards.slice(1),...tools]
  for(const [i,h] of group.entries()){
    const l=width(h),d=dist(h.p[0],h.p[3]),bays=Math.max(2,Math.round(l/4.137))
    const tall=h===galley||h===tools[3]||h===yards[1]
    const high=tall?8.053:h.gate?5.305:4.211+i%4*.409
    const small:Exterior={family:i%3===0?'red':i%3===1?'straw':'render',colour:[0xa95d42,0xd4b68f,0xcd985e][i%3],bays,
      door:[Math.floor(bays*.168),Math.floor(bays*.785)],shutter:[1,3,7],wood:[0x574339,0x4a5344,0x693e2f][i%3],
      rows:tall?[[.923,2.901],[4.825,6.833]]:[[1.203,3.132]]}
    const end={...small,bays:Math.max(1,Math.round(d/4)),door:[],shutter:[]}
    buildWing(w,h,{front:small,back:{...small,shutter:[]},end,otherEnd:end,entry:h.gate?entry:undefined,
      roof:{high,rise:Math.min(d*.43,l*.471),tile:i%4===2?0x754c3a:red,hip:.184,
        stacks:l>18?[.224,.814]:undefined,dormers:tall?[l*.271,l*.746]:undefined}},1601+i*31)
  }
  if(region==='west')for(const [a,b] of fence){
    const f=along(a,b),l=dist(a,b)
    w.body.get('red').box(0xa0563e,f,l/2,1.016,.183,l,2.141,.365)
    w.body.roof.box(red,f,l/2,2.155,.183,l+.054,.166,.516)
    for(const x of [.243,l-.243]){
      w.body.get('red').box(0xa4583f,f,x,1.161,.182,.581,2.369,.592)
      w.body.stone.box(0xb09e87,f,x,2.375,.182,.738,.185,.739)
    }
  }
}
