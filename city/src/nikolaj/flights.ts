import {type Batch, type Frame} from '../geometry'
import {rod} from '../moulding'
import {type Tower,sides} from './masonry'
import {axis,face,inner,roof} from './site'
import {type Box,type Run,chambers,runs,slope,tiers} from './stair'

const old=0x6a462e,edge=0xa5734a,paint=0x56605a,iron=0x473b30

function stringer(b:Batch,c:number,r:Run,n:number,h:number,t:number,d:number){
  const at=(x:number,v:number,p:number)=>axis.pos(x,slope(r,x)+h+v,n+p)
  const {x,k}=r
  for(const s of sides){
    const u=d*s*.5
    b.quad(c,at(x,0,u),at(x,t,u),at(k,t,u),at(k,0,u))
    const y=s===1?t:0
    b.quad(c,at(x,y,-u),at(x,y,u),at(k,y,u),at(k,y,-u))
  }
}

function newel(w:Tower,g:Frame,u:number,n:number,y:number){
  const b=w.room.wood
  b.box(paint,g,u,y+.376,n,.118,1.346,.121)
  b.box(old,g,u,y+.932,n,.168,.058,.168)
  b.box(edge,g,u,y+1.063,n,.151,.062,.153)
  w.fittings.wood.post(edge,g.point(u,n),y+1.081,y+1.14,.078,.044,8)
}

function flight(w:Tower,r:Run){
  const {south,north,x,k,tread,rise,steps,low,top}=r
  const b=w.room.wood,q=w.fittings.wood
  const width=north-south,mid=(south+north)*.5
  const stride=Math.abs(tread)
  for(let i=0;i<steps;i++){
    const u=x+tread*(i+.5)
    const y=low+rise*(i+.5)
    const l=u-tread*.5
    const e=u-stride*.5-.013,f=u+stride*.5+.013
    const cap=w.room.get('floorboards')
    const uv=.087+((i*5)%9)*.081
    const a=axis.pos(e,y,north),v=axis.pos(f,y,north)
    const z=axis.pos(f,y,south),h=axis.pos(e,y,south)
    const tone=i%3===0?0xc6aa8e:0xd9b995
    cap.tri(tone,h,a,v,[0,uv],[width*.456,uv],[width*.456,uv+.071])
    cap.tri(tone,h,v,z,[0,uv],[width*.456,uv+.071],[0,uv+.071])
    b.box(0x926740,axis,u,y-.049,mid,stride+.024,.078,width)
    b.box(0x86593c,axis,l+tread*.048,y-rise*.5-.021,mid,.037,rise,width-.09)
    q.box(edge,axis,l-tread*.081,y-.035,mid,.026,.057,width-.062)
    for(const n of [south+.184,north-.184]){
      w.fittings.iron.post(iron,axis.point(l+tread*.24,n),y-.003,y+.002,.011,.011,5)
    }
  }
  for(const n of [south+.029,north-.029]){
    stringer(b,old,r,n,-.286,.461,.113)
    stringer(b,edge,r,n,.16,.053,.131)
    stringer(b,old,r,n,.942,.074,.098)
    stringer(q,edge,r,n,1.009,.025,.073)
    newel(w,axis,x,n,low)
    newel(w,axis,k,n,top)
    for(let i=1;i<steps;i++){
      const u=x+i*tread
      if(i%5===0)b.box(paint,axis,u,low+rise*i+.564,n,.071,.809,.074)
      else b.box(0x443c32,axis,u,low+rise*i+.564,n,.033,.809,.033)
    }
  }
}

function guard(w:Tower,g:Frame,r:number,y:number){
  const b=w.room.wood
  for(const s of sides)newel(w,g,r*s,0,y)
  const sections=Math.max(2,Math.round(r*2/.247))
  for(let i=1;i<sections;i++)b.box(paint,g,r*(i*2/sections-1),y+.51,0,.043,.953,.041)
  b.box(old,g,0,y+.114,0,r*2,.087,.113)
  b.box(edge,g,0,y+.978,0,r*2,.071,.095)
}

