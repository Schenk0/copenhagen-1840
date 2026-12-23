import {type Frame} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {balustrade} from '../order'
import {type Chapel,bronze,cream,cutArch,doric,gilt,grille,ivory,light,limestone,oak,pier,plaster,shadow,walnut} from './craft'
import {panels} from './openings'
import {
  aisle,altarBay,axis,capital,centre,eave,face,gallery,half,inner,nave,plinth,
  rail,rhythm,spring,stair,windowAt,
} from './site'

const springing=plinth+4.539,r=1.506,wallBase=plinth+.241

function radiating(w:Chapel,f:Frame,x:number,low:number,r:number,deep:number){
  const {trim}=w
  const white=trim.get('whitewash')
  const count=11
  for(let j=0;j<count;j++){
    const p=(u:number,n:number,q:number)=>{
      const a=(u+j)*Math.PI/count
      return f.pos(x-(r+q)*Math.cos(a),low+(r+q)*Math.sin(a),n)
    }
    const z=deep*.5
    for(const s of sides){
      const edge=z*(1+.771*s)
      white.quad(light,p(.041,edge,-.015),p(.959,edge,-.015),p(.86,edge+.077*s,-.073),p(.14,edge+.077*s,-.073))
      rod(trim.stone,cream,p(.017,edge,-.027),p(.034,z-.771*z*s,-.027),.041,5)
    }
  }
}

function arcadeBay(w:Chapel,f:Frame,u:number,open:boolean,pulpit:boolean){
  const {body,trim,fine}=w
  const p=body.get('whitewash')
  cutArch(p,0xe6d7bd,f,u,plinth,r,springing,gallery,0,-1.933,14)
  radiating(w,f,u,springing,r,-1.933)
  const a=u-r,b=u+r
  for(const v of [a,b]){
    const s=v===a?-1:1
    body.stone.box(limestone,f,v+s*.034,wallBase,-.894,.119,.496,2.139)
    trim.stone.box(cream,f,v+s*.04,springing,-.924,.164,.113,2.064)
    body.wood.box(walnut,f,v+s*.047,2.411,-3.342,.091,3.717,2.807)
  }
  if(!open){
    balustrade(body,fine,f,u,r*2,-.214,plinth+.061,0x6f462e)
    for(const y of [1.046,1.948]){
      body.wood.box(oak,f,u,y,-2.671,r*2,.193,.144)
      trim.wood.box(walnut,f,u,y+.086,-2.519,r*2,.072,.336)
    }
  }
  if(!pulpit){
    body.wood.box(walnut,f,u,plinth+3.363,-2.363,2*r,.297,4.228)
    grille(trim.iron,f,u,springing-.521,-.303,r*2,1.032,12)
    trim.wood.box(walnut,f,u,springing+.015,-.303,r*2,.092,.121)
  }
  const z=-4.098
  const c=0x775237

  const at=(a:number,h:number)=>f.pos(a,h,z)
  const from=open?3.735:plinth
  body.get('crownGlass').quad(0xcfd4cf,at(a,from),at(a,6.739),at(b,6.739),at(b,from),8,12)
  for(const h of [from,4.209,5.417,6.739])body.wood.box(c,f,u,h,z,2*r,.09,.111)
  for(let k=-3;k<=3;k++)body.wood.box(c,f,u+k*r/3,(from+6.739)/2,z,.043,6.739-from,.084)
  if(open){
    for(const s of sides)trim.wood.box(c,f,u+s*(r-.138),2.032,z,.236,2.951,.159)
  }
}

