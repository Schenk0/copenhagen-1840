import {type Plan} from '../courts'
import {type Frame,along} from '../geometry'
import {hip} from '../hip'
import {hang} from '../archway'
import {arch,archFace,bead,cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pilaster,pediment} from '../order'
import {pierced} from '../palace/masonry'
import {dormer} from '../pitched'
import {front,type YardWork} from '../wing'
import {doorLeaf,reveal} from '../holmen/stonework'
import {plank} from '../holmen/yard/exterior'
import {office,frontStore,deep,pair,gateSpan,gap,spring,rise,depth,gate} from './site'

export const brick=0xa6644b,sand=0xceba97,lime=0xdecbaa,oak=0x53402e
const ash=0x847968,eave=11.687,blackTile=0x454541
const lights:[number,number][]=[[1.141,3.396],[5.143,7.916],[9.175,10.673]]
const middle=pair/2

function roof({body}:YardWork,p:Plan,west:boolean){
  const f=along(p[0],p[1]),a=1.331,d=deep
  const shoulder=[f.point(a,-a),f.point(pair-a,-a),f.point(pair-a,-d+a),f.point(a,-d+a)]
  const ridge=[f.point(5.041,-d/2),f.point(pair-5.041,-d/2)]
  hip(body,p,shoulder,[0,1,2,3],eave,2.669,blackTile)
  const stack=hip(body,shoulder,ridge,[0,1,1,0],eave+2.669,2.406,blackTile)
  if(west)for(const r of [.127,.5,.873])stack(0,r,.887,.777,0xb87e59)
  const back=along(p[2],p[3])
  for(const s of sides){
    dormer(body,f,middle+s*8.371,eave,-.454,634+s,true,blackTile)
    dormer(body,back,middle+s*7.921,eave,-.454,621+s,true,blackTile)
    body.wood.box(ash,s===1?f:back,middle,eave+2.621,-a+.085,pair-2*a+.227,.178,.331)
  }
  if(!west)rod(body.iron,oak,f.pos(4.981,eave+5,-d/2),f.pos(4.981,eave+6.621,-d/2),.037)
}

// The older front retains its curved tympanum. At the eastern end the
// later warehouse carries a triangular pediment over a matching order.
function gable({body,trim}:YardWork,f:Frame,round:boolean){
  const y=eave+.158,r=5.963
  if(round){
    const curve=archFace(f,middle,y,r,2.661)
    for(let i=0;i<42;i++){
      const a=i/42*Math.PI,b=(i+1)/42*Math.PI
      body.stone.tri(sand,curve(a,0,.197),curve(b,0,.197),f.pos(middle,y-.119,.197))
    }
    for(const [u,z,w] of [[-.242,.186,.147],[-.103,.198,.087],[-.029,.184,.131],[.072,.166,.082]])
      bead(body.stone,lime,curve,u,z,w,44)
    const crest=archFace(f,middle,y+.987,.588,.926)
    bead(trim.stone,lime,crest,0,.223,.126)
    for(const s of sides){
      trim.stone.box(lime,f,middle+s*.61,y+.744,.276,.127,.581,.14)
      for(let j=0;j<4;j++){
        const w=.842+j*.414
        const a=archFace(f,middle+s*(1.182+j*.402),y+.229,w,.544+j*.164)
        bead(trim.stone,j%2?sand:lime,a,0,.224,.111)
      }
    }
  }else{
    pediment(body,f,middle,y,.136,r,2.795,lime)
    trim.stone.box(sand,f,middle,y+.831,.127,2.362,1.66,.191)
    sash(body,trim,shifted(f,0,.369),{x:middle,y:y+.2,width:1.306,h:1.21,id:175,frame:ash,trim:lime})
  }
}

function formal(work:YardWork,f:Frame,officeSide:boolean,rear=false){
  const {body,trim}=work
  const xs=[1.639,4.114,7.501,9.864,middle,pair-9.864,pair-7.501,pair-4.114,pair-1.639]
  const bays=xs.flatMap((x,i)=>lights.map(([y,top],row)=>{
    const main=i>=2&&i<=6
    const door=officeSide&&!row&&(rear?i===0||i===8:i===2||i===6)
    return {x,y:door?.329:y,w:door?1.72:row===1&&main?1.587:1.34,
      h:door?3.171:top-y,row,i,main,door}
  }))
  pierced(body.get('red'),f,pair,officeSide?brick:0x9e5e47,eave,bays)
  body.stone.box(ash,f,middle,.122,.042,pair,.357,.167)
  course(body.stone,sand,f,0,pair,4.13,[[-.281,-.042],[-.281,.068],[-.162,.078],
    [-.129,.134],[-.058,.164],[.027,.239],[.121,.239],[.148,.134],[.161,-.031]])
  for(const q of bays){
    const {x,y,w,h,row,i,main,door}=q
    if(door){
      doorLeaf(work,f,q,.235,oak)
      for(const s of sides)raised(trim.stone,lime,f,x+s*(w/2+.11),y+h/2,.016,.257,h+.137,.18,.034)
      body.stone.box(sand,f,x,y+h+.043,.117,w+.65,.189,.327)
      for(let j=0;j<2;j++)body.stone.box(ash,f,x,.081+j*.091,.423-j*.145,w+.852-j*.142,.169+j*.132,.902-j*.299)
      continue
    }
    sash(body,trim,f,{x,y,width:w,h,id:1700+(rear?91:0)+4*i+row,frame:0xe6dabe,
      small:true,arch:main&&row===1,trim:main&&row===1?sand:undefined})
    if(row===1&&main){
      course(trim.stone,lime,f,x-.959,x+.959,y-.18,[[-.224,.013],[-.221,.143],[-.145,.192],[-.038,.232],[.015,.227]])
    }
  }
  for(const u of [.381,5.896,pair-5.896,pair-.381])pilaster(body,trim,f,u,4.251,11.284,sand)
  cornice(body,f,pair,eave,lime,true)
  if(!rear)gable(work,f,officeSide)
}

