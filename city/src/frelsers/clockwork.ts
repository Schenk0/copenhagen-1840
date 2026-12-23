import {along,type Batch,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {gold,type Frelsers} from './fabric'
import {feather} from './ornament'
import {clockFloor,shaft} from './landings'
import {bells,low,tau} from './site'

const iron=0x56493d,rust=0x86412a,bright=0xae6742,teeth=0x7d6a53,brass=0xc6a165,oil=0x342c28
const g=along(shaft.point(0,1.968),shaft.point(-1,1.968))
const base=clockFloor
const p=(x:number,y:number,n:number)=>g.pos(x,base+y,n)

function wheel(b:Batch,f:Frame,x:number,y:number,z:number,r:number,count:number){
  const at=(a:number,s:number,d:number)=>f.pos(x+s*r*Math.cos(a),base+y+s*r*Math.sin(a),z+d)
  const half=.014+.023*r
  for(let i=0;i<count;i++){
    const a=i*tau/count,t=(i+1)*tau/count
    const u=a+(t-a)*.481
    const top=1+.964/count
    for(const s of sides){
      const h=half*s
      b.quad(iron,at(a,.863,h),at(t,.863,h),at(t,1,h),at(a,1,h))
      b.quad(teeth,at(a,1,h),at(u,1,h),at(u,top,h),at(a,top,h))
      const q=s>0?a:u
      b.quad(iron,at(q,1,-half),at(q,1,half),at(q,top,half),at(q,top,-half))
    }
    b.quad(teeth,at(a,top,half),at(u,top,half),at(u,top,-half),at(a,top,-half))
    b.quad(oil,at(u,1,half),at(t,1,half),at(t,1,-half),at(u,1,-half))
    b.quad(iron,at(a,.863,-half),at(t,.863,-half),at(t,.863,half),at(a,.863,half))
  }
  for(let i=0;i<6;i++)beam(b,iron,at(i*tau/6,0,0),at(i*tau/6,.904,0),.087*r,.094*r,.004)
  rod(b,brass,at(0,0,-half-.022),at(0,0,half+.022),r*.176,10)
}

function arbor(w:Frelsers,x:number,y:number,z:number,r:number,count:number){
  const b=w.room.iron
  rod(b,iron,p(x,y,.173),p(x,y,-1.293),.026,9)
  for(const s of [0,-1.155]){
    b.box(rust,g,x,base+y,s,.133,.176,.108)
    rod(w.fittings.iron,brass,p(x,y,s-.06),p(x,y,s+.077),.054,9)
  }
  wheel(w.fittings.iron,g,x,y,z,r,count)
}

function drum(w:Frelsers,x:number,u:number){
  const b=w.room.iron
  const y=1.043
  arbor(w,x,y,-.217,.39,46)
  arbor(w,x,1.537,-.64,.286,37)
  arbor(w,x,1.91,-.911,.162,27)
  for(const [h,z,r,count] of [[1.537,-.217,.097,12],[1.91,-.64,.081,11]]){
    wheel(w.fittings.iron,g,x,h,z,r,count)
  }
  rod(w.room.wood,0x76513a,p(x,y,-.351),p(x,y,-1.113),.148,16)
  for(const d of [-.358,-1.108])rod(b,rust,p(x,y,d-.037),p(x,y,d+.032),.216,16)
  for(let i=0;i<21;i++){
    const d=-.413-i*.03
    rod(w.fittings.wood,0xb59768,p(x,y,d),p(x,y,d-.026),.166,16)
  }
  const weight=x+.165
  const pos=g.point(weight,-.982)
  const h=low+1.262+u*.551
  b.post(iron,pos,base-.027,base+.041,.231,.241,12)
  w.room.wood.post(0xb1936b,pos,h+.52,base+y,.015,.015,8)
  turnings(b,0x615848,g,weight,-.982,[
    [h-.606,0],[h-.574,.147],[h-.499,.162],[h+.356,.161],[h+.382,.129],[h+.478,.043],[h+.511,.012]
  ],10)
  for(const k of [-.466,.263])b.post(0x302a25,pos,h+k,h+k+.094,.18,.18,12)
  rod(b,rust,p(x,y,.084),p(x+.155,y-.183,.153),.029,6)
  rod(w.fittings.wood,0xab7747,p(x+.155,y-.183,.136),p(x+.155,y-.183,.31),.033,8)
}

// The surviving coronet encloses Frederik IV's cipher. Scrolled iron
// tendrils connect it to the four uprights of the red clock frame.
function crown(w:Frelsers){
  const b=w.fittings.iron,t=w.filigree
  const y=base+2.493
  outline(t,gold,g,0,y,.051,.244,.273,.026,31)
  outline(t,gold,g,0,y,.067,.201,.226,.009,26)
  for(let i=0;i<16;i++){
    const a=i*tau/16
    feather(t,gold,g,Math.cos(a)*.223,y+.255*Math.sin(a),.068,-.087*Math.sin(a),.121*Math.cos(a),.028,.026)
  }
  tongue(t,gold,g,0,y,.053,[[.089,-.151],[.042,-.13],[.044,.133],[-.088,.137],[-.119,.064]],.016)
  tongue(t,gold,g,0,y,.054,[[.037,.018],[-.089,.018],[-.071,.058]],.015)
  tongue(t,gold,g,0,y,.062,[[.008,-.034],[.009,-.071],[-.107,-.071],[-.051,.022],[-.051,-.139]],.011)
  for(const s of sides){
    const flower=(u:number,h:number,l:number,c:number)=>{
      for(let j=0;j<6;j++){
        const a=tau*j/6
        feather(b,c,g,u*s,base+h,.033,Math.cos(a)*l,Math.sin(a)*l,l*.362,.046)
      }
      sphere(t,brass,g,u*s,base+h,.086,.016,7)
    }
    for(const [u,h,width] of [[.391,2.447,.146],[.763,2.342,.111],[1.122,2.339,.116]]){
      const curl=spiral(width)
      tongue(b,rust,g,u*s,base+h,.022,curl.map(([x,v])=>[x*s,v]),.018)
      flower(u+.023,h+.024,.073,bright)
      for(const sign of sides){
        feather(b,0x927951,g,u*s,base+h-.042,.017,.154*s*sign,.117,.037,.057)
      }
    }
    tongue(b,rust,g,0,base,.01,[[1.389*s,2.211],[.873*s,2.229],[.676*s,2.31],[.492*s,2.439],[.322*s,2.642],[.206*s,2.68]],.019)
    tongue(t,gold,g,0,y,.056,[[.146*s,.255],[.201*s,.368],[.174*s,.422],[.086*s,.412],[0,.313]],.018)
    sphere(t,gold,g,.079*s,y+.335,.059,.022)
  }
  rod(t,gold,p(-.167,2.782,.033),p(.167,2.782,.033),.021)
  rod(t,gold,p(0,2.82,.044),p(0,2.962,.044),.015)
}
function spiral(r:number):P[]{
  return Array.from({length:14},(_,i)=>{
    const a=.413*i-1.621
    return [r*(1.297-.064*i)*Math.cos(a),r*(1.594-.074*i)*Math.sin(a)]
  })
}

export function clockwork(w:Frelsers){
  const b=w.room.iron
  const posts=[-1.394,-.459,.459,1.394]
  for(const z of [0,-1.155]){
    const s=z===0?1:-1
    for(const y of [.615,2.189]){
      b.box(rust,g,0,base+y,z,2.887,.113,.087)
      w.fittings.iron.box(bright,g,0,base+y+.042,z,2.891,.024,.094)
    }
    for(const x of posts){
      beam(b,rust,p(x,.384,z),p(x,2.26,z),.086,.072)
      b.box(rust,g,x,base+.235,z+s*.078,.077,.412,.092)
      beam(b,rust,p(x,.398,z+s*.078),p(x,.558,z),.093,.071)
      b.box(rust,g,x,base+.036,z+s*.195,.093,.051,.318)
      b.box(rust,g,x,base+2.288,z,.113,.132,.112)
      for(const k of sides){
        for(const y of [.862,1.123]){
          const path:P[]=[[x,y+.224],[x+.117*k,y+.151],[x+.147*k,y+.061],[x+.121*k,y-.005],
            [x+.06*k,y-.028],[x+.029*k,y+.019],[x+.067*k,y+.078]]
          tongue(w.fittings.iron,bright,g,0,base,z+.017*s,path,.017)
        }
      }
      for(const y of [.591,1.543,2.106]){
        rod(w.fittings.iron,brass,p(x,y,z),p(x,y,z+.064*s),.026)
      }
    }
    for(const y of [1.046,1.542,1.912]){
      b.box(rust,g,0,base+y,z,2.752,.047,.044)
    }
  }
  for(const x of posts){
    for(const y of [.608,2.171])b.box(rust,g,x,base+y,-.569,.078,.073,1.202)
  }
  for(const [j,x] of [-.927,0,.927].entries())drum(w,x,j)
  crown(w)
  const f=along(g.point(1.401,-.539),g.point(1.401,.672))
  wheel(w.fittings.iron,f,0,1.193,-.065,.346,46)
  rod(b,iron,p(-1.492,1.193,-.539),p(1.517,1.193,-.539),.029)
  const point=shaft.point(1.338,2.838)
  b.post(iron,point,base+1.54,bells,.026,.026,8)
  for(let j=0;j<4;j++)b.post(rust,point,base+1.962+.968*j,base+2.071+.968*j,.057,.057,7)
}
