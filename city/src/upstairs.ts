import {designs,type Front} from './designs'
import {lights,windowWidth} from './facade'
import {along,type Batch} from './geometry'
import {course,raised,rod} from './moulding'
import {lane,market} from './upperBays'
import {fanlight,glass} from './windows'

// The occupants and their rooms are staged. Both openings use the house
// survey for their sill and transom, including the figure's contact height.
function opening({seed,face,base,h,floors,bw,sash}:Front,bay:number){
  const {y,head}=lights(base,(h-base)/floors,1,floors)
  const rail=y+.636*(head-y)
  return {seed,bay,face,sash,x:(bay+.5)*bw,half:windowWidth(bw),sill:y+.068,rail,head,
    angle:Math.atan2(face.dz,-face.dx),depth:1.814}
}

type Opening=ReturnType<typeof opening>

/** n=0 at the outer wall, positive towards the street. The elbow board
 * runs from n=-.37 to +.17. Its top is at sill, clear of the lower leaves. */
export function upstairsWindows(){
  function at({seed,bay}:typeof lane){
    const front=designs.find(f=>f.seed===seed)
    if(!front)throw new Error(`Missing upstairs window on house ${seed}`)
    return opening(front,bay)
  }
  return {lane:at(lane),market:at(market)}
}

// Through the lower lights one sees the top of a panelled door, a strip
// of wall and, looking up from close by, the cornice and ceiling.
function chamber(stone:Batch,wood:Batch,o:Opening){
  const {face,x,sill,half,head,depth,seed}=o
  const {pos:p}=face
  const back=-depth,near=-.37,wide=1.214
  const top=head+.134,low=sill-.926
  const shop=seed===lane.seed
  const plaster=shop?0x736047:0x555746
  const door=shop?0x3e3028:0x413229
  const l=x-wide,r=x+wide
  stone.quad(plaster,p(l,low,back),p(l,top,back),p(r,top,back),p(r,low,back))
  wood.quad(0x5c4d39,p(l,top,back),p(x-half,top,near),p(x+half,top,near),p(r,top,back))
  wood.quad(0x37281c,p(l,low,back),p(x-half,low,near),p(x+half,low,near),p(r,low,back))
  for(const s of [-1,1]){
    const u=x+s*half,v=x+s*wide
    stone.quad(plaster,p(u,low,near),p(u,top,near),p(v,top,back),p(v,low,back))
    wood.quad(0x957857,p(u,sill,near),p(u,head,near),p(u,head,-.126),p(u,sill,-.126))
  }
  for(const [a,b] of [[low,sill],[head,top]]){
    wood.quad(0x674f37,p(x-half,a,near),p(x-half,b,near),p(x+half,b,near),p(x+half,a,near))
  }
  wood.quad(0x71573f,p(x-half,head,near),p(x+half,head,near),p(x+half,head,-.126),p(x-half,head,-.126))
  course(wood,0x897259,face,l,r,top,[[-.139,back],[-.126,back+.063],[-.069,back+.068],[0,back+.172]])
  const u=x+(shop?.284:-.398),y=sill+1.298
  wood.box(door,face,u,(y+low)/2,back+.039,1.044,y-low,.074)
  raised(wood,0x5d4838,face,u,y-.472,back+.076,.749,.746,.028,.022)
  for(const s of [-1,1])wood.box(0x71563c,face,u+s*.499,(y+low)/2,back+.093,.087,y-low,.062)
  course(wood,0x7d6044,face,u-.606,u+.606,y,[[-.046,back],[0,back+.121],[.059,back+.124],[.091,back+.169],[.121,back]])
}

// The lower sashes swing past the reveal. The centre bar stops at the
// transom, leaving a continuous timber sill for the figure to lean on.
function casements(wood:Batch,panes:Batch,o:Opening){
  const {face,x,sill,rail,head,half,sash,seed,bay}=o
  const p=face.pos,n=-.097
  const small=seed===market.seed
  const id=seed*43+bay*7+1
  const height=head-sill
  wood.box(sash,face,x,sill-.031,-.1,2*half+.028,.062,.54)
  wood.box(sash,face,x,rail+.042,n,2*half,.084,.173)
  course(wood,sash,face,x-half,x+half,rail,[[.048,-.022],[.061,.026],[.081,.027],[.093,-.012]])
  wood.box(sash,face,x,head-.034,n,2*half,.068,.134)
  wood.box(sash,face,x,(head+rail)/2+.021,n,.072,head-rail-.081,.128)
  if(small)wood.box(sash,face,x,(head+rail)/2,n,2*half,.029,.048)
  for(const s of [-1,1]){
    const u=x+s*(half-.037)
    wood.box(sash,face,u,sill+height*.5,-.086,.074,height,.191)
    const a=s<0?u:x,b=s<0?x:u
    glass(panes,sash,id+s,p(a,rail,n),p(a,head,n),p(b,head,n),p(b,rail,n),fanlight)
    // Swing well back to leave a view along the lane in both directions.
    const swing=small?2.63-.041*s:2.65+.078*s
    const hinge=x+s*(half-.056),width=half-.077
    const leaf=along(face.point(hinge,.037),face.point(hinge-s*Math.cos(swing),.037+Math.sin(swing)))
    const q=leaf.pos,low=sill+.035,high=rail-.031
    const l=s<0?width:0,r=width-l
    glass(panes,sash,id+2*s,q(l,low,0),q(l,high,0),q(r,high,0),q(r,low,0),fanlight)
    for(const v of [0,width])wood.box(sash,leaf,v,(low+high)/2,0,.057,high-low+.048,.061)
    for(const v of [low,high])wood.box(sash,leaf,width*.5,v,0,width,.054,.062)
    for(const t of small?[1/3,2/3]:[.5])wood.box(sash,leaf,width*.5,low+(high-low)*t,0,width,.026,.041)
    for(const y of [low+.11,high-.194])wood.post(0x695334,leaf.point(.013,.029*s),y,y+.106,.018,.018,5)
    rod(wood,0x53432f,p(hinge-s*.045,sill+.012,.121),q(width*.71,low,.024*s),.012,4)
  }
}

