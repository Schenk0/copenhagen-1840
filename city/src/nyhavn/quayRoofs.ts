import {clamp,type Frame,type P} from '../geometry'
import {lime} from '../holmen/stonework'
import {sides} from '../mason'
import {dress} from '../models'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {slope,type Front} from './fronts'
import type {House} from './houses'
import {oculus} from './kirketerpRoof'
import {gallery} from './loggia'

// Measure the setback on the slope, including the break of the mansards.
// At the hips use the steepest pitch for the face and the shallowest at
// the back. A little lead apron tucks the foot into the tiles.
function dormers(work:YardWork,h:Front,d:House){
  const {body,trim}=work,{f,p,w}=slope(h),{lot}=h
  const {rise,eave,attic}=d,hip=attic==='hip',broken=attic==='mansard'
  const depth=([x,z]:P)=>((z-f.z)*f.dx-(x-f.x)*f.dz)*.5
  const a=depth(p[3]),b=depth(p[2]),metal=body.get('sheet')
  const at=f.pos
  function hood(q:number,i:number,upper=false){
    const x=w*(1-q),landing=lot===22&&q===.5&&!upper
    const pediment=!upper&&[3,13,15,20,29,34,274].includes(lot)
    const flat=upper||landing||[6,9,16,22,25,273,276,283].includes(lot)
    const half=landing?.842:upper?.537:broken?.63:d.bays<4?.651:lot===6?.734:.71
    const low=eave+(landing?.245:upper?rise*.61+.236:broken?.818:pediment?.839:.747)
    const head=low+(landing?2.036:upper?.876:flat?1.347:pediment?1.221:1.291)
    const md=hip?Math.min(a,b):a+(b-a)*clamp((x-half*Math.sign(b-a))/w,0,1)
    function slopeAt(y:number,run:number){
      const t=(y-eave)/rise
      const u=!broken?t:t<.613?t*.312/.613:.312+(t-.613)*.688/.387
      return .293-(run+.293)*u
    }
    const n=landing?.347:slopeAt(low-.24,md)+.082
    const rear=slopeAt(head+(pediment?.47:flat?.184:.338),Math.max(a,b))-.113
    // At the head of the harbour the party walls run obliquely for
    // several metres. Carry the cheeks along those rafters, so the far
    // corner of the bonnet still runs into its own slope.
    const skew=([x,z]:P,[u,v]:P)=>((u-x)*f.dx+(v-z)*f.dz)*.5
    const drift=lot===2||lot===4?(n-rear)/(md+.293)*
      (q*skew(p[0],p[3])+(1-q)*skew(p[1],p[2])):0
    const trimColour=lot===6||lot===20||lot===273?0x56605b:lot===10||lot===25?0xbdab8d:0xe6d7b6
    const paint=d.sash??lime,cheek=lot===6?0x76513e:pediment?0x605447:0x57534a
    const v=x-half,u=x+half,headroom=head-low
    const extra=pediment?.411:flat?0:.214,edge=half*(pediment?.768/.67:.87/.741)
    const height=(t:number)=>head+.087+extra*(pediment?1-Math.abs(t):1-t*t)
    const shoulder=height(half/edge)
    const sill=landing?low-.104:low-.169
    for(const s of sides){
      const l=x+s*half
      metal.quad(cheek,at(l,sill,n),at(l,shoulder,n),at(l+drift,shoulder,rear),at(l+drift,sill,rear))
      body.wood.box(trimColour,f,l,low+headroom/2,n,.128,headroom+.157,.203)
      if(!landing)metal.quad(0x655a4e,at(l,sill,n),at(l,low-.586,n-.126),at(l,low-.586,n-1.42),at(l,sill,n-1.42))
    }
    if(!landing){
      metal.quad(0x726857,at(v-.044,sill,n+.063),at(u+.044,sill,n+.063),
        at(u+.044,low-.602,n-.169),at(v-.044,low-.602,n-.169))
    }
    for(const y of [low,head])body.wood.box(trimColour,f,x,y,n,2*half+.15,.144,.211)
    body.wood.box(0x554331,f,x,low-.109,n,2*half+.189,.126,.284)
    glass(body.panes,paint,17*lot+i,at(v,low,n-.083),at(v,head,n-.083),at(u,head,n-.083),at(u,low,n-.083),-1,landing)
    trim.wood.box(paint,f,x,low+headroom/2,n-.014,.061,headroom,.121)

    // The shallow bonnets return all the way to the slope. A separate
    // drip edge casts a shadow across the painted head.
    const profile=(t:number,z:number)=>at(x+edge*t+(z===rear?drift:0),height(t),z)
    const count=flat?1:pediment?2:8
    for(let j=0;j<count;j++){
      const l=2*j/count-1,r=l+2/count
      const a=profile(l,n+.213),b=profile(r,n+.213)
      const front=drift?n:n+.213
      if(drift)metal.quad(0x696658,a,profile(l,n),profile(r,n),b)
      metal.quad(0x696658,profile(l,front),profile(l,rear),profile(r,rear),profile(r,front))
      body.wood.quad(0x463c34,a,b,[b[0],b[1]-.076,b[2]],[a[0],a[1]-.076,a[2]])
      if(!flat)body.wood.tri(cheek,at(x,head-.027,n),profile(l,n),profile(r,n))
    }
    const put=dress(f)
    if(pediment)put('kvistHead',x,head+.14,n,0,[half/.67,1,1])
    else if([4,11,18,23].includes(lot)&&!upper)put('kvistArch',x,head+.098,n,0,[half/.741,1.08,1])
    else if(flat)body.wood.box(trimColour,f,x,head-.037,n+.127,2*edge,.099,.206)
    if(landing)gallery(work,f,x,eave+.194,2.168,.713)
  }
  d.dormers?.forEach((q,i)=>hood(q,i))
  if(lot===277||lot===278||lot===22){
    const row=lot===277?[.5]:lot===278?[.121,.372,.632,.881]:[.171,.829]
    row.forEach((q,i)=>hood(q,i+7,true))
  }
  if(lot===22){
    const y=eave+rise*.735,n=.321-(.293+Math.min(a,b))*.312
    const rim=(i:number,z:number)=>at(w/2+.577*Math.cos(i*Math.PI/8),y+.577*Math.sin(i*Math.PI/8),z)
    for(let i=0;i<16;i++)metal.quad(0x665b50,rim(i,n),rim(i+1,n),rim(i+1,-4.41),rim(i,-4.41))
    oculus(work,f,w/2,y,n,.514)
  }
}

