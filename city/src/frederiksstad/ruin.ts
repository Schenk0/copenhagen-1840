import {type Frame,along,random} from '../geometry'
import {arch,archFace,bead} from '../mason'
import {course,raised,rod} from '../moulding'
import {dress} from '../models'
import {outline} from '../trinity/carving'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {axis,rectangle,signs} from './site'
import {arcades,centre,centrePoint,deck,entrances,here,outer,radius,reach,rubble,side,steps,going} from './ruinPlan'

const pale=0xd7c9ae,stain=0x9b9180,marble=0xcabda9,brown=0xad9b83
const {PI,sin,cos}=Math

function reverse(f:Frame,n:number){
  return along(f.point(0,n),f.point(-1,n))
}

// A barrel cut from one side to the other, including the changing width
// of the radial piers. Keep the whole underside open to the low sun.
function vault({body,trim}:YardWork,f:Frame,front:number,back:number,thick:number,
  size:number,spring:number,top:number,colour:number){
  const a=archFace(f,0,spring,size,size)
  const v=body.stone
  const p=f.pos
  const shadow=0xb3a38a
  for(const s of signs){
    const l=s*size,x=s*front,u=s*back
    for(const [d,b] of [[0,x],[-thick,u]]){
      v.quad(colour,p(b,deck,d),p(b,top,d),p(l,top,d),p(l,deck,d))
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
    for(let u=l+.32+rnd()*1.34;u<r;u+=1.417+rnd()*.921){
      b.quad(0x7d6d57,f.pos(u,h,.01),f.pos(u+.018,h,.01),f.pos(u+.018,h-.619,.01),f.pos(u,h-.619,.01))
    }
  }
}

// The stones on the upper courses were never protected by a roof.
function broken(w:YardWork,f:Frame,l:number,r:number,h:number,thick:number,id:number){
  const rnd=random(id*7+5422)
  const count=Math.ceil((r-l)/1.467)
  for(let i=0;i<count;i++){
    const d=(r-l)/count
    const y=.16+rnd()*.339
    const x=l+d*(i+.5)
    w.body.get('stone').box(rnd()>.56?0xbdb09a:0xb0a18b,f,x,h+y*.5-.057,-thick*.5,
      d-.019,y+.113,Math.abs(thick)-.17+rnd()*.213)
    if(rnd()<.42)w.body.get('stone').box(stain,f,x,h+y+.109,-thick*.5,d*.574,.253,Math.abs(thick)*.75)
  }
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
      raised(b,stain,f,x,5.74,.022,width,5.94,.131,.079)
      raised(b,marble,f,x,5.738,.152,width-.247,5.615,.025,.009)
      b.box(brown,f,x,1.598,.096,l-opening,.687,.217)
      b.box(pale,f,x,2.008,.141,l-opening+.035,.127,.31)
    }
    course(b,pale,f,-l-.074,l+.074,11.86,[[-.128,-.073],[-.099,.111],[.113,.139],[.218,.286],[.457,.256],[.461,-.151]])
    if(height<top+.449){
      broken(w,p,-l,l,top,thickness,i)
      continue
    }
    const split=i%3===0||i===5||i===8
    for(const s of signs){
      const half=split?1.294:.453
      const border=(l+half)/2
      b.box(marble,p,s*border,(height+top)/2,thickness/2,l-half,height-top,thickness)
      b.box(brown,p,s*(l+(r-l)/4),(height+top)/2,thickness*.741,(r-l)*1.366,height-top,thickness*.519)
      if(height>15.25){
        raised(b,pale,f,s*border,14.478,.041,l-half-.274,2.883,.204,.126)
        raised(b,brown,f,s*border,14.464,.246,l-half-.535,2.591,.037,.014)
      }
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
      b.box(pale,f,0,12.91,-thick/2,2.751,.254,thick+.333)
    }
    b.box(brown,f,0,.682,-thick*.5,l*2,1.354,thick+.429)
    b.box(pale,f,0,1.271,.139,l*2,.254,.584)
    for(const y of [11.314,11.568])b.box(pale,f,0,y,.067,l*2+.054,.167,.249)
    if(!entry)continue
    for(const d of signs)shaft(w,f,d*2.965,.398,deck,height,d===s)
  }
}

