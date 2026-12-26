import type {Frame} from '../geometry'
import {brass,cream,gilt,ivory,type Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {Figure,Studio} from '../latin/studio'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {dove} from '../spirit/doors'
import {rays,scroll,vase} from '../spirit/ornament'
import {putto,saint} from '../spirit/putti'
import {outline,sphere,turnings} from '../trinity/carving'
import {alongNave,floor,nave,turn} from './site'

const dark=0x392f2a,red=0x71372e,black=0x35312e,pearl=0xe6ddca,shadow=0xa79983,wine=0x89382d
const {cos,sin,PI}=Math

function panel(w:Chapel,f:Frame){
  const {body,trim,fine}=w,m=body.get('honed')
  const s=new Studio()
  m.box(0x9b896d,f,0,3.073,.193,1.207,2.218,.069)
  m.box(shadow,f,0,3.106,.266,.093,1.942,.119)
  m.box(shadow,f,0,3.822,.266,.956,.091,.119)
  const relief=new Figure(s,f,2.497,.905,0,.313)
  relief.rings(cream,[[0,.654,0,.139,.064],[0,.791,0,.102,.069],[.008,1.158,0,.152,.073],
    [.008,1.265,.01,.208,.08],[.008,1.342,0,.096,.061]],12)
  relief.oval(ivory,[.037,1.422,.062],.094,.12,.099,9)
  relief.rings(ivory,[[.001,.499,0,.148,.086],[0,.696,.016,.166,.113],[0,.813,.016,.114,.091]],14,
    ([x,y,z],a)=>[x,y+.059*sin(a*3),z+.025*cos(a*7)])
  for(const d of sides){
    relief.curve(cream,[[.157*d,1.249,0,.058],[.302*d,1.381,.013,.047],[.503*d,1.447,0,.031]])
    relief.curve(cream,[[d*.072,.547,0,.078],[d*.039,.331,.054,.063],[.021,.064,.017,.041]])
    const a=new Figure(s,f,1.978,1.405,d*1.202,.368,-d*.246)
    saint(a,-d)
    sphere(trim.stone,pearl,f,d*1.202,1.975,.396,.302,10,.072)
    for(let i=0;i<7;i++){
      const angle=PI*(i/6-.5)
      const p=(r:number,z:number)=>f.pos(d*1.202+r*sin(angle),3.397+r*cos(angle),z)
      rod(fine.stone,pearl,p(.011,.097),p(.366,.135),.059,5)
    }
    const angel=new Figure(s,f,4.647,.943,d*1.426,.292,-d*.893)
    putto(angel,false,d)
    const mourner=new Figure(s,f,1.974,.755,d*.362,.279,-d*.151)
    saint(mourner,-d)
  }
  s.finish(w.fine,'Altertavlen · Tro og Kærlighed',0xe8dec9)
}

function communion(w:Chapel,f:Frame){
  const {body,trim}=w
  const p=f.pos
  for(const s of sides){
    const l=2.312
    for(let j=0;j<20;j++){
      const a=s*1.572*j/20,b=s*1.572*(j+1)/20
      const x=l*sin(a),n=l*cos(a)+.673
      if(j<4)continue
      const u=l*sin(b),v=l*cos(b)+.673
      const point=(y:number)=>p(x,y,n)
      turnings(trim.iron,brass,f,x,n,[[.257,.056],[.412,.041],[.613,.063],[.711,.023],[.942,.044],[1.029,.056]],6)
      rod(body.wood,red,point(.234),p(u,.234,v),.108,6)
      rod(body.wood,dark,point(1.039),p(u,1.039,v),.072,6)
      rod(trim.iron,gilt,point(1.106),p(u,1.106,v),.022,5)
    }
    body.wood.box(wine,f,1.137*s,.727,0,.157,.976,.917)
    turnings(trim.iron,brass,f,.848*s,.32,[[1.192,.166],[1.284,.075],[1.53,.042],[1.617,.107],
      [1.761,.051],[1.807,.112]],10)
    body.stone.post(cream,f.point(.848*s,.32),1.807,2.281,.044,.042,7)
  }
  body.stone.box(cream,f,0,.661,0,2.375,1.022,.911)
  body.stone.box(ivory,f,0,1.173,0,2.427,.057,.944)
  for(let i=0;i<18;i++){
    const x=-1.173+i*.131
    body.stone.tri(ivory,p(x,1.186,.476),p(x+.062,1.082,.481),p(x+.135,1.186,.476))
  }
}

function altar(w:Chapel){
  const {body,trim,fine}=w
  const f=alongNave(38.769,0,0,1)
  const m=body.get('honed')
  m.box(black,f,0,2.29,-.238,3.648,4.367,.721)
  for(const [h,width,t,c] of [[.228,3.791,.18,dark],[1.187,3.762,.164,black],
    [1.451,3.836,.094,shadow],[1.842,3.927,.163,black],[1.943,3.936,.079,ivory],[4.269,3.921,.134,black],
    [4.434,3.881,.108,gilt],[4.553,4.057,.132,black]]){
    m.box(c,f,0,h,.019,width,t,.983)
  }
  raised(trim.iron,brass,f,0,1.586,.185,1.457,.271,.036,.027)
  lettering(fine.iron,dark,f,0,1.542,.228,'ANNO 1724',.119,1.267)
  for(const s of sides){
    for(const x of [s*.809,s*1.682]){
      turnings(m,black,f,x,.291,[[1.928,.139],[2.127,.074],[4.072,.087],[4.21,.146]],10)
      for(const y of [2.068,4.067])vase(w,f,x,y,.285,.221,cream)
      trim.stone.box(ivory,f,x,4.134,.292,.239,.147,.207)
    }
    scroll(w,f,1.414*s,4.719,.172,-.71*s,.432,shadow)
    scroll(w,f,.694*s,5.206,.251,.717*s,.641,cream)
    vase(w,f,.821*s,5.691,.173,.474,cream,true)
    for(let i=0;i<6;i++)sphere(trim.stone,cream,f,s*1.927,2.17+i*.352,.08,.105,6,.165)
  }
  panel(w,f)
  m.box(dark,f,0,5.189,-.147,1.913,1.172,.427)
  trim.stone.box(black,f,0,5.832,-.077,2.198,.161,.622)
  rays(w,f,0,5.369,.139,.589,24)
  dove(w,f,0,5.342,.282,.794,cream)
  outline(trim.iron,gilt,f,0,4.736,.5,.317,.406,.058,20)
  for(let i=0;i<9;i++){
    const a=i/8*PI
    rod(trim.stone,pearl,f.pos(0,5.928,.08),f.pos(.656*cos(a),5.933+.474*sin(a),.128),.065,6)
  }
  communion(w,alongNave(37.938,0,0,1))
}

function pulpit(w:Chapel){
  const {body,trim}=w,x=30.334,n=-3.017
  const f=nave,at=f.point(x,n),a=2.58,b=3.781
  const m=body.get('whitewash')
  turnings(m,pearl,f,x,n,[[.133,.51],[.263,.506],[.325,.281],[2.001,.325],[2.311,.626],
    [2.476,.949],[a,.96],[a+.09,.893],[b-.097,.901],[b,.979],[b+.083,.982]],27)
  for(const h of [2.457,a+.149,b-.206,b+.031])turnings(trim.iron,gilt,f,x,n,[[h,.963],[h+.047,.967]],27)
  for(let i=0;i<22;i++){
    const q=i*2*PI/22,g=turn(f,x+.89*cos(q),n+.89*sin(q),sin(q),-cos(q))
    raised(trim.wood,shadow,g,0,3.107,0,.201,.592,.023,.013)
  }
  const cap=5.411
  turnings(m,pearl,f,x,n,[[cap-.051,0],[cap,1.219],[cap+.231,1.222],[cap+.389,.963],
    [cap+.477,.692],[cap+.692,.166]],23)
  for(let j=0;j<18;j++){
    const q=j*2*PI/18
    sphere(trim.iron,gilt,f,x+1.168*cos(q),cap+.094,n+1.168*sin(q),.09,6,.141)
  }
  sphere(trim.iron,gilt,f,x,cap+.831,n,.157,8,.239)
  body.iron.post(brass,at,cap+.874,cap+1.717,.048)
  rod(trim.iron,gilt,f.pos(x-.23,cap+1.427,n),f.pos(x+.23,cap+1.427,n),.047)
  for(let j=0;j<11;j++)body.wood.box(walnut,f,x,.226+.218*j,n-3.117+.241*j,.873,.212,.274)
}
const walnut=0x734725

function organ(w:Chapel){
  const {body,trim,fine}=w
  const f=alongNave(3.865,0,0,-1)
  const b=body.wood,t=trim.wood
  b.box(walnut,f,0,3.091,-1.252,6.627,.377,3.174)
  b.box(0x544736,f,0,5.882,-1.391,5.612,5.248,2.194)
  for(const s of sides){
    for(const d of [0,.517]){
      t.box(pearl,f,0,3.662+d,.26,6.387,.11,.14)
      for(let j=0;j<14;j++)t.box(cream,f,s*(.147+j*.215),3.951,.263,.077,.476,.089)
    }
  }
  for(const [x,r,h] of [[-2.382,.553,8.527],[-1.177,.524,7.344],[0,.636,9.118],[1.177,.524,7.344],[2.382,.553,8.527]]){
    const base=4.788+.341*cos(2.592*x)
    b.box(dark,f,x,(base+h)/2,-.12,2*r,h-base,.446)
    for(let j=-4;j<=4;j++){
      const u=x+j*r*.202
      const n=.318+r*.561*cos(j*.374)
      const y=h-.19-Math.abs(j)*.173
      const a=f.point(u,n)
      const radius=.066-.005*Math.abs(j)
      body.iron.post(0xcac1b1,a,base+.287,y,radius,radius,7)
      trim.iron.post(0xa1947f,a,base,base+.289,.018,radius,7)
      fine.iron.box(0x423930,f,u,base+.466,n+radius,.083,.073,.02)
    }
    for(const s of sides){
      const u=x+s*r
      b.box(cream,f,u,(base+h)*.5,.32,.073,h-base,.137)
      scroll(w,f,x,h-.601,.546,s*.423,.534)
      t.box(pearl,f,x,s>0?h:base,.27,r*2+.16,.192,1.17)
      trim.iron.box(brass,f,x,s>0?h-.141:base+.11,.876,r*2+.147,.061,.027)
    }
  }
  rays(w,f,0,9.586,.235,.806,19)
  outline(trim.iron,gilt,f,0,9.615,.376,.39,.472,.049,14)
  lettering(trim.iron,cream,f,0,9.414,.387,'F4',.328,.457)
}

export function fittings(w:Chapel){
  altar(w)
  pulpit(w)
  organ(w)
  const x=31.318,n=2.858
  turnings(w.body.stone,cream,nave,x,n,[[floor,.551],[.266,.493],[.448,.167],[.79,.188],[.974,.462],[1.118,.437],[1.084,.07]],13)
  turnings(w.trim.iron,brass,nave,x,n,[[1.077,.396],[1.152,.387],[1.124,.043]],18)
}
