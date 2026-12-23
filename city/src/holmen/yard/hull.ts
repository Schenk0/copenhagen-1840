import {clamp,type Batch,type V} from '../../geometry'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {iron} from '../stonework'
import {soot,tar} from './exterior'
import type {Slip} from './slips'

const pitch=0x342e29
const oak=[0xa78254,0x93724c,0xa27b4f,0x9b7853,0x886045,0x936743]

// Fair a small set of offsets through the waterlines of each vessel.
function curve(offsets:number[]){
  const at=(i:number)=>offsets[clamp(i,0,offsets.length-1)]
  return (v:number)=>{
    const k=clamp(v,0,1)*(offsets.length-1)
    const i=Math.floor(k),t=k-i
    const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2)
    return b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*b-a-3*c+d)))
  }
}

export function lines({f,bow,length,half,rise,bed,corvette}:Slip){
  const breadth=curve(corvette?
    [0,.426,.716,.877,.972,1,.998,.985,.953,.894,.794,.712,.648]:
    [.706,.807,.914,.99,1,1,1,1,.997,.952,.874,.776,.716])
  const rib=curve(corvette?
    [0,.282,.543,.704,.821,.916,.972,.996,1,.994,.977,.95,.918]:
    [0,.526,.768,.832,.871,.904,.923,.945,.966,.981,.991,.996,1])
  const lift=curve(corvette?[0,0,0,0,0,.002,.009,.054,.21,.367]:
    [.188,.063,.024,.002,0,0,.002,.029,.114,.211])
  return (t:number,v:number,s:number,out=0):V=>{
    const a=1-t,b=Math.max(0,1-1.6*v)
    const fore=corvette?2.176*v**1.51:1.381*v
    const aft=corvette?.753*v+.822*v**3:.967*v
    const u=bow+t*length-a**3*fore+t**3*aft
    const sheer=corvette?.754*a**4+.692*t**4:.236*(a**4+t**4)
    const heel=lift(t)
    const section=corvette?v**1.243:v**1.456
    const run=corvette?.799*t**4+.472*a**4:.216*(a**4+t**4)
    const n=half*breadth(t)*rib(v)*(1-run*b)
    const y=bed(u)+.571+rise*(heel+section*(1-heel))+sheer*v
    return f.pos(u,y-out*b,s*(n+out*clamp(v*6,0,1)))
  }
}
type Section=ReturnType<typeof lines>

// Futtocks follow the bent section. The thick inner face and cut ends
// remain visible through unfinished planking and above the final wale.
function frameRibs({body}:YardWork,q:Slip,at:Section,count:number){
  const {corvette,length}=q
  for(let i=1;i<count;i++){
    const t=i/count,h=.106/length
    const c=oak[(i*5)%oak.length]
    for(const s of sides){
      const cross=(v:number)=>[
        at(t-h,v,s,-.061),at(t-h,v,s,-.274),at(t+h,v,s,-.274),at(t+h,v,s,-.061)
      ]
      let a=cross(0)
      for(let j=1;j<=13;j++){
        const d=cross(j/13)
        for(let l=0;l<4;l++){
          if(l===3&&j<6)continue
          const next=(l+1)%4
          body.wood.quad(c,a[l],d[l],d[next],a[next])
        }
        a=d
      }
      body.wood.quad(c,a[0],a[1],a[2],a[3])
    }
    if(i%3===0&&corvette)beam(body.wood,0x84613c,at(t,.77,-1,-.169),at(t,.77,1,-.169),.248,.276,.009)
  }
}

