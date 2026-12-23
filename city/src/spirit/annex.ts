import {along,dist,type Frame,type P} from '../geometry'
import {sash,sides} from '../mason'
import {course,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,iron,pier} from '../latin/craft'
import {leaf} from '../latin/openings'
import {ashlar,drab,oil,red,shadow} from './lights'
import {at,axis,chapelAt,chapelWidth,hospital,pt,side,tau} from './site'
import {ovalWindow} from './ward'

const lead=0x70706d,dark=0x63554a,slate=0x675f53,oak=0x4c4940

function limed(w:Chapel,f:Frame,a:number,b:number,h:number){
  const front=w.body.stone
  course(front,ashlar,f,a,b,h,[[-.323,-.173],[-.306,.067],[-.19,.126],[-.13,.157],[-.051,.311],[.062,.348],[.117,-.194]])
  course(front,shadow,f,a,b,.949,[[-1.064,-.074],[-1.028,.116],[-.707,.119],[-.673,.034],[-.089,.024],[-.072,.106],[.018,.117],[.043,-.021]])
  rod(w.trim.iron,lead,f.pos(a,h+.009,.314),f.pos(b,h+.009,.314),.056,8)
}
function entrance(w:Chapel,f:Frame,colour:number){
  const {body,trim}=w
  const p=f.pos
  body.stone.box(0x927c66,f,0,.108,.397,1.916,.219,.857)
  body.stone.box(grey,f,0,.214,.246,1.843,.187,.589)
  for(const s of sides){
    leaf(w,f,s*.417,.24,.286,.832,2.184,colour,3)
    trim.stone.box(drab,f,s*.953,1.451,.223,.181,2.361,.364)
    trim.stone.box(cream,f,s*.961,2.564,.234,.207,.158,.437)
    rod(trim.iron,iron,p(s*.748,.962,.467),p(s*.76,1.122,.432),.023)
  }
  trim.stone.box(0xad977f,f,0,2.691,.223,2.152,.129,.421)
  trim.stone.box(0xdac6a6,f,0,2.799,.199,2.313,.091,.537)
}

function griffenfeld(w:Chapel){
  const {body,trim}=w
  const [x,n]=chapelAt,r=chapelWidth,h=3.331
  body.get('render').post(oil,pt(x,n),-.154,h,r,r,44)
  turnings(body.stone,0x847667,axis,x,n,[[0,r+.116],[.269,r+.117],[.36,r+.069],[.863,r+.063],[.918,r+.081],[.943,r-.032]],44)
  turnings(body.stone,drab,axis,x,n,[[h-.281,r-.054],[h-.264,r+.044],[h-.221,r+.053],[h-.162,r+.12],[h-.113,r+.128],[h-.051,r+.236],[h+.054,r+.24]],44)
  const wall=(degrees:number)=>{
    const a=degrees*Math.PI/180
    return side(x+r*Math.sin(a),n+r*Math.cos(a),Math.cos(a),-Math.sin(a))
  }
  for(const d of [-127,-83,-38,7,93]){
    const f=wall(d)
    ovalWindow(w,f,0,1.863,.012,.629,.508)
    const p=f.pos
    for(const s of sides){
      trim.iron.tri(s>0?0x767453:0x434d52,p(s*.301,1.546,.051),p(s*.425,1.922,.054),p(s*.183,1.782,.046))
      trim.iron.tri(s<0?0x767453:0x434d52,p(s*.066,1.738,.054),p(s*.196,2.194,.047),p(s*.084,2.213,.059))
    }
  }
  entrance(w,wall(51),0x554937)
  // V. Tvede shows the lead cap before its later timber lift.
  const profile:P[]=[[h-.023,r+.317],[h+.171,r+.236],[h+.329,r+.04],[h+.477,r-.149],
    [h+.774,r-.399],[h+1.204,r-.729],[h+1.816,r-1.026],[h+2.357,r-1.483],
    [h+2.763,r-2.104],[h+3.01,r-2.636],[h+3.212,r-3.308],[h+3.279,.471],[h+3.291,0]]
  turnings(body.get('sheet'),lead,axis,x,n,profile,56)
  for(let i=0;i<28;i++){
    const a=i*tau/28
    const p=([h,v]:P)=>at(x+(v+.021)*Math.sin(a),h,n+(v+.021)*Math.cos(a))
    for(let j=1;j<profile.length-1;j++)rod(trim.iron,0x656465,p(profile[j-1]),p(profile[j]),.022,5)
  }
  sphere(trim.iron,lead,axis,x,h+3.296,n,.113,9,.096)
}

function littleChapels(w:Chapel){
  const {body,trim}=w
  const left=hospital.b,right=12.417,south=32.391,north=41.57
  const h=3.429,high=5.273,c=0xdfc79e
  const east=side(right,0,0,-1),back=side(0,north,1,0),front=side(0,south,-1,0)
  body.get('render').box(c,axis,(left+right)*.5,h*.5,(north+south)*.5,right-left,h+.063,north-south)
  for(const u of [33.607,35.804,38.129,40.392])ovalWindow(w,east,-u,1.931,0,.593,.432)
  ovalWindow(w,front,-10.193,1.931,0,.619,.471)
  for(const n of [south+.193,36.732,37.178,north-.212]){
    const x=-n
    body.stone.box(drab,east,x,1.738,.041,.301,3.124,.197)
    trim.stone.box(ashlar,east,x,2.729,.082,.483,.711,.189)
    trim.stone.box(cream,east,x,1.073,.116,.424,.147,.162)
  }
  for(const x of [8.387,12.181]){
    body.stone.box(drab,front,-x,1.738,.039,.309,3.114,.187)
    trim.stone.box(ashlar,front,-x,2.729,.086,.467,.707,.181)
  }
  limed(w,east,-north-.057,-south+.057,h)
  limed(w,front,-right-.063,-left,h)
  limed(w,back,left,right+.067,h)
  const metal=body.get('sheet')
  const s0=at(right+.37,h+.061,south-.318),s1=at(right+.37,h+.061,north+.306)
  const t0=at(left-.041,high,south+1.289),t1=at(left-.041,high,north-1.339)
  metal.quad(lead,s0,t0,t1,s1,9.813,4.931)
  for(const [a,b,n] of [[s0,t0,south-.318],[s1,t1,north+.306]] as const){
    metal.tri(lead,a,b,at(left-.071,h+.083,n),[0,0],[4.678,2.447],[4.678,0])
    rod(body.iron,slate,a,b,.058)
    rod(trim.iron,slate,at(left+.024,h+.036,n),b,.054)
  }
  for(let i=1;i<13;i++)rod(trim.iron,slate,at(right+.357,h+.082,south-.318+i*.751),at(left,high+.022,south+1.289+i*.504),.014,5)
}

