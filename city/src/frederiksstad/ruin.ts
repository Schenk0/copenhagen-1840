import {type Frame,type Batch,along,random} from '../geometry'
import {arch,archFace,bead} from '../mason'
import {course,raised,rod} from '../moulding'
import {dress} from '../models'
import {outline,turnings} from '../trinity/carving'
import {leafy,finishDomestic} from '../backyards/domesticPlants'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {axis,rectangle,signs} from './site'
import {arcades,centre,centrePoint,deck,entrances,here,outer,radius,reach,rubble,side,steps,going,supports} from './ruinPlan'

const pale=0xd7c9ae,stain=0x9b9180,marble=0xcabda9,brown=0xad9b83
const {PI,sin,cos}=Math
const jamb=4.603,stop=6.899

function reverse(f:Frame,n:number){
  return along(f.point(0,n),f.point(-1,n))
}

// A barrel cut from one side to the other, including the changing width
// of the radial piers. Keep the whole underside open to the low sun.
function vault({body,trim}:YardWork,f:Frame,front:number,back:number,thick:number,
  size:number,spring:number,top:number,colour:number,flanked=false){
  const a=archFace(f,0,spring,size,size)
  const v=body.stone
  const p=f.pos
  const shadow=0xb3a38a
  for(const s of signs){
    const l=s*size,x=s*front,u=s*back
    for(const [d,b] of [[0,x],[-thick,u]]){
      if(!flanked||d!==0){
        v.quad(colour,p(b,deck,d),p(b,top,d),p(l,top,d),p(l,deck,d))
        continue
      }
      // The entrance and flanking doors were bridged by 1764. Keep a
      // deep return to a rough stopping wall in the secondary openings.
      const a=s*jamb,z=s*stop,base=1.673,lintel=6.912
      for(const [left,right,h,t] of [[l,a,deck,top],[z,b,deck,top],[a,z,deck,base],[a,z,lintel,top]])
        v.quad(colour,p(left,h,0),p(left,t,0),p(right,t,0),p(right,h,0))
      for(const at of [a,z])v.quad(shadow,p(at,base,0),p(at,lintel,0),p(at,lintel,-1.56),p(at,base,-1.56))
      for(const y of [base,lintel])v.quad(brown,p(a,y,0),p(z,y,0),p(z,y,-1.56),p(a,y,-1.56))
      const block=body.get('stone')
      for(let j=0;j<8;j++){
        const h=(lintel-base)/8
        block.box(j%3?0x817563:0x736855,f,(a+z)*.5,base+(j+.5)*h,-1.634+.014*(j%3),stop-jamb,h-.014,.189)
      }
    }
    v.quad(shadow,p(l,deck,0),p(l,spring,0),p(l,spring,-thick),p(l,deck,-thick))
    v.quad(brown,p(x,deck,0),p(x,top,0),p(u,top,-thick),p(u,deck,-thick))
    v.box(pale,f,s*(front+size)*.5,spring-.067,.107,front-size+.184,.259,.346)
    for(let i=1;i<13;i++){
      const y=deck+i*.63
      if(y>=spring-.1)continue
      trim.stone.box(0x756856,f,s*(size-.004),y,-thick/2,.016,.018,thick)
    }
  }
  for(let i=0;i<30;i++){
    const l=i*PI/30,r=(i+1)*PI/30
    for(const d of [0,-thick])v.quad(colour,a(l,0,d),a(r,0,d),p(size*cos(r),top,d),p(size*cos(l),top,d))
    v.quad(shadow,a(l,0,0),a(r,0,0),a(r,0,-thick),a(l,0,-thick))
  }
  v.quad(brown,p(-front,top,0),p(front,top,0),p(back,top,-thick),p(-back,top,-thick))
  arch(v,pale,a,0,.309,.001,.137,11)
  bead(trim.stone,stain,a,.24,.167,.077)
  bead(v,marble,archFace(reverse(f,-thick),0,spring,size,size),.079,.089,.216)
  for(const n of [-.08,-thick*.508,-thick+.08]){
    bead(trim.stone,marble,a,-.045,n,.116)
  }
  overheadGate(rectangle(f,0,-thick/2,size*2,thick),spring-.159)
}

