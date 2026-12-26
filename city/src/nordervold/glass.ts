import type {Frame} from '../geometry'
import {random} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {ananas,bay,palm,type Plants} from './plants'
import {beds,glass as f,palace,pineapple,wine} from './site'

const paint=0xe0d5b9,brass=0xb48c46,teal=0x46584b,tile=0x8d4936,wall=0xc9a677
const sash=0xc5cfc4,iron=0x463d34,lime=0xd2c7af
const half=palace.w/2,depth=palace.d/2,ridge=5.86,eaves=2.737
const slope=(v:number)=>eaves+(ridge-eaves)*v

// Rush mats rolled back from some of the windows. The bar at the foot
// tensions the weave and keeps the edge straight on the long slopes.
function mat(w:YardWork,f:Frame,l:number,r:number,a:number,b:number,n:number,d:number,t:number){
  const at=(x:number,v:number,h=0)=>f.pos(x,b-(b-a)*v+.126+h,n-d*(1-v))
  const count=Math.ceil(t*d/.142)
  for(let i=0;i<count;i++){
    const u=i*t/count,v=(i+.95)*t/count
    w.body.wood.quad(i%3?0xb59161:0xc2a36e,at(l,u),at(r,u),at(r,v),at(l,v))
  }
  for(const x of [l+.15,(l+r)*.5,r-.15]){
    rod(w.trim.wood,0x6a553f,at(x,0,.027),at(x,t,.027),.019,4)
  }
  rod(w.body.wood,0xa27d4b,at(l-.105,t,.041),at(r+.105,t,.041),.108,8)
  for(const x of [l+.18,r-.15]){
    rod(w.trim.iron,iron,at(x-.044,t,.041),at(x+.044,t,.041),.119,8)
    rod(w.trim.wood,iron,at(x,t,.15),at(x,1,.038),.014,4)
  }
}

function flue({body,trim}:YardWork,f:Frame,x:number,n:number,top:number){
  const w=.642
  body.get('straw').box(wall,f,x,top*.534,n,w,top*.932,.66)
  for(const [dy,width] of [[-.373,.739],[-.186,.824],[-.022,.765]]){
    body.stone.box(lime,f,x,top+dy,n,width,.137,width)
  }
  trim.iron.box(0x28251f,f,x,top+.051,n,.557,.035,.561)
  for(let i=0;i<8;i++){
    const p=(j:number,t:number)=>f.pos(x+.357*Math.cos(j*Math.PI/8),top+.391*Math.sin(j*Math.PI/8),n+t)
    trim.roof.quad(tile,p(i,-.319),p(i,.319),p(i+1,.319),p(i+1,-.319))
  }
}

