import {along,type Frame,type P} from '../../geometry'
import {face,house} from '../../holmen/yard/plan'
import {arch,archFace,sides} from '../../mason'
import {rod} from '../../moulding'
import {balustrade} from '../../order'
import {pitched} from '../../pitched'
import {sphere,turnings} from '../../trinity/carving'
import {glass,mezzanine} from '../../windows'
import type {YardWork} from '../../wing'
import {at} from '../garden/plan'
import {hood} from '../roofs'
import {eave,lowRoof,pearl,stone,tile} from './masonry'
import {axis,back,canal,court,east,end,front,gallery,service,limit,margin,north,recess,side,south,studio} from './plan'

const oxide=0x638278,verdigris=0x889d86
export const centre=12.691
const shoulder=centre*.5

// The copper hood over the cupola room has an oblong plan. The lower
// stages flatten towards the eaves before turning up into each cheek.
function cap(work:YardWork,f:Frame,rows:[number,number,number][],seams:number){
  const skin=work.body.get('sheet')
  let length=0
  for(let i=1;i<rows.length;i++){
    const [y,a,b]=rows[i-1],[h,c,d]=rows[i]
    const len=Math.hypot(y-h,a-c),v=length+len
    for(const s of sides){
      const cover=(wide:boolean)=>{
        const span=wide?a:b,w=wide?c:d
        const p=wide?f.pos(-a,y,s*b):f.pos(s*a,y,-b)
        const q=wide?f.pos(a,y,s*b):f.pos(s*a,y,b)
        const r=wide?f.pos(c,h,s*d):f.pos(s*c,h,d)
        const t=wide?f.pos(-c,h,s*d):f.pos(s*c,h,-d)
        skin.tri(oxide,p,q,r,[-span,length],[span,length],[w,v])
        skin.tri(oxide,p,r,t,[-span,length],[w,v],[-w,v])
        const n=Math.max(2,Math.round((wide?1:.64)*seams))
        for(let j=wide?0:1;j<(wide?n+1:n);j++){
          const u=j*2/n-1
          const a0=wide?f.pos(a*u,y,s*b):f.pos(s*a,y,b*u)
          const b0=wide?f.pos(c*u,h,s*d):f.pos(s*c,h,d*u)
          rod(work.trim.iron,oxide,a0,b0,.022,5)
        }
      }
      cover(true)
      cover(false)
    }
    length=v
  }
  const [y,a,b]=rows[rows.length-1]
  skin.quad(oxide,f.pos(-a,y,b),f.pos(a,y,b),f.pos(a,y,-b),f.pos(-a,y,-b),2*a,2*b)
}

function skylight(work:YardWork,f:Frame){
  const {body,trim}=work
  const p=f.pos
  const lo=12.801,hi=14.649
  body.iron.box(oxide,f,0,hi,0,2.883,.179,2.883)
  body.iron.box(oxide,f,0,lo+.106,0,2.573,.392,2.573)
  for(const s of sides){

    for(const u of [-1.117,0,1.117]){
      body.wood.box(verdigris,f,u,13.769,1.129*s,.214,1.809,.179)
      if(!u)body.wood.box(verdigris,f,1.129*s,13.769,0,.179,1.809,.214)
    }
  }
  const corners=[p(-1.11,13,1.11),p(1.11,13,1.11),p(1.11,13,-1.11),p(-1.11,13,-1.11)]
  for(let i=0;i<4;i++){
    const a=corners[i],b=corners[(i+1)%4]
    const r=along([a[0],a[2]],[b[0],b[2]])
    for(const x of [.555,1.665]){
      const ar=archFace(r,x,13.775,.438,.469)
      arch(trim.wood,verdigris,ar,0,.097,0,.116,9,1)
      for(let j=0;j<12;j++){
        const a=ar(Math.PI*j/12,0,.018),b=ar(Math.PI*(j+1)/12,0,.018)
        body.wood.quad(oxide,a,b,[b[0],hi,b[2]],[a[0],hi,a[2]])
      }
      const q=r.pos
      glass(body.panes,0xdedbc9,1171+i,q(x-.478,13,0),q(x-.478,14.251,0),q(x+.478,14.251,0),q(x+.478,13,0),mezzanine)
      for(const y of [13,13.85,13.456])body.wood.box(verdigris,r,x,y,.062,1.01,.047,.061)
      body.wood.box(verdigris,r,x,13.597,.042,.054,1.345,.055)
    }
  }
  cap(work,f,[[14.721,1.349,1.349],[14.883,1.239,1.239],[15.125,1.107,1.107],
    [15.319,.849,.849],[15.429,.521,.521],[15.462,.016,.016]],5)
  const gilt=0xc39b46
  turnings(body.iron,gilt,f,0,0,[[15.447,.127],[15.536,.142],[15.728,.085],[15.873,.164],[16.035,.112],[16.174,.043]],9)
  for(let j=0;j<5;j++){
    const a=j*1.257,point=(r:number,h:number)=>p(Math.cos(a)*r,h,Math.sin(a)*r)
    rod(trim.iron,gilt,point(.084,15.777),point(.221,16.086),.036,5)
  }
  sphere(trim.iron,gilt,f,0,16.137,0,.064)
}