function bedding({trim}:YardWork,f:Frame,l:number,r:number,y:number,top:number,seed:number){
  const rnd=random(seed)
  const b=trim.stone
  for(let h=y+.643;h<top;h+=.643){
    b.quad(0x786957,f.pos(l,h,.008),f.pos(r,h,.008),f.pos(r,h+.023,.009),f.pos(l,h+.023,.009))
    b.quad(0xddcfb2,f.pos(l,h,.008),f.pos(r,h,.008),f.pos(r,h-.028,.002),f.pos(l,h-.028,.002))
    for(let u=l+.32+rnd()*1.34;u+.018<r;u+=1.417+rnd()*.921){
      b.quad(0x7d6d57,f.pos(u,h,.01),f.pos(u+.018,h,.01),f.pos(u+.018,h-.619,.01),f.pos(u,h-.619,.01))
    }
  }
}

// The stones on the upper courses were never protected by a roof. Saw
// one or both exposed corners off the bedding and vary the surviving lift.
function broken(w:YardWork,f:Frame,l:number,r:number,h:number,thick:number,id:number){
  const rnd=random(id*7+5422)
  const count=Math.ceil((r-l)/1.467)
  const b=w.body.get('stone'),p=f.pos
  for(let i=0;i<count;i++){
    const d=(r-l)/count
    const y=.12+rnd()*.493
    const x=l+d*(i+.5)
    const a=x-d*.492,z=x+d*.49
    const near=Math.max(0,-thick)+.053-rnd()*.159,far=Math.min(0,-thick)-.048+rnd()*.121
    const ring=[[a,far],[a,near-.17],[a+.08+rnd()*.24,near],[z,near],[z,far+.145],[z-.18,far]]
    const crown=ring.map(([u,n])=>p(u,h+y-rnd()*.112,n))
    for(const [j,[u,n]] of ring.entries()){
      const k=(j+1)%ring.length
      b.quad(j===1||j===4?brown:0xb8ab95,p(u,h-.05,n),crown[j],crown[k],p(ring[k][0],h-.05,ring[k][1]))
      if(j>0&&k)b.tri(0x958975,crown[0],crown[j],crown[k])
    }
    if(rnd()<.29)b.box(0xb7ac96,f,x,h+y+.114,-thick*.51,d*.78,.412,Math.abs(thick)*.67)
    else if(rnd()<.21)for(let k=0;k<4;k++)
      leafy(w.body,f,x+(rnd()-.5)*d,near-.18,h+y-.101,.54+rnd(),.35+rnd()*1.024,0xb4bd86)
  }
}

// Slightly proud arris around a deep shadow. The uncarved field stays
// behind it, as in Zeuthen's 1839 view looking out through the east arch.
function field(b:Batch,f:Frame,x:number,y:number,width:number,h:number){
  const w=width*.5
  for(const s of signs){
    b.box(marble,f,x+s*(w-.081),y,.065,.162,h,.164)
    b.box(pale,f,x,y+s*(h*.5-.08),.065,width-.324,.16,.164)
  }
  raised(b,0xb2a490,f,x,y,.013,width-.324,h-.32,.024,.014)
}

function window(w:YardWork,f:Frame,x:number,bottom:number,width:number,top:number,peak:boolean){
  const b=w.body.stone,r=width*.5
  for(const s of signs){
    b.box(pale,f,x+s*(r+.108),(top+bottom)/2,.057,.228,top-bottom,.205)
    w.trim.stone.box(brown,f,x+s*(r+.184),(top+bottom)/2,.174,.059,top-bottom,.069)
  }
  for(const y of [bottom,top])b.box(marble,f,x,y,.048,width+.667,.246,.297)
  course(b,pale,f,x-r-.338,x+r+.338,top+.119,[[0,.013],[.029,.184],[.151,.214],[.241,.417],[.341,.412],[.34,0]])
  const u=r+.268,h=top+.489
  if(peak){
    b.tri(brown,f.pos(x-u,h,.061),f.pos(x,h+.637,.061),f.pos(x+u,h,.061))
    for(const s of signs)rod(b,pale,f.pos(x-u*s,h,.193),f.pos(x,h+.704,.193),.133,5)
  }else{
    const arc=archFace(f,x,h,u,.559)
    for(let i=0;i<16;i++)b.tri(brown,f.pos(x,h,.094),arc(i*PI/16,0,.094),arc((i+1)*PI/16,0,.094))
    bead(b,pale,arc,.102,.194,.217)
  }
}

