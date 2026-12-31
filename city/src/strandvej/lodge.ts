import {leaf} from '../archway'
import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import {box} from '../faelled/site'
import {floor,iron,type Yard} from '../faelled/yard'
import {along,dist,frame,type Frame} from '../geometry'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam} from '../timbers'
import {buildWing,front,type Exterior} from '../wing'
import {prop} from '../world'
import {others,road} from './site'

const buff=0xf3d690,white=0xf7ebce,tile=0xb9613a
const house=others[5],lodge=others[8]

// A narrow path runs between the lake and the two open windows in
// Købke's painting. Swing the tall leaves back against the plaster.
function lakeside(w:Yard,f:Frame,o:Hole,pair:boolean){
  const {x,y,h,w:width}=o,{body,trim}=w
  const p=f.pos,half=width*.5,mid=y+h*.5,top=y+h
  recess(body.stone,f,o,0xc3a77f,.352)
  body.stone.box(0xc9ae87,f,x,y-.054,-.153,width+.165,.122,.69)
  wall(body.wood,0x42322b,f,x-half-.42,x+half+.42,y,top,-1.082)
  for(const a of [y,top]){
    body.wood.quad(0x765540,p(x-half,a,-.35),p(x+half,a,-.35),
      p(x+half+.42,a,-1.082),p(x-half-.42,a,-1.082))
    body.wood.box(white,f,x,a,-.019,width+.121,.069,.097)
  }
  for(const s of sides){
    const u=x+s*half
    body.wood.quad(0x896746,p(u,y,-.35),p(u,top,-.35),p(u+s*.42,top,-1.082),p(u+s*.42,y,-1.082))
    body.wood.box(white,f,u,mid,-.037,.074,h,.138)
    const open=pair||s===1
    const leaf=along(f.point(u,.027),f.point(u+(open?s:-s),open?.434:.027))
    for(const z of [.022,half-.019])trim.wood.box(white,leaf,z,mid,0,.043,h,.045)
    for(let i=0;i<=4;i++)trim.wood.box(white,leaf,half*.5,y+h*i/4,0,half,i%4?.029:.051,.052)
    body.get('crownGlass').quad(0xc8d7d2,leaf.pos(0,y,0),leaf.pos(0,top,0),
      leaf.pos(half,top,0),leaf.pos(half,y,0),1,4)
    if(open)rod(trim.iron,iron,p(u-s*.168,y+.026,0),leaf.pos(half-.088,y+.026,0),.01)
    // A linen curtain behind the deep reveal remains sheltered from the gusts.
    w.cloth.patch(9,8,.411,{field:0xf0dcbd,trim:0xc9b58e,braid:1},(u,v)=>{
      const tie=Math.min(1,Math.abs((v-.743)*1.346))
      const pull=.14+tie*(s===1?.622:.43)
      const wave=16.78*u+x+v
      return {p:p(x+s*(half+.024-u*pull),top-h*v+.04+.031*Math.cos(wave)*v,-.389+.048*Math.sin(wave)),
        grain:[u*.411,v*h],slack:.057*u*v,hem:h*(1-v)}
    })
  }
  const u=x+(pair?-.19:.31),n=-.071
  dress(f)('plantpot',u,y+.012,n,.693)
  leafy(trim,f,u,n,y+.206,.367,.393)
  for(let i=-1;i<=1;i++)rose(trim,f,u+i*.066,n+.053,y+.469-i*i*.046,.044,pair?0xb9442b:0xe9c291)
}

