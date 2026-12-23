import {along,dist,random,type Frame,type P} from '../geometry'
import {course,raised,rod} from '../moulding'
import {shifted,sides} from '../mason'
import {head,line,panel,screen,surround,type Opening} from '../nikolaj/masonry'
import {arm,axis,base,eaves,floor,gate,half,pt,sacristyPlan,square,wall,west} from './site'
import {fronts} from './perimeter'
import {ash,blue,brick,chalk,copper,granite,returnCourse,sand,type Frelsers} from './fabric'
import {leaf,portal} from './portal'

const cap=15.415
const footing:P[]=[
  [-.082,-.036],[-.046,.604],[.096,.604],[.116,.58],[.18,.58],[.213,.52],
  [.242,.529],[.276,.578],[.35,.581],[.407,.509],[.471,.45],[.539,.42],
]
const headstock:P[]=[
  [-.663,.421],[-.647,.473],[-.617,.498],[-.545,.488],[-.522,.456],
  [-.326,.46],[-.293,.49],[-.268,.521],[-.218,.528],[-.142,.615],[-.13,.669],
  [-.036,.671],[-.021,.705],[.032,.71],[.038,.39],
]
const architrave:P[]=[
  [0,-.013],[0,.076],[.369,.076],[.39,.139],[.738,.139],[.794,.214],
  [.803,.258],[.878,.263],[.908,.301],[.981,.304],[1.023,.093],[1.026,-.01]
]
const crown:P[]=[
  [-1.104,-.018],[-1.077,.161],[-1.028,.187],[-.988,.182],[-.959,.251],
  [-.818,.251],[-.754,.342],[-.706,.399],[-.695,.457],[-.66,.47],
  [-.624,.475],[-.601,.693],[-.57,.707],[-.346,.707],[-.335,.762],
  [-.249,.761],[-.232,.814],[-.164,.824],[-.077,.882],[-.07,.965],[0,.968],[.035,-.02]
]
function plinth(w:Frelsers,g:Frame,l:number,r:number){
  const rr=random(1782+Math.round(g.x*9+g.z))
  const b=w.body.stone
  const lines=[-.08,.756,1.56,base-.027]
  b.box(0x5d564f,g,(l+r)*.5,base*.49,.042,r-l,base+.029,.13)
  for(let j=1;j<lines.length;j++){
    const s=lines[j-1],t=lines[j]
    const count=Math.floor((r-l)/1.603)+1
    let x=l
    for(let i=1;i<=count;i++){
      const end=i===count?r:l+(i+.473*(rr()-.5))*(r-l)/count
      const color=[0x8c8275,0xa19080,0x857a71,0x8d8074,0x91786c][Math.floor(rr()*5)]
      raised(w.dress.stone,color,g,(x+end)*.5,(s+t)*.5,.087,end-x-.006,t-s-.014,.071+.026*rr(),.018)
      x=end
    }
  }
  course(b,granite,g,l,r,base,[[-.108,.112],[-.065,.205],[0,.197],[.061,-.027]])
}

function pilaster(w:Frelsers,g:Frame,x:number){
  const b=w.body.stone
  const width=1.896
  for(const [a,d] of [[-.065,.754],[.755,1.55],[1.555,base]]){
    raised(b,granite,g,x,(a+d)*.5,-.047,2.117,d-a,.691,.027)
  }
  w.body.get('red').box(brick,g,x,(base+eaves-.367)*.5,.198,width,eaves-base-.28,.444)
  returnCourse(b,sand,g,x,width+.223,base,footing)
  returnCourse(b,sand,g,x,width+.24,cap,headstock)
  const f=shifted(g,x,.401)
  returnCourse(b,sand,f,0,width+.197,cap,architrave,-.407)
  returnCourse(b,sand,f,0,width+.326,eaves,crown,-.409)
}

function lattice(w:Frelsers,g:Frame,h:Opening,n:number,divisions:number){
  const b=w.dress.iron
  const {x,y,r,spring}=h
  const iron=0x5b5750
  const rows=Math.floor((spring-y)/.574)
  surround(b,iron,g,h,n,[[0,-.054],[0,.028],[-.044,.029],[-.044,-.054]])
  for(let j=1;j<divisions;j++){
    const u=x-r+2*r*j/divisions
    b.box(iron,g,u,(y+spring)*.5,n,j===divisions*.5?.056:.033,spring-y,.054)
  }
  for(let j=0;j<=rows;j++){
    b.box(iron,g,x,y+(spring-y)*j/rows,n+.009,2*r,j===rows?.061:.029,.049)
    if(j===rows)continue
    for(const k of [.333,.667]){
      w.close.iron.box(0x635f56,g,x,y+(spring-y)*(j+k)/rows,n-.007,2*r,.012,.017)
    }
  }
  for(let j=0;j<divisions;j++){
    w.close.iron.box(0x655f59,g,x-r+2*r*(j+.5)/divisions,(y+spring)*.5,n-.004,.013,spring-y,.02)
  }
  // Saltires in the arch spring directly from the straight muntins.
  for(const s of sides)for(let j=1;j<=divisions;j++){
    const v=(2*j/divisions-1)*r
    const t=.5*(v+Math.sqrt(2*r*r-v*v))
    rod(b,iron,g.pos(x+s*v,spring,n),g.pos(x+s*(v-t),spring+t,n),.021,5)
  }
}