function core(w:YardWork){
  const b=w.body.stone
  for(const {p,l,r,opening,thickness,i,height} of arcades){
    const f=reverse(p,0)
    const top=Math.max(11.9,Math.min(height,12.673))
    vault(w,f,l,r,thickness,opening,9.198,top,i%3===0?marble:0xc2b59f)
    for(const s of signs){
      const x=s*(opening+l)/2
      const u=Math.min(s*opening,s*l)
      bedding(w,f,u,u+l-opening,deck,9.18,61*i+s)
      const width=l-opening-.413
      field(b,f,x,5.74,width,5.94)
      b.box(brown,f,x,1.598,.096,l-opening,.687,.217)
      b.box(pale,f,x,2.008,.141,l-opening+.035,.127,.31)
    }
    course(b,pale,f,-l-.074,l+.074,11.86,[[-.128,-.073],[-.099,.111],[.113,.139],[.218,.286],[.457,.256],[.461,-.151]])
    if(height<top+.449){
      broken(w,p,-l,l,top,-thickness,i)
      continue
    }
    const split=i%3===0||i===5||i===8
    for(const s of signs){
      const half=split?1.294:.453
      const border=(l+half)/2
      b.box(marble,p,s*border,(height+top)/2,thickness/2,l-half,height-top,thickness)
      b.box(brown,p,s*(l+(r-l)/4),(height+top)/2,thickness*.741,(r-l)*1.366,height-top,thickness*.519)
      if(height>15.94)field(b,f,s*border,14.478,l-half-.274,2.883)
      broken(w,p,border*s-(l-half)/2,border*s+(l-half)/2,height,-thickness,i*25+s)
    }
    if(!split)b.box(marble,p,0,(height+top)/2,thickness/2,1.007,height-top,thickness)
    else if(height>17.72)b.box(0xb9aa94,p,0,height-.229,thickness/2,2.617,.458,thickness)
  }
}

function drum(w:YardWork){
  const b=w.body.stone
  for(const {face:f,w:l,entry,i,height,s} of outer){
    const thick=1.544
    if(entry)vault(w,f,l,l-.162,thick,1.434,9.101,height,marble)
    else{
      const sill=3.117,head=8.155,upper=13.266,size=.963
      for(const [a,t] of [[0,sill],[head,Math.min(height,upper)]]){
        b.box(marble,f,0,(a+t)/2,-thick/2,2*l,t-a,thick)
      }
      for(const d of signs){
        b.box(marble,f,(l+size)/2*d,(sill+head)/2,-thick/2,l-size,head-sill,thick)
        if(height>upper)b.box(brown,f,(l+size)/2*d,(upper+height)/2,-thick/2,l-size,height-upper,thick)
        const x=d*(l+size)/2
        bedding(w,f,x-(l-size)/2,x+(l-size)/2,0,12.029,123+i+4*s+d)
        if(height>upper)broken(w,f,x-(l-size)/2,x+(l-size)/2,height,thick,22+i*3+d)
      }
      if(height>17.637)b.box(marble,f,0,height-.391,-thick*.5,2.014,.797,thick)
      window(w,f,0,sill,2*size,head,i%2===0)
      if(height>=upper)b.box(pale,f,0,12.91,-thick/2,2.751,.254,thick+.333)
      else broken(w,f,-l,l,height,thick,361+i+s)
    }
    // At the doors stop the projecting base courses at the jambs. A
    // continuous moulding here would stick up above the first tread.
    for(const d of entry?signs:[0]){
      const x=d*(l+1.434)/2,width=entry?l-1.434:l*2
      b.box(brown,f,x,.682,-thick*.5,width,1.354,thick+.429)
      b.box(pale,f,x,1.271,.139,width,.254,.584)
    }
    for(const y of [11.314,11.568])b.box(pale,f,0,y,.067,l*2+.054,.167,.249)
    if(!entry)continue
    for(const d of signs)shaft(w,f,d*2.965,.398,deck,height-(d===s?1.64:.82))
  }
}