// The low roof presents its whole red slope to the water. Its ridge
// crosses the road axis, leaving the upper storey behind it visible.
function cottage(w:Yard){
  const {p,f,d,w:width}=house
  const {body,trim}=w
  const base=floor(f),height=3.209,high=base+height,rise=3.282
  const profile:Exterior={family:'render',colour:buff,sash:white,wood:0x54604d,cap:0xd9b973,bays:4,rows:[[.892,2.553]]}
  const land=along(p[0],p[1]),end=along(p[1],p[2]),rear=along(p[2],p[3])
  const windows=[d*.214,d*.68].map(x=>({x,y:base+.963,w:1.291,h:1.491}))
  pierced(body.get('render'),end,d,buff,high,windows,base-.024)
  for(const [i,o] of windows.entries())lakeside(w,end,o,!i)
  w.raise(base,()=>{
    front(w,land,width,height,{...profile,door:[2]},591)
    front(w,rear,width,height,{...profile,door:[3]},622)
    front(w,along(p[3],p[0]),d,height,{...profile,bays:2},615)
  })
  body.stone.box(0x897562,f,0,base-.04,0,width+.077,.582,d+.088)
  body.stone.box(0xb19369,land,width*.625,base+.058,.179,1.956,.22,.435)
  const span=d/2+.24,run=width/2+.352,peak=high+rise
  for(const s of sides){
    const edge=(t:number)=>f.pos(s*run,high,span*t)
    const top=(t:number)=>f.pos(0,peak,span*t)
    const cap=(u:number,h:number)=>f.pos(u,h,s*d/2)
    const rake=high+rise*(1-width/(run*2))
    body.get('render').quad(buff,cap(-width/2,high),cap(-width/2,rake),cap(width/2,rake),cap(width/2,high))
    body.get('render').tri(buff,cap(-width/2,rake),cap(0,peak),cap(width/2,rake))
    beam(body.wood,0xe1c38a,edge(s),top(s),.131,.184)
    beam(body.wood,0xe1c38a,f.pos(-s*run,high,span*s),top(s),.131,.184)
    beam(body.wood,0x76402b,edge(-1),edge(1),.124,.126)
    body.roof.quad(tile,edge(-1),top(-1),top(1),edge(1),span/1.09,Math.hypot(run,rise)/2.07)
    const rafters=Math.round(d/.665)
    for(let i=0;i<rafters;i++){
      const n=d*((i+.5)/rafters-.5)
      beam(trim.wood,0x8c633e,f.pos(s*(run-.479),high+.077,n),f.pos(s*run,high-.12,n),.094,.139,0)
    }
  }
  rod(body.wood,0xac603c,f.pos(0,peak,-span),f.pos(0,peak,span),.126,10)
}

function summerHouse(w:Yard){
  const {p,w:width,d,f}=lodge
  const colour=0xe8c684
  const face:Exterior={family:'render',colour,wood:0x4d5539,sash:white,cap:0xd7b782,
    bays:6,rows:[[.87,2.677],[3.783,5.691]]}
  const base=floor(f),end={...face,bays:3}
  w.raise(base,()=>buildWing(w,lodge,{
    front:{...face,door:[3],shutter:[0,5]},back:{...face,door:[1]},end,otherEnd:end,
    roof:{tile:0x8a472e,high:6.326,rise:3.691,hip:.488,stacks:[.041,.923]}
  },1473))
  w.body.stone.box(0x877967,f,0,base-.023,0,width+.07,.709,d+.08)
  const g=along(p[0],p[1])
  w.body.stone.box(0x93806a,g,width*3.5/6,base+.023,.171,1.871,.293,.485)
  for(const s of sides){
    const u=s*(width*.5-.122)
    w.body.stone.box(0xe4c99c,f,u,base+3.274,d*.5+.047,.239,5.88,.153)
    for(let i=0;i<12;i++)w.trim.stone.box(0xefdbaf,f,u,base+.611+i*.46,d*.5+.107,.364,.417,.093)
    w.body.stone.box(0xdac297,f,0,base+3.294,s*(d*.5+.053),width,.092,.183)
  }
}

export function lakeHouses(w:Yard){
  cottage(w)
  summerHouse(w)
  finishDomestic(w.trim)
  const a=lodge.p[1],b=house.p[0]
  const f=along(a,b),length=dist(a,b),base=floor(f)
  for(const s of sides){
    const u=length*.5+s*(length*.5-.148)
    w.body.wood.box(0x705238,f,u,base+1.162,-.124,.251,2.458,.236)
    w.trim.wood.box(0xb4915f,f,u,base+2.381,-.124,.309,.109,.297)
    prop(box(f,u,-.124,.251,.236))
    // The fronts meet at a skew angle, but the leaves swing right
    // round, parallel to the path through the yard.
    const side=frame(f.point(u-s*.128,-.095),road.dz,-road.dx)
    w.raise(base,()=>leaf(w.trim,side,length*.5-.288,2.183,0x705339,s))
  }
}