function planking(w:Tower,box:Box,y:number){
  const [l,r,s,n]=box
  if(r<=l||n<=s)return
  const top=y===roof?w.body.get('sheet'):w.room.get('floorboards')
  const colour=y===roof?0x9b9080:0xe1ccad
  const u=(l+r)*.5,v=(s+n)*.5
  const p=(x:number,z:number)=>axis.pos(x,y,z)
  const scale=y===roof?1:.435
  top.quad(colour,p(l,s),p(l,n),p(r,n),p(r,s),(r-l)*scale,(n-s)*scale)
  w.body.wood.box(old,axis,u,y-.141,v,r-l,.27,n-s)
  if(y!==roof){
    const beams=Math.ceil((r-l)/1.31)
    for(let i=0;i<beams;i++){
      const x=l+(r-l)*(i+.5)/beams
      w.room.wood.box(old,axis,x,y-.307,v,.156,.174,n-s)
    }
    const b=w.room.get('whitewash')
    const p=(x:number,z:number)=>axis.pos(x,y-.281,z)
    b.quad(0xd0bea2,p(l,s),p(r,s),p(r,n),p(l,n))
  }
}

function platforms(w:Tower){
  for(const {size,well,i} of chambers){
    const [l,r,a,b]=size,y=tiers[i]
    if(!well){
      planking(w,size,y)
      guard(w,face((l+r)*.5,a,l,a),(r-l)*.5,y)
      if(r>0)guard(w,face(r,(a+b)*.5,r,b),(b-a)*.5,y)
      if(b<inner)guard(w,face((l+r)*.5,b,l,b),(r-l)*.5,y)
      continue
    }
    const [s,t,c,d]=well
    planking(w,[l,s,a,b],y)
    planking(w,[s,t,a,c],y)
    planking(w,[s,t,d,b],y)
    planking(w,[t,r,a,b],y)
    for(const v of [c,d]){
      const g=face((s+t)*.5,v,t,v)
      guard(w,g,(t-s)*.5,y)
      w.room.wood.box(0x795539,g,0,y-.136,0,t-s,.289,.083)
    }
    const far=runs[i-1].sign<0?t:s
    guard(w,face(far,(c+d)*.5,far,d),(d-c)*.5,y)
  }
}

function cupboard(w:Tower){
  const r=runs[0],n=r.south
  const b=w.room.wood
  for(let i=0;i<44;i++){
    const x=r.x-(i+.5)*.16
    const cap=Math.min(2.917,slope(r,x)-.195)
    const lo=.243+x*.035
    if(lo<cap)b.box(i%3?paint:0x515951,axis,x,(lo+cap)*.5,n,.153,cap-lo,.063)
  }
  for(let i=0;i<3;i++){
    const y=.566+i*1.096
    b.box(0x424a44,axis,-2.208,y,n-.038,4.399,.091,.053)
  }
  for(const x of [-4.308,-3.45,-1.85,-.481]){
    b.box(0x484238,axis,x,1.61,n-.06,.109,2.638,.134)
  }
  b.box(old,axis,-2.344,2.939,(inner+n)*.5,4.118,.148,inner-n)
}

function framing(w:Tower){
  const b=w.room.wood
  for(const {size:[l,r,s,n],i,well} of chambers){
    const y=tiers[i]
    if(well)continue
    // The upper return landings stand in front of the watch apertures.
    // Suspend these from the next floor rather than bracing across a view.
    if(r>0){
      for(const z of [s+.045,n-.045]){
        b.box(old,axis,(l+r)*.5,y-.314,z,r-l+.107,.227,.157)
        const x=r-.058,above=tiers[i+1]-.266
        rod(w.room.iron,iron,axis.pos(x,y-.483,z),axis.pos(x,above,z),.033)
        for(const h of [y-.46,above-.048]){
          w.room.iron.box(iron,axis,x,h,z,.217,.06,.199)
          w.fittings.iron.post(iron,axis.point(x,z),h-.058,h+.066,.065,.065,6)
        }
      }
      continue
    }
    for(const z of [i===3?1.507:s+.046,n-.049]){
      const x=l+.025,span=r-x
      b.box(old,axis,x+span*.5,y-.304,z,Math.abs(span),.224,.152)
      const mid=x+span*.372
      for(const sign of sides){
        const p=axis.pos(x,y-1.339,z+sign*.076)
        const q=axis.pos(mid,y-.378,z+sign*.076)
        const u=axis.pos(x,y-1.537,z+sign*.076)
        const v=axis.pos(mid+Math.sign(span)*.225,y-.378,z+sign*.076)
        b.quad(old,p,q,v,u)
      }
      b.quad(0x513627,axis.pos(x,y-1.537,z-.076),axis.pos(mid+Math.sign(span)*.225,y-.378,z-.076),
        axis.pos(mid+Math.sign(span)*.225,y-.378,z+.076),axis.pos(x,y-1.537,z+.076))
      b.box(paint,axis,x,y-.878,z,.182,1.496,.197)
    }
  }
}

export function flights(w:Tower){
  platforms(w)
  framing(w)
  runs.forEach(r=>flight(w,r))
  cupboard(w)
}