function shaft(w:YardWork,f:Frame,x:number,n:number,y:number,top:number,crowned=false){
  const b=w.body.stone,p=f.point(x,n)
  const rnd=random(Math.round(717*p[0]+103*p[1]))
  b.box(stain,f,x,y+.151,n,2.334,.319,2.334)
  turnings(b,pale,f,x,n,[[y+.304,1.042],[y+.363,1.107],[y+.451,1.079],[y+.486,.962],
    [y+.584,.941],[y+.638,1.027],[y+.714,1.011],[y+.781,.938],[y+.893,.93]],22)
  const end=crowned?top-1.812:top
  const count=Math.max(4,Math.round((end-y-.894)/1.268))
  const height=(end-y-.893)/count
  const facets=24
  const ring=(h:number,r:number,wear=0)=>Array.from({length:facets},(_,i)=>{
    const theta=i*2*PI/facets
    const chip=rnd()**6*wear
    return f.pos(x+cos(theta)*(r-chip*.35),h-chip,n-sin(theta)*(r-chip*.35))
  })
  let base=ring(y+.893,.93)
  for(let i=0;i<count;i++){
    const a=y+.893+(i+1)*height
    const r=.93-.133*(i+1)/count
    const last=i===count-1
    const rim=ring(a-.016,r-.009,last&&!crowned?.174:.073)
    const next=ring(a,r)
    const tint=[0xd4c8b7,0xbfb5a4,0xccc1ad,0xd1c2a9][Math.floor(rnd()*4)]
    // U above three encodes the weathering of each drum, V runs bed to bed.
    const wear=3+(rnd()<.29?.8+.2*rnd():.128+.351*rnd())
    for(let j=0;j<facets;j++){
      const k=(j+1)%facets
      b.tri(tint,base[j],rim[j],rim[k],[wear,0],[wear,1],[wear,1])
      b.tri(tint,base[j],rim[k],base[k],[wear,0],[wear,1],[wear,0])
      if(last&&!crowned)b.tri(stain,rim[j],f.pos(x,a-.082,n),rim[k])
      else b.quad(0x877b68,rim[j],next[j],next[k],rim[k])
    }
    base=next
  }
  if(!crowned)return
  b.post(marble,p,end,top,.778,.936,16)
  dress(f)('corinthian',x,end,n,0,1.949)
  b.box(pale,f,x,top+.029,n,2.14,.176,2.14)
}

function porticos(w:YardWork){
  const b=w.body.stone
  for(const {f,s,columns} of entrances){
    const east=s<0
    const h=east?18.907:13.518
    const shutter=3.378
    vault(w,f,side,side,shutter,2.202,8.877,11.912,marble,true)
    for(const d of signs){
      b.box(brown,f,d*(side+2.202)*.5,.659,-1.708,side-2.202,1.296,shutter)
      b.box(pale,f,d*(side+2.202)*.5,1.213,-1.606,side-2.202,.226,3.913)
      const x=d*(side+1.317)*.5
      const ht=h+(east?.136*d:1.04*d)
      const low=x-(side-1.317)/2
      const u=d*5.751
      if(east){
        // A deep rectangular recess below each swag in the early photograph.
        const wall=(l:number,r:number,a:number,t:number,n=0)=>
          b.box(marble,f,d*(l+r)/2,(a+t)/2,(n-shutter)/2,r-l,t-a,shutter+n)
        wall(1.317,side,11.904,12.708)
        wall(1.317,3.713,12.708,15.596)
        wall(3.713,7.789,12.708,15.596,-.327)
        wall(7.789,side,12.708,15.596)
        wall(1.317,side,15.596,ht)
      }else b.box(marble,f,x,(11.904+ht)/2,-shutter*.5,side-1.317,ht-11.904,shutter)
      broken(w,f,low,low+side-1.317,ht,shutter,87+d)
      b.box(brown,f,d*7.965,5.936,-6.109,6.456,11.873,4.889)
      b.box(marble,f,d*(side-.946),ht*.5,-(8.647+shutter)*.5,1.892,ht,8.647-shutter)
      const end=along(f.point(d*side,0),f.point(d*side,-d))
      for(const v of [-1.238,-6.851]){
        const corner=v===-1.238
        shaft(w,end,-v*d,.229,deck,corner?ht:ht-1.672,east&&corner)
      }
      window(w,end,4.039*d,2.883,2.281,8.209,true)
      for(const y of [11.47,11.834])b.box(pale,end,4.246*d,y,.116,8.505,.254,.41)
      for(const [l,r] of [[2.202,jamb],[stop,side]])
        bedding(w,f,d<0?-r:l,d<0?-l:r,deck,11.417,57+d)
      window(w,f,u,1.673,2.329,8.355,false)
      raised(b,brown,f,u,6.975,.001,2.358,.217,.222,.047)
      if(east){
        dress(f)('festoon',u,16.911,.158,0,[1.167,1.794,1.44])
        outline(b,pale,f,d*10.381,14.735,.139,1.403,1.837,.112,22)
        shaft(w,f,d*12.614,.271,deck,h,true)
      }
    }
    for(const y of [11.411,11.697,11.868])b.box(pale,f,0,y,.074,2*side,.177,.419)
    if(east){
      b.box(pale,f,0,h-.362,-1.566,2.84,.73,3.588)
      for(const d of signs)b.box(pale,f,d*1.41,15.284,.111,.251,5.715,.438)
    }
    for(const [i,x] of columns.entries()){
      const cap=east?[8.91,9.294,10.663,10.357,9.361,8.598][i]:[4.957,5.264,7.878,6.264,5.846,4.23][i]
      shaft(w,f,x,4.101,deck,cap)
    }
  }
}

