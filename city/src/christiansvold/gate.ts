import {type Frame,frame,random} from '../geometry'
import {arch,archFace,bead,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {archTop,pointed,tongue} from '../trinity/carving'
import {vault} from '../gates/passage'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {pitched} from '../pitched'
import {plank} from '../defence/undermill'
import {amager as f,cross,crown,depth,half} from './site'
import {archRise,opening,spring,walkway} from './plan'
import {guard} from './works'

const sand=0xb99f80,pale=0xe0c699,foot=0x8c7c69,red=0x7d3524,dark=0x423930
const eaves=8.791,block=10.14
const inside=frame(f.point(0,-depth),-f.dx,-f.dz)

// The date is split around the little iron crown above the arch
// in Both's view. The inner face has no inscription.
function year({trim}:YardWork,a:Frame){
  const b=trim.iron
  const line=(x:number,points:[number,number][])=>tongue(b,dark,a,-x,6.108,.061,points.map(([u,h])=>[-u,h]),.034)
  line(-1.063,[[-.139,.119],[.051,.219],[.042,-.205]])
  line(-1.063,[[-.096,-.211],[.174,-.213]])
  line(-.542,[[-.164,.12],[-.167,.217],[.177,.217],[-.083,-.228]])
  line(.552,[[-.139,.112],[-.09,.205],[.062,.224],[.139,.154],[.124,.043],[-.145,-.212],[.165,-.212],[.182,-.132]])
  line(1.134,[[.061,-.237],[.063,.206],[-.184,-.093],[.196,-.093]])
  line(0,[[-.196,-.025],[-.279,.207],[-.125,.132],[0,.271],[.119,.138],[.263,.215],[.188,-.028],[-.196,-.025]])
  b.box(dark,a,0,6.017,.054,.394,.063,.071)
  b.box(dark,a,0,6.443,.054,.048,.161,.064)
  b.box(dark,a,0,6.474,.062,.157,.041,.067)
}

function face(w:YardWork,a:Frame,outer:boolean){
  const {body,trim}=w
  const stone=body.stone
  const r=random(1724)
  const ring=archFace(a,0,spring,opening,archRise)
  const base=body.get('render')
  const colour=outer?0xcbaf86:0xd9bf8d
  const p=outer?1.57:2.144
  const y=outer?6.921:6.601,h=outer?1.18:1.415
  archTop(base,colour,pointed(a,0,spring,opening,archRise),0,y,32)
  arch(stone,0xb29777,ring,-.047,.486,-.035,.243,17)
  bead(trim.stone,pale,ring,.067,.219,.044)
  wall(base,colour,a,-half,half,y+h,eaves)
  wall(base,colour,a,-p+.624,p-.624,y,y+h)
  for(const s of sides){
    const u=s*(half+opening)*.5
    wall(base,colour,a,u-(half-opening)/2,u+(half-opening)/2,.023,y)
    const x=p*s,k=s*(p*.5+.312+half*.5)
    wall(base,colour,a,k-(half-p-.624)/2,k+(half-p-.624)/2,y,y+h)
    sash(body,trim,a,{x,width:1.248,y,h,frame:0xb5ac8e,id:outer?223+s:168+s,small:true,trim:sand})
    for(let i=0;i<8;i++){
      const length=(i%2?.434:.545)
      stone.box(i===0?foot:0xab9072,a,s*(opening+length/2-.024),(i+.5)*spring/8,.067,length,spring/8-.012,.258)
    }
    stone.box(pale,a,s*(opening+.233),spring-.07,.122,.779,.147,.341)
    stone.box(foot,a,u,.268,.044,half-opening,.546,.166)
    for(let i=0;i<18;i++){
      const l=i%2?.591:.836
      raised(stone,i<2?foot:r()>.44?pale:0xc9ae88,a,s*(half-l/2+.033),.47*(i+.5),-.014,l,.463,.17,.036)
    }
    if(!outer)continue
    for(const q of [3.306,4.104]){
      const x=s*q
      stone.box(sand,a,x,4.33,.076,.287,8.231,.213)
      for(const [low,high] of [[.829,3.126],[3.673,5.973],[6.861,8.249]]){
        raised(stone,0xd5bc98,a,x,(low+high)*.5,.153,.178,high-low,.088,.027)
      }
      for(const l of [.541,3.329,6.593,8.349]){
        stone.box(pale,a,x,l,.099,.465,.271,.283)
        trim.stone.box(0xdac29d,a,x,l+.157,.155,.516,.069,.236)
      }
    }
  }
  if(outer){
    year(w,a)
    course(stone,pale,a,-half,half,6.399,[[0,0],[.081,.087],[.228,.087],[.249,.199],[.316,.214],[.358,0]])
  }
  course(stone,pale,a,-half-.146,half+.146,eaves-.393,[[0,0],[.079,.101],[.165,.111],[.224,.246],[.361,.297],[.376,0]])
}

function pavilion(w:YardWork,a:Frame,outer:boolean){
  const {body}=w
  face(w,a,outer)
  pitched(body,[a.point(-half,0),a.point(half,0),a.point(half,-block),a.point(-half,-block)],
    eaves,5.744,outer?0xad5534:0x9a4c30,.601)
  for(const s of sides){
    const end=frame(a.point(s*half,0),-s*a.dz,s*a.dx)
    const u=(s-1)*block*.5
    wall(body.stone,sand,end,u,u+block,.018,crown)
    wall(body.get('render'),0xd6b98a,end,u,u+block,crown-.041,eaves)
    body.stone.box(pale,end,u+.5*block,eaves-.163,.063,block,.247,.251)
  }
  const back=frame(a.point(0,-block),-a.dx,-a.dz)
  wall(body.get('render'),0xb59a71,back,-half,half,crown-.031,eaves)
  body.stone.box(pale,back,0,eaves-.167,.082,half*2,.253,.254)
  for(const s of sides){
    const end=frame(a.point(s*(opening-.142),-2.416),s*a.dz,-s*a.dx)
    plank(w,end,.131,1.968,3.086,red)
    for(const y of [.913,2.411])rod(w.trim.iron,dark,end.pos(0,y,-.036),end.pos(0,y,.178),.043)
  }
}

export function port(w:YardWork){
  const {body,trim}=w
  vault(w,f,depth,.021,opening,spring,archRise,8)
  pavilion(w,f,true)
  pavilion(w,inside,false)
  body.get('graniteSetts').box(0xbfab8c,f,0,crown-.14,-depth/2,2*half+.028,.28,depth-.52)
  for(const s of sides){
    const length=depth-2*block
    body.stone.box(foot,f,s*half,crown*.497,-depth/2,.27,crown,length+.061)
    const y=crown+.462
    body.stone.box(sand,f,0,y,cross+walkway*s,half*2,.931,.393)
    body.stone.box(pale,f,0,y+.483,cross+walkway*s,half*2+.074,.16,.51)
    for(const u of sides){
      trim.stone.box(foot,f,u*(half-.19),y,cross+walkway*s,.486,1.122,.511)
      trim.stone.box(pale,f,u*(half-.19),y+.598,cross+walkway*s,.617,.171,.61)
    }
  }
}

export function porter(w:YardWork){
  const {face:a,w:width,p,depth:d}=guard
  const style:Exterior={family:'render',colour:0xe6b150,sash:0xf1dfbd,wood:0x893523,cap:0xf2e5c4,
    bays:5,rows:[[.727,2.477]],door:[2],shutter:[0,1,3,4],surrounds:true}
  buildWing(w,{p},{front:style,back:style,end:{...style,bays:3,door:[]},
    roof:{tile:0xac5534,high:3.325,rise:3.961,hip:.647,stacks:[.41]}},1724)
  for(const x of [.224,width-.224,width*.4+.241,width*.6-.241]){
    for(let i=0;i<9;i++){
      const b=shifted(a,x,.048)
      w.body.stone.box(0xe8d8b8,b,0,.172+i*.343,.036,i%2?.467:.626,.273,.142)
    }
  }
  // The short end faces the arch and is visible from the middle of the road.
  const b=frame(p[3],a.dz,-a.dx)
  wall(w.body.get('render'),style.colour,b,0,d,.006,3.181,.037)
  for(const x of [.284,d-.284])
    for(let i=0;i<9;i++)w.body.stone.box(0xe1ccaa,b,x,.172+i*.343,.116,i%2?.467:.626,.275,.164)
}