// Gather the linen at one side and turn the free edge back towards the
// light. The lower folds stay behind the board and clear of the arms.
function curtains(linen:Batch,o:Opening){
  const {face,x,sill,half,rail,seed}=o
  const shop=seed===lane.seed
  for(const s of [-1,1]){
    const full=shop?s===1:s===-1
    const top=rail+.108,bottom=sill+(full?.014:.074)
    const point=(i:number,j:number)=>{
      const u=i/12,v=j/6
      const pull=Math.min(1,Math.abs(v-.69)*1.48)
      const span=.137+pull*(full?.239:.157)
      const fold=18*u+.61*Math.sin(v*4.77+s)
      const width=span*u+.011*Math.sin(fold)
      const h=top+(bottom-top)*v+.024*v*Math.cos(fold)+.036*v*u
      const d=-.273+.028*Math.cos(fold)+.054*Math.sin(v*4.9+.3*s)
      return face.pos(x+s*(half+.011-width),h,d)
    }
    for(let i=0;i<12;i++)for(let j=0;j<6;j++){
      const c=full?0xe5d6b7:0xd9cbb0
      linen.quad(c,point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),.041,.219)
    }
  }
}

// A small pelargonium against the darker sash, as in the window garden
// at Nyhavn. A few broad scalloped leaves carry the silhouette from below.
function geranium(stone:Batch,wood:Batch,{face,x,sill}:Opening){
  const u=x-.464,n=-.048,root=face.point(u,n)
  stone.post(0x83452f,root,sill,sill+.122,.053,.073,10)
  stone.post(0xb66645,root,sill+.116,sill+.147,.082,.084,10)
  stone.post(0x37291b,root,sill+.147,sill+.152,.076,.076,9)
  const start=face.pos(u,sill+.151,n)
  for(let i=0;i<8;i++){
    const theta=i*2.39
    const a=u+.055*Math.cos(theta),h=sill+.179+.037*(i%3),d=n+.071*Math.sin(theta)
    const centre=face.pos(a,h,d)
    rod(wood,0x596035,start,centre,.005,3)
    const edge=(j:number)=>{
      const t=j*Math.PI/4,r=j%2?.037:.049
      return face.pos(a+r*Math.cos(t),h+.024*Math.sin(t)+.01,d+r*Math.sin(t))
    }
    for(let j=0;j<8;j++)wood.tri(i%2?0x5b712c:0x758934,centre,edge(j),edge(j+1))
  }
  for(const [dx,y,d] of [[.046,.347,.018],[-.021,.404,-.017],[-.049,.298,.049]]){
    const flower=face.pos(u+dx,sill+y,n+d)
    rod(wood,0x617236,start,flower,.005,4)
    const edge=(j:number)=>{
      const t=Math.PI*j/6,r=j%2?.031:.048
      return face.pos(u+dx+r*Math.cos(t),sill+y+r*Math.sin(t),n+d-.018+.017*Math.sin(t))
    }
    for(let j=0;j<12;j++)stone.tri(j%3?0xca4f44:0xe37862,flower,edge(j),edge(j+1))
  }
}

function jug(stone:Batch,{face,x,sill}:Opening){
  const u=x+.438,n=-.054,root=face.point(u,n),cream=0xe1d2b2
  stone.post(cream,root,sill,sill+.081,.048,.077,10)
  stone.post(cream,root,sill+.081,sill+.154,.077,.061,10)
  stone.post(0x42546d,root,sill+.154,sill+.172,.062,.054,10)
  stone.post(cream,root,sill+.172,sill+.209,.054,.041,10)
  stone.post(cream,root,sill+.209,sill+.233,.041,.054,10)
  const at=(i:number)=>face.pos(u+.046+.047*Math.sin(i*Math.PI/6),sill+.146+.053*Math.cos(i*Math.PI/6),n)
  for(let i=0;i<6;i++)rod(stone,cream,at(i),at(i+1),.01,4)
}

export function upstairs(stone:Batch,wood:Batch,linen:Batch,panes:Batch,front:Front){
  const {seed}=front
  const site=seed===lane.seed?lane:seed===market.seed?market:undefined
  if(!site)return
  const o=opening(front,site.bay)
  chamber(stone,wood,o)
  casements(wood,panes,o)
  curtains(linen,o)
  if(site===lane)geranium(stone,wood,o)
  else jug(stone,o)
}
