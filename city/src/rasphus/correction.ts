import {resident} from '../crowd'
import {along,dist,type P,type V} from '../geometry'
import {course,rod} from '../moulding'
import {elevation,type Works} from './building'
import {canal,depth,house,prison,pt,south,width} from './site'
import {dormer,stack} from './tile'

const [west,east]=house.crossing, back=depth-9.574,front=8.489
const southEnd=house.south[0],northEnd=house.west[1]
const eave=11.38,lift=14.661,elbow=1.374
const tile=0x87523e

// The two returns of the Tugt-, Rasp- og Forbedringshus plan are
// different depths. At half that depth each return ends in a ridge
// while the broad roof of the central wing continues upwards.
function roof(w:Works){
  const high=(d:number)=>lift+.826*(d-elbow)
  const ring=(d:number,hasSouth:boolean,hasNorth:boolean):V[]=>{
    const y=d<0?eave:high(d)
    const p=(x:number,n:number)=>prison.pos(x,y,n)
    const r=[p(east-d,d),p(east-d,depth-d)]
    if(hasNorth)r.push(p(northEnd+d,depth-d),p(northEnd+d,back+d),p(west+d,back+d))
    else r.push(p(west+d,depth-d))
    if(hasSouth)r.push(p(west+d,front-d),p(southEnd+d,front-d),p(southEnd+d,d))
    else r.push(p(west+d,d))
    return r
  }
  const ends=[-.324,elbow,front/2,(depth-back)/2,(east-west)/2]
  for(let i=1;i<ends.length;i++){
    const a=ring(ends[i-1],i<3,i<4),b=ring(ends[i],i<3,i<4)
    for(const [j,l] of a.entries()){
      const k=(j+1)%a.length,r=a[k],hi=b[j],lo=b[k]
      const f=along([l[0],l[2]],[r[0],r[2]])
      const y=Math.hypot(ends[i]-ends[i-1],hi[1]-l[1])
      const uv=([x,,z]:V,h=0):P=>[(x*f.dx+z*f.dz)/2.18,h/2.07]
      w.main.roof.tri(tile,l,hi,r,uv(l),uv(hi,y),uv(r))
      if(Math.hypot(lo[0]-hi[0],lo[2]-hi[2])>.002)
        w.main.roof.tri(tile,r,hi,lo,uv(r),uv(hi,y),uv(lo,y))
      rod(w.main.stone,tile,l,hi,.106,7)
      if(i===2&&j===5||i===3&&j===3||i===4&&j===0)
        rod(w.main.stone,tile,hi,lo,.121,8)
      if(i===1)rod(w.main.stone,0x897563,hi,lo,.087,6)
    }
  }
  for(const [x,n,d] of [[northEnd+5.23,depth-4.817,4.817],[southEnd+5.475,4.32,4.244],
    [48.579,7.912,7.821],[48.557,22.517,7.821],[48.587,39.12,7.821],[48.561,51.036,7.821]]){
    stack(w,prison,x,n,high(d)+.411,0xc0ad8e,.905)
  }
  for(let i=0;i<3;i++){
    dormer(w,canal,northEnd+5.221+i*8.985,eave+.361,-.25,0x785442,true)
    dormer(w,south,width-east+4.937+i*9.766,eave+.361,-.25,0x755847,true)
  }
}

export function correction(w:Works){
  const points=[pt(east,0),pt(east,depth),pt(northEnd,depth),pt(northEnd,back),
    pt(west,back),pt(west,front),pt(southEnd,front),pt(southEnd,0)]
  const rows=[
    {bottom:.668,height:.987,width:1.168,bars:true},
    {bottom:4.832,height:2.021,width:1.147,bars:true},
    {bottom:8.512,height:1.398,width:1.139,bars:true},
  ]
  for(const [i,p] of points.entries()){
    const q=points[(i+1)%points.length],f=along(q,p),length=dist(q,p)
    const bays=[17,9,3,4,12,4,3,9][i]
    // Overskou recalled men calling to one another through the bars
    // on Dronningensgade. Open one pair of casements onto the street.
    const windows=i===7?[{...rows[0],open:1},...rows.slice(1)]:rows
    if(i===7){
      const u=1.5*length/bays,p=f.point(u,-.656),q=f.point(u-.471,1.871)
      resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),3,'talk',-.163)
    }
    elevation(w,f,length,bays,{
      eave,tone:0xd9c8a9,rows:windows,classical:i===1||i===7,id:13+29*i,trim:0xcdbca3,
    })
    course(w.main.stone,0xb7a58d,f,0,length,3.257,[
      [-.122,-.031],[-.111,.083],[-.076,.152],[.053,.152],[.121,.067],[.121,-.031]
    ])
    if(i===1||i===7)for(const x of [.391,length-.391])
      w.main.stone.box(0xc5b39b,f,x,5.641,.024,.783,10.384,.144)
  }
  roof(w)
}
