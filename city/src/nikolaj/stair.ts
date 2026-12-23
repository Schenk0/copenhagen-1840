import {clamp,type P} from '../geometry'
import {axis,balcony,centre,clockDepth,clockWidth,crest,deck,end,half,inset,inner,ledge,local,loft,porch,pt,rail,roof,terraceDoor,walkDoor,watch} from './site'

export function paving(x:number){
  return (.052+(deck-.052)*clamp((x+end)/(2*end),0,1))*clamp((14.66-x)/(14.66-porch),0,1)
}

// The section gives the principal floors. Widths, turns and return
// landings are fitted inside the clear spans between the old walls.
export const tiers=[paving(2.648),5.31,10.229,13.512,ledge,19.858,22.932,balcony,30.835,watch,38.296,loft,43.972,roof]
const left=-2.632
const bottom=2.648,upper=1.861
export type Box=[west:number,east:number,south:number,north:number]
export const runs=tiers.slice(1).map((top,i)=>{
  const low=tiers[i],sign=i%2===0?-1:1
  const right=i<7?bottom:upper
  const [south,north]=i<8?sign<0?[.479,1.957]:[2.096,3.682]:
    sign<0?[.122,1.329]:[1.486,2.695]
  const x=sign<0?right:left,k=sign<0?left:right
  const steps=Math.round((top-low)/.181)
  const rise=(top-low)/steps,tread=(k-x)/steps
  return {x,k,right,sign,low,top,south,north,steps,rise,tread}
})
export type Run=typeof runs[number]
export function slope(r:Run,x:number){
  return r.low+clamp((x-r.x)/(r.k-r.x),0,1)*(r.top-r.low)
}

export const baseStair:Box=[-inset,bottom,.479,inner]
export const cabin:Box=[-2.23,1.886,-2.577,-.135]
export const signals:Box=[cabin[1],2.326,-2.526,-.211]
export const lanterns:Box=[-inset,-3.912,-3.482,.007]
export const pump:Box=[9.712,11.38,-3.567,-2.354]
export const bells:Box=[-1.851,1.457,-3.3,-.456]
export const gear:Box=[-.988,1.286,-3.63,-1.47]
export const tank:Box=[-.726,1.023,-3.14,-1.366]
export const highTank:Box=[2.342,3.789,-3.298,-1.856]
export const upperStore:Box=[-inset,porch-1.19,-inner,inner]
export const hallDoor=1.054
const walls:Box[]=[[5.406,end,hallDoor,inner],[5.406,end,-inner,-hallDoor]]
const room:Box=[-inset,inset,-inner,inner]
const back:Box=[-inset,left,.479,inner]
const lowerWell:Box=[left,bottom,.479,inner]
const headWell:Box=[left,upper,.122,2.699]
export const chambers=[
  {i:1,size:back},{i:2,size:upperStore,well:lowerWell,furniture:[
    tank,pump,...walls,[6.933,11.885,3.376,inner],[6.868,9.57,-inner,-3.324],[4.824,5.406,-inner,-1.446]
  ]},
  {i:3,size:back},{i:4,size:room,well:lowerWell,furniture:[[-2.09,2.246,-inner,-3.299]]},
  {i:5,size:back},{i:6,size:room,well:lowerWell,furniture:[lanterns,[-3.359,3.733,-inner,-3.287]]},
  {i:7,size:room,well:lowerWell,furniture:[gear]},
  {i:8,size:[upper,3.487,.122,inner]},
  {i:9,size:room,well:headWell,furniture:[cabin,signals]},
  {i:10,size:[upper,3.193,.122,2.699]},
  {i:11,size:[-5.01,5.01,-4.223,4.223],well:headWell,furniture:[bells,highTank]},
  {i:12,size:[upper,3.193,.122,2.699]},
  {i:13,size:[-5.586,5.586,-4.854,4.854],well:[left,upper,.122,1.335]},
] satisfies {i:number;size:Box;well?:Box;furniture?:Box[]}[]

const ew=clockWidth+rail,ns=clockDepth+rail
const galleries:Box[]=[
  [-ew,3.143,-ns,-clockDepth],
  [-ew,ew,clockDepth,ns],
  [-ew,-clockWidth,-ns,ns],
  [clockWidth,ew,-4.481,ns],
]

