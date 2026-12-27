import {along,dist,random,type Frame,type P} from '../geometry'
import {plankDoor,sash,shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {depth,face,half,lodge} from './site'

const lime=0xe0c18c,tar=0x49332a,oak=0x685039,shutter=0x476259
const tile=0x8e4a32,middle=-depth/2

// The lowest course of tiles flares out over the exposed tails of the
// rafters. The short hips leave enough of the loft gables for lights.
function roof({body,trim}:YardWork){
  const at=face.pos
  const side=half+.247
  const sweep=[
    {n:3.331,y:2.398,x:side,v:0},
    {n:2.85,y:2.671,x:side,v:.278},
    {n:.984,y:5.173,x:side,v:1.846},
    {n:0,y:6.492,x:side-1.136,v:2.673}
  ]
  const seed=random(1830613)
  for(const s of sides){
    const panels=sweep.map(({n,y,x,v})=>({
      a:at(-s*x,y,middle+s*n),b:at(s*x,y,middle+s*n),
      left:[(side-x)*.475,v] as P,right:[(side+x)*.475,v] as P
    }))
    for(let i=1;i<panels.length;i++){
      const lo=panels[i-1],hi=panels[i]
      body.roof.tri(tile,lo.a,hi.a,hi.b,lo.left,hi.left,hi.right)
      body.roof.tri(tile,lo.a,hi.b,lo.b,lo.left,hi.right,lo.right)
    }
    const last=panels[2],apex=panels[3].b
    body.roof.tri(0x935039,last.b,apex,at(s*side,5.173,middle-s*.984),[0,0],[.468,.87],[.936,0])
    for(const t of sides){
      const hip=at(s*side,5.173,middle+t*.984)
      rod(body.wood,0x964f35,hip,apex,.081,8)
      const foot=at(s*side,2.369,middle+t*3.332)
      const lip=at(s*side,2.635,middle+t*2.85)
      beam(body.wood,oak,foot,lip,.119,.133)
      beam(body.wood,oak,lip,hip,.123,.155)
      beam(trim.wood,tar,at(s*(side-.128),2.531,middle+t*2.849),
        at(s*(side-.128),5.113,middle+t*.984),.21,.107)
    }
    body.wood.box(tar,face,0,2.329,middle+s*3.283,2*side,.123,.104)
    for(let i=-8;i<=8;i++){
      const x=i*.602
      beam(body.wood,oak,at(x,2.517,middle+s*2.794),at(x,2.249,middle+s*3.256),.104,.126,.008)
    }
    const gutter=at(-side,2.372,middle+s*3.322)
    for(let i=0;i<35;i++){
      const x=(i+.45)*side*2/35
      const end=at(x-side,2.374+.01*seed(),middle+s*(3.348+.02*seed()))
      rod(trim.wood,i%3?0x874631:0x9a583b,end,[end[0]+face.dx*.128,end[1],end[2]+face.dz*.128],.026,5)
    }
    beam(body.wood,tar,gutter,at(side,2.372,middle+s*3.322),.083,.076,0)
  }
  rod(body.wood,0x87422c,at(1.136-side,6.491,middle),at(side-1.136,6.491,middle),.106,9)
  for(let i=-10;i<=10;i++){
    const x=i*.384
    rod(trim.wood,0x9c5e40,at(x,6.493,middle),at(x+.026,6.493,middle),.112,9)
  }
  const flue=body.get('red')
  flue.box(0xa3674c,face,-1.617,6.575,middle,.669,1.825,.582)
  body.wood.box(0x4a443d,face,-1.617,6.079,middle,.817,.126,.689)
  for(const [h,w]of [[7.216,.749],[7.324,.806]])flue.box(0x946552,face,-1.617,h,middle,w,.108,w-.087)
  body.stone.box(0x776551,face,-1.617,7.435,middle,.807,.118,.718)
  body.wood.box(0x2a211e,face,-1.617,7.497,middle,.46,.017,.399)
}

function loft({body,trim}:YardWork,f:Frame){
  const b=body.get('render'),p=f.pos
  const y=2.627,h=5.181,c=0xdec89e
  const panel=(a:number,l:number,r:number,d:number)=>{
    b.tri(c,p(a,y,0),p(l,h,0),p(r,h,0),[a,20.2],[l,20.8],[r,20.8])
    b.tri(c,p(a,y,0),p(r,h,0),p(d,y,0),[a,20.2],[r,20.8],[d,20.2])
  }
  for(const s of sides){
    panel(.451*s,.451*s,.975*s,2.863*s)
    beam(body.wood,tar,p(s*2.84,y,.038),p(s*.96,h,.038),.122,.135)
    body.wood.box(tar,f,s*.519,(y+h)/2,.031,.114,h-y,.126)
    beam(body.wood,oak,p(s*2.238,2.653,.047),p(s*.585,4.87,.047),.093,.101)
  }
  wall(b,lime,f,-.452,.452,y,3.126)
  wall(b,lime,f,-.452,.452,4.212,h)
  sash(body,trim,f,{x:0,width:.904,y:3.126,h:1.086,id:6824,frame:0xa9aea1})
  body.wood.box(tar,f,0,4.304,.042,2.986,.109,.114)
  body.wood.box(oak,f,0,5.099,.088,2.152,.127,.237)
  for(const s of sides)trim.wood.box(0x443329,f,s*.187,4.637,.011,.094,.253,.03)
}

function casements(work:YardWork,f:Frame,index:number,span:number,lights:number[]){
  const {body,trim}=work
  const wallFace=body.get('render')
  const width=span<6?.837:.969
  const y=.79,h=1.179
  const left=-span*.5,right=span*.5
  wall(wallFace,lime,f,left,right,.34,y)
  wall(wallFace,lime,f,left,right,y+h,2.667)
  let edge=left
  lights.forEach((x,i)=>{
    wall(wallFace,lime,f,edge,x-width/2,y,y+h)
    sash(body,trim,f,{x,width,y,h,id:1833+index*17+i,frame:0xe1d8b8})
    edge=x+width/2
    for(const s of sides){
      trim.wood.box(0x6b5843,f,x+s*(width/2+.033),y+h/2,.022,.064,h+.16,.076)
    }
    body.wood.box(oak,f,x,y+h+.063,.03,width+.164,.108,.103)
    if(i===0&&index!==1){
      for(const s of sides){
        const u=x+s*(width*.762+.047)
        raised(trim.wood,shutter,f,u,y+h/2,.087,width*.483,h,.065,.016)
        for(const z of [-1,0,1])trim.wood.box(0x5c7063,f,u+z*.127,y+h/2,.149,.112,h-.039,.026)
        for(const t of [.18,.984]){
          trim.wood.box(shutter,f,u,y+t,.177,width*.474,.081,.044)
          trim.iron.box(0x392f2a,f,u-s*.054,y+t,.202,width*.348,.029,.019)
        }
      }
    }
  })
  wall(wallFace,lime,f,edge,right,y,y+h)
  for(const v of [.367,2.21,2.578])body.wood.box(tar,f,0,v,.038,span+.036,.123,.119)
  const posts=index===0?[-2.799,-1.219,.261,1.68,3.552]:[-span/4,0,span/4]
  for(const x of [left,...posts,right]){
    if(lights.some(u=>Math.abs(u-x)<width/2+.051))continue
    body.wood.box(tar,f,x,1.479,.026,.117,2.341,.158)
    trim.wood.box(oak,f,x-.023,1.642,.111,.022,1.903,.016)
  }
  const count=Math.ceil(span/.814)
  const tones=[0x8a8070,0x726857,0x9f907c,0x92816d,0x847765]
  for(let i=0;i<count;i++){
    const x=left+(i+.5)*span/count
    body.stone.box(tones[(index+i)%tones.length],f,x,.142,.017,span/count-.004,.401,.186)
  }
}

export function cottage(work:YardWork){
  const {body,trim}=work
  const windows=[[-3.598,-2.011,-.489,.969],[-.814,.814],[-3.131,-.807,1.51,3.134],[-.727]]
  for(let i=0;i<4;i++){
    const a=lodge[i],b=lodge[(i+1)%4]
    const f=along([(a[0]+b[0])/2,(a[1]+b[1])/2],b)
    casements(work,f,i,dist(a,b),windows[i])
    if(i%2)loft(work,f)
  }
  plankDoor(body,shifted(face,0,.074),2.648,1.115,.196,1.869,0x39594f)
  for(const [x,y,w,h] of [[2.648,1.014,.879,.089],[2.648,.334,.879,.123],[2.648,1.938,.887,.086]]){
    raised(trim.wood,0x496861,face,x,y,.184,w,h,.032,.011)
  }
  body.stone.box(0x8e8067,face,2.648,.075,.22,1.531,.224,.461)
  trim.stone.box(0xb4a489,face,2.648,.183,.249,1.508,.031,.457)
  beam(body.wood,oak,face.pos(4.813,.44,.066),face.pos(3.622,2.196,.066),.111,.108,.009)
  roof(work)
}
