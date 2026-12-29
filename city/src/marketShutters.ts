import {frame, type Batch, type Frame} from './geometry'
import type {MarketCloth} from './marketCloth'
import {counter} from './display'
import {dimensions, dress} from './models'
import {raised, rod} from './moulding'

type Work={boards:Batch;wood:Batch;iron:Batch;cloth:MarketCloth;shadows:Batch}
const dark=0x392b21, strap=0x504136

// H. C. Stilling's 1842 view (Berner p. 153) shows a few lifted shades
// among the plain walls. Joinery, washes and the stores inside are inferred.
const doors:Record<number,number>={
  3:0x526755,5:0x913f30,7:0x416068,11:0x856340,13:0x905e49,
  16:0x794637,17:0x65684b,19:0x734731,20:0x647059,27:0x886045,
}

// Flat bar beaten thin at the end, with a square-headed stud at each hole.
function hinge(b:Batch,f:Frame,x:number,h:number,reach:number){
  const {pos}=f
  const n=.075
  const tip=x+reach
  b.quad(strap,pos(x,h-.028,n),pos(x,h+.028,n),pos(tip,h+.016,n),pos(tip,h-.016,n))
  b.tri(strap,pos(tip,h+.016,n),pos(tip,h-.016,n),pos(tip+.031*Math.sign(reach),h,n))
  b.post(0x413329,f.point(x,n),h-.059,h+.059,.021,.022,6)
  for(const t of [.22,.52,.9]){
    const u=x+t*reach
    const a=pos(u-.011,h-.011,n),d=pos(u+.011,h+.011,n)
    const tip=pos(u,h,n+.009)
    for(const s of [-1,1]){
      const p=pos(u+s*.011,h-s*.011,n)
      b.tri(0x896a45,a,p,tip)
      b.tri(0x614d39,p,d,tip)
    }
  }
}

function lock(b:Batch,f:Frame,x:number,h:number){
  b.box(strap,f,x,h,.071,.38,.052,.022)
  b.box(dark,f,x-.121,h,.051,.049,.093,.083)
  b.box(0x83684b,f,x+.093,h,.062,.035,.038,.109)
  const arc=(a:number)=>f.pos(x+.093+.032*Math.cos(a),h-.027+.047*Math.sin(a),.111)
  for(let j=0;j<6;j++)rod(b,0x534135,arc(j*Math.PI/6),arc((j+1)*Math.PI/6),.007,4)
  raised(b,0x674832,f,x+.093,h-.066,.09,.093,.096,.043,.012)
  b.quad(0x211c17,f.pos(x+.088,h-.078,.134),f.pos(x+.086,h-.056,.134),
    f.pos(x+.1,h-.056,.134),f.pos(x+.098,h-.078,.134))
}

// Set the meeting rail a little off centre. A replacement board or two
// stands proud, while the other planks retain their continuous grain.
function leaf({boards,wood,iron}:Work,f:Frame,id:number,edge:number,meeting:number,sill:number,head:number){
  const {pos}=f
  const width=Math.abs(edge-meeting), height=head-sill
  const count=Math.round(width/.216)
  const step=(meeting-edge)/count
  const offset=(id+(step>0?5:1))%9
  let last=0
  for(let i=0;i<count;i++){
    const patch=i===offset && id%3!==0
    const c=patch?0xa58057:doors[id]
    const n=patch?.028:.014+.004*Math.sin(6.48*id+i*4.12)
    const x=edge+i*step
    const u=(i+offset+.538)/9,v=u+1/9
    const a=pos(x,sill,n),b=pos(x,head,n),d=pos(x+step,head,n),e=pos(x+step,sill,n)
    boards.tri(c,a,b,d,[u,0],[u,height/2],[v,height/2])
    boards.tri(c,a,d,e,[u,0],[v,height/2],[v,0])
    if(i)wood.quad(dark,a,b,pos(x,head,last),pos(x,sill,last))
    last=n
  }
  const middle=(edge+meeting)/2
  const rail=id===7||id===17?0x674531:0x84613f
  const lo=sill+.148,hi=head-.137
  for(const y of [lo,hi]){
    wood.box(rail,f,middle,y,.042,width,.099,.063)
    hinge(iron,f,edge,y,step*(id%3===2?2.54:1.88))
  }
  if(id===5||id===7||id===17||id===19||step>0&&id===13){
    const x=edge+step*.17,u=meeting-step*.23
    const a=lo+.049,b=hi-.049
    const w=step*.856
    wood.quad(rail,pos(x,a,.068),pos(u-w,b,.068),pos(u,b,.068),pos(x+w,a,.068))
    for(const i of [0,1]){
      const l=x+i*w,r=u-(1-i)*w
      wood.quad(0x62422b,pos(l,a,.017),pos(l,a,.068),pos(r,b,.068),pos(r,b,.017))
    }
  }
}

