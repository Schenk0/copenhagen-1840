import type { RoofForm } from './roofs'
import type { Front } from './designs'
import { along, inside, type Batch, type V, type P, random } from './geometry'
import { fanlight,glass } from './windows'
import { bonnet,casing,garrets,loadingHatch,roofLights,type Opening } from './tage/dormers'
import { chimney,fireWalls,seat } from './tage/masonry'
import { bookshopRoof, wingLights } from './wahl/roof'

function ordinary({key,address,lane,survey,madeByHand}:Front){
  return !address&&!lane&&!survey&&!madeByHand&&key.includes(':')
}

export function hasGesims({address,lane,bays}:Front){
  const lot=address?.lot
  return !!lane||lot!==undefined&&lot>=102&&lot<=111||lot===112&&bays===7||lot===113||lot===114||lot===118||lot===119
}

export function hasPots(front:Front,i:number){
  return (front.seed+i)%3===1 || front.address?.lot===118&&i===1
}

// The city silhouette and the street model use the same positions, even
// as we pass from one side of a square or a canal to the other.
export function roofline(front: Front,form?:RoofForm) {
  const {key,seed,w,bw,bays,survey,gable,address,h,high,rise,face}=front
  const street=ordinary(front)
  const r=random(8178+seed*2707)
  const no=address?.lot
  const windows:Opening[]=[]
  function dormers(xs:number[], half?:number, height?:number) {
    for(const x of xs) {
      const wallwidth=half??(.602+r()*.13)
      const n=-.493-r()*.23
      const base=h-n*rise/high-.147
      const eave=base+(height??(1.414+r()*.187))
      const peak=eave+(no===114?.461:no===119||seed%3===0?.194:.357)
      if(peak<h+rise+.12 && x>wallwidth && x<w-wallwidth){
        // A hip can cut the supporting slope away. Both rear corners
        // have to meet the roof before the woodwork or hood is placed.
        if(form){
          const rear=-(eave-h)*high/rise
          const fits=(u:number)=>form.level(face.point(u,rear))>=eave-.063
          if(!fits(x-wallwidth)||!fits(x+wallwidth))continue
        }
        windows.push({x,half:wallwidth,n,base,eave,peak,wall:false,count:1})
      }
    }
  }
  if(street&&!gable)windows.push(...garrets(front,form))
  else if(no===7&&gable){
    windows.push({x:w*.5,half:1.715*bw,n:.073,base:h-.22,eave:h+2.318,
      peak:h+4.551,wall:true,count:3})
    dormers([w*.164,w*.836])
  }else if((no===53||no===54)&&gable){
    const half=1.644*bw
    windows.push({x:w*.5,half,n:.062,base:h-.276,eave:h+(no===54?2.36:.063),
      peak:h+(no===54?4.314:3.58),wall:true,count:no===54?3:0})
    if(no===53)dormers([w*.169,w*.831])
  }else if(no===112&&gable){
    // Stilling, March 1842 (Berner p.153), looking back across the booths.
    // Three windows below the high vent, with a little dormer on each wing.
    windows.push({x:w*.5,half:1.602*bw,n:.044,base:h-.142,eave:h+1.726,
      peak:h+rise-.137,wall:true,count:3})
    dormers([w*.143,w*.857],.624,1.316)
  }else if(no===113){
    // The full third floor in Riise's later view is too late here. Take
    // the low row of lights and flanking dormers from Rach and Eegberg.
    windows.push({x:w*.5,half:1.894*bw,n:.071,base:h-.166,eave:h+2.031,
      peak:h+rise-.133,wall:true,count:4})
    dormers([w*.15,w*.85],.683,1.444)
  }else if(no===118){
    // At Wahl's the outer pairs of third-storey windows themselves
    // form the dormers. Only the four-bay gable rises past them.
    windows.push({x:w*.5,half:2*bw,n:.092,base:h-.175,eave:h+.129,
      peak:h+rise-.121,wall:true,count:2})
  }else if(no===107||no===110||no===111){
    // A two-bay loft, a full-width fourth tier and the narrow gable
    // above the corner. Keep the existing ridges and wall heights.
    const [half,shoulder,apex,count]=no===107?[bw*1.155,2.434,3.512,0]:
      no===110?[w*.491,2.325,4.46,4]:[bw*1.105,2.118,3.896,1]
    windows.push({x:w*.5,half,n:.019,base:h-.152,eave:h+shoulder,
      peak:h+Math.min(rise-.11,apex),wall:true,count})
  }else if(gable||address?.roof==='pediment'){
    const pediment=address?.roof==='pediment'
    const half=pediment?w*.5:no===108?w*.443:Math.min(3.43,w*.38)
    const steep=no===108
    const peak=h+Math.min(rise-.11,pediment?half*.472:steep?half*1.41:half*.822+1.98)
    const eave=pediment?h+.014:steep?h+.603:Math.min(peak-.364,h+2.434)
    windows.push({x:w*.5,half,n:.019,base:h-.152,eave,peak,wall:true,count:pediment?0:half>1.973?2:1})
  }else if(no===52)dormers([w*.193,w*.482,w*.756])
  else if(no===119 && address?.roof==='hip')dormers([w*.325,w*.708],.741,1.579)
  else if(no===114)dormers([w*.254,w*.718],.67,1.642)
  else if(no===99)dormers([w*.268,w*.671])
  else if(survey&&key==='Strand:7')dormers([2.81,7.287,11.71])
  else if(survey&&['Strand:10','Strand:4'].includes(key))dormers([w*.289,w*.727])
  else if(!['Strand:14','Strand:12'].includes(key)&&address?.roof!=='plain'&&rise>2.66&&(survey||r()<.743)){
    const count=Math.floor(bays/2)
    if(count===1)dormers([w*.495])
    else for(let i=1;i<bays;i+=2)dormers([Math.min(w-1.236,(i+.321)*bw)])
  }
  const n=Math.max(1,Math.floor(w/9.334)+(w>10.23&&seed%3===0?1:0))
  const stacks=Array.from({length:n},(_,i)=>{
    const x=(i+.202+.587*r())/n*w
    if(street&&(seed+i)%5<2)return {x,height:.834+r()*.567,size:1.034+.627*r()}
    return {x,height:.762+r()*1.073,size:.679+.439*r()}
  })
  if(no===112&&gable){
    stacks.splice(0,stacks.length,{x:w*.166,height:1.11,size:1.322},{x:w*.893,height:.92,size:.844})
  }else if(no===113){
    stacks.splice(0,stacks.length,{x:w*.184,height:1.367,size:1.066},{x:w*.801,height:.834,size:1.561})
  }else if(no===114){
    stacks.splice(0,stacks.length,{x:w*.376,height:.905,size:1.468},{x:w*.897,height:1.203,size:.935})
  }else if(no===119&&address?.roof==='hip'){
    stacks.splice(0,stacks.length,{x:w*.492,height:.838,size:1.829})
  }
  if(no===118){
    stacks.splice(0,stacks.length,{x:w*.185,height:1.15,size:1.522},{x:w*.477,height:1.425,size:1.09},{x:w*.877,height:.913,size:1.242})
  }
  return {stacks:street&&form?seat(stacks,front,form):stacks,windows}
}

