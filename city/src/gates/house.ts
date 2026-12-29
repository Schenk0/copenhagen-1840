import {lodgeDetail} from '../porte/lodge'
import {type Frame,random} from '../geometry'
import {arch,archFace,bead,cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised} from '../moulding'
import {dormer,pitched} from '../pitched'
import {mark} from '../rosenborg/royalMark'
import {archTop,pointed} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {crown,cross,depth,half,north as f,inside,outward} from './site'
import {lintel,lodge,opening,passage,rise,soffit,spring} from './plan'
import {ash,edge,lime,base,rim} from './passage'

const top=10.173
function windows({body,trim}:YardWork,a:Frame,l:number,r:number,bays:number[],id:number){
  const b=body.get('render')
  const low=crown+.835
  const height=2.073,width=id?1.062:1.415
  wall(b,lime,a,l,r,crown,low)
  wall(b,lime,a,l,r,low+height,top)
  let previous=l
  for(const [i,x] of bays.entries()){
    wall(b,lime,a,previous,x-width*.5,low,low+height)
    previous=x+width*.5
    sash(body,trim,a,{x,width,y:low,h:height,id:id+i+124,frame:0xe0d5bf,small:true,trim:id?undefined:0xc9a98b})
  }
  wall(b,lime,a,previous,r,low,low+height)
}

function town(w:YardWork){
  const {body,trim}=w
  const a=inside
  const stone=body.stone
  const r=random(1671)
  for(const s of sides){
    const x=(half+opening)*.5*s
    stone.box(base,a,x,crown/2,-.192,half-opening,crown,.34)
    for(let j=0;j<11;j++){
      const colour=[0xb89278,0xc0a086,0xc8a384][Math.floor(r()*3)]
      const y=j*.548+.272
      const w=j<8?half-opening:half-opening+.158
      stone.box(j===0?base:colour,a,x,y,-.021,w,.532,.109+.024*r())
      trim.stone.box(ash,a,x,y+.242,.019,w,.039,.056)
    }
  }
  archTop(stone,ash,pointed(a,0,spring,opening,rise),0,crown,28)
  rim(w,a)
  windows(w,a,-half,half,[-3.074,0,3.074],0)
  for(const y of [crown,top-.076])
    course(stone,edge,a,-half-.125,half+.125,y-.422,[[0,0],[.104,.103],[.148,.109],[.262,.236],[.371,.236],[.403,-.054]])
  for(const s of sides){
    const x=s*1.737
    for(const u of [x,s*(half-.164)]){
      stone.box(ash,a,u,8.208,.024,.241,3.712,.197)
      stone.box(edge,a,u,9.678,.073,.399,.176,.262)
    }
    stone.box(ash,a,s*3.217,10.289,-.051,2.994,.79,.498)
    stone.box(edge,a,s*3.236,10.689,0,3.097,.153,.618)
  }
  const head=archFace(a,0,11.551,1.919,.914)
  stone.box(ash,a,0,(11.551+top)/2,-.022,3.838,11.551-top,.721)
  for(let i=0;i<32;i++){
    const q=i*Math.PI/32,h=(i+1)*Math.PI/32
    for(const z of [-.382,.338])
      stone.tri(ash,a.pos(0,11.551,z),head(q,0,z),head(h,0,z))
  }
  arch(stone,edge,head,0,.13,-.453,.858,15,1)
  bead(trim.stone,edge,head,.116,.379,.043)
  for(const s of sides)
    stone.box(edge,a,1.984*s,10.771,-.013,.105,1.603,.81)
  mark(trim,a,10.933,.366,1.54)
}

function side(w:YardWork,s:number){
  const {body,trim}=w
  const a=outward(s)
  const stone=body.stone
  const from=-s*(-cross-.852),to=s*(cross+depth)
  const l=Math.min(from,to),r=Math.max(from,to)
  const bays=s>0?[-17.836,-14.629,-11.421,-8.207,-5.012]:[-12.593,-9.244,-5.936]
  windows(w,a,l,-passage,bays,37)
  windows(w,a,passage,r,s>0?[5.936,9.244,12.593]:[5.012,8.207,11.421,14.629,17.836],53)
  cornice(body,shifted(a,l,0),r-l,top-.203,edge)
  archTop(stone,ash,pointed(a,0,lintel,passage,soffit),0,top)
  const surround=archFace(a,0,lintel,passage,soffit)
  arch(stone,ash,surround,0,.304,0,.288,13)
  bead(trim.stone,edge,surround,.187,.273,.056)
  for(const j of sides){
    stone.box(ash,a,j*(passage+.127),7.384,.088,.276,2.127,.357)
    for(let i=0;i<7;i++)
      raised(trim.stone,edge,a,j*(passage+.139),crown+.147+i*.298,.239,.303,.288,.124,.021)
    stone.box(ash,a,j*2.424,8.224,-.047,.821,4.198,.476)
    trim.stone.box(base,a,j*2.436,10.522,-.083,.912,.31,.617)
  }
  stone.box(ash,a,0,10.131,-.057,5.631,.932,.668)
  course(stone,edge,a,-2.974,2.974,10.433,[[0,-.413],[.118,.419],[.254,.419],[.305,0]])
  dormer(body,a,s*10.177,top,-.391,41,true,0x62584e)
}

export function quarters(w:YardWork){
  town(w)
  for(const s of sides)side(w,s)
  const x=half,n=-.811
  const stack=pitched(w.body,[f.point(x,n),f.point(x,-depth),f.point(-x,-depth),f.point(-x,n)],
    top,3.057,0x716963,.438)
  stack(.115,0x916345,.823)
  stack(.803,0x9d694e,.764)
}

export function guardhouse(w:YardWork){
  const {x,n,d,w:width}=lodge
  const l=x-width/2,r=x+width/2,a=n-d/2,b=n+d/2
  const e:Exterior={family:'render',colour:0xbba582,sash:0xd9cdae,wood:0x575442,bays:5,rows:[[.942,2.49]]}
  buildWing(w,{p:[f.point(r,a),f.point(l,a),f.point(l,b),f.point(r,b)]},
    {front:{...e,door:[2]},back:e,end:{...e,bays:3},roof:{high:3.26,rise:3.439,tile:0x874631,hip:.647,stacks:[.82]}},121)
  lodgeDetail(w,shifted(inside,-x,-a-depth),width,2.49,0)
}