function attic(w:Chapel,f:Frame,s:number){
  const {body,trim}=w
  const width=altarBay-nave
  const h=width*.5
  const v=gallery+.172
  const stone=body.stone
  for(let j=0;j<14;j++){
    const u=(j-6.5)*rhythm/2
    const base=gallery+.319
    stone.box(limestone,f,u,(base+rail)*.5,-.549,1.173,rail-base,1.154)
    stone.box(cream,f,u,rail-.061,-.558,1.283,.182,1.218)
    doric(w,f,u,-.551,rail,capital,.51,light)
    if(j!==13)balustrade(body,trim,f,u+rhythm*.25,rhythm*.5-1.153,-.426,v,ivory)
  }
  for(const u of [-h+.128,h-.128])stone.box(shadow,f,u,(rail+capital)/2,-.519,.926,capital-rail,1.131)
  course(stone,cream,f,-h,h,gallery,[[-.177,.001],[-.151,.116],[-.062,.201],[.113,.207],[.156,.136],[.237,.157],[.278,-.176]])
  pier(w.body.get('whitewash'),plaster,f,-h,h,capital,spring,-.639,1.311)
  course(stone,light,f,-h,h,capital,[[0,-.074],[0,.057],[.187,.076],[.201,.136],[.261,.139],[.292,.101],[.373,.071],[.527,.094],[.553,.188],[.611,.207],[.649,.193]])
  course(stone,light,f,-h,h,spring,[[-.288,.081],[-.211,.224],[-.194,.367],[-.044,.4],[-.039,.519],[.057,.509],[.112,-.011]])
  for(let j=0;j<42;j++){
    const u=width*((j+.5)/42-.5)
    stone.box(cream,f,u,capital+.677,.127,.326,.577,.204)
    for(const a of [-1,0,1])trim.stone.box(light,f,u+a*.109,capital+.67,.254,.066,.551,.049)
    trim.stone.box(cream,f,u,capital+.355,.196,.424,.054,.096)
    trim.stone.box(light,f,u,capital+1.061,.213,.477,.121,.201)
  }
  if(s<0){
    // The royal pew was inset in the centre of the south gallery.
    body.wood.box(0x7d2822,f,0,(rail+capital)/2,-3.807,rhythm,6.741,.187)
    for(const u of [-2.387,2.387]){
      body.wood.box(cream,f,u,11.948,-3.674,.424,6.192,.234)
      trim.iron.box(gilt,f,u,14.861,-3.509,.617,.292,.221)
    }
    panels(w,f,0,rail-.017,-3.538,1.021,3.481)
    body.iron.box(bronze,f,0,12.524,-3.412,2.787,.168,.332)
  }
}

function outerGallery(w:Chapel,s:number){
  const {body,trim}=w
  const f=face(centre,s*aisle,-s,0),p=body.get('whitewash')
  const a=stair-centre,b=altarBay-centre
  const l=s>0?-b:a,r=s>0?-a:b
  let left=l
  const wide=1.663,y=13.392
  for(let j=0;j<9;j++){
    const u=windowAt(j)-centre
    if(u<l+wide||u>r-wide)continue
    pier(p,plaster,f,left,u-wide,gallery,eave,-.527,1.092)
    cutArch(p,plaster,f,u,gallery,wide,y,eave,0,-1.087)
    radiating(w,f,u,y,wide,-1.087)
    left=u+wide
  }
  pier(p,plaster,f,left,r,gallery,eave,-.527,1.092)
  const c=plaster
  course(trim.stone,c,f,l,r,y,[[-.133,0],[-.149,.119],[-.031,.137],[.016,.203],[.091,-.025]])
  p.box(c,axis,centre-rhythm*.513,eave-.348,s*12.437,altarBay-stair+.191,.348,7.344)
  p.box(c,axis,centre,gallery-.16,s*((half+inner)*.5),altarBay-stair+.117,.319,half-inner)
  p.box(c,axis,centre,plinth+3.316,s*((half-1+aisle)*.5),altarBay-stair+.237,.247,half-1-aisle)
}

export function galleries(w:Chapel){
  const {body,trim}=w
  const paint=body.get('whitewash')
  for(const s of sides){
    const f=face(centre,s*inner,-s,0)
    const span=rhythm*3.5
    for(let i=0;i<=7;i++){
      const u=(i-3.5)*rhythm
      const left=Math.max(-span,u-rhythm*.5+r),right=Math.min(span,u+rhythm*.5-r)
      pier(paint,0xe6d7bd,f,left,right,plinth,gallery,-2.309,4.643)
      pier(body.stone,limestone,f,left,right,plinth-.061,plinth+.496,.064,.175)
      pier(trim.stone,limestone,f,left,right,springing-.078,springing+.053,.031,.153)
      if(i<7){
        const open=s>0?i===1:i===3
        arcadeBay(w,f,(i-3)*rhythm,open,s>0&&i===3)
      }
    }
    attic(w,f,s)
    outerGallery(w,s)
  }
}