const near=([x,z]:P)=>Math.abs(x-centre[0])<18&&Math.abs(z-centre[1])<14
export function flight(p:P,y:number){
  if(!near(p))return
  const [u,n]=local(p)
  if(y<.724 && u>porch-.82 && u<15.48 && Math.abs(n)<3.889){
    return {station:u-porch,dx:axis.dx,dz:axis.dz,top:deck,run:14.66-porch,drop:deck,count:3,first:0}
  }
  for(const r of runs){
    if(n<r.south||n>r.north||Math.abs(y-slope(r,u))>.354)continue
    const station=(r.k-u)*r.sign,run=Math.abs(r.k-r.x)
    if(station<-.826||station>run+.826)continue
    return {station,dx:-r.sign*axis.dx,dz:-r.sign*axis.dz,top:r.top,run,drop:r.top-r.low,count:r.steps,first:.5}
  }
}
function includes(x:number,n:number,[l,r,a,b]:Box,d=0){
  return x>l-d&&x<r+d&&n>a-d&&n<b+d
}

// A floor and two flights meet on a level landing. Allow the flight to
// extend by the player's radius at each end so the turn stays continuous
// while the outer edges of the well still stop a sideways step.
function nearest(x:number,n:number,h:number,pad:number){
  let y=h,u=x,v=n,d=Infinity
  function test(a:number,b:number,z:number){
    const q=(x-a)**2+(n-b)**2
    if(q<d){d=q;u=a;v=b;y=z}
  }
  for(const r of runs){
    if(h<r.low-.39 || h>r.top+.39)continue
    const a=clamp(x,left-pad-.055,r.right+pad+.055)
    const z=slope(r,a)
    if(Math.abs(h-z)>.398)continue
    test(a,clamp(n,r.south+pad,r.north-pad),z)
  }
  for(const {i,size:[l,r,a,b],well,furniture} of chambers){
    const height=tiers[i]
    if(Math.abs(h-height)>.398)continue
    const u=clamp(x,l+pad,r-pad),v=clamp(n,a+pad,b-pad)
    const solid=furniture??[]
    const clear=(x:number,n:number)=>!(well&&includes(x,n,well,pad-1e-6))&&!solid.some(box=>includes(x,n,box,pad-1e-6))
    if(clear(u,v)){
      test(u,v,height)
      continue
    }
    // Project on a clear edge. Narrow gaps between the stair and the
    // cabin are smaller than the walker, so test the other side too.
    function edges([l0,r0,a0,b0]:Box){
      for(const s of [l0-pad,r0+pad]){
        if(s>=l+pad&&s<=r-pad&&clear(s,v))test(s,v,height)
      }
      for(const t of [a0-pad,b0+pad]){
        if(t>=a+pad&&t<=b-pad&&clear(u,t))test(u,t,height)
      }
    }
    if(well)edges(well)
    for(const box of solid)edges(box)
  }
  if(Math.abs(h-ledge)<.398){
    const {x:u,r}=terraceDoor
    test(clamp(x,inset-pad-.026,end+pad+.026),clamp(n,-u-r+pad,-u+r-pad),ledge)
    test(clamp(x,end+pad,porch-pad),clamp(n,-half+pad,half-pad),ledge)
  }
  if(Math.abs(h-balcony)<.398){
    const {x:u,r}=walkDoor
    test(clamp(x,-u-r+pad,-u+r-pad),clamp(n,-clockDepth-pad-.026,-inner+pad+.026),balcony)
    for(const [a,b,c,d] of galleries)test(clamp(x,a+pad,b-pad),clamp(n,c+pad,d-pad),balcony)
  }
  if(Math.abs(h-watch)<.398){
    test(clamp(x,cabin[0]-pad-.022,-1.142-pad),clamp(n,-1.906+pad,-.977-pad),watch)
    for(const sign of [-1,1]){
      const atWindow=sign*2.347
      const atSide=sign*2.165
      for(const side of [-1,1]){
        test(clamp(x,atWindow-1.082+pad,atWindow+1.082-pad),side*clamp(n*side,inner-pad-.046,5.17-pad),watch)
        test(side*clamp(x*side,inset-pad-.046,5.94-pad),clamp(n,atSide-1.082+pad,atSide+1.082-pad),watch)
      }
    }
  }
  return {x:u,n:v,y}
}