function shortEnd(work:YardWork,f:Frame,storage:boolean){
  const {body,trim}=work
  if(!storage){
    front(work,f,deep,eave,{family:'red',colour:brick,cap:sand,rows:lights,bays:4},218)
    body.stone.box(sand,f,deep*.5,4.135,.047,deep,.236,.197)
    return
  }
  const openings=Array.from({length:3},(_,i)=>(i+.5)*deep/3).flatMap(x=>
    [0,1,2,3].map(row=>({x,y:row?1.093+2.673*row:.132,w:row?1.134:2.477,h:row?1.227:2.52,row})))
  pierced(body.get('red'),f,deep,0x965138,eave,openings)
  for(const a of openings){
    if(a.row)sash(body,trim,f,{x:a.x,width:a.w,y:a.y,h:a.h,id:491+a.row,frame:ash,small:true})
    else{
      reveal(work,f,a,.242)
      plank(work,f,{...a,tone:0x584735},-.209)
      arch(body.stone,0x84472d,archFace(f,a.x,a.y+a.h-.086,a.w*.5,.356),0,.136,.01,.101,13)
    }
  }
  cornice(body,f,deep,eave,sand)
}

export function paired(work:YardWork){
  for(const r of [office,frontStore]){
    const {face:f,p}=r
    const west=r===office
    formal(work,f,west)
    const yard=along(p[2],p[3])
    if(west)formal(work,yard,true,true)
    else front(work,yard,pair,eave,{family:'red',colour:0x9d543a,cap:sand,sash:0xbdae8b,
      rows:[[.762,2.28],[3.694,5.02],[6.373,7.823],[9.047,10.218]],bays:8,door:[0,1,4,7],wood:oak},261)
    shortEnd(work,along(p[1],p[2]),!west)
    shortEnd(work,along(p[3],p[0]),!west)
    roof(work,p,west)
  }
}

export function archway(work:YardWork){
  const {body,trim}=work,[a,b,c,d]=gate.p
  const f=along(a,b),rear=along(c,d)
  const span=2*gap,cap=4.273
  for(const g of [f,rear]){
    const hole={x:gap,y:-.04,w:gateSpan*2,h:spring+rise+.04,rise}
    pierced(body.get('red'),g,span,brick,cap,[hole])
    reveal(work,g,hole,depth*.5,sand)
    const at=archFace(g,gap,spring,gateSpan,rise)
    bead(body.stone,sand,at,0,.002,.148)
    arch(trim.stone,sand,at,.067,.191,.041,.117,17)
    for(const s of sides){
      const u=gap+s*(gateSpan+.136)
      body.stone.box(sand,g,u,spring*.5,.067,.277,spring,.201)
      raised(body.stone,ash,g,u,.321,.039,.384,.736,.221,.044)
      const x=gap+3.474*s
      if(g===rear){
        body.wood.box(0x413526,g,x,1.744,.029,1.228,2.764,.065)
        for(let i=0;i<8;i++)trim.wood.box(oak,g,x+(i-3.5)*.136,1.744,.076,.129,2.608,.082)
      }else{
        wall(body.stone,sand,g,x-.841,x+.841,.682,3.541,.027)
        wall(body.get('red'),brick,g,x-.726,x+.726,.78,3.427,.059)
      }
    }
    body.roof.quad(0xa34b2c,g.pos(-.064,cap,-depth/2),g.pos(span+.064,cap,-depth/2),
      g.pos(span+.064,cap-.33,.219),g.pos(-.064,cap-.33,.219),.38,4.84)
    body.wood.box(0x625448,g,gap,cap-.391,.083,span,.128,.321)
  }
  hang(trim,f,gap,2*gateSpan,2.661,.19,Math.PI*.523,0x56503d)
}
