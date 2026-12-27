import {position} from '../gates/site'
import {along,dist,type P,type V} from '../geometry'
import {sides,wall,type Work} from '../mason'
import {rod} from '../moulding'
import {dormer} from '../pitched'
import {glass} from '../windows'
import {back,front,lots,tall,type House} from './plan'

const {pos:p,point}=front
const lead=0x6a726d
const space=(a:P,b:P,t:number):P=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const at=([x,z]:P,y:number):V=>[x,y,z]

// Low lead caps leave a continuous run of red tile between the dormers.
function bonnet(body:Work,x:number,h:number,id:number){
  const y=h+.476,z=h+1.822
  const n=-.491
  const w=.535
  glass(body.panes,0xdedbc8,id,p(x-w,y,n),p(x-w,z,n),p(x+w,z,n),p(x+w,y,n),-1,false)
  for(const s of sides){
    body.wood.box(lead,front,x+s*.611,(y+z)*.5,n-.989,.144,z-y,2.053)
    body.wood.box(0xd0ccb8,front,x+s*.561,(y+z)*.5,n+.012,.071,z-y,.09)
  }
  for(const v of [z,y])body.wood.box(lead,front,x,v,n-.076,1.411,.108,.223)
  body.iron.box(lead,front,x,z+.062,n-.972,1.472,.094,2.485)
  body.iron.box(0x46534c,front,x,z+.012,n+.237,1.532,.076,.059)
}

// The party wall at the north end changes course partway down the
// rear slope. Follow the measured kink rather than bridging the alley.
export function roof(body:Work,h:House){
  const brick=h===tall
  const {start,end,eave}=h
  const {a,b,c,d,e}=lots
  const left=brick?e:back(start),right=brick?back(end):d
  const peak=eave+(brick?5.396:4.942),tile=brick?0xa75035:0xb16241
  const wash=brick?0xb5a497:0xd9bb85
  const fold=position(front,c)[1]/position(front,d)[1]
  const atDepth=(t:number):P[]=>[
    space(brick?a:point(start,0),left,t),
    brick?space(point(end,0),right,t):t<=fold?space(b,c,t/fold):space(c,d,(t-fold)/(1-fold))
  ]
  const ridge=atDepth(.5)
  const plain=body.get('render')
  function strip(t:number,u:number){
    const high=(v:number)=>eave+(peak-eave)*(1-Math.abs(2*v-1))
    const [l,r]=atDepth(t),[q,z]=atDepth(u)
    const y=high(t),k=high(u)
    for(const [j,[m,n]] of [[l,q],[r,z]].entries()){
      // This inner end is hidden by the taller house.
      if(j===0&&!brick)continue
      wall(plain,wash,along(m,n),0,dist(m,n),-.091,eave)
      if(y>eave)plain.tri(wash,at(m,eave),at(m,y),at(n,eave))
      if(k>eave)plain.tri(wash,at(m,y),at(n,k),at(n,eave))
      rod(body.wood,0x765040,at(m,y),at(n,k),.072,6)
    }
    function uv(v:P):P{
      const [x,n]=position(front,v)
      return [x/2.09,Math.abs(n)*Math.hypot(1,(peak-eave)/6.1)/1.984]
    }
    body.roof.tri(tile,at(l,y),at(q,k),at(z,k),uv(l),uv(q),uv(z))
    body.roof.tri(tile,at(l,y),at(z,k),at(r,y),uv(l),uv(z),uv(r))
  }
  strip(0,.5)
  if(brick)strip(.5,1)
  else{
    strip(.5,fold)
    strip(fold,1)
  }
  rod(body.wood,tile,at(ridge[0],peak),at(ridge[1],peak),.099,9)
  for(const [q,r] of [[point(start,0),point(end,0)],[right,left]]){
    const f=along(q,r),w=dist(q,r)
    body.wood.box(0x59463a,f,w/2,eave-.024,.083,w,.148,.488)
    body.roof.quad(tile,f.pos(0,eave+.069,0),f.pos(w,eave+.069,0),f.pos(w,eave-.033,.463),f.pos(0,eave-.033,.463),w/2.09,.24)
    rod(body.iron,lead,f.pos(0,eave-.042,.392),f.pos(w,eave-.042,.392),.082,7)
  }
  const bank=along(ridge[0],ridge[1])
  for(const t of brick?[.105,.451,.897]:[.241,.787]){
    const x=t*dist(ridge[0],ridge[1]),stack=body.get('red')
    stack.box(0xaa6247,bank,x,peak+.207,0,.891,2.075,.699)
    stack.box(0x9b563b,bank,x,peak+1.189,0,.989,.177,.785)
    body.stone.box(0xa78a71,bank,x,peak+1.312,0,1.048,.1,.863)
    for(const s of sides)body.wood.box(0x3e322b,bank,x+s*.194,peak+1.365,0,.288,.012,.421)
  }
  if(brick)for(let i=0;i<9;i++)bonnet(body,(i+.5)*(end-start)/9,eave,22360+i)
  else for(const i of [1.5,4.5,7.5])dormer(body,front,start+i*(end-start)/9,eave,-.336,22384+Math.round(i),false,tile)
}