function store(w:Chapel){
  const {body,trim}=w
  const left=hospital.a,right=hospital.b,y=hospital.end
  const [a,b]=[pt(left,45.142),pt(right,46.006)]
  const f=along(a,b),length=dist(a,b),h=2.927,high=5.961
  body.get('render').box(0xcbb58e,f,length*.5,h*.5,-1.487,length,h+.126,2.996)
  for(const x of [3.721,7.011]){
    body.wood.box(0x3f3d37,f,x,1.364,.086,2.782,2.704,.141)
    for(const s of sides){
      for(let j=0;j<8;j++){
        const u=x+s*(j+.5)*.167
        trim.wood.box(0x555044,f,u,1.366,.163,.163,2.686,.093)
      }
      for(const h of [.516,2.316]){
        const v=x+s*.894
        trim.iron.box(0x332c28,f,v,h,.227,.907,.089,.056)
        sphere(trim.iron,iron,f,v-s*.466,h,.262,.074,6)
      }
      trim.iron.box(iron,f,x+s*.109,1.366,.251,.079,.311,.064)
    }
    trim.wood.box(0x493c31,f,x,2.776,.106,2.897,.174,.262)
  }
  for(let i=-1;i<=1;i++){
    body.wood.box(0x443a2f,f,10.447+i*.529,1.071,.029,.491,1.221,.084)
    trim.wood.box(0x7d6953,f,10.447+i*.529,1.071,.082,.041,1.221,.051)
  }
  for(const x of [0,length]){
    const p=f.pos
    body.get('render').tri(0xc7ab85,p(x,h,-3.01),p(x,high,-3.01),p(x,h,.06))
    rod(trim.wood,dark,p(x,h,.264),p(x,high,-3.143),.087)
  }
  body.wood.box(dark,f,length*.5,h,.069,length+.091,.171,.264)
  const p=f.pos
  body.roof.quad(red,p(-.153,h,.261),p(-.153,high,-3.148),p(length+.146,high,-3.148),p(length+.146,h,.261),5.242,1.718)
  body.stone.box(grey,axis,(left+right)*.5,h-.243,y+.123,right-left,.480,.291)
}

function sacristy(w:Chapel){
  const {body,trim}=w
  const left=35.14,right=46.469,south=5.602,north=17.158
  const h=4.371,ridge=9.531,mid=(left+right)*.5,v=(north+south)*.5
  const east=side(right,0,0,-1),west=side(left,0,0,1),back=side(0,north,1,0)
  body.get('render').box(oil,axis,mid,h*.5,v,right-left-.472,h+.042,north-south-.508)
  function wall(f:Frame,a:number,b:number,starts:number[]){
    const shell=body.get('render')
    let l=a
    for(const x of starts){
      const size=.667
      pier(shell,oil,f,l,x-size,-.06,h+.038,-.126,.287)
      pier(shell,oil,f,x-size,x+size,-.06,1.068,-.126,.287)
      pier(shell,oil,f,x-size,x+size,2.725,h+.038,-.126,.287)
      sash(body,trim,f,{x,y:1.068,width:size*2,h:1.657,id:1936,frame:oak,small:true})
      l=x+size
    }
    pier(shell,oil,f,l,b,-.06,h+.038,-.126,.287)
    limed(w,f,a,b,h)
  }
  wall(west,south,north,[])
  wall(back,left,right,[41.081,43.798])
  wall(east,-north,-south,[-15.142,-12.33])
  ovalWindow(w,back,37.136,1.997,.042,.639,.492)
  for(const n of [12.867,15.484])ovalWindow(w,west,n,1.987,.046,.591,.454)
  entrance(w,side(right,8.885,0,-1),0x525343)
  const a=at(mid,ridge,v+.049)
  const roof=body.roof
  const corners=[at(left-.333,h+.063,north+.339),at(right+.367,h+.063,north+.339),
    at(right+.361,h+.063,south-.292),at(left-.329,h+.063,south-.292)]
  for(let i=0;i<4;i++){
    roof.tri(red,corners[i],a,corners[(i+1)%4],[0,0],[2.39,3.254],[4.778,0])
    rod(body.get('red'),0x8c4c37,corners[i],a,.116,8)
  }
  // Old staircase in the angle with the choir, retained above the hip.
  turnings(body.get('render'),oil,axis,36.815,6.826,[[5.012,1.362],[17.71,1.356],[17.815,1.46],[18.032,1.46],[18.14,1.526]],8)
  turnings(body.get('sheet'),0x5c7168,axis,36.815,6.826,[[18.061,1.611],[19.021,0]],8)
}

export function additions(w:Chapel){
  griffenfeld(w)
  littleChapels(w)
  store(w)
  sacristy(w)
}