// The rainwater pipes, projecting courses and gutters end at the same
// level, including where the eaves drop below the uppermost storey.
export function streetEaves(front:Front){
  const {w,h,gable}=front
  const wall=gable?roofline(front).windows[0]:undefined
  const spans=wall?[[0,wall.x-wall.half],[wall.x+wall.half,w]]:[[0,w]]
  return {spans,height:wingLights(front)?.eave??h}
}

type Materials = {wood:Batch;stone:Batch;panes:Batch;roof:Batch;walls:Batch}

// On the end house the little hoods in Faber's plate are curved. The
// back of every strip of lead dies into the actual pitch of the hip.
function hood({face,h,high,rise}:Front,{x,n,half,eave,peak}:Opening,{wood}:Materials){
  const at=(i:number,dy:number,depth?:number)=>{
    const t=i*.25-1,y=peak+.098-(peak-eave)*t*t+dy
    return face.pos(x+t*(half+.129),y,depth??-(y-h)*high/rise)
  }
  for(let i=0;i<8;i++){
    wood.quad(0x505555,at(i,0,n+.288),at(i,0),at(i+1,0),at(i+1,0,n+.288))
    wood.tri(0x605944,face.pos(x,eave-.101,n+.006),at(i,-.115,n+.006),at(i+1,-.115,n+.006))
  }
  for(const s of [-1,1]){
    wood.box(0xd0c8ac,face,x+s*(half-.084),eave-.677,n+.051,.119,1.395,.185)
  }
}