// One leaf raised on short stays. Keep everything below the stays inside
// the original sill so the storage bays do not close off the narrow lanes.
function store(work:Work,f:Frame,id:number,edge:number,meeting:number,sill:number,head:number){
  const {boards,wood,iron,cloth,shadows}=work
  const {pos}=f
  const w=Math.abs(meeting-edge), half=w/2,x=(edge+meeting)/2
  const left=x-half,right=x+half
  const depth=head-sill,fall=id===11?.084:.052
  const at=(u:number,t:number,y=0)=>pos(u,head-t*fall+y,.059+t*depth)
  boards.quad(doors[id],at(left,1),at(left,0),at(right,0),at(right,1),half,.5*depth)
  wood.box(0x745235,f,x,head-fall-.023,depth+.059,w+.022,.057,.058)
  const y=head-.051
  for(const s of [-1,1]){
    const side=x+s*half
    wood.quad(0x65462e,at(side,0),at(side,1),at(side,1,-.036),at(side,0,-.036))
    const u=side-s*.025
    rod(wood,0x704d31,at(u,0,-.024),at(u,1,-.024),.036,4)
    rod(wood,0x694730,pos(side,1.768,.022),at(u,.26,-.039),.024,5)
    iron.box(strap,f,side,head,.066,.067,.136,.07)
    iron.box(strap,f,side,1.768,.024,.059,.101,.079)
    wood.box(0x694730,f,side,y+.024,-.081,.059,.134,.162)
  }
  rod(wood,0x775237,pos(left,y,-.133),pos(right,y,-.133),.023)
  const goods=counter(shadows,f,sill,-.243)
  const put=dress(f)
  if(id===3){
    goods('case',x+.258,-.018,.027,1.035)
    put('sack',x+.433,sill+.358,-.226,.248,.877)
    put('cabbage',x+.054,sill+.359,-.232,-.114,.93)
    goods('bundle',x-.47,-.039,-.118,.939)
    for(const [u,k] of [[-.432,.797],[-.194,.953]]){
      put('braid',x+u,y+.012-dimensions.braid[1]*k,-.129,1.31+u,k)
    }
  }else if(id===11){
    goods('rugs',x-.491,.022,.038,1.146)
    put('rugs',x-.461,sill+.16,-.237,-.096,1.013,0,0,0xf1dfbf)
    goods('books',x-.009,.048,-.131,1.09)
    goods('potlid',x+.471,.013,.162,1.186)
    put('shawl',x+.484,y+.014-dimensions.shawl[1],-.132,.045)
    put('shawl',x+.106,y+.014-dimensions.shawl[1]*.792,-.136,-.039,.792,0,0,0xb7dcff)
    cloth.throw(f,x-.339,sill+.003,-.178,.958,.522,2)
  }else{
    goods('block',x+.034,-.012,.202,1.071)
    goods('pail',x-.518,-.019,.31,.905)
    goods('ewer',x+.531,.024,-.023,1.34)
    put('board',x+.055,sill+.229,-.241,-.056,.941)
    cloth.throw(f,x+.198,sill+.003,-.178,.764,.311,3)
  }
}