// Keep the full tread at the middle of the approach. At the ends some
// nosings have fractured. The dark bed stays continuous under the joints.
function flight(b:Batch,f:Frame,start:number,width:number,seed:number){
  const rnd=random(seed),p=f.pos
  for(let i=0;i<steps;i++){
    const top=deck*(1-i/steps),n=start+going*i
    b.box(0x736753,f,0,(top-.046)*.5,n+going*.5-.013,width*2-.014,top-.046,going-.013)
    for(let x=-width;x<width;){
      const end=width-x<2.861?width:x+1.238+rnd()*1.35
      const y=top-.017*rnd(),l=x+.008,r=end-.008
      const cut=.009+(.051+Math.abs(x)/width*.114)*rnd()**3
      const back=i===0?n-.073:n
      const a=p(l,y,back),c=p(r,y,back),d=p(r,y,n+going-cut),e=p(r-cut,y,n+going),g=p(l,y,n+going)
      const tint=[0xc4b49f,0xb7aa97,0xcec0a9][Math.floor(rnd()*3)]
      const bed=(u:number,z:number)=>p(u,top-deck/steps-.012,z)
      b.quad(tint,a,c,d,g)
      b.tri(tint,d,e,g)
      b.quad(brown,d,bed(r,n+going-cut),bed(r-cut,n+going),e)
      b.quad(tint,e,bed(r-cut,n+going),bed(l,n+going),g)
      if(x===-width)b.quad(tint,a,g,bed(l,n+going),bed(l,n))
      if(end===width)b.quad(tint,c,d,bed(r,n+going-cut),bed(r,n))
      x=end
    }
  }
}

function plinth(w:YardWork){
  const b=w.body.stone
  b.post(stain,centrePoint,-.026,deck-.017,radius,radius,64)
  for(const {f,x,n,w,d} of supports){
    b.box(0x9d9383,f,x,.231,n,w+.028,.483,d+.028)
    b.box(0xb5a98f,f,x,.754,n,w-.052,.568,d-.052)
    b.box(0xc5b6a0,f,x,1.146,n,w,.236,d)
  }
  for(const {f,s} of entrances){
    b.box(brown,f,0,deck*.5-.05,-1.581,2*side,deck+.116,13.412)
    flight(b,f,reach-25.837,side,1769+s)
  }
  for(const s of signs){
    flight(b,along(here(s*radius,0),here(s*radius,-s)),0,2.007,1840+s)
    for(const d of signs){
      b.box(0xae9e87,axis,s*31.324,.286,centre+d*5.726,11.955,.617,1.997)
      for(const x of [26.635,31.415,36.191])b.post(stain,here(s*x,d*5.732),.501,1.021,1.178,.962,12)
    }
  }
  const floor=Array.from({length:64},(_,i)=>here(radius*cos(i*PI/32),radius*sin(i*PI/32)))
  w.body.get('graniteSetts').surface(0xb9ab97,floor,()=>deck+.006,([x,z])=>[x*.287,z*.287])
}

export function marbleChurch(w:YardWork){
  plinth(w)
  core(w)
  drum(w)
  porticos(w)
  const rnd=random(1840)
  for(const [x,n,width,d] of rubble){
    const base=Math.abs(x)<10&&Math.abs(n-centre)<8?deck:0
    for(let i=0;i<5;i++){
      const f=along(axis.point(x,n),axis.point(x+1,n+rnd()*.318-.15))
      const half=width*(.873-.138*i)
      raised(w.body.get('stone'),i%2?brown:stain,f,.31*(rnd()-.5),base+.138+i*.245,-d*.5,half,.28,d*.923,.073)
    }
  }
  finishDomestic(w.body)
}
