import {along,dist,type Frame,type P} from '../geometry'
import {type Chapel,ivory} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {high} from './altar'
import {axis,back,floor,pt,side} from './site'
import {lustre,oak,shade,umber} from './seats'

const brass=0xcb9b5b,iron=0x433d33
// Troschel's six brass finials sit over the original square ironwork.
// Only the short U-shaped rail is contemporary with the altar.
function communion(w:Chapel){
  const {body,trim,fine}=w
  const y=high+.829
  const line:P[]=[[-2.029,-7.667],[-2.029,-6.612],[-2.029,-5.631],[-.713,-5.631],
    [.713,-5.631],[2.029,-5.631],[2.029,-6.612],[2.029,-7.667]]
  for(let j=1;j<line.length;j++){
    const a=pt(...line[j-1]),b=pt(...line[j]),f=along(a,b),l=dist(a,b)
    body.wood.box(umber,f,l*.5,high+.072,0,l+.108,.141,.35)
    body.wood.box(0x415345,f,l*.5,high+.184,0,l+.083,.086,.338)
    trim.wood.box(0x596257,f,l*.5,high+.232,0,l+.026,.044,.294)
    for(const s of sides)trim.wood.box(0x355347,f,l*.5,high+.196,s*.161,l+.126,.047,.048)
    rod(body.iron,iron,f.pos(0,y,0),f.pos(l,y,0),.029,9)
    if(j===line.length-1)continue
    trim.iron.box(iron,f,l,high+.523,0,.026,.577,.026)
    turnings(trim.iron,brass,f,l,0,[[y-.009,.021],[y+.033,.042],[y+.049,.028],[y+.088,.04],
      [y+.121,.023],[y+.161,0]],8)
    for(const s of sides)tongue(fine.iron,iron,f,l,high+.262,.012,[[s*.116,0],[s*.14,.028],[s*.118,.083],
      [s*.084,.054],[s*.041,.117],[s*.009,.286]],.01)
  }
}
function ivoryGroup(w:Chapel){
  // The small black and gilt cross cited in the 1787 inventory, with an
  // ivory group on an irregular carved base. No nineteenth-century candles.
  const g=side(0,-7.698,1,0),y=high+1.222,b=w.fine.wood
  w.trim.wood.box(0x32281f,g,0,y+.031,0,.239,.062,.133)
  for(const s of sides){
    sphere(b,shade,g,s*.049,y+.078,.003,.052,7)
    turnings(b,ivory,g,s*.079,.023,[[y+.102,.027],[y+.157,.018],[y+.184,.021],[y+.194,.008]],7)
    sphere(b,ivory,g,s*.077,y+.204,.024,.011,7)
    rod(b,ivory,g.pos(s*.08,y+.172,.024),g.pos(s*.038,y+.191,.036),.006)
  }
  w.trim.wood.box(0x2d231c,g,0,y+.286,0,.024,.412,.027)
  w.trim.wood.box(0x2d231c,g,0,y+.391,0,.223,.022,.028)
  for(const s of sides){
    b.box(brass,g,s*.009,y+.293,.014,.003,.406,.003)
    b.box(brass,g,0,y+.396+s*.009,.014,.226,.003,.003)
    rod(b,ivory,g.pos(s*.021,y+.368,.037),g.pos(s*.077,y+.398,.028),.005)
    rod(b,ivory,g.pos(s*.009,y+.319,.031),g.pos(.002,y+.274,.038),.006)
  }
  turnings(b,ivory,g,0,.029,[[y+.303,.012],[y+.331,.009],[y+.365,.019],[y+.378,.011]],7)
  sphere(b,ivory,g,-.007,y+.382,.044,.012,7)
}
function lattice(w:Chapel,a:P,b:P,door=false){
  const g=along(pt(...a),pt(...b)),l=dist(a,b),{body,trim}=w
  for(const x of [0,l])body.wood.box(umber,g,x,high+.402,0,.096,.815,.098)
  for(const y of [.052,.72,.789])body.wood.box(y>.751?lustre:oak,g,l*.5,high+y,0,l,.062,.103)
  if(door){
    for(const s of sides){
      trim.wood.box(umber,g,l*.5+s*.034,high+.391,0,.063,.713,.081)
      trim.iron.box(iron,g,l*.5+s*.077,high+.611,.044,.072,.152,.025)
    }
  }
  for(const s of sides){
    for(let i=-.54;i<l;i+=.117){
      const start=Math.max(i,0),end=Math.min(i+.539,l)
      const p=(u:number)=>g.pos(u,high+.394+s*((u-i)/.539-.5)*.622,.014*s)
      rod(trim.wood,oak,p(start),p(end),.014,4)
    }
  }
}
function alms(w:Chapel,g:Frame,x:number){
  const {body,trim,fine}=w
  body.iron.box(iron,g,x,high+.536,0,.392,1.072,.374)
  for(const s of sides){
    trim.iron.box(0x615549,g,x+s*.176,high+.531,.176,.059,1.073,.081)
    for(let i=0;i<8;i++)sphere(fine.iron,brass,g,x+s*.178,high+.033+i*.138,.222,.012,5)
  }
  for(const y of [.061,.343,.76,1.05])trim.iron.box(0x584d42,g,x,high+y,.002,.421,.076,.404)
  trim.iron.box(0x23211b,g,x,high+1.092,.007,.138,.011,.036)
  trim.iron.box(0x75634d,g,x,high+.659,.239,.068,.071,.043)
  outline(fine.iron,brass,g,x,high+.727,.239,.033,.055,.009)
}
function stalls(w:Chapel){
  const {body,trim}=w
  for(const s of sides){
    const a:P=[s*4.867,-back],b:P=[s*4.867,-8.302],c:P=[s*5.874,-7.318],d:P=[s*7.58,-7.318]
    lattice(w,a,b)
    lattice(w,b,c,true)
    lattice(w,c,d)
    alms(w,side(0,-7.369,1,0),s*3.328)
    body.wood.box(umber,axis,s*8.179,floor+1.061,-back+.077,9.601,2.127,.106)
    trim.wood.box(oak,axis,s*8.153,floor+2.151,-back+.098,9.713,.093,.173)
    for(let i=0;i<8;i++){
      const u=s*(3.974+i*1.193)
      raised(trim.wood,oak,axis,u,floor+1.201,-back+.123,1.054,1.58,.051,.035)
      raised(trim.wood,umber,axis,u,floor+1.195,-back+.173,.94,1.457,.028,.023)
    }
  }
  body.wood.box(umber,axis,-6.261,high+.513,-8.551,.927,1.047,.941)
  body.wood.box(oak,axis,-6.261,high+1.037,-8.551,1.053,.091,1.079)
  body.wood.box(lustre,axis,-6.261,high+.682,-7.987,.366,.361,.164)
  raised(trim.wood,oak,axis,-6.261,high+.682,-7.891,.294,.259,.033,.017)
}
function hymnBoards(w:Chapel){
  const {body,trim,fine}=w
  for(const s of sides){
    for(const [f,x] of [[axis,s*4.124],[side(s*13.187,0,0,s),-s*6.86],[side(s*13.187,0,0,s),-s*8.402]] as const){
      const y=floor+3.173,z=f===axis?-back+.119:.261
      body.stone.box(0xe4ddca,f,x,y,z,.734,1.046,.072)
      for(const k of sides){
        trim.iron.box(brass,f,x+k*.371,y,z+.046,.041,1.074,.039)
        trim.iron.box(brass,f,x,y+k*.511,z+.043,.778,.057,.044)
        tongue(trim.iron,brass,f,x,y,z+.057,[[k*.349,.514],[k*.186,.579],[k*.041,.766],[k*.098,.795],[k*.144,.704],[0,.593]],.019)
      }
      lettering(fine.wood,shade,f,x,y+.31,z+.039,'LIEDER',.073,.593)
      for(let j=0;j<4;j++)trim.iron.box(brass,f,x,y-.411+.205*j,z+.057,.701,.018,.033)
    }
  }
}
export function furnishings(w:Chapel){
  communion(w)
  ivoryGroup(w)
  stalls(w)
  hymnBoards(w)
}