function cupola(work:YardWork){
  const {body}=work
  const width=gallery.depth
  const f=along(at((studio+back)*.5,axis),at((studio+back)*.5,limit))
  const half=width*.5
  const dims:[number,number,number][]=[
    [10.727,shoulder+.237,half+.328],[10.824,shoulder+.101,half+.205],
    [10.994,shoulder-.071,half+.067],[11.238,shoulder-.209,half-.053],
    [11.646,shoulder-.513,half-.264],[12.042,shoulder-.925,half-.521],
    [12.361,shoulder-1.517,half-.873],[12.584,shoulder-2.117,half-1.216],
    [12.737,shoulder-2.973,half-1.673],[12.823,shoulder-4.817,half-2.243]
  ]
  cap(work,f,dims,16)
  skylight(work,f)
  for(const i of [0,2]){
    const {w,f}=face(gallery,i)
    const x=w*.5,ar=archFace(f,x,11.156,1.145,.796)
    arch(body.get('sheet'),oxide,ar,0,.23,-.81,1.336,15,1)
    for(let j=0;j<18;j++){
      const a=ar(j*Math.PI/18,0,.227),b=ar((j+1)*Math.PI/18,0,.227)
      body.wood.tri(0x463d2f,f.pos(x,10.741,.226),a,b)
    }
    body.iron.box(oxide,f,x,10.848,.147,3.682,.239,.671)
    for(const s of sides){
      const u=x+s*1.257
      body.iron.box(oxide,f,u,10.961,.166,.211,.551,.578)
      body.iron.tri(oxide,f.pos(x+2.331*s,10.736,.039),f.pos(u,11.659,.057),f.pos(u,10.736,.039))
    }
    sphere(body.stone,stone,f,x,11.171,.318,.183,8,.255)
  }
}

function balusters(work:YardWork,p:P,q:P){
  const f=along(p,q),w=Math.hypot(p[0]-q[0],p[1]-q[1])
  balustrade(work.body,work.trim,f,w*.5,w,.084,eave+.066,stone)
  for(const x of [0,w]){
    work.body.stone.box(stone,f,x,eave+.564,.036,.578,1.183,.544)
    work.body.stone.box(pearl,f,x,eave+1.103,.039,.693,.132,.671)
  }
}

export function roofs(work:YardWork){
  const {body}=work
  const canopy=house(at(recess,south),at(recess,north),court-recess)
  const stack=pitched(body,canopy.p,eave,5.276,tile,.452)
  for(const a of [.026,.294,.714,.983])stack(a,0xa18262,1.106)
  for(const x of [-10.411,0,10.411])hood(work,front.f,front.w*.5+x,eave,-.327,867,false)
  for(const h of [canal,service]){
    const line=h===canal
    const a=line?recess+.171:east,b=line?east:recess+.171
    const d=line?north:south
    const wing=house(at(a,d),at(b,d),side)
    const stack=pitched(body,wing.p,eave+.052,4.346,tile,.481)
    for(const t of [.217,.469,.724,.958])stack(line?t:1-t,0x92725c,.989)
    for(const x of [-19.358,-11.298,3.044,10.971])hood(work,h.f,line?x-end:east-x,eave,-.163,1014,false)
    // The corner pavilions project beyond the pitch of the main roof.
    body.get('sheet').quad(0x666456,h.f.pos(line?0:h.w,14.445,0),h.f.pos(line?4.817:h.w-4.817,14.445,0),
      h.f.pos(line?4.817:h.w-4.817,14.445,-side),h.f.pos(line?0:h.w,14.445,-side),4.817,side)
    const d2=line?margin:limit
    balusters(work,at(end,d),at(end,d2))
    for(const v of [d,d2])balusters(work,at(end,v),at(recess,v))
  }
  for(const x of [0,gallery.w*.5+shoulder]){
    const w=gallery.w*.5-shoulder
    const h=house(gallery.f.point(x,0),gallery.f.point(x+w,0),gallery.depth)
    pitched(body,h.p,lowRoof,2.873,tile,.366)
  }
  cupola(work)
}
