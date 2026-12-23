import { type Frame,along,dist } from './geometry'
import { type Wing,archway } from './courts'
import { Work,wall,sash,plankDoor,cornice,sides,shutters,type Wall } from './mason'
import { through } from './archway'
import { pitched,dormer } from './pitched'
import { rod } from './moulding'

export type YardWork={body:Work;trim:Work}
export type Exterior={
  family:Wall;colour:number;wood?:number;sash?:number;cap?:number
  bays:number; rows:[number,number][]; end?:number
  door?:number[]; shutter?:number[]; surrounds?:boolean; closed?:boolean
  post?:boolean;cellar?:boolean;room?:number
  centres?:number[]; blind?:number[]
}
type Roof={high:number;rise:number;tile:number;dormers?:number[];stacks?:number[];hip?:number}
type Entry={spring:number;rise:number;colour?:number}
type WingDesign={front:Exterior;back?:Exterior;end?:Exterior;otherEnd?:Exterior;entry?:Entry;roof:Roof}

export function front(work:YardWork,f:Frame,w:number,height:number,p:Exterior,n:number,
  gap?:{x:number;w:number;top:number}){
  const {body,trim}=work
  const {colour,rows,family,bays,post,cellar,surrounds,centres,closed}=p
  const sashPaint=p.sash??0xd7d1b9,wood=p.wood??0x59513d
  const edge=p.cap??(post?0xd4c19e:0xc2b290)
  const {pos}=f
  const b=body.get(family)
  const base=cellar?rows[0][0]-.315:Math.min(.616,rows[0][0]*.63)
  const space=w/bays
  const cut=(lo:number,hi:number,l=0,r=w)=>{
    if(gap && lo<gap.top && r>gap.x-gap.w*.5 && l<gap.x+gap.w*.5){
      const a=gap.x-gap.w*.5,e=gap.x+gap.w*.5
      fill(l,a,lo,hi)
      fill(e,r,lo,hi)
      fill(Math.max(l,a),Math.min(e,r),gap.top,hi)
    }else fill(l,r,lo,hi)
  }
  const fill=(l:number,r:number,lo:number,hi:number)=>{
    if(hi<lo||l>=r)return
    if(lo<base)wall(body.stone,family==='straw'?0x947f6d:0x958877,f,l,r,lo,Math.min(base,hi))
    if(hi>base)wall(b,colour,f,l,r,Math.max(base,lo),hi)
  }
  const widths=Array.from({length:bays},(_,i)=>centres?.[i]??space*(i+.5))
  let low=-.059
  if(!closed)for(const [level,[bottom,top]] of rows.entries()){
    cut(low,bottom)
    let l=0
    for(const [i,x] of widths.entries()){
      const width=post?(i===3?1.794:1.524):Math.min(1.386,space*.566)
      if(x<width*.5||x+width*.5>w||p.blind?.includes(i))continue
      const atEntry=gap&&Math.abs(x-gap.x)<gap.w*.51+width*.5+.039
      if(level===0&&atEntry)continue
      const isDoor=level===0&&p.door?.includes(i)
      if(isDoor){
        plankDoor(trim,f,x,Math.min(1.66,width*1.18),cellar?.414:.182,top-(cellar?.414:.182),wood)
        continue
      }
      cut(bottom,top,l,x-width/2)
      sash(body,trim,f,{x,width,y:bottom,h:top-bottom,id:n+i*4+level,frame:sashPaint,small:level!==2,
        arch:!!post&&level<2,trim:surrounds?edge:undefined,room:level===0?p.room:-1})
      if(!level&&p.shutter?.includes(i))shutters(trim,f,x,bottom,width,top-bottom,wood)
      if(!level&&cellar){
        const bw=Math.min(1.393,width-.105),h=Math.min(.646,base-.273)
        body.wood.box(0x2a2720,f,x,base*.459,.023,bw,h,.078)
        for(const s of sides)trim.stone.box(0xb6ab95,f,x,base*.459+h*.5*s,.062,bw+.108,.064,.148)
        for(let j=0;j<9;j++){
          const u=x+bw*(j-4)*.111
          trim.iron.box(0x483e35,f,u,base*.459,.082,.021,h,.033)
        }
      }
      l=x+width/2
    }
    cut(bottom,top,l)
    low=top
  }
  cut(low,height)
  cornice(body,f,w,height-.023,edge,post)
  if(cellar){
    if(!gap)body.stone.box(0xb6aa95,f,w/2,base,.037,w,.121,.189)
    else for(const [l,r] of [[0,gap.x-gap.w*.5],[gap.x+gap.w*.5,w]])body.stone.box(0xb3a38c,f,(l+r)/2,base,.041,r-l,.127,.195)
  }
  // Lead rainwater pipes drop into stone shoes just above street level.
  if(!closed&&w>4){
    for(const s of sides){
      const x=w<7?.198:s<0?.286:w-.284
      const c=0x6a5a46,at=(y:number,v:number)=>pos(x,y,v)
      rod(trim.iron,c,at(.32,.107),at(height-.655,.107),.052,9)
      rod(trim.iron,c,at(height-.655,.107),at(height-.212,.383),.053,9)
      rod(trim.iron,c,at(height-.212,.383),at(height-.063,.383),.063,9)
      rod(trim.iron,0x443c32,at(.361,.112),at(.186,.323),.067,9)
      for(let y=.461;y<height-.6;y+=2.418){
        trim.iron.box(0x494235,f,x,y,.048,.155,.052,.095)
        rod(trim.iron,0x494235,at(y-.022,.106),at(y+.022,.106),.064,8)
      }
      if(w<7)break
    }
  }
}

export function buildWing(work:YardWork,wing:Wing,design:WingDesign,n:number){
  const {body,trim}=work
  const {front:face,back,end,entry,roof}=design
  const {high,rise,tile,dormers,stacks,hip}=roof
  const blank={...face,closed:true,post:false}
  for(let i=0;i<4;i++){
    const a=wing.p[i],b=wing.p[(i+1)%4],w=dist(a,b)
    const profile=i===0?face:i===2?back??blank:i===1?end??blank:design.otherEnd??blank
    const opening=i%2===0&&entry?archway(wing,i===2):undefined
    front(work,along(a,b),w,high,profile,n+i*43,
         opening&&entry?{...opening,top:entry.spring+entry.rise}:undefined)
  }
  if(entry)through(body,trim,wing,entry.spring,entry.rise,!!face.post,entry.colour)
  const stack=pitched(body,wing.p,high,rise,tile,hip)
  const fumes=stacks?.map(q=>stack(q,0xa4846d,.811))??[]
  const f=along(wing.p[0],wing.p[1])
  for(const u of dormers??[])dormer(body,f,u,high,-.379,n+17,false,tile)
  return fumes
}
