import type {Frame,P,V} from '../geometry'
import {brass,cream,gilt,ivory,plaster,type Chapel} from '../latin/craft'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,tongue,turnings} from '../trinity/carving'
import {alongNave,cross,deck,east,floor,galleryEnd,half,masonry,nave,rail,stair,turn,wing} from './site'

const pearl=0xd4cbb6,grey=0x9a9386,light=0xe6dfcb,walnut=0x685039,bronze=0xad7436
const spring=9.213,upper=deck+stair.rise
const {cos,sin,PI}=Math
const depth=half-masonry-rail

function tiled(w:Chapel,f:Frame,length:number,width:number,offset:number){
  const count=Math.ceil(length/.89),cols=Math.ceil(width/.89)
  const p=f.pos
  for(let i=0;i<count;i++)for(let j=0;j<cols;j++){
    const a=offset+i*length/count,b=a+length/count
    const l=width*(j/cols-.5),r=l+width/cols
    const c=(i+j)%2?0xa29380:0xc2b6a4
    w.body.get('honed').quad(c,p(a,floor,l),p(a,floor,r-.009),p(b-.007,floor,r-.009),p(b-.007,floor,l))
  }
  w.body.stone.box(0x5c5144,f,offset+length*.5,.014,0,length,.247,width)
}

function cove(w:Chapel,f:Frame,length:number,vaults:number){
  const {body,trim}=w
  const p=f.pos,at=(a:number,s:number,end:boolean):V=>{
    const v=s*rail*cos(a)
    return p(end?length-3.051*sin(a):Math.abs(v),spring+3.084*sin(a),v)
  }
  for(const s of sides){
    for(let i=0;i<16;i++){
      const a=i*PI/32,b=(i+1)*PI/32
      body.get('whitewash').quad(plaster,at(a,s,false),at(b,s,false),at(b,s,true),at(a,s,true))
      rod(body.stone,ivory,at(a,s,false),at(b,s,false),.104,6)
      const point=(u:number,t:number)=>p(u,spring+3.02*sin(t),s*rail*cos(t))
      for(let j=0;j<vaults;j++){
        const u=(length-rail-3.217)*(j+1)/vaults+rail
        rod(trim.stone,ivory,point(u,a),point(u,b),.082,7)
      }
      body.get('whitewash').tri(plaster,p(length,spring,0),at(a,s,true),at(b,s,true))
    }
  }
}

function bay(w:Chapel,f:Frame,width:number,steps:number,hole=false){
  const {body,trim}=w
  const p=f.pos
  for(const [y,h] of [[deck,.38],[upper,.36],[spring,.308]]){
    const ceiling=y===spring
    const length=hole&&y===deck?width-(stair.top-stair.start):width
    if(hole&&y===deck){
      body.wood.box(pearl,f,stair.start*.5,y-h*.5,depth*.5,stair.start,h,depth)
      body.wood.box(grey,f,(stair.start+stair.top)*.5,y-h*.5,.252,stair.top-stair.start,h,.531)
      body.wood.box(pearl,f,stair.top+length*.5-stair.start*.5,y-h*.5,depth*.5,length-stair.start,h,depth)
    }else body.wood.box(pearl,f,width*.5,y-h*.5,depth*.5,width,h,depth)
    for(const [d,u,c]of [[h-.037,.081,grey],[h-.126,.039,light],[.038,.079,ivory]]){
      trim.wood.box(c,f,width*.5,y-d,-.103,width,u,.267)
    }
    if(ceiling)continue
    body.wood.box(light,f,width*.5,y+.119,-.048,width,.179,.146)
    body.wood.box(walnut,f,width*.5,y+.989,-.048,width,.087,.231)
    const rails=Math.ceil(width/.238)
    for(let i=0;i<rails;i++){
      const x=width*(i+.5)/rails
      const pt=f.point(x,-.048)
      body.wood.post(pearl,pt,y+.176,y+.98,.041,.039,5)
      turnings(trim.wood,light,f,x,-.048,[[y+.193,.079],[y+.393,.047],[y+.532,.079],[y+.673,.032],[y+.882,.068],[y+.952,.06]],5)
    }
  }
  for(let i=0;i<=steps;i++){
    const x=i*width/steps
    for(const y of [floor,deck,upper]){
      const head=y===upper?spring:stair.rise+y
      body.wood.box(grey,f,x,y+.347,0,.39,.721,.381)
      body.wood.box(light,f,x,y+.724,0,.423,.127,.432)
      const pt=f.point(x,0)
      body.wood.post(pearl,pt,y+.741,head-.305,.178,.14,8)
      for(const [h,r,c] of [[y+.836,.208,light],[head-.62,.181,grey],[head-.55,.202,light]]){
        trim.wood.post(c,pt,h,h+.047,r,r,8)
      }
      body.wood.box(light,f,x,head-.435,0,.446,.113,.444)
      if(i<steps)for(const s of sides){
        const u=s>0?x:x+width/steps
        beam(trim.wood,pearl,p(u,head-.708,0),p(u+s*.317,head-.379,0),.133,.096)
      }
    }
  }
}

