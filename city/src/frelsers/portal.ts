import {along,type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {raised,rod} from '../moulding'
import {head,line,panel,surround,type Opening} from '../nikolaj/masonry'
import {outline,sphere,turnings} from '../trinity/carving'
import {ash,blue,chalk,granite,returnCourse,sand,type Frelsers} from './fabric'
import {capital,escutcheon,garland} from './ornament'
import {floor,steps} from './site'

export function panelled(w:Frelsers,g:Frame,x:number,r:number,top:number,n:number,y:number,colour:number){
  const mid=(top+y)*.5
  const b=w.dress.wood
  for(const s of sides){
    const u=x+r*s*.5
    b.box(colour,g,u,mid,n-.093,r-.008,top-y,.162)
    for(const v of [y+.125,y+.558*(top-y),top-.113]){
      b.box(colour,g,u,v,n-.011,r-.016,.137,.039)
    }
    for(const a of [-1,1]){
      b.box(colour,g,u+a*(r/2-.073),mid,n,.133,top-y,.053)
    }
    for(const [lo,hi] of [[y+.154,y+.56*(top-y)-.064],[y+.56*(top-y)+.054,top-.136]]){
      const h=(lo+hi)*.5
      raised(w.close.wood,0x535553,g,u,h,n-.021,r-.191,hi-lo,.077,.034)
      raised(w.close.wood,colour,g,u,h,n+.045,r-.227,hi-lo-.041,.049,.024)
      raised(w.close.wood,0x262b2c,g,u,h,n+.077,r-.296,hi-lo-.109,.067,.028)
      raised(w.close.wood,colour,g,u,h,n+.108,r-.321,hi-lo-.142,.065,.016)
    }
  }
  b.box(0x272922,g,x,mid,n+.018,.062,top-y,.103)
  const metal=w.close.iron
  raised(metal,0x544d42,g,x-.092,y+1.027,n+.054,.107,.301,.043,.021)
  sphere(metal,0x695a41,g,x-.092,y+1.107,n+.132,.042)
  outline(metal,0x8e744b,g,x-.092,y+1.025,n+.141,.057,.083,.013)
}

export function fan(w:Frelsers,g:Frame,h:Opening,n:number,count:number,light=true){
  const {x,r,spring:y}=h
  const b=w.dress.iron
  const p=line(h).slice(1,-1)
  panel(w.body.get('crownGlass'),0xc3bca7,g,p,n)
  if(light)panel(w.windows,0xffffff,g,p,n-.01)
  b.box(0x3c3934,g,x,y,n,2*r,.063,.078)
  for(let j=1;j<count;j++){
    const a=Math.PI*j/count
    const u=Math.cos(a)*r,v=Math.sin(a)*r
    rod(b,blue,g.pos(x,y,n),g.pos(x+u,y+v,n),.019,5)
  }
  for(const t of [.283,.771])for(let j=0;j<20;j++){
    const at=(i:number)=>g.pos(x+r*t*Math.cos(i*Math.PI/20),y+r*t*Math.sin(i*Math.PI/20),n+.011)
    rod(b,blue,at(j),at(j+1),.012,4)
  }
}

function threshold(w:Frelsers,g:Frame,r:number,top:number,yard=.041){
  const b=w.dress.stone
  for(let i=0;i<4;i++){
    const depth=steps*(1-i*.25),y=yard+(top-yard)*(i+1)*.25
    raised(b,i===3?sand:granite,g,0,y-.103,-.026,2*(r+.49-.057*i),.206,depth+.025,.018)
  }
  b.box(ash,g,0,top-.111,-.323,r*2,.222,.63)
}

export function leaf(w:Frelsers,g:Frame,h:Opening){
  const f=shifted(g,h.x,0)
  threshold(w,f,h.r,h.y)
  panelled(w,g,h.x,h.r,h.spring,-.44,h.y,0x424844)
  fan(w,g,h,-.469,6)
  head(w.dress.stone,0x9e5948,g,h,.014,.304,-.021,.044,29)
  surround(w.dress.wood,0x383630,g,h,-.412,[[.02,-.114],[-.074,-.046],[-.074,.039],[.028,.051]])
}

// Christian V's triumphal arch. The free shafts stand forward of two
// attached pilasters. Most of the old marbling has weathered away.
export function portal(w:Frelsers,g:Frame,h:Opening){
  threshold(w,g,h.r,floor)
  const jamb=0x353934
  for(const s of sides){
    const hinge=s*(h.r-.036)
    const f=along(g.point(hinge,-.039),g.point(hinge,-1.23))
    const b=w.dress.wood
    b.box(jamb,f,.598,(floor+h.spring)*.5,0,1.193,h.spring-floor,.082)
    for(const k of [.093,1.103])b.box(jamb,f,k,2.222,0,.131,3.126,.133)
    for(const y of [.733,1.874,3.696])b.box(jamb,f,.599,y,0,.979,.128,.122)
    for(const z of [.64,2.103])w.close.iron.box(0x302d28,f,.341,floor+z,-.055*s,.701,.054,.041)
    for(const [lo,hi] of [[.829,1.792],[1.954,3.614]]){
      const y=(lo+hi)*.5
      raised(w.close.wood,0x525652,f,.602,y,-s*.035,.851,hi-lo,.077,.034)
      raised(w.close.wood,jamb,f,.602,y,-s*.077,.812,hi-lo-.041,.073,.031)
      raised(w.close.wood,0x252b28,f,.602,y,-s*.118,.737,hi-lo-.124,.038,.019)
    }
    sphere(w.close.iron,0x796149,f,1.103,1.704,-s*.101,.044)
    outline(w.close.iron,0x9b8054,f,1.103,1.617,-s*.108,.062,.088,.013)
  }
  w.dress.wood.box(jamb,g,0,h.spring-.054,-.187,h.r*2+.036,.132,.206)
  panel(w.windows,0xffffff,g,[[-h.r,floor],[-h.r,h.spring],[h.r,h.spring],[h.r,floor]],-.032)
  fan(w,g,h,-.215,9)
  surround(w.dress.stone,sand,g,h,0,[[0,-.139],[0,.369],[.114,.397],[.142,.418],[.164,.42],
    [.193,.454],[.239,.456],[.257,.482],[.279,.48],[.317,.44],[.348,.41],[.36,-.041]])
  const b=w.dress.stone
  const f=shifted(g,0,.81)
  for(const s of sides){
    const x=1.617*s
    raised(b,ash,g,x,3.239,0,.669,4.24,.434,.026)
    raised(b,granite,g,x,.632,-.023,.787,1.337,1.212,.048)
    for(const y of [.26,1.208]){
      returnCourse(b,sand,g,x,.799,y,[[-.141,.886],[-.118,1.193],[-.041,1.231],[.033,1.231],[.084,1.182],[.116,.912]])
    }
    returnCourse(b,sand,g,x*.847,.527,h.spring,[[-.236,.134],[-.147,.502],[-.088,.552],[-.051,.562],
      [-.011,.653],[.074,.655],[.124,.512],[.14,.313]])
    turnings(w.close.stone,0xcbbfa6,f,x,0,[[1.27,.322],[1.317,.33],[1.371,.332],[1.392,.29],[1.428,.282],
      [1.476,.296],[1.515,.292],[1.547,.252],[1.638,.239],[2.67,.237],[3.64,.225],[4.836,.202],[4.882,.223]],20)
    capital(w.close.stone,chalk,f,x,5.336,0,.238)
    returnCourse(b,sand,g,x,.864,5.338,[[0,.079],[0,1.163],[.128,1.163],[.146,1.238],
      [.229,1.238],[.258,1.147],[.503,1.147],[.573,1.271],[.622,1.327],[.709,1.327],[.738,.079]])
    for(const t of [.511,.661,.749])b.box(sand,g,x,5.311+t,.708,.849,.049,1.226)
  }
  raised(b,sand,g,0,5.212,.071,.192,.421,.56,.035)
  raised(b,ash,g,0,5.656,.011,3.37,.574,.71,.019)
  const top=7.189
  b.tri(ash,g.pos(-2.039,6.021,.712),g.pos(0,top,.712),g.pos(2.039,6.021,.712))
  b.box(sand,g,0,6.024,.374,4.186,.099,.81)
  for(const s of sides){
    const end=2.178*s
    const line=(u:number,y:number,v:number)=>g.pos(u,y,v)
    const p=line(0,top-.113,.677),q=line(end,5.944,.677),r=line(end,5.944,1.299),v=line(0,top-.113,1.299)
    b.quad(sand,p,q,r,v)
    b.quad(sand,v,r,line(end,6.098,1.327),line(0,top+.036,1.327))
    b.quad(ash,line(0,top+.036,1.327),line(end,6.098,1.327),line(end,6.116,-.053),line(0,top+.062,-.053))
    for(const dy of [-.099,.044])rod(w.close.stone,chalk,line(0,top+dy,1.337),line(end,6.037+dy,1.337),.029,6)
    b.quad(ash,q,r,line(end,6.098,1.327),line(end,6.098,.666))
  }
  garland(w.close.stone,g,5.713,.849)
  escutcheon(w.close.stone,w.filigree,g,5.882,1.084)
}
