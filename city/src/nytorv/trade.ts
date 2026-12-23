import {along,type Frame,type P} from '../geometry'
import {type Chapel,brass,cream,gilt,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import type {Bay} from './houses'

export type Stock='iron'|'tools'|'tea'|'wax'|'cloth'|'glass'|'spirits'|'jars'|'china'
const inks={iron:0x374443,tools:0x374443,tea:0x69402f,wax:0x69402f,cloth:0x3a4948,
  glass:0x595135,spirits:0x595135,jars:0x354840,china:0x564835}
const gold=0xf6d592,walnut=0x5a3926
const jar:P[]=[[0,.055],[.016,.063],[.028,.051],[.057,.069],[.196,.077],[.209,.057],
  [.241,.053],[.242,.062],[.249,.063],[.265,.051],[.289,.016],[.308,.017],[.318,0]]
const tea:P[]=[[0,.068],[.227,.068],[.247,.05],[.26,.031],[.283,.031],[.283,0]]
const loaf:P[]=[[0,.102],[.344,.029],[.384,0]]
const dyes=[0xd29c73,0x93acc3,0xe7d59e,0x919581]

function stock(w:Chapel,f:Frame,kind:Stock,x:number,d:number,y:number,n:number){
  const put=dress(f)
  if(kind==='iron'||kind==='tools'){
    put('pot',x+.19*d,y,n-.131,-.027,.963*d)
    put('potlid',x+.192*d,y+.336*d,n-.131,.08,.936*d)
    for(const s of sides){
      const u=x+s*d*.574
      put(s>0?'ladle':'pan',u,y+.609,n-.051,.072*s,d*1.196,-Math.PI/2)
      rod(w.fine.iron,brass,f.pos(u,y+.762,n-.4),f.pos(u,y+.762,n+.036),.009,5)
    }
    put(kind==='tools'?'axe':'saw',x,y+1.141,n-.087,0,d*1.483,Math.PI/2,.143)
    put('ewer',x-d*.594,y,n-.017,.161,.844)
    return
  }
  for(const [k,h] of [y,y+.42,y+.848].entries()){
    const depth=k?.272:.613
    if(k){
      w.trim.wood.box(walnut,f,x,h-.019,n-.051,2*d-.022,.036,depth)
      w.fine.iron.box(brass,f,x,h-.013,n+.085,2*d-.022,.013,.013)
    }
    const count=Math.floor(2*d/(kind==='china'||kind==='cloth'||kind==='wax'?.373:.252))
    for(let i=0;i<count;i++){
      const u=x+2*d*((i+.5)/count-.5),j=(i+k*2)%4
      if(kind==='jars'||kind==='tea'){
        const sugar=kind==='tea'&&k===0
        const tin=kind==='tea'&&!sugar
        const scale=sugar?1:.959+.13*(j%3)
        const profile=sugar?loaf:tin?tea:jar
        const tone=sugar?0xeeddbb:tin?[0x73402c,0x464d40,0x473b30,0x884a25][j]:cream
        turnings(w.fine.stone,tone,f,u,n,profile.map(([a,r])=>[h+a*scale,r*scale]),tin?8:11)
        if(!sugar){
          w.fine.iron.box(tin?brass:0x617387,f,u,h+.13*scale,n+.066*scale,.096*scale,.071*scale,.018)
          w.fine.wood.box(cream,f,u,h+.13*scale,n+.076*scale,.089*scale,.041*scale,.004)
          for(const y of [.042,.206])turnings(w.fine.iron,tin?brass:0x617387,f,u,n,
            [[h+y*scale,.071*scale],[h+(y+.011)*scale,.071*scale]],10)
        }
      }else if(kind==='wax'){
        put('candles',u,h,n,.151*i,.985+.183*(j%2),0,0,i%2?0xffefcf:0xf8efe2)
      }else if(kind==='china'){
        put('saucers',u,h,n,.231*i,.838)
        put('coffeeCup',u,h+.067,n,.357,.926)
      }else if(kind==='cloth'){
        put(k===1?'rugs':'bolts',u,h,n-.021,.042,.611,0,0,dyes[j])
      }else{
        put(kind==='glass'&&k===0?'pitcher':k===1?'flagon':'decanter',u,h,n,.037+.2*i,
          .823+.037*j,0,0,j?0xb7bd8a:0xdfb286)
      }
    }
  }
}

// Glazed cases built out from the high sills above the cellar shops.
// A sloping head sheds rain onto the street.
export function display(w:Chapel,f:Frame,{x,w:span}:Bay,sill:number,top:number,kind:Stock){
  const d=span*.5,y=sill-.153,h=top-y,c=inks[kind],p=f.pos
  const n=kind==='iron'||kind==='tools'?.371:.329
  const {body,trim}=w
  const skin=body.get('crownGlass')
  body.wood.box(0x30251e,f,x,y+.5*h,-.493,span+.007,h+.193,.049)
  for(const s of sides){
    body.wood.box(walnut,f,x+s*d,y+.5*h,-.226,.074,h,.524)
    body.wood.box(c,f,x+s*d,y+.5*h,n,.071,h+.083,.093)
    skin.quad(0xd8d1b3,p(x+s*d,y,n),p(x+s*d,top,n),p(x+s*d,top,0),p(x+s*d,y,0),1,4)
  }
  skin.quad(0xbcb495,p(x-d,y,n),p(x-d,top,n),p(x+d,top,n),p(x+d,y,n),span>1.3?3:2,4)
  for(let i=1;i<4;i++){
    const u=y+h*i*.25
    trim.wood.box(c,f,x,u,n+.01,span,.026,.057)
    for(const s of sides)trim.wood.box(c,f,x+s*d,u,n*.5,.037,.026,n)
  }
  const lights=span>1.27?3:2
  for(let i=1;i<lights;i++){
    trim.wood.box(c,f,x+(i/lights-.5)*span,y+h*.5,n+.01,.033,h,.068)
  }
  for(const level of [y-.038,top-.026]){
    body.wood.box(c,f,x,level,(n-.429)*.5,span+.135,.114,n+.576)
    trim.wood.box(0x98724e,f,x,level,n+.071,span+.174,.03,.067)
  }
  body.get('sheet').quad(0x736c60,p(x-d-.096,top+.138,0),p(x+d+.096,top+.138,0),
    p(x+d+.096,top+.043,n+.128),p(x-d-.096,top+.043,n+.128))
  stock(w,f,kind,x,d-.041,y+.019,n-.184)
}

export function board(w:Chapel,f:Frame,x:number,h:number,width:number,text:string,c=0x374443,k=.411){
  const l=x-width*.5,r=x+width*.5
  w.trim.wood.box(c,f,x,h,.132,width,k,.093)
  for(const s of sides){
    const y=h+s*k*.5
    course(w.trim.wood,c,f,l-.049,r+.049,y,[[-.026,.061],[-.027,.201],[.017,.233],[.046,.215],[.063,.068]])
    w.fine.iron.box(brass,f,x,y-s*.032,.184,width,.019,.016)
    w.fine.iron.box(brass,f,x+s*(width*.5-.028),h,.184,.017,k,.019)
    sphere(w.fine.iron,gilt,f,x+s*(width*.5-.088),h,.189,.026)
  }
  const a=Math.min(k*.549,(width-.294)/text.length)
  lettering(w.fine.iron,gold,f,x,h-.49*a,.186,text,a,width-.299)
}

export function shears(w:Chapel,f:Frame,x:number,y:number){
  const g=along(f.point(x,0),f.point(x,1)),a=g.pos
  w.trim.iron.box(iron,g,.618,y,0,1.229,.054,.049)
  rod(w.trim.iron,iron,a(.068,y+.451,0),a(.894,y,0),.021)
  rod(w.trim.iron,iron,a(.041,y-.108,0),a(.041,y+.569,0),.038)
  for(const s of sides){
    const k=.711+.141*s
    rod(w.trim.iron,iron,a(k,y,0),a(k,y-.185,0),.012)
    outline(w.trim.iron,brass,g,k,y-.295,0,.108,.126,.024)
    w.trim.iron.tri(gilt,a(k-.043*s,y-.399,.016*s),
      a(k+.019*s,y-.361,.016*s),a(.711-.27*s,y-1.024,.016*s))
    rod(w.trim.iron,brass,a(k,y-.396,0),a(.711-.274*s,y-1.022,0),.012)
  }
  sphere(w.trim.iron,brass,g,.711,y-.582,0,.064)
  sphere(w.trim.iron,brass,g,1.241,y,0,.053)
}
