import {along,type Batch,type Frame,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {beech,black,brass,buckle,chestnut,cordovan,oak,russet,steel,strap,walnut} from './leather'
import {cutting,display,floor,point,stands} from './plan'

const {cos,sin,PI}=Math
const flax=0xefd498
function stand(b:Batch,f:Frame,y:number){
  for(const s of sides){
    const u=s*.219
    for(const k of sides){
      beam(b,oak,f.pos(u+k*.031,floor+.012,k*.278),f.pos(u+k*.031,y-.033,-k*.139),.059,.064,.005)
    }
    b.box(walnut,f,u,floor+.233,0,.071,.069,.426)
    b.box(oak,f,u,y-.061,0,.12,.064,.315)
    beam(b,beech,f.pos(-.361,y-.024,s*.116),f.pos(.361,y-.024,s*.116),.071,.054,.009)
  }
  b.box(walnut,f,0,floor+.205,0,.542,.066,.059)
}

// Two bent side bars leave the horse's spine free. The narrow front
// arch and the broad, flared cantle are visible before the tree is covered.
function tree({wood,iron}:Work,f:Frame,y:number){
  const p=(u:number,h:number,n:number)=>f.pos(u,y+h,n)
  for(const s of sides){
    const bar:V[]=[[-.337,.054,.146],[-.275,.033,.146],[-.216,.026,.13],
      [-.049,.041,.108],[.118,.029,.103],[.204,.025,.119],[.26,.031,.127]]
    for(let i=1;i<bar.length;i++){
      const end=([x,h,n]:V,k:number,t:number)=>p(x,h+.025*t-.012*k,s*(n+.04*k))
      const [a,b]=[bar[i-1],bar[i]]
      for(const k of sides){
        wood.quad(beech,end(a,k,1),end(a,k,-1),end(b,k,-1),end(b,k,1))
        wood.quad(beech,end(a,1,k),end(a,-1,k),end(b,-1,k),end(b,1,k))
      }
      if(i===1||i===bar.length-1){
        const e=i===1?a:b
        wood.quad(oak,end(e,1,1),end(e,1,-1),end(e,-1,-1),end(e,-1,1))
      }
    }
    for(const [x,w,h] of [[-.236,.145,.159],[.169,.119,.133]]){
      const rear=x<0
      const at=(i:number,u:number,v:number)=>{
        const a=i*PI/12,k=sin(a)
        return p(x+(rear?-.07:.024)*k+u*(rear?.045:.032),.041+(h+v*.025)*k,s*(w+v*.024)*cos(a))
      }
      for(let i=0;i<6;i++)for(const r of sides){
        wood.quad(beech,at(i,r,-1),at(i,r,1),at(i+1,r,1),at(i+1,r,-1))
        wood.quad(r===1?0xd4a365:oak,at(i,-1,r),at(i,1,r),at(i+1,1,r),at(i+1,-1,r))
      }
      iron.box(steel,f,x,y+.05,s*(w+.027),.077,.059,.009)
      for(const k of sides)sphere(iron,brass,f,x+k*.024,y+.051,s*(w+.032),.007,5)
    }
  }
}

function saddle({iron}:Work,hide:Batch,f:Frame,y:number,show:boolean){
  const c=show?chestnut:cordovan,pad=show?0x344c59:0x933125
  const p=(x:number,h:number,n:number)=>f.pos(x,y+h,n)
  // The rolled rim lifts behind the seat, falls to the waist, then
  // narrows sharply at the pommel. Each row wraps right under the seat.
  const seat=[
    [-.332,.188,.052,.025],[-.306,.171,.138,.049],[-.259,.136,.188,.069],
    [-.197,.112,.202,.069],[-.116,.104,.18,.056],[-.039,.098,.152,.052],
    [.039,.101,.121,.052],[.123,.126,.101,.055],[.182,.154,.082,.054],
    [.217,.154,.054,.036],[.235,.145,.026,.021]
  ]
  const at=([x,h,w,r]:number[],i:number)=>p(x,h+r*cos(i*PI/8),w*sin(i*PI/8))
  for(let i=0;i<16;i++){
    for(let j=1;j<seat.length;j++){
      const l=seat[j-1],r=seat[j]
      hide.quad(i>=5&&i<=10?black:c,at(l,i),at(l,i+1),at(r,i+1),at(r,i))
    }
    for(const end of [seat[0],seat[seat.length-1]])hide.tri(c,p(end[0],end[1],0),at(end,i),at(end,i+1))
  }
  for(const s of sides){
    const v=(x:number,h:number,n:number)=>p(x,h,s*n)
    // A folded wool cloth, the long quarters and the smaller skirts
    // above them have different outlines and lie one over the other.
    function flap(rows:number[][],colour:number,edge:number){
      const lines=rows.map(([h,l,r,n,bow])=>Array.from({length:7},(_,i)=>
        v(l+(r-l)*i/6,h,n+bow*sin(PI*i/6))))
      for(let j=1;j<lines.length;j++){
        const a=lines[j-1],b=lines[j]
        for(let i=0;i<6;i++)hide.quad(colour,a[i],b[i],b[i+1],a[i+1])
        for(const i of [0,6])rod(hide,edge,a[i],b[i],.0045,4)
        if(j===lines.length-1)for(let i=0;i<6;i++)rod(hide,edge,b[i],b[i+1],.0045,4)
      }
    }
    flap([[.026,-.355,.291,0,0],[.02,-.366,.311,.143,.01],[-.055,-.38,.326,.196,.013],
      [-.245,-.369,.335,.207,.018],[-.301,-.35,.312,.221,.018],[-.322,-.301,.249,.23,.012]],pad,flax)
    flap([[.092,-.234,.163,.08,.019],[.026,-.234,.242,.168,.029],[-.039,-.214,.276,.19,.044],
      [-.21,-.201,.259,.214,.046],[-.343,-.193,.226,.237,.03],[-.403,-.16,.19,.241,.029],
      [-.426,-.109,.112,.256,.013]],show?russet:chestnut,black)
    flap([[.131,-.276,.131,.079,.014],[.079,-.292,.219,.156,.033],[.012,-.286,.23,.201,.032],
      [-.064,-.238,.174,.222,.03],[-.082,-.172,.092,.237,.022]],c,0x552d1c)
    const z=show?-.462:-.541
    strap(hide,black,f,[[.048,y+.013,s*.241],[.03,y-.076,s*.267],[-.008,y-.273,s*.281],
      [-.028,y+z,s*.292]],.035,s)
    buckle(iron,f,.028,y-.104,s*.276,.049,.061,s)
    for(const [x,h,n] of [[-.213,.008,.226],[.15,.011,.233],[.046,.01,.245]]){
      sphere(iron,brass,f,x,y+h,s*n,.012,6,.01)
    }
    // A flat tread across the open iron distinguishes it from a ring.
    const stirrup=(i:number)=>v(-.026+.084*cos(PI*i/10),z-.121+.128*sin(PI*i/10),.3)
    for(let i=0;i<10;i++)rod(iron,steel,stirrup(i),stirrup(i+1),.01)
    iron.box(steel,f,-.026,y+z-.121,s*.3,.176,.015,.069)
    iron.box(brass,f,-.026,y+z+.008,s*.297,.058,.021,.029)
    for(const k of sides)iron.box(brass,f,-.026+k*.06,y+z-.114,s*.3,.009,.006,.064)
  }
}

export function saddles(work:Work,hide:Batch){
  for(const a of [display,...stands]){
    const {x,d,h,angle}=a
    const f=along(point(x,d),point(x+cos(angle),d+sin(angle)))
    stand(work.wood,f,floor+h)
    if(a===stands[0])tree(work,f,floor+h)
    else saddle(work,hide,f,floor+h,a===display)
  }
  tree(work,along(point(3.704,10.673),point(4.664,10.332)),floor+cutting.h)
}