function gallery({body,trim}:YardWork){
  const glass=body.get('crownGlass'),p=f.pos
  const head=-1.071,back=3.176,low=.728,bays=32
  const wood=body.wood,light=trim.wood
  const floor=body.get('graniteSetts')
  floor.quad(0xdac6a0,p(-half,.037,-depth),p(-half,.037,depth),p(half,.037,depth),p(half,.037,-depth),2.1,11)
  body.get('straw').box(wall,f,0,low/2,depth,2*half,low,.339)
  body.get('straw').box(wall,f,0,back*.5,-depth,2*half,back,.311)
  body.get('render').quad(0xc0ad8e,p(-half,0,-depth+.166),p(-half,back,-depth+.166),
    p(half,back,-depth+.166),p(half,0,-depth+.166),8.43,1.08)
  body.stone.box(lime,f,0,low,depth,2*half+.33,.121,.442)
  for(const y of [.23,.416]){
    for(const s of sides)body.stone.box(y<.3?0x827565:0xa59079,f,0,y,depth*s,2*half+.378,y<.3?.478:.101,.387)
  }
  // Slates on the shaded half. Sashes and thin, taller rafters over
  // the south-facing half. Long panes are divided by cast-shadow bars.
  body.roof.quad(tile,p(-half-.206,back-.166,-depth-.312),p(-half-.206,ridge+.08,head),
    p(half+.206,ridge+.08,head),p(half+.206,back-.166,-depth-.312),2.346,20.7)
  body.get('floorboards').quad(0xa2865c,p(-half,back-.084,-depth),p(-half,ridge-.093,head),
    p(half,ridge-.093,head),p(half,back-.084,-depth),1.984,12.493)
  for(const [n,y] of [[head,ridge],[depth,eaves],[-depth,back]]){
    wood.box(n===depth?paint:teal,f,0,y,n,2*half+.55,.203,.224)
  }
  for(let i=0;i<=bays;i++){
    const x=half*(2*i/bays-1)
    const w=i%4?.097:.158
    wood.box(paint,f,x,(low+eaves)*.5,depth,w,eaves-low,.161)
    beam(wood,paint,p(x,eaves-.107,depth+.172),p(x,ridge,head),w,.187,0)
    if(i%4===0){
      wood.box(teal,f,x,3.376,.015,.218,.221,5.879)
      wood.box(teal,f,x,1.773,sides[(i/4)%2]*2.715,.167,3.456,.149)
      beam(wood,teal,p(x,ridge-.127,head),p(x,back-.109,-depth+.143),.17,.179,0)
      for(const s of sides){
        wood.box(teal,f,x,1.71,s*1.842,.163,3.42,.174)
        beam(wood,teal,p(x,2.531,s*1.841),p(x,3.367,s*.983),.105,.136,0)
        trim.iron.box(brass,f,x,2.458,s*1.842,.176,.088,.192)
      }
      beam(wood,teal,p(x,3.374,head),p(x,ridge-.067,head),.129,.16,0,f)
      rod(trim.iron,iron,p(x,ridge-.163,head),p(x,3.416,3.088),.02,6)
    }
    if(i===bays)break
    const right=x+2*half/bays
    glass.quad(sash,p(x,low,depth),p(x,eaves,depth),p(right,eaves,depth),p(right,low,depth),3,5)
    glass.quad(sash,p(x,eaves,depth),p(x,ridge,head),p(right,ridge,head),p(right,eaves,depth),3,12)
    for(const u of [(x*2+right)/3,(x+right*2)/3]){
      light.box(paint,f,u,(eaves+low)/2,depth,.032,eaves-low,.053)
      beam(light,paint,p(u,eaves,depth),p(u,ridge,head),.034,.063,0)
    }
  }
  for(let j=1;j<12;j++)light.box(paint,f,0,slope(j/12),depth+(head-depth)*j/12,2*half,.028,.052)
  for(let j=1;j<5;j++)light.box(paint,f,0,low+(eaves-low)*j/5,depth,2*half,.031,.053)
  for(const [l,b,v] of [[-21.62,-16.248,.674],[-16.082,-13.231,.219],[-8.592,-4.57,.51],[6.06,9.979,.273],[14.68,20.21,.712]]){
    mat({body,trim},f,l,b,eaves,ridge,depth,depth-head,v)
  }
  for(const x of [-18.522,17.832])flue({body,trim},f,x,-4.171,6.508)
  for(const s of sides){
    const x=s*half
    for(const [n,h] of [[-depth,back],[depth,eaves]]){
      const edge=Math.sign(n)*1.69
      const b=body.get('straw')
      b.quad(wall,p(x,0,n),p(x,low,n),p(x,low,edge),p(x,0,edge))
      glass.quad(sash,p(x,low,n),p(x,2.66,n),p(x,2.66,edge),p(x,low,edge),6,4)
      for(let j=0;j<=6;j++){
        const axis=edge+(n-edge)*j/6
        wood.box(j?paint:teal,f,x,1.389,axis,.139,2.798,j?.065:.161)
      }
      for(let j=1;j<=4;j++)light.box(paint,f,x,low+(2.66-low)*j*.25,(edge+n)/2,.057,.044,Math.abs(n-edge))
      wood.box(paint,f,x,low,(edge+n)/2,.163,.136,Math.abs(n-edge))
      const face=body.get('whitewash')
      face.quad(0xc1aa83,p(x,2.66,n),p(x,h,n),p(x,ridge,head),p(x,2.66,head))
      beam(wood,paint,p(x,h,n),p(x,ridge,head),.129,.128,0)
      for(let i=1;i<=5;i++){
        const y=h+(ridge-h)*i/6
        wood.box(teal,f,x+.026*s,(2.68+y)/2,n+(head-n)*i/6,.102,y-2.68,.083)
      }
    }
    wood.box(teal,f,x,2.745,0,.237,.166,2*depth)
    wood.box(paint,f,x+s*.112,2.936,0,.128,.09,3.875)
    wood.box(0x765d43,f,x,2.563,0,.197,.235,3.491)
    for(const z of [-1.564,1.564]){
      wood.box(0x564633,f,x,1.271,z,.237,2.548,.128)
      for(const y of [.257,1.83]){
        trim.iron.box(iron,f,x, y,z,.263,.077,.148)
      }
    }
    overheadGate(rectangle(f,x-.225,x+.225,-1.69,1.69),2.435)
  }
  overheadGate(rectangle(f,-half,half,-1.69,1.69),3.201)
}

export function orangery(w:YardWork,plants:Plants){
  gallery(w)
  const {body,trim}=w
  const rnd=random(1812)
  for(const s of sides){
    const n=s*2.166
    body.get('straw').box(0xb79262,f,0,.303,n,44.88,.606,.943)
    body.stone.box(0xb1a087,f,0,.622,n,44.994,.123,1.051)
    for(let i=0;i<39;i++){
      const x=(i-19)*1.133+.08*rnd()
      if(Math.abs(x)<.31||Math.abs(x)%5.82<.16)continue
      const d=(.38+.311*rnd())*(s>0?1:1.267)
      if(s>0&&i%3===0)ananas(w,f,x,.691,n,d*.682,i,i%2===0)
      else bay(w,plants,f,x,.691,n,d,i+(s+1)*21)
    }
    for(let i=0;i<10;i++){
      const x=(i-4.5)*4.348
      if(s<0&&i%2===0)palm(w,f,x,.052,-3.488,2.453+rnd()*.244,i)
      else bay(w,plants,f,x,.035,s*3.614,.977+rnd()*.31,i+112)
    }
    for(const y of [.253,.375]){
      rod(body.iron,iron,f.pos(-22.274,y,s*1.653),f.pos(22.274,y,s*1.653),.044,7)
      for(let i=-21;i<=21;i+=3)trim.iron.box(0x595450,f,i,y,s*1.654,.093,.122,.179)
    }
  }
}