export function shutters(work:Work,f:Frame,id:number,end:number,eaves:number){
  const {wood,iron}=work
  const open=id===3||id===16?1:id===11?-1:0
  const centre=id===5?-.247:id===13?.193:id===19?-.311:0
  const sill=.913,head=eaves-.109
  wood.box(0x775035,f,0,sill-.043,-.208,2*end-.031,.086,.588)
  wood.box(0x583f30,f,centre,(head+sill)/2,.003,.101,head-sill,.112)
  for(const side of [-1,1]){
    const edge=side*(end-.044),meeting=centre+.046*side
    if(side===open)store(work,f,id,edge,meeting,sill,head)
    else leaf(work,f,id,edge,meeting,sill,head)
  }
  if(!open)lock(iron,f,centre,sill+.373)
}

// A work apron left by its neck loop. Give the skirt deeper pleats below
// the waistband and leave a short tie hanging down at either side.
function apron(cloth:MarketCloth,f:Frame,x:number,h:number,id:number){
  const {sin,cos,PI}=Math
  const field=id===22?0xe1ccaa:0xccbf9c
  const plain={field,trim:field,braid:4}
  const height=id===22?1.121:.96
  const point=(u:number,v:number)=>{
    const t=Math.max(0,(v-.375)*1.6)
    const fold=sin(u*23.4+.83*v)+.48*cos(u*38.9-2.12*v+id)
    const width=.266+.236*Math.min(1,v/.375)**3+.14*t
    const tilt=(u-.5)*.064-.029*t*sin(PI*u)
    const y=h-.171-height*v+tilt+.019*fold*t
    const n=.115+.017*fold*(.52+t)+.021*sin(PI*v)
    const p=f.pos(x+(u-.5)*width+.037*sin(v*4.83),y,n)
    return {p,grain:[u*.656,v*height] as [number,number],slack:.115*t,hem:(1-v)*height}
  }
  cloth.patch(22,16,.656,{field,trim:0x9e795c,braid:0},point)
  for(const s of [-1,1]){
    cloth.patch(1,4,.024,plain,(u,v)=>({
      p:f.pos(x+s*(v*.126+(u-.5)*.024),h-v*(.171-.032*s),.113+.014*sin(PI*v)),
      grain:[u*.024,v*.231],slack:0,hem:.158
    }))
    const [a,b,c]=point(s===1?1:0,.375).p
    cloth.patch(1,8,.029,plain,(u,v)=>{
      const shift=s*(.043*sin(PI*v)+.096*v)+(u-.5)*.024
      const turn=.019*sin(2*PI*v)
      return {p:[a+f.dx*shift+f.dz*turn,b-v*(s===1?.389:.266),c+f.dz*shift-f.dx*turn],
        grain:[u*.024,v*.35],slack:.065*v,hem:.161}
    })
  }
}

// Coils of lashings on a side peg, pinched at the top and spreading
// unevenly where they hang free. The knot stays clear of the lower batten.
function cord(wood:Batch,f:Frame,x:number,h:number,id:number){
  const {sin,cos,PI}=Math
  const turns=id===22||id===7?3:2
  for(let i=0;i<turns;i++){
    const ring=(a:number)=>{
      const drop=1-cos(a)
      const w=.073+.011*i+.026*drop
      const u=x+w*sin(a)+.008*i*drop+.006*sin(2*a+id)
      const y=h+.012-drop*(.227+.025*sin(id)+.016*i)
      const n=.083+.018*i+.014*sin(a+i)
      const t=Math.atan2(2*sin(a),cos(a))
      const dx=.013*sin(t),dy=.013*cos(t)
      return [f.pos(u+dx,y+dy,n),f.pos(u,y,n+.013),f.pos(u-dx,y-dy,n),f.pos(u,y,n-.013)]
    }
    let prev=ring(0)
    for(let j=1;j<=20;j++){
      const next=ring(j*PI/10)
      for(let k=0;k<4;k++){
        const l=(k+1)%4
        wood.quad(i===1?0x745739:0x886644,prev[k],prev[l],next[l],next[k])
      }
      prev=next
    }
  }
  for(const z of [-.008,.009]){
    rod(wood,0x785a39,f.pos(x-.081,h-.049+z,.137),f.pos(x+.074,h-.045+z,.137),.01,5)
  }
  rod(wood,0x916d43,f.pos(x+.052,h-.042,.137),f.pos(x+.082,h-.324,.124),.01,4)
}