export function light(w:Frelsers,g:Frame,h:Opening,divisions=5,n=-.45){
  const p=line(h)
  const clear=w.body.get('crownGlass')
  panel(w.windows,0xffffff,g,p,n-.036)
  panel(clear,0xb6b8ad,g,p,n-.014)
  lattice(w,g,h,n,divisions)
  const {x,y,r}=h
  head(w.dress.stone,0x985e46,g,h,.01,.314,-.016,.031,Math.ceil(r*16)*2+1)
  raised(w.dress.stone,sand,g,x,y-.059,-.042,2*r+.21,.131,.246,.018)
  w.body.stone.box(ash,g,x,y-.074,n*.5,2*r+.081,.18,-n+.065)
}

function mouldings(w:Frelsers,g:Frame,r:number){
  const b=w.body.stone
  course(b,sand,g,-r-.209,r+.209,cap,architrave)
  course(b,sand,g,-r-.934,r+.934,eaves,crown)
  b.box(ash,g,0,eaves+.047,.653,2*r+1.98,.081,1.437)
}

// Three arched windows on each transept. A narrower pair flank the
// tower entrance. The east light above Tessin's altar was still tall.
function facade(w:Frelsers,{g,radius:r,piers,type,index}:typeof fronts[number]){
  const main=type==='arm',west=index===2
  const hasDoor=main && index!==0
  const openings:Opening[]=[]
  if(main && index!==0){
    for(const s of sides){
      openings.push({x:s*(west?5.585:5.472),r:west?.774:.831,y:3.916,spring:west?12.327:12.27})
    }
  }
  const narrow=type==='side' && !west
  const center=main?0:type==='side'?(piers[1]+piers[0])*.5:-Math.sign(piers[0])*.244
  const radius=narrow?1.147:1.248
  const bottom=main && west?7.51:main && index===0?8.568:hasDoor?5.337:3.916
  openings.push({x:center,r:radius,y:bottom,spring:13.104-radius})
  const door={x:0,r:west?gate:1.196,y:floor-.003,spring:west?3.77:3.714}
  screen(w,g,-r,r,-.12,eaves,wall,hasDoor?[...openings,door]:openings,brick,chalk)
  for(const h of openings){
    light(w,g,h,h.r<1?4:6)
    if(h.y<4){
      const grating=w.dress.iron
      raised(w.dress.stone,0x3e3731,g,h.x,.484,.154,.714,.578,.066,.024)
      for(let j=-2;j<=2;j++)grating.box(blue,g,h.x+j*.11,.491,.23,.023,.541,.026)
      grating.box(blue,g,h.x,.487,.23,.645,.021,.027)
    }
  }
  if(hasDoor){
    plinth(w,g,-r,-door.r)
    plinth(w,g,door.r,r)
    if(west)portal(w,g,door)
    else leaf(w,g,door)
  }else plinth(w,g,-r,r)
  mouldings(w,g,r)
  for(const x of piers)pilaster(w,g,x)
}

function vestry(w:Frelsers){
  const edge=7.148
  const p=sacristyPlan.map(a=>pt(...a))
  for(let i=0;i<p.length-1;i++){
    const g=along(p[i],p[i+1]),r=.5*dist(p[i],p[i+1])
    const f=shifted(g,r,0)
    const door={x:1.221,r:.891,y:floor,spring:2.965}
    const opening={x:0,r:.777,y:2.518,spring:4.942}
    const hole=i===4?door:i===0?opening:null
    screen(w,f,-r,r,-.044,edge,.862,hole?[hole]:[],brick,chalk)
    if(hole===door)leaf(w,f,door)
    if(hole===opening)light(w,f,hole,4,-.317)
    const b=w.body.stone
    if(i===4){
      for(const s of sides)b.box(granite,f,(s*(r+door.r)+door.x)*.5,.289,0,r-s*door.x-door.r,.61,.143)
    }else b.box(granite,f,0,.303,0,2*r,.647,.164)
    for(const s of sides)if(r>1.3){
      const x=s*(r-.312)
      w.body.get('red').box(brick,f,x,3.476,.023,.511,6.247,.239)
      for(const y of [.647,5.92])b.box(sand,f,x,y,.054,.619,.209,.267)
    }
    course(b,sand,f,-r-.09,r+.09,6.096,[[-.069,0],[-.032,.107],[.104,.117],[.119,.182],[.211,.191],[.261,-.041]])
    course(b,sand,f,-r-.127,r+.127,edge,[[-.449,0],[-.343,.138],[-.211,.23],[-.191,.32],[-.107,.339],[.016,.452],[.074,-.07]])
    w.roof.get('sheet').tri(copper,f.pos(-r-.19,edge,.409),f.pos(r+.19,edge,.409),axis.pos(arm,8.118,0),
      [0,0],[r*2,0],[r,4])
  }
}

export function church(w:Frelsers){
  for(const f of fronts)facade(w,f)
  vestry(w)
  // The vault springing and floors close off the roof void and crypt.
  const b=w.body.stone
  for(const [x,length,width] of [[0,square*2-.38,square*2-.38],
    [(arm-west)*.5,arm+west-.38,2*half-.38],[0,2*half-.38,2*arm-.38]]){
    b.box(granite,axis,x,floor-.133,0,length,.25,width)
    b.box(chalk,axis,x,16.843,0,length,.147,width)
  }
  for(const dx of sides)for(const dn of sides){
    b.box(chalk,axis,dx*7.419,8.691,dn*7.419,3.519,16.177,3.541)
  }
  // Organ gallery above the vestibule and the screen to the nave.
  b.box(ash,axis,-20.47,6.127,0,9.689,.379,14.971)
  b.box(ash,axis,-15.771,8.375,0,.512,16.603,14.969)
}