function shaft(w:YardWork,f:Frame,x:number,n:number,y:number,top:number,crowned=false){
  const b=w.body.stone,p=f.point(x,n)
  b.box(stain,f,x,y+.151,n,2.334,.319,2.334)
  for(const [h,a,r] of [[.301,.452,1.092],[.449,.583,.971],[.581,.747,1.02],[.741,.9,.967]])
    b.post(pale,p,y+h,y+a,r,r-.064,22)
  const end=crowned?top-1.812:top
  const count=Math.max(4,Math.round((end-y-.894)/1.268))
  const height=(end-y-.893)/count
  for(let i=0;i<count;i++){
    const a=y+.893+i*height
    const r=.93-.133*i/count
    b.post(i%5===1?0xb4a68d:i%3===1?0xc1b59d:marble,p,a,a+height-.007,r,r-.133/count,24)
    w.trim.stone.post(stain,p,a+height-.023,a+height+.021,r-.032,r-.025,24)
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
    vault(w,f,side,side,shutter,2.202,8.877,11.912,marble)
    b.box(brown,f,0,.659,-1.708,2*side,1.296,shutter)
    b.box(pale,f,0,1.213,-1.606,2*side,.226,3.913)
    for(const d of signs){
      const x=d*(side+1.317)*.5
      const ht=h+(east?.136*d:1.04*d)
      b.box(marble,f,x,(11.904+ht)/2,-shutter*.5,side-1.317,ht-11.904,shutter)
      const low=x-(side-1.317)/2
      broken(w,f,low,low+side-1.317,ht,shutter,87+d)
      b.box(brown,f,d*7.965,5.936,-6.109,6.456,11.873,4.889)
      b.box(marble,f,d*(side-.946),ht*.5,-4.323,1.892,ht,8.647)
      const end=along(f.point(d*side,0),f.point(d*side,-d))
      for(const v of [-1.238,-6.851]){
        shaft(w,end,-v*d,.229,deck,ht,east)
      }
      window(w,end,-4.039*d,2.883,2.281,8.209,true)
      for(const y of [11.47,11.834])b.box(pale,end,-4.246*d,y,.116,8.505,.254,.41)
      const u=d*5.751
      bedding(w,f,low,low+side-1.317,deck,11.417,57+d)
      window(w,f,u,1.673,2.329,8.355,false)
      raised(b,stain,f,u,4.861,.01,2.298,6.291,.075,.038)
      raised(b,marble,f,u,4.914,.087,2.113,5.97,.073,.042)
      raised(b,brown,f,u,7.166,.164,2.045,.206,.091,.032)
      if(east){
        raised(b,pale,f,u,14.122,.013,4.163,2.858,.158,.073)
        raised(b,brown,f,u,14.124,.172,3.614,2.416,.029,.012)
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

function plinth(w:YardWork){
  const b=w.body.stone
  b.post(stain,centrePoint,-.026,deck-.017,radius,radius,64)
  for(const {f} of entrances){
    b.box(brown,f,0,deck*.5-.05,-1.581,2*side,deck+.116,13.412)
    for(let i=0;i<steps;i++){
      const top=deck*(1-i/steps)
      b.box(i%3?marble:brown,f,0,top*.5,reach-25.837+going*(i+.5),2*side,top,going+.011)
    }
  }
  for(const s of signs){
    for(let i=0;i<steps;i++){
      const y=deck*(1-i/steps)
      b.box(marble,axis,(radius+going*(i+.5))*s,y*.5,centre,going+.023,y,4.014)
    }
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
}