// The three high vents have different profiles. On Nos. 112 and 118
// short returns leave the plaster undivided above the loft windows.
function loft(front:Front,site:Opening,{wood,stone}:Materials){
  const {face,address,edge}=front
  const {x,n,peak}=site
  const winch=address?.lot===112,arch=address?.lot===113
  const p=face.pos
  const y=peak-(winch?1.438:arch?1.57:.988)
  const point=(i:number,k:number,d:number)=>{
    const a=i*Math.PI/(winch||arch?12:6)
    return p(x+Math.cos(a)*k*(winch?.497:.314),y+Math.sin(a)*k*(winch?.337:arch?.314:.143),n+d)
  }
  for(let i=0;i<12;i++){
    wood.tri(0x231e15,p(x,y,n+.016),point(i,1,.016),point(i+1,1,.016))
    stone.quad(0x746346,point(i,1,.013),point(i,1.119,.09),point(i+1,1.119,.09),point(i+1,1,.013))
  }
  if(arch){
    wood.quad(0x231e15,p(x-.314,y-.662,n+.016),point(12,1,.016),point(0,1,.016),p(x+.314,y-.662,n+.016))
    for(const s of [-1,1])wood.box(0x78604c,face,x+s*.334,y-.334,n+.051,.045,.673,.084)
    wood.box(0x876b4c,face,x,y-.166,n+.064,.052,.968,.079)
    wood.box(0x876b4c,face,x,y,n+.068,.658,.047,.079)
    stone.box(edge,face,x,y-.703,n+.067,.801,.096,.289)
  }
}

