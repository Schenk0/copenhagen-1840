import {along, dist, frame, type Frame} from '../geometry'
import {arch, archFace, bead, shifted, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {chapel, chapelEnd, depth, door, inset, length, rear, stair} from './plan'
import {ash, bronze, doorLeaf, ink, iron, type Light, light, oil, pierce, quoins, reveal} from './stonework'

const {cream,lime,pearl,sandstone,shadow}=oil
const {PI}=Math
const high=9.276,base=1.352
const span=2.728

function oval({body,trim}:YardWork,f:Frame,x:number){
  const at=archFace(f,x,3.376,.476,.353)
  for(let i=0;i<20;i++){
    const a=PI*i*.1,b=PI*(i+1)*.1
    body.stone.tri(0x484d47,f.pos(x,3.376,.012),at(a,0,.012),at(b,0,.012))
    body.stone.quad(shadow,at(a,0,.011),at(b,0,.011),at(b,0,.087),at(a,0,.087))
    body.stone.quad(lime,at(a,0,.087),at(b,0,.087),at(b,.114,.044),at(a,.114,.044))
    body.stone.quad(sandstone,at(a,.114,.044),at(b,.114,.044),at(b,.142,0),at(a,.142,0))
    trim.stone.quad(cream,at(a,.032,.087),at(b,.032,.087),at(b,.075,.071),at(a,.075,.071))
  }
  for(let i=-2;i<=2;i++){
    const r=Math.sqrt(1-i*i*.126)
    const u=x+.168*i
    wall(trim.stone,0x93907e,f,u-.014,u+.014,3.376-r*.34,3.376+r*.34,.017)
  }
  wall(trim.stone,0x93907e,f,x-.476,x+.476,3.366,3.387,.018)
}

function surround({body,trim}:YardWork,f:Frame,v:Light,hood:boolean){
  const {x,y,w,h}=v
  const head=y+h,small=h<.93
  const width=small?.106:.152
  const l=x-w*.5-width,r=x+w*.5+width
  for(const s of sides){
    body.stone.box(lime,f,x+s*(w+width)*.5,y+h*.5,.047,width,h,.143)
    if(!small)trim.stone.box(cream,f,x+s*(w*.5+.086),y+h*.5,.139,.043,h,.057)
  }
  for(const t of [head+width*.5,y-width*.5])body.stone.box(lime,f,x,t,.067,r-l,width,.163)
  if(small)return
  course(trim.stone,cream,f,l-.024,r+.024,head,[[.048,.118],[.054,.155],[.073,.161],[.106,.198],[.144,.2],[.145,.073]])
  if(!hood)return
  const at=archFace(f,x,head+.487,.842,.358)
  raised(body.stone,lime,f,x,head+.308,.019,1.514,.335,.164,.035)
  for(let i=0;i<16;i++){
    body.stone.tri(pearl,f.pos(x,head+.487,.13),at(i*PI/16,0,.13),at((i+1)*PI/16,0,.13))
  }
  bead(body.stone,sandstone,at,0,.029,.171,16)
  bead(trim.stone,cream,at,.067,.199,.081,16)
  bead(trim.stone,shadow,at,-.024,.125,.043,16)
  course(body.stone,cream,f,x-.982,x+.982,head+.476,[[-.073,.06],[-.062,.172],[-.017,.182],[.036,.281],[.089,.288],[.089,.081]])
}

function pilaster({body,trim}:YardWork,f:Frame,x:number,w:number){
  const a=base+.286,b=high-1.903
  raised(body.stone,lime,f,x,(a+b)*.5,-.012,w,b-a,.223,.041)
  body.stone.box(sandstone,f,x,base+.126,.102,w+.162,.284,.261)
  body.stone.box(cream,f,x,b+.093,.074,w+.082,.189,.199)
  body.stone.box(lime,f,x,b+.224,.102,w+.167,.102,.267)
  course(trim.stone,cream,f,x-w*.5-.084,x+w*.5+.084,base+.244,
    [[-.04,.153],[.017,.239],[.067,.226],[.096,.167],[.139,.182],[.159,.176],[.163,.041]])
  course(trim.stone,cream,f,x-w*.5-.099,x+w*.5+.099,b+.159,
    [[-.058,.151],[-.053,.193],[0,.252],[.097,.267],[.119,.311],[.168,.315],[.171,.07]])
}

function entablature({body,trim}:YardWork,f:Frame,l:number,r:number){
  const left=l-.107,right=r+.107
  body.stone.box(lime,f,(l+r)*.5,high-1.411,.075,r-l+.049,.483,.174)
  body.stone.box(sandstone,f,(l+r)*.5,high-.848,.119,r-l+.035,.604,.269)
  wall(body.stone,shadow,f,l,r,high-.688,high-.558,.261)
  course(body.stone,lime,f,left,right,high,[
    [-1.654,.041],[-1.631,.294],[-1.584,.311],[-1.546,.219],[-1.481,.166],[-1.463,.104],
    [-1.232,.119],[-1.219,.263],[-1.153,.303],[-1.069,.329],[-1.068,.235]
  ])
  course(body.stone,cream,f,l-.193,r+.193,high,[
    [-.588,.146],[-.566,.296],[-.514,.336],[-.432,.352],[-.344,.498],[-.301,.517],
    [-.27,.629],[-.131,.644],[-.047,.72],[.027,.722],[.033,-.126]
  ])
  trim.stone.box(shadow,f,(l+r)*.5,high-.329,.502,r-l+.136,.024,.059)
  trim.stone.box(lime,f,(l+r)*.5,high-.246,.638,r-l+.368,.094,.069)
}

function passage(work:YardWork,f:Frame,v:Light){
  const {body,trim}=work
  const {x,y,w,h}=v
  doorLeaf(work,f,v,.334,0x42514b)
  const spring=y+h-w*.5
  const at=archFace(f,x,spring,w*.5,w*.5)
  arch(body.stone,sandstone,at,0,.235,-.023,.238,13)
  bead(trim.stone,cream,at,.016,.217,.049)
  bead(trim.stone,lime,at,.184,.198,.059)
  for(const s of sides){
    const u=x+s*(w*.5+.105)
    body.stone.box(lime,f,u,(spring+y)*.5,.087,.242,spring-y,.219)
    raised(trim.stone,sandstone,f,u,spring-.097,.081,.345,.302,.193,.041)
    raised(trim.stone,cream,f,u,spring+.058,.13,.399,.082,.201,.015)
    trim.stone.box(sandstone,f,u,y+.21,.153,.285,.437,.242)
    trim.stone.box(cream,f,u+s*.056,(spring+y)*.5,.194,.039,spring-y,.061)
  }
}

// The 17 paired crypts occupy the middle of the arcade. Two larger
// transverse chambers at the ends account for the four remaining bays.
function arcade(work:YardWork,f:Frame,width:number,count:number,back:boolean){
  const {body}=work
  const bay=count===3?(width-1.136)/count:span
  const hw=Math.floor(count/2)
  const recesses=Array.from({length:count},(_,i)=>Math.abs(i-hw)).map(i=>
    count===3?.02:i<=2?.241:i===hw?.172:i===hw-1&&!back?.089:0)
  const centre=width*.5
  const xs=Array.from({length:count},(_,i)=>centre+(i-hw)*bay)
  const boundary=xs.map(x=>x-bay/2).concat(xs[count-1]+bay/2)
  const fill=body.get('render')
  const outer=back?.268:1.074
  body.stone.box(ash,f,centre,-.114,outer*.5,width+.113,2.943,outer+.11)
  quoins(body.stone,f,-.04,width+.04,-1.579,base+1.548,6,outer-.023)
  course(body.stone,sandstone,f,-.041,width+.041,base,
    [[-.102,outer+.043],[-.066,outer+.129],[.045,outer+.138],[.08,outer+.062],[.116,-.031]])
  for(let i=0;i<count;){
    const left=i
    const n=recesses[i]
    while(i<count&&recesses[i]===n)i++
    const l=left===0?0:boundary[left],r=i===count?width:boundary[i]
    const g=shifted(f,0,n)
    const holes:Light[]=[]
    for(let j=left;j<i;j++){
      const x=xs[j]
      if(j===hw&&back){
        const door={x,y:stair.height,w:1.519,h:4.021,rise:.7595}
        holes.push(door)
        passage(work,g,door)
        continue
      }
      const top={x,y:4.288,w:1.073,h:2.197}
      const low={x,y:1.916,w:.779,h:.516}
      holes.push(low,top)
      // Only the churchyard side imitated the panes in paint. Both
      // canal fronts had real glass and stone surrounds.
      light(work,g,top,301+j,back?'painted':'chapel')
      surround(work,g,top,Math.abs(j-hw)<=2&&!back&&count>3)
      oval(work,g,x)
      reveal(work,g,low,.262)
      wall(body.stone,ink,g,x-.392,x+.392,low.y,low.y+low.h,-.246)
      // The rectangular openings below the painted ovals contain
      // ironwork. Catch the light on the arris of each square bar.
      for(const d of [-1,0,1]){
        const u=x+d*.188
        const p=g.pos
        wall(body.iron,iron,g,u-.026,u,low.y,low.y+low.h,-.078)
        body.iron.quad(0xa29d8c,p(u,low.y,-.078),p(u,low.y+low.h,-.078),
          p(u+.019,low.y+low.h,-.104),p(u+.019,low.y,-.104))
      }
      wall(body.iron,0x787462,g,x-.391,x+.391,2.147,2.197,-.064)
      surround(work,g,low,false)
    }
    pierce(fill,g,l,r,base-.023,high,holes,pearl)
    entablature(work,g,l,r)
    for(const u of [l,r]){
      body.stone.quad(pearl,g.pos(u,base,0),g.pos(u,high,0),g.pos(u,high,-n-.062),g.pos(u,base,-n-.062))
    }
  }
  for(let j=0;j<=count;j++){
    const x=boundary[j]
    const before=recesses[j-1]??recesses[j],after=recesses[j]??recesses[j-1]
    const g=shifted(f,0,Math.max(before,after))
    pilaster(work,g,x,.697)
    if(before!==after){
      const offset=before>after?.414:-.414
      pilaster(work,shifted(f,0,Math.min(before,after)),x+offset,.381)
    }
  }
}

function stairway({body,trim}:YardWork){
  const {steps,run,top,width,height}=stair
  const f=shifted(chapel,door,depth)
  const h=height/steps
  const d=run/steps
  const landing=top+.161
  body.stone.box(ash,f,0,height*.5,landing*.5,width,height-.066,landing)
  raised(body.stone,sandstone,f,0,height-.051,0,width+.144,.135,landing+.023,.023)
  for(let i=1;i<steps;i++){
    const y=height-h*i
    const n=landing+d*(i-.5)
    body.stone.box(ash,f,0,y*.5,n,width,y,d)
    raised(trim.stone,sandstone,f,0,y-.041,n-d*.5,width+.076,.093,d+.05,.018)
  }
  for(const s of sides){
    const u=s*(width*.5-.025)
    const low=f.pos(u,.921,run+landing-d),high=f.pos(u,height+.841,landing)
    for(const n of [landing,landing+run-d]){
      const y=n===landing?height:h
      body.stone.box(sandstone,f,u,y+.344,n,.237,.716,.254)
      raised(trim.stone,cream,f,u,y+.708,n-.15,.304,.085,.316,.025)
      sphere(body.stone,lime,f,u,y+.831,n,.146)
    }
    rod(body.iron,bronze,low,high,.046,8)
    rod(body.iron,bronze,high,f.pos(u,height+.841,.176),.046,8)
    for(let j=1;j<steps-1;j++){
      const n=landing+d*j,y=height-h*j
      body.iron.post(iron,f.point(u,n),y-.07,y+.8,.021,.021,6)
    }
  }
}

export function burialChapel(work:YardWork){
  const a=chapel.point(length,0)
  const front=frame(a,-chapel.dx,-chapel.dz)
  arcade(work,front,length,21,false)
  arcade(work,shifted(chapel,inset,depth),rear,19,true)
  arcade(work,along(chapelEnd,a),dist(chapelEnd,a),3,false)
  const z=depth*.5
  const at=chapel.pos
  const p=at(-.203,high,-.838),q=at(inset-.212,high,depth+1.007)
  const l=at(inset*.5,high+.774,z),r=at(length-4.01,high+.774,z)
  const u=at(inset+rear+.721,high,depth+1.007),v=at(length+.86,high,-.838)
  const metal=work.body.get('sheet'),colour=0x5f655c
  metal.quad(colour,p,l,r,v,length,z+1.21)
  metal.quad(colour,u,r,l,q,rear,z+1.21)
  metal.tri(colour,u,v,r,[0,0],[10.363,0],[5.117,4.604])
  metal.tri(colour,p,q,l,[0,0],[10.363,0],[5.117,1.076])
  for(const vertex of [u,v,l])rod(work.body.iron,0x77786b,vertex,r,.073)
  // Narrow standing seams run down both sides of the very low roof.
  for(let i=inset;i<length-4.01;i+=.57){
    const top=at(i,high+.774,z)
    for(const n of [-.838,depth+1.007])rod(work.body.iron,0x89887a,top,at(i,high,n),.024,4)
  }
  stairway(work)
}