function planking(work:YardWork,q:Slip,at:Section,stations:number,boards:Batch){
  const {body,trim}=work
  const rows=q.corvette?24:15
  const black=[0x3c3226,0x41352a,0x3b342b,0x483a2d]
  for(const s of sides){
    for(let i=0;i<stations;i++){
      const t=i/stations,next=(i+1)/stations
      for(let j=0;j<rows;j++){
        const v=j/rows,u=(j+1)/rows
        const wale=q.corvette?j===15||j===16||j===22:j===2||j===11||j===14
        if(q.corvette&&!wale&&j>=(s>0?15:11)&&i>2&&i<stations-4)continue
        const buff=q.corvette?j===14:j===12||j===13
        const bare=q.corvette?j<4||j>16:j>4&&j<10&&i>=5&&i<=10-(j%3)
        const dye=wale?pitch:buff?0xc0a274:bare?oak[(j*3+Math.floor(i/7))%oak.length]:black[(j+Math.floor(i/6))%black.length]
        const d=wale?.083:j%2?.006:-.004
        const a=at(t,v,s,d),b=at(t,u,s,d),c=at(next,u,s,d),e=at(next,v,s,d)
        // A single plank between seams in the scan, grain running fore
        // and aft. Offset the cuts at neighbouring frame bays.
        const k=(j*31+s*2+9)%5
        const l=(k+.048)/5,r=(k+.956)/5
        const x=(t*q.length)*.413+j*.286,y=(next*q.length)*.413+j*.286
        boards.tri(dye,a,b,c,[l,x],[r,x],[r,y])
        boards.tri(dye,a,c,e,[l,x],[r,y],[l,y])
        if(wale||(!q.corvette&&j===13)){
          body.wood.quad(soot,a,at(t,v,s,-.09),at(next,v,s,-.09),e)
          body.wood.quad(dye,b,at(t,u,s,-.09),at(next,u,s,-.09),c)
        }else if(j===10||j===14){
          body.wood.quad(dye,b,at(t,u,s,-.08),at(next,u,s,-.08),c)
        }
        if(j>2&&!wale)rod(trim.wood,0x32281f,at(t,v,s,.003),at(next,v,s,.003),.011,4)
        if(wale&&i%2===0)rod(trim.iron,iron,at(t,v+.019,s,d-.021),at(t,v+.019,s,d+.023),.036,6)
      }
      if(!q.corvette||i>2)beam(body.wood,q.corvette?0x805a36:tar,at(t,1,s,-.111),at(next,1,s,-.111),.414,.137,.009)
      if(!q.corvette)body.wood.quad(oak[i%4],at(t,.683,0),at(t,.683,s),at(next,.683,s),at(next,.683,0))
    }
  }
}

function ends(work:YardWork,q:Slip,at:Section){
  const {body,trim}=work
  const {f,bed,bow,length,corvette}=q
  beam(body.wood,tar,f.pos(bow-.118,bed(bow)+.462,0),f.pos(bow+length+.24,bed(bow+length)+.462,0),.431,.392)
  const head=(t:number,v:number)=>at(t,v,0)
  for(const t of [0,1]){
    let start=head(t,0)
    beam(body.wood,soot,f.pos(bow+t*length,bed(bow+t*length)+.303,0),start,.333,.369,.013,f)
    for(let i=0;i<12;i++){
      const v=i/12,u=(i+1)/12
      const end=head(t,u)
      if(t||!corvette){
        for(const s of sides){
          body.wood.quad(i===10?0xbda577:i%2?0x47372c:tar,start,end,at(t,u,s),at(t,v,s))
          beam(body.wood,soot,at(t,v,s),at(t,u,s),.182,.172,.011,f)
        }
      }
      beam(body.wood,corvette?0x775037:pitch,start,end,.316,.314,.016,f)
      start=end
    }
    if(t||!corvette){
      beam(body.wood,pitch,at(t,1,-1),at(t,1,1),.341,.143)
      if(!corvette)continue
      for(const v of [.727,.854,.986])beam(trim.wood,0xbd9861,at(t,v,-1),at(t,v,1),.241,.129)
      for(let k=0;k<8;k++){
        const s=(k-3.5)/4
        beam(trim.wood,tar,at(t,.739,s),at(t,.977,s),.132,.15)
      }
    }else{
      const head=f.pos(bow-2.773,start[1]+1.272,0)
      beam(body.wood,0x724b2f,start,head,.387,.423)
      rod(trim.iron,iron,head,f.pos(bow-2.687,start[1]+1.122,0),.311,8)
    }
  }
}

export function hull(work:YardWork,q:Slip,boards:Batch){
  const at=lines(q)
  const count=q.corvette?37:21
  frameRibs(work,q,at,count)
  planking(work,q,at,count,boards)
  ends(work,q,at)
}