// The broad wall gables of the post-1728 houses grow straight out of
// the façade. A dormer sits back in its own weatherboarded frame.
function opening(front:Front, site:Opening, simple:Batch, form:RoofForm, finish?:Materials){
  const {face,h,high,rise,color,tile,seed,sash,edge}=front
  const {x,half,n,base,eave,peak,count,wall,cap}=site
  const {pos:p}=face
  const l=x-half,r=x+half
  const coat=wall?color:cap==='hoist'?0xa28967:seed%3===0?0x4b5147:0x665c4d
  const body=finish?.walls??simple, top=finish?.roof??simple
  const no=front.address?.lot
  const square=wall&&(no===112||no===113||no===118)
  const curved=!wall&&no===119&&finish
  const apron=cap==='hoist'?.38:cap==='hip'?.217:square||no===110?.312:wall?.185:.111
  const end=(y:number)=>-(y-h)*high/rise
  const uv:P=[0,0]
  const crown=peak+.058
  const hip=eave+(curved?.146:.046)
  const street=ordinary(front)
  const spring=street?hip:eave
  const ridge=n+apron-(cap==='hip'?.68:0)
  if(curved)hood(front,site,curved)
  else if(cap==='round')bonnet(finish?.wood??simple,front,site,!!finish)
  else if(cap==='hip'){
    const tuck=apron/.68
    const xInset=half*tuck,shoulder=hip+(crown-hip)*tuck
    body.quad(coat,p(l,hip,n),p(l+xInset,shoulder,n),p(r-xInset,shoulder,n),p(r,hip,n),0,0)
    top.tri(tile,p(l,hip,n+apron),p(r,hip,n+apron),p(x,crown,ridge),uv,[half/1.09,0],[half/2.18,Math.hypot(.68,crown-hip)/2.07])
    if(finish){
      finish.wood.box(edge,face,x,eave-.013,n+.085,2*half+.042,.121,.297)
      finish.wood.box(0x574b3f,face,x,eave-.102,n+.048,2*half,.064,.143)
    }
  }else body.tri(coat,p(l,spring,n),p(r,spring,n),p(x,street?crown:peak,n),uv,uv,uv)
  body.quad(coat,p(l,base,n),p(l,spring,n),p(r,spring,n),p(r,base,n),0,0)
  for(const u of [l,r]){
    // On skewed plots tuck the rear corner of a broad gable along the
    // roof intersection. Extend that same edge past the front cornice.
    let tuck=0
    if(street&&wall)for(let i=0;i<20;i++){
      const y=hip+(crown-hip)*tuck
      const pt=face.point(u+(x-u)*tuck,end(y))
      if(form.level(pt)>=y-.001&&inside(pt,form.outline))break
      tuck=(i+1)/20
    }
    const rearY=hip+(crown-hip)*tuck
    const lip=tuck?-tuck*apron/(n-end(rearY)):0
    const a=p(u+(x-u)*lip,hip+(crown-hip)*lip,n+apron)
    const b=p(u+(x-u)*tuck,rearY,end(rearY)), c=p(x,crown,end(crown)), d=p(x,crown,ridge)
    body.tri(coat,p(u,base,n),p(u,hip,n),b,uv,uv,uv)
    if(curved||cap==='round')continue
    if(!finish){
      top.quad(tile,a,b,c,d,0,0)
      continue
    }
    const slope=Math.hypot(half,peak-eave)/2.07
    const offset=(v:number)=>(n+apron-end(v))/2.18
    const corner:P=[0,lip*slope]
    top.tri(tile,a,b,c,corner,[offset(rearY),tuck*slope],[offset(crown),slope])
    top.tri(tile,a,c,d,corner,[offset(crown),slope],[(n+apron-ridge)/2.18,slope])
    if(hasGesims(front)||cap==='hip')continue
    // Raking cornice with a darker undercut and a projecting fillet.
    const {stone,wood}=finish
    const mould=wall?stone:wood
    const rim=wall?edge:0xc2b79e
    const height=no===110?.406:square?.326:wall?.23:.134
    const rake=(paint:number,low:number,back:number,upper:number,front:number)=>{
      mould.quad(paint,p(u,hip+low,n+back),p(u,hip+upper,n+front),
        p(x,crown+upper,n+front),p(x,crown+low,n+back))
    }
    rake(0x675341,-height-.04,-.006,-height,.051)
    rake(rim,-height,.051,-height*.5,.087)
    rake(0x9c8468,-height*.5,.087,-height*.463,apron-.018)
    rake(rim,-height*.463,apron-.018,-.003,apron)
    mould.quad(0x5e493a,p(u,hip-.06,n),a,d,p(x,crown-.06,n))
    if(wall){
      stone.box(rim,face,u,eave-.174,n+.055,.17,.236,.227)
      stone.box(rim,face,u,eave-.226,n+.057,.272,.098,.253)
    }else{
      wood.box(0x514b44,face,u,eave,n+.021,.141,.161,.193)
    }
  }

  if(cap==='hoist')return loadingHatch(finish?.wood??simple,front,site,!!finish)
  const steep = eave-base<1.292
  const sw = count===4?.492:wall?Math.min(.549,half*(count===2?.233:.445)):count===2?.438:Math.min(.476,half-.124)
  const low = no===110?h+.321:count===4?h+.432:wall?h+.173:base+.153
  const highLight = no===110?eave-.583:count===4?eave-.274:wall?Math.min(steep?peak-1.081:eave-.14,low+1.727):eave-.096
  const pitch=no===110||no===112?front.bw:count===4?half*.438:count===3?half*.588:wall?Math.min(1.71,half*.663):1.079
  const light=(i:number,u:number,sw:number,ll:number,hh:number)=>{
    const at=(d:number,y:number)=>p(u+d,y,n+.043)
    if(!finish){
      simple.quad(0x595c5e,at(-sw,ll),at(-sw,hh),at(sw,hh),at(sw,ll),0,0)
      return
    }
    const {wood,stone,panes}=finish
    const paint=wall||no===112||cap==='round'?sash:no===118?0x78634e:0xd9d3bb
    const small=!wall&&no!==112&&no!==113&&no!==119
    const id=seed*43+i+41
    // Let in air under the loft vent. Turn the lower leaves on the
    // outside of the frame, leaving the high pane and centre post fixed.
    const air=wall&&(no===112&&i===0||no===113&&i===2||no===121&&i===1||no===122&&i===0)
    if(air){
      const rail=ll+.677*(hh-ll)
      wood.quad(0x261d17,at(-sw,ll),at(-sw,rail),at(sw,rail),at(sw,ll))
      glass(panes,paint,id,at(-sw,rail),at(-sw,hh),at(sw,hh),at(sw,rail),fanlight)
      wood.box(paint,face,u,rail,n+.096,sw*2,.074,.061)
      for(const s of [-1,1]){
        const a=s<0?.984:1.817
        const start=u+s*(sw-.025),span=sw-.039
        const leaf=along(face.point(start,n+.123),face.point(start-s*Math.cos(a),n+.123+Math.sin(a)))
        const q=leaf.pos
        glass(panes,paint,id+s,q(0,ll,0),q(0,rail,0),q(span,rail,0),q(span,ll,0),fanlight)
        for(const x of [0,span])wood.box(paint,leaf,x,(rail+ll)/2,0,.048,rail-ll,.054)
        for(const y of [ll,(rail+ll)/2,rail])wood.box(paint,leaf,span/2,y,0,span,.043,.047)
      }
    }else glass(panes,paint,id,at(-sw,ll),at(-sw,hh),at(sw,hh),at(sw,ll),-1,small)
    if(!wall&&street)casing(wood,front,paint,u,n,sw,ll,hh)
    else{
      for(const s of [-1,1]){
        const cx=u+s*(sw+.041)
        wood.box(paint,face,cx,(ll+hh)*.5,n+.064,.083,hh-ll+.085,.111)
      }
      wood.box(paint,face,u,hh+.032,n+.057,sw*2+.145,.081,.099)
      wood.box(paint,face,u,(hh+ll)/2,n+.094,.04,hh-ll,.044)
    }
    stone.box(wall?edge:0x5f564d,face,u,ll-.044,n+.088,sw*2+.224,.105,.256)
  }
  if(highLight>low+.264)for(let i=0;i<count;i++)light(i,x+(i-(count-1)*.5)*pitch,sw,low,highLight)
  if(no===110)light(4,x,.465,eave-.066,peak-.991)
  if(!finish || !wall||no===107||no===110)return
  if(!hasGesims(front)&&no!==111&&(!steep||count===0)){
    finish.stone.box(edge,face,x,eave-.077,n+.072,2*half+.069,.143,.212)
    finish.stone.box(0x846e54,face,x,eave-.191,n+.054,2*half+.037,.052,.11)
  }
  if(square)return loft(front,site,finish)
  if((peak-highLight>.92&&count>0||front.lane?.lot===53) && (front.address || seed%3===1)){
    const large=front.lane?.gate==='central'||front.lane?.lot===53
    const centre=peak-(large?1.311:no===111?.934:.77)
    const point=(k:number,r:number,d:number):V=>p(x+(large?2.13:no===111?1.565:1)*r*Math.sin(k*Math.PI/6),centre+(large?2.13:no===111?1.304:1)*r*Math.cos(k*Math.PI/6),n+d)
    for(let i=0;i<12;i++){
      finish.wood.tri(0x241e15,point(i,.137,.073),point(i+1,.137,.073),point(i,0,.073))
      finish.stone.quad(edge,point(i,.22,.102),point(i,.131,.08),point(i+1,.131,.08),point(i+1,.22,.102))
    }
  }
}

