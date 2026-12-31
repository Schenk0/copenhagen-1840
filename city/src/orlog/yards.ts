import {riggingStore,schoolhouse} from '../anker77/loft'
import {type Frame,random} from '../geometry'
import {reveal} from '../holmen/stonework'
import {elevation,rows,tar,teal} from '../holmen/yard/exterior'
import {launchHouse} from '../holmplads/shed'
import {office,warehouse} from '../holmen/yard/houses'
import {face,type House} from '../holmen/yard/plan'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,bead,shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import {pediment,pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {gold,sphere,turnings} from '../trinity/carving'
import {crown} from '../trinity/relief'
import type {YardWork} from '../wing'
import {guardSchool,materialHouse} from './guardSchool'
import {arsenal,at,barracks,boats,eastTack,fod,frameHouse,hammer,lockers,lofts,lumber,mat,
  material,northStore,offices,park,pavilion,platform,roofs,school,sheds,smithy,split,splitRear,tack,watch,wings,workshop} from './site'

const yellow=0xdeb977,ochre=0xc59357,wash=0xe6d4ac,red=0x9e472d
const pale=0xe9dabc,bronze=0x715031,putty=0xc7b99d,brick=0xb27146

// The square upper lights and half-round heads follow the Royal Library's
// MP001102 elevation. The main blocks lost their roof dormers in 1838–39.
function arsenalWing(w:YardWork,h:House){
  const {body,trim}=w
  const top=26*fod
  for(let i=0;i<4;i++){
    const {w:width,f}=face(h,i)
    const front=i===0
    const count=front?19:i===2?9:2
    const windows=rows(width,count,[[6.13,1.228]],1.232)
    if(front){
      for(const [j,{x}] of windows.entries()){
        const spring=3.092,r=1.156
        windows[j].type='store'
        const a=archFace(f,x,spring,r,r)
        bead(body.stone,0xb38a5a,a,0,.005,.112,12)
        body.stone.box(putty,f,x,spring,.043,2*r+.237,.144,.208)
        // Alternating grilles and planking above the meeting rails.
        if(j%2===0)for(let k=-4;k<=4;k++){
          const dx=k*.22,length=Math.sqrt(r*r-dx*dx)-.066
          trim.iron.box(0x302b22,f,x+dx,spring+length/2,-.038,.036,length,.049)
        }
      }
      const doors=rows(width,count,[[.084,4.164]],2.312)
      for(const [j,v] of doors.entries()){
        v.type='hatch'
        v.rise=1.156
        v.tone=[0x4f5144,0x535445,0x494d40,0x565549][j%4]
      }
      windows.push(...doors)
      for(let j=0;j<=count;j++){
        const x=j*width/count
        body.stone.box(0xd0a868,f,x,top/2,.067,.731,top,.212)
        body.stone.box(putty,f,x,top-.359,.131,.842,.178,.252)
        body.stone.box(0x897761,f,x,.209,.081,.838,.508,.352)
      }
    }else if(i!==2){
      windows.push(...rows(width,2,[[1.063,1.982]],1.351))
    }
    elevation(w,f,width,{paint:yellow,eave:top,base:front?.071:.486,sash:0xbcb69e,drain:!front},windows)
  }
  pitched(body,h.p,top,5.439,red)
}

export function ordnance(w:YardWork){
  for(const h of arsenal)arsenalWing(w,h)
  for(const h of wings)warehouse(w,h,{bays:9,hatches:[2,6],eave:5.692,rise:5.27,paint:0xcfa45e,tile:0xa35539,ends:true,plaster:true})
  arsenalGate(w)
}

// Two narrow wrought-iron doors flank the open route to the shot court.
// The balustrade and crossed standards follow the earlier MP002683 print.
function arsenalGate(w:YardWork){
  const {body,trim}=w
  const half=5.109,depth=.842,high=5.026,centre=3.882
  const f=shifted(park,-half,depth/2)
  const openings=[
    {x:half,y:-.04,w:4.768,h:4.453,rise:1.171},
    ...sides.map(d=>({x:half+centre*d,y:.078,w:1.541,h:3.828,rise:.77}))
  ]
  for(const g of [f,shifted(f,0,-depth)]){
    pierced(body.get('render'),g,half*2,yellow,high,openings)
    for(const o of openings){
      const main=o.x===half
      reveal(w,g,o,g===f?depth:.025,yellow)
      const at=archFace(g,o.x,o.y+o.h-o.rise,o.w/2,o.rise)
      arch(body.stone,putty,at,0,main?.311:.18,-.022,.117,main?15:9)
    }
  }
  const p=park.pos,iron=0x333227
  for(const h of [high,high+.899])body.stone.box(pale,park,0,h,0,10.33,.236,1.012)
  for(const d of sides){
    for(const x of [2.736,4.877]){
      body.stone.box(putty,park,d*x,2.917,.408,.464,5.891,.227)
      for(let j=0;j<11;j++)trim.stone.box(pale,park,d*x,.268+j*.428,.551,.436,.389,.132)
      body.stone.box(pale,park,d*x,.254,.335,.594,.522,.637)
    }
    for(let j=-4;j<=4;j++){
      const x=d*centre+j*.166
      const top=3.184+j*j*.018
      body.iron.box(iron,park,x,top/2,.077,.048,top,.048)
      turnings(trim.iron,iron,park,x,.077,[[top-.056,.027],[top+.003,.061],[top+.139,.007]],6)
    }
    for(const y of [.343,1.173,2.898])body.iron.box(iron,park,d*centre,y,.057,1.567,.07,.092)
    for(let j=0;j<10;j++)turnings(body.stone,putty,park,d*(j+.5)*.49,0,
      [[high,.159],[high+.206,.162],[high+.467,.084],[high+.751,.148],[high+.851,.155]],6)
    // Flagstaffs, folded stone banners and their finials.
    for(let j=0;j<2;j++){
      const x=d*(1.942-j*.811),y=7.691+j*.357
      rod(body.stone,putty,p(0,5.371,.276),p(x,y,.227),.072)
      body.stone.tri(pale,p(x,y-.092,.205),p(x*.866,6.109,.271),p(x*.371,6.126,.345))
      rod(body.stone,putty,p(x,y-.062,.255),p(x*.761,6.132,.308),.074)
      sphere(trim.stone,pale,park,x,y,.223,.118)
    }
  }
  // The crowned shield is a simplified relief of the arms over the bridge.
  sphere(body.stone,pale,park,0,5.391,.484,.644,10,.713)
  const field=0x9d8b72
  trim.stone.box(field,park,0,5.518,1.121,.674,.51,.092)
  trim.stone.tri(field,p(-.337,5.266,1.166),p(.337,5.266,1.166),p(0,4.984,1.166))
  trim.stone.box(pale,park,0,5.389,1.167,.076,.763,.07)
  trim.stone.box(pale,park,0,5.516,1.17,.666,.079,.07)
  crown(trim,park,0,5.938,.672,1.538)
}

export function artillery(w:YardWork){
  guardSchool(w,barracks)
  launchHouse(w,boats)
  materialHouse(w,mat)
}
export function magazine(w:YardWork,i:number){
  riggingStore(w,lofts[i],i)
  office(w,offices[i],{bays:3,one:true,door:1,eave:3.831,rise:3.851,paint:ochre})
  if(i){
    warehouse(w,northStore,{bays:7,eave:5.318,rise:3.66,paint:yellow,hatches:[1,5]})
    office(w,material,{bays:3,one:true,eave:3.694,rise:3.59,door:1,paint:yellow,wood:true})
    schoolhouse(w,school)
  }else{
    office(w,workshop,{bays:9,door:4,paint:yellow,eave:5.672,rise:3.391,wood:true,chimney:[.5]})
    office(w,smithy,{bays:3,door:1,one:true,paint:brick,eave:3.698,rise:4.084,chimney:[.5]})
  }
}

function boards(w:YardWork,h:House,id:number){
  const pine=0x846045
  const {f,depth,w:width}=h
  const rng=random(id*7453+86)
  const eaves=3.611+rng()*.828
  const colour=[0x785131,0x836043,0x6d4e3a,0x684630][id%4]
  const bays=Math.ceil(width/5.744)
  const step=width/bays
  const p=f.pos
  pitched(w.body,h.p,eaves,depth*.316,id%3===1?0x854531:0xa45435,.367)
  for(let i=1;i<4;i++){
    const side=face(h,i)
    wall(w.body.wood,colour,side.f,0,side.w,-.049,eaves)
    const n=i===2?bays:2
    for(let j=0;j<=n;j++)w.body.wood.box(tar,side.f,j*side.w/n,eaves/2,.017,.14,eaves,.141)
    for(const y of [.154,eaves-.387])w.body.wood.box(tar,side.f,side.w/2,y,.049,side.w,.174,.127)
  }
  w.body.wood.box(tar,f,width*.5,eaves-.161,0,width,.291,.232)
  for(let j=0;j<=bays;j++){
    const u=j*step
    w.body.wood.box(0x58402e,f,u,eaves*.5,.027,.194,eaves,.234)
    if(j===bays)break
    for(const s of sides){
      const x=s>0?u:u+step
      beam(w.trim.wood,pine,p(x,eaves-.929,0),p(x+s*.87,eaves-.133,0),.141,.163,0)
    }
    wall(w.body.wood,0x302319,f,u,u+step,0,eaves,-depth*.436)
    const height=2+Math.floor(rng()*6)
    for(let i=0;i<height;i++){
      const len=step-.348-rng()*.311
      w.body.wood.box(i%2?pine:0x9c7653,f,u+step*.5,.154+i*.288,-1.842+.451*rng(),len,.256,2.13)
    }
  }
}
export function lumberYard(w:YardWork){
  for(const [i,h] of [...lumber,...lockers].entries())boards(w,h,i)
  warehouse(w,tack,{bays:23,hatches:[1,8,15,21],upper:true,eave:7.278,rise:5.397,paint:0xe4c899,plaster:true})
}
export function timberStores(w:YardWork){
  for(const [i,h] of sheds.entries())boards(w,h,3+i)
  warehouse(w,eastTack,{bays:31,hatches:[3,9,15,21,27],upper:true,eave:7.134,rise:4.447,paint:yellow,plaster:true})
  warehouse(w,frameHouse,{bays:17,hatches:[1,5,8,11,15],upper:true,eave:7.618,rise:6.213,paint:0xcea26d})
}
export function deals(w:YardWork){
  boards(w,split,4)
  boards(w,splitRear,9)
}
function crest(w:YardWork){
  const {f,w:width,depth}=watch
  const x=width/2,n=-depth*.5
  const c=0x657861
  turnings(w.body.iron,c,f,x,n,[[7.582,2.19],[8.712,2.284],[9.172,1.512],[9.286,1.884],
    [9.551,1.884],[9.962,1.401],[10.136,1.194]],12)
  const p=f.pos
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    const u=x+Math.sin(a),z=n+Math.cos(a)
    w.body.iron.post(bronze,f.point(u,z),9.916,11.774,.126,.112)
    const l=p(x+.516*Math.sin(a),12.469,n+.516*Math.cos(a))
    rod(w.body.iron,gold,p(u,11.796,z),l,.081)
    rod(w.body.iron,gold,l,p(x,12.681,n),.091)
    sphere(w.body.iron,gold,f,u,11.881,z,.132)
  }
  turnings(w.body.iron,gold,f,x,n,[[11.543,1.323],[11.663,1.446],[11.787,1.432]],16)
  sphere(w.body.iron,gold,f,x,12.867,n,.267)
  w.body.iron.box(gold,f,x,13.377,n,.113,.691,.113)
  w.body.iron.box(gold,f,x,13.451,n,.459,.113,.113)
}
function colours(w:YardWork,f:Frame){
  const u=.518,h=22.635
  const g=at(f,0,0,-.572)
  w.body.wood.post(0xb39465,f.point(0,0),-.109,h+.415,.297,.154,12)
  sphere(w.body.iron,gold,g,0,h+.472,0,.228)
  const cloth=new MarketCloth(),red=0xa52320
  for(const [a,b] of [[0,3],[3,4],[4,8.5],[8.5,17]]){
    for(const [l,y] of [[0,3],[3,4],[4,7]]){
      if(a===8.5&&l===3)continue
      const c=l===3||a===3?0xfff0d7:red
      cloth.patch(Math.ceil((b-a)*6),8,(b-a)*u,{field:c,trim:c,braid:0},(t,v)=>{
        const x=a+(b-a)*t,d=x/17
        const height=l+v*(y-l)
        const z=a===8.5?height*(1-t)+(l===0?0:7)*t:height
        return {p:g.pos(.189+x*u*.945,h-u*z-1.11*d,d*.465*Math.sin(x*.816+z*.237)),
          grain:[x*u,z*u],slack:3.412*d,hem:.421}
      })
    }
  }
  cloth.mesh(w.body.group)
}
export function guard(w:YardWork){
  office(w,watch,{bays:9,door:4,paint:0xeecf8e,one:true,eave:4.528,rise:4.941,roof:0x4f5853,chimney:[.156,.845]})
  crest(w)
  const portico=at(watch.f,watch.w/2,2.615)
  for(const x of [-4.431,-1.773,1.773,4.431]){
    turnings(w.body.stone,pale,portico,x,0,[[0,.472],[.31,.473],[.495,.337],[3.673,.268],[3.816,.418],[4.146,.421]],12)
  }
  pediment(w,portico,0,4.188,10.387,2.296,3.562,pale)
  crown(w.trim,portico,0,4.542,.061,1.523,true)
  office(w,hammer,{bays:5,door:2,paint:ochre,eave:4.493,rise:3.676,wood:true,one:true,chimney:[.5]})
  warehouse(w,pavilion,{eave:5.783,rise:4.688,bays:15,paint:yellow,hatches:[2,7,12],plaster:true,frame:teal})
  for(const [i,h] of roofs.entries()){
    if(i>1)office(w,h,{bays:i===2?7:5,door:2,one:true,eave:4.112,rise:4.122,paint:wash})
    else warehouse(w,h,{bays:13,ends:true,eave:5.443,rise:5.127,paint:i?ochre:yellow,hatches:[1,4,8,11]})
  }
  colours(w,platform)
}