// Separate the wide brick stacks over kitchens from the high, limewashed
// flues in the view along Lille Strandstræde. The smaller return wings
// use the same brick courses without the projecting stove-pot caps.
export function finishRoof(work:YardWork,h:Front,d:House,ridge:Frame,run:number,main:boolean){
  const {body}=work,{lot}=h,top=d.eave+d.rise
  for(const [i,t] of (d.stacks??[.694]).entries()){
    const k=(lot*5+i*7)%13
    const tall=main&&[3,7,10,11,15,20,23,26,34,277,283].includes(lot)
    const wide=!tall&&(k<5||lot===13||lot===22)
    const width=main&&lot===11?.938:tall?.647:wide?1.098:.823
    const x=run*t,base=top-1.865
    const high=top+(lot===11&&main?2.447:tall?1.794+k*.039:wide?.884+k*.061:1.027+k*.049)
    const dark=!tall&&i!==1&&(k>7||lot===6||lot===13)
    const wall=body.get(dark?'red':'straw')
    wall.box(dark?0x974f35:tall?0xd4c19b:0xc2a276,ridge,x,(high+base)*.5,0,width,high-base,.704)
    body.stone.box(0x826b55,ridge,x,top+.276,0,width+.087,.136,.822)
    if(main&&(tall||wide)){
      body.wood.box(0x5d493c,ridge,x,high-.078,0,width+.033,.112,.735)
      dress(ridge)([3,11,23,277].includes(lot)?'stackPots':'stackHead',x,high,0,0,[width,1,1])
    }else{
      body.stone.box(0x8e7158,ridge,x,high-.176,0,width+.108,.129,.827)
      body.stone.box(0xc0a37c,ridge,x,high-.052,0,width+.193,.137,.904)
      body.iron.box(0x362b26,ridge,x,high+.022,0,width*.82,.023,.579)
    }
  }
  if(d.dormers?.length)dormers(work,h,d)
}