function pegs({wood,iron,cloth}:Work,f:Frame,x:number,id:number){
  const h=1.899
  wood.box(0x7d573c,f,x,h,.024,1.411,.118,.053)
  for(const u of [x-.453,x+.016,x+.458]){
    rod(wood,0x966d42,f.pos(u,h-.037,.04),f.pos(u,h,.136),.022,5)
    iron.box(strap,f,u,h+.002,.135,.041,.046,.026)
  }
  if(id===22||id===12||id===25)apron(cloth,f,x-.453,h+.012,id)
  if(id===16)apron(cloth,f,x+.016,h+.012,id)
  if(id!==12&&id!==25&&id!==16)cord(wood,f,x+.458,h+.012,id)
}

// A shuttered air slot above the rear of a work bench. Dark boarding
// inside the slats prevents a view out through the racks from the street.
function vent({wood}:Work,f:Frame,x:number,id:number){
  const {pos}=f
  const half=id%2?.523:.397,top=2.022
  wood.box(0x231b16,f,x,top-.168,.009,2*half,.326,.029)
  for(const s of [-1,1]){
    wood.box(0x67452e,f,x+s*half,top-.159,.037,.057,.358,.078)
    wood.box(0x704d31,f,x,top-.159+s*.169,.042,2*half+.082,.054,.084)
  }
  for(let j=0;j<4;j++){
    const y=top-.026-j*.074
    wood.quad(0x87674b,pos(x-half,y,.026),pos(x-half,y-.051,.076),
      pos(x+half,y-.051,.076),pos(x+half,y,.026))
  }
}

export function stallEnds(work:Work,f:Frame,id:number,end:number,front:number){
  const side=(s:number)=>frame(f.point(s*end,0),-s*f.dz,s*f.dx)
  if(id===22||id===12)pegs(work,side(-1),-.086,id)
  if(id===9||id===3)pegs(work,side(1),-.181,id)
  if(id===10||id===4||id===18)vent(work,side(1),.213,id)

  // The door takes up the other half of the back wall.
  const back=frame(f.point(0,-front),-f.dx,-f.dz)
  const x=id%2===0?-.761:.783
  if(id===25||id===7||id===26)pegs(work,back,x,id)
  if(id===11||id===6||id===23||id===24)vent(work,back,x,id)
  if(id===16)pegs(work,frame(f.point(0,-front),f.dx,f.dz),1.209,id)

  const top=counter(work.shadows,f,1.617,-front+.175)
  const low=counter(work.shadows,f,1.043,-front+.222)
  if(id===4){
    top('books',-.283,.012,.057,1.083)
    top('pitcher',.089,-.014,-.124,1.351)
    low('potlid',-.162,.012,.063)
    low('candles',.178,.038,.113,1.271)
  }else if(id===8||id===14){
    top('bowl',.141,.003,.368,.941)
    low('block',-.194,.017,.19,.852)
    dress(f)('bacon',-.201,1.225,-front+.258,.103)
    if(id===8)work.cloth.throw(f,-.674,.91,front+.056,1.097,.436,3)
  }else if(id===10||id===28){
    top('ewer',.174,.018,.487,1.245)
    low('pail',-.034,.013,-.089,.913)
    if(id===28)work.cloth.throw(f,.793,.91,front+.056,.891,.388,1)
  }else if(id===12){
    top('potlid',-.033,.013,.222,.987)
    low('pitcher',-.213,.047,-.287,1.284)
    low('bowl',.257,.003,.362,1.014)
  }
}