export function roofFurniture(simple:Batch, front:Front, form:RoofForm, finish?:Materials){
  const {face,color,high,seed}=front
  const {stacks,windows}=roofline(front,form)
  const b=finish?.walls??simple
  const street=ordinary(front)
  if(street){
    fireWalls(b,front,form,windows,!!finish)
    roofLights(finish?.wood??simple,front,form,!!finish)
  }
  for(const [i,{x,height,size}] of stacks.entries()){
    const {u,foot}=form.chimney(x)
    if(street){
      chimney(b,front,u,foot,stacks[i],hasPots(front,i),!!finish)
      continue
    }
    const top=foot+height
    const c=seed%7>2?0xa38569:color
    b.box(c,face,u,foot+height/2-.562,-high,size,height+1.124,.704)
    if(finish&&hasGesims(front)){
      flashing(finish.wood,front,form,u,size)
      continue
    }
    b.box(0x665549,face,u,top+.041,-high,size+.15,.157,.834)
    if(!finish)continue
    b.box(0xc0ad95,face,u,top-.119,-high,size+.083,.15,.779)
    b.box(0x47372e,face,u,top+.122,-high,size*.657,.032,.402)
    if(hasPots(front,i)){
      for(const q of [-1,1]){
        const center=face.point(u+size*.225*q,-high)
        b.post(0x92513a,center,top+.033,top+.368,.134,.113,7)
        b.post(0x78442b,center,top+.349,top+.408,.135,.141,7)
        b.post(0x33231d,center,top+.404,top+.414,.079,.086,7)
      }
    }
  }
  for(const site of windows)opening(front,site,simple,form,finish)
  if(finish&&front.address?.lot===118)bookshopRoof(front,finish)
}

function flashing(wood:Batch,{face,high}:Front,form:RoofForm,u:number,size:number){
  // Fold a lead apron down either pitch. At a hipped end one of the
  // corners can stand below its neighbour, so seat them individually.
  const point=(side:number,t:number,out:number,up:number)=>{
    const x=u+side*(size*.5+out),n=-high+t*(.352+out)
    return face.pos(x,form.level(face.point(x,n))+up,n)
  }
  for(const s of [-1,1]){
    const edges=[[s,-1,s,0],[s,0,s,1],[-1,s,1,s]]
    for(const [a,b,c,d] of edges){
      wood.quad(0x51493e,point(a,b,.012,.224),point(a,b,.037,.053),
        point(c,d,.037,.053),point(c,d,.012,.224))
      wood.quad(0x73685a,point(a,b,.037,.053),point(a,b,.146,.021),
        point(c,d,.146,.021),point(c,d,.037,.053))
    }
  }
}