function onStair(x:number,n:number,height:number,pad:number){
  const first=runs[0]
  return height>.645 || x>bottom-.617&&x<bottom+pad+.043&&n>=first.south+pad&&n<=first.north-pad
}

export function level(p:P,height=0){
  if(!near(p))return
  const [x,n]=local(p)
  if(onStair(x,n,height,0))return nearest(x,n,Math.max(height,tiers[0]),0).y
  if(x>=-6.94&&x<=14.66&&Math.abs(n)<4.4)return paving(x)
}

export function limit(p:P,height:number,pad:number){
  if(!near(p))return
  const [x,n]=local(p)
  if(!onStair(x,n,height,pad))return
  const q=nearest(x,n,Math.max(height,tiers[0]),pad)
  return pt(q.x,q.n)
}

export function blocked(p:P,y:number){
  if(!near(p))return
  const [x,n]=local(p),s=Math.abs(n),u=Math.abs(x)
  if(y>roof){
    if(y<crest+.11 && (u>5.478&&u<6.56&&s<5.68||s>4.758&&s<5.68&&u<6.56))return true
    if(u<6.13&&s<5.33)return false
  }
  if(y>ledge-.12 && y<balcony-.67 && x>inset-.15 && x<porch+.39 && s<half+.348){
    if(y<ledge+.11)return true
    if(x>end+.087)return s>half+.104 && y<ledge+1.068
    return Math.abs(n+terraceDoor.x)>terraceDoor.r-.143 || y>ledge+2.012
  }
  if(y>balcony+.097 && y<watch-.184){
    if(x>3.055&&n< -4.484&&x<6.625&&y<balcony+3.298&&n< -clockDepth+.113)return true
    if((u>clockWidth+.085||s>clockDepth+.081) && u<ew+.3&&s<ns+.3){
      return y<balcony+1.22 && (u>ew-.11||s>ns-.11)
    }
    if(n<-inner+.14 && Math.abs(x+walkDoor.x)<walkDoor.r-.149)return y>balcony+2.098
  }
  if(y>9.844&&y<ledge && x>inset-.15&&x<porch+.158&&s<5.762){
    if(y<tiers[2]+.173||y>ledge-.332)return true
    if(x>5.29&&x<end+.069)return s>hallDoor-.18||y>tiers[2]+2.548
    return s>(x>end?4.119:inner-.146)||x>porch-1.329
  }
  if(x>6.36&&x<porch+.23&&s<5.86){
    if(y>ledge+.4)return false
    return s>4.032||y>9.75||x>12.185&&(s>3.417||y>8.845-s*s*.312)
  }
  if(u>6.63||s>6.034)return
  if(y<8.61&&u>inset-.16){
    return s>.928||y>3.046+(x>0?.651:0)
  }
  if(y>watch+.275&&y<watch+4.033){
    if(u>inset-.138&&u<6.018&&Math.abs(s-2.165)<.931)return u>5.714&&y<watch+1.39
    if(s>inner-.138&&s<5.34&&Math.abs(u-2.347)<.931)return s>4.961&&y<watch+1.39
    if(includes(x,n,cabin,.115))return x> -1.285 || n< -1.816 || n> -1.021 || y>watch+2.005
  }
  const thick=y<loft?.145:-.365
  if(u>inset-thick||s>inner-thick)return true
  for(const r of runs){
    if(x<left-.12||x>r.right+.12||n<r.south-.093||n>r.north+.093)continue
    const h=slope(r,x)
    if(y<h-.351||y>h+1.063)continue
    if(y<h+.142||Math.min(n-r.south,r.north-n)<.127)return true
  }
  for(const {i,size,well,furniture} of chambers){
    const d=y-tiers[i]
    if(d<-.894||d>3.7)continue
    if(d<.121&&includes(x,n,size,.08)&&!(well&&includes(x,n,well,-.12)))return true
    if(furniture?.some(box=>includes(x,n,box,.114)))return true
  }
  return false
}