// A flight on the organ side gives a sightline across both tiers to
// the choir. Its slope is shared by the feet and the camera.
function staircase({body,trim}:Chapel){
  const p=nave.pos
  const {start,top,inner,outer,count,rise}=stair
  const dx=(top-start)/count,dy=rise/count
  for(let i=1;i<=count;i++){
    const h=floor+i*dy,x=start+(i-.5)*dx
    body.wood.box(walnut,nave,x,floor+.5*i*dy,(inner+outer)*.5,dx+.015,i*dy,outer-inner)
    trim.wood.box(0x856548,nave,x-.015,h-.026,(inner+outer)*.5,dx+.061,.067,outer-inner+.097)
    for(const n of [inner,outer])body.wood.post(pearl,nave.point(x,n),h-.042,h+.887,.04,.031,7)
  }
  for(const n of [inner,outer]){
    beam(body.wood,walnut,p(start,floor+.941,n),p(top,deck+.945,n),.087,.079)
    for(const x of [start,top]){
      const y=x===start?floor:deck
      body.wood.box(pearl,nave,x,y+.51,n,.138,1.08,.145)
      sphere(trim.wood,walnut,nave,x,y+1.127,n,.111,7)
    }
  }
  for(const x of [top,galleryEnd]){
    const end=x===top?inner:outer
    body.wood.box(walnut,nave,x,deck+.982,(rail+end)*.5,.117,.127,end-rail)
    for(let n=rail;n<end;n+=.224)body.wood.post(pearl,nave.point(x,n),deck,deck+.941,.051,.041,6)
  }
}

export function galleries(w:Chapel){
  const {body}=w
  tiled(w,nave,east,half*2,0)
  for(const s of sides){
    const f=alongNave(cross,s*half,0,s)
    tiled(w,f,wing-half,half*2,0)
    cove(w,alongNave(cross,0,s,0),s>0?east-.723-cross:cross-.723,s>0?2:4)
    cove(w,alongNave(cross,0,0,s),wing-.726,2)
    const along=cross-rail
    const north=s===1
    bay(w,alongNave(north?0:along,s*rail,s,0),along,8,north)
    bay(w,alongNave(north?cross+rail:east-.703,s*rail,s,0),east-.703-cross-rail,4)
    for(const d of sides){
      const inset=wing-depth-.751
      const n=d*s<0?rail:inset
      bay(w,alongNave(cross+d*rail,s*n,0,-d),inset-rail,3)
    }
    const end=wing-depth-.751
    bay(w,alongNave(cross-s*rail,s*end,s,0),rail*2,2)
    // The west end carries the twin solid piers supporting the belfry.
    body.stone.post(grey,nave.point(4.021,3.368*s),floor,9.247,.465,.396,8)
    for(const y of [.873,3.073,6.163,8.967])body.stone.post(cream,nave.point(4.021,3.368*s),y-.17,y,.502,.49,8)
  }
  staircase(w)
}

function pew(w:Chapel,x:number,a:number,b:number,last=false){
  const {body,trim}=w
  const mid=(a+b)*.5,d=Math.abs(b-a)
  const edge=a<b?1:-1
  body.wood.box(0x6a4830,nave,x,.62,mid,.096,1.011,d)
  body.wood.box(0x92643e,nave,x,.595,mid,.771,.079,d)
  trim.wood.box(walnut,nave,x,1.111,mid,.181,.094,d)
  for(const n of [a,b]){
    body.wood.box(0x876349,nave,x+.278,.683,n,.663,1.107,.11)
    trim.wood.box(0xa07d59,nave,x+.278,1.243,n,.702,.054,.134)
    const f=alongNave(x+.278,n,(n===a?-1:1)*edge,0)
    raised(trim.wood,0x6b5137,f,0,.728,.044,.494,.671,.042,.022)
    // The carved shell finials were reused when the centre aisle was made.
    for(let i=-2;i<=2;i++){
      const p=f.pos
      w.fine.wood.tri(i%2?walnut:0x96734e,p(0,1.259,.021),p(i*.07-.041,1.451-.024*i*i,.031),p(i*.07+.051,1.447-.026*i*i,.013))
    }
  }
  if(last)body.wood.box(walnut,nave,x+.663,.67,mid,.112,1.136,d)
}

export function pews(w:Chapel){
  for(const s of sides){
    for(let i=0;i<14;i++)pew(w,6.79+.869*i,1.538*s,4.19*s,i===13)
    for(let i=0;i<6;i++)pew(w,19.271+.819*i,1.538*s,5.697*s,i===5)
    for(let i=0;i<2;i++)pew(w,22.386+.819*i,5.697*s,11.637*s,i===1)
    for(let i=0;i<3;i++)pew(w,29.027+.637*i,3.21*s,11.671*s,i===2)
  }
}

export function lustre(w:Chapel,f:Frame,x:number,n:number,y:number,length:number,k:number){
  const b=w.body.iron,t=w.trim.iron,at=f.point(x,n)
  b.post(bronze,at,y+.33*k,y+length,.036*k,.023*k,6)
  sphere(b,brass,f,x,y,n,.33*k,10)
  sphere(t,gilt,f,x,y-.276*k,n,.114*k,8,.192*k)
  for(const d of [.486,.935,1.448]){
    turnings(t,brass,f,x,n,[[y+(d-.316)*k,.053*k],[y+d*k,.156*k],[y+(d+.177)*k,.054*k]],9)
  }
  for(let i=0;i<18;i++){
    const a=PI*(i/6+i/23),g=turn(f,x,n,cos(a),sin(a))
    const h=y+(i%3?.487:1.26)*k,r=(i%3?1.124:.843)*k
    const path:P[]=[[0,0],[.211,.175],[.35,.174],[.463,-.032],[.76,-.221],[.909,-.161],[1,.09]]
    tongue(b,brass,g,0,h,0,path.map(([u,v])=>[r*u,k*v]),.028*k)
    turnings(t,brass,g,r,0,[[h,.047*k],[h+.087*k,.108*k],[h+.127*k,.103*k],[h+.151*k,.034*k]],7)
    w.trim.stone.post(0xead8b4,g.point(r,0),h+.138*k,h+.47*k,.038*k,.032*k,6)
  }
}