// Low boxes use a masonry back and a row of detachable lights. Some of
// the lights are propped open. The higher houses have a covered stokehole.
export function pits(w:YardWork,plants:Plants){
  const {body,trim}=w
  const r=random(183106)
  for(const [id,h] of beds.entries()){
    const tall=h===pineapple||h===wine
    const f=h.axis,p=f.pos,l=h.w*.5,d=h.d*.5
    const a=tall?1.831:.731+r()*.13,b=h===pineapple?4.296:tall?3.443:1.542+.585*r()
    const c=id%5===3?0xa9a489:id%3?0xc2b895:paint
    const rear=tall?-d+1.123:-d
    const length=d-rear
    const wood=body.wood
    const glass=body.get('crownGlass')
    const low=tall?.718:a
    body.get('straw').box(wall,f,0,low*.5,d,2*l,low,.248)
    body.get('straw').box(wall,f,0,b*.5,rear,2*l,b,.309)
    wood.box(c,f,0,a,d,2*l+.098,.134,.167)
    wood.box(teal,f,0,b,rear,2*l+.227,.122,.134)
    body.get('whitewash').box(0x554331,f,0,.216,0,2*l,.419,2*d)
    if(tall){
      body.get('straw').box(wall,f,0,b*.364,-d,2*l,b*.74,.2)
      body.roof.quad(tile,p(-l-.136,b+.05,rear),p(-l-.136,b*.713,-d-.187),p(l+.136,b*.713,-d-.187),p(l+.136,b+.05,rear),.719,h.w/2)
      for(const x of [-l,l])body.get('straw').quad(wall,p(x,0,-d),p(x,b*.729,-d),p(x,b,rear),p(x,0,rear))
    }
    for(const x of [-l,l]){
      body.get('straw').quad(wall,p(x,0,rear),p(x,.696,rear),p(x,.696,d),p(x,0,d))
      glass.quad(sash,p(x,.696,rear),p(x,b,rear),p(x,a,d),p(x,.696,d),8,3)
      for(let i=0;i<=6;i++){
        const v=i/6,rise=b+(a-b)*v
        wood.box(c,f,x,rise*.5,rear+v*length,.074,rise,.064)
      }
    }
    const bays=Math.ceil(h.w/1.49)
    for(let i=0;i<=bays;i++){
      const x=l*(2*i/bays-1)
      if(tall)wood.box(c,f,x,(a+.69)*.5,d,.079,a-.69,.091)
      if(i===bays)break
      const u=x+h.w/bays
      const opened=!tall&&i%10===id%6
      const end=a+(opened?.743:0)
      const n=d-(opened?.232:0)
      if(tall)glass.quad(sash,p(x,low,d),p(x,a,d),p(u,a,d),p(u,low,d),3,3)
      glass.quad(sash,p(x,end,n),p(x,b,rear),p(u,b,rear),p(u,end,n),3,tall?9:7)
      beam(wood,c,p(x,end,n),p(x,b,rear),.082,.096,0)
      for(const j of [1,2]){
        const v=x+j*(u-x)/3
        beam(trim.wood,c,p(v,end,n),p(v,b,rear),.036,.051,0)
      }
      if(opened){
        beam(wood,c,p(u,end,n),p(u,b,rear),.082,.094,0)
        rod(trim.wood,teal,p(u-.151,a,d),p(u-.151,end,n),.034,5)
        wood.box(c,f,(x+u)/2,end,n,u-x,.08,.063)
      }
      for(let j=0;j<2;j++){
        const y=tall?.743:.442
        const v=x+(.391+j*.604)*(u-x),k=j?d*.513:-d*.36
        if(h===pineapple&&i%2===0)ananas(w,f,v,.435,k,.391,i+j,i%3===0)
        else plants.plant(f,v,y,k,.56+r()*.371,(tall?.714:.194)+r()*.249)
      }
    }
    if(tall){
      for(const x of [-l*.711,l*.618])flue(w,f,x,rear,b+1.278)
      mat(w,f,-l*.683,-l*.333,a,b,d,length,.426)
      mat(w,f,l*.239,l*.612,a,b,d,length,.732)
      body.wood.box(0x60452f,f,0,.539,.058,h.w-.374,.245,h.d-.352)
    }
  }
}
