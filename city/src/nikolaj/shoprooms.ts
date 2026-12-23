import {type Frame,random} from '../geometry'
import {dress} from '../models'
import {legend} from '../mason'
import {raised,rod} from '../moulding'
import {reveal,showroom,sand,cream,iron,gilt,type Houses} from './housework'
import type {Elevation} from './corners'
import {sides} from './masonry'
import {outline,sphere,turnings} from '../trinity/carving'

const bark=0x5b3e2a,walnut=0x795133,indigo=0x324d6d,madder=0xb55237,flax=0xf0dfbb,ochre=0xc18a48
const signals=[indigo,madder,ochre,0x793f3c,0x527169,flax]

function swatch(w:Houses,g:Frame,x:number,top:number,n:number,width:number,length:number,field:number,id:number,air=true){
  w.cloth.patch(24,16,width,{field,trim:field===flax?madder:flax,braid:4},(u,v)=>{
    const curl=Math.sin(6*Math.PI*u+.612*Math.sin(v*3+id))+.284*Math.sin(13*Math.PI*u+v*.78)
    const drop=v*(length+.034*Math.sin(4.99*u+id)+.013*curl)
    const d=.022*curl*(.74+.34*v)+.023*v
    const a=width*(u-.5)*(.776+.236*v)+v*v*.034*Math.cos(id)
    return {p:g.pos(x+a,top-drop,n+d),grain:[u*width,v*length],slack:air?v*v*.46:0,hem:length-drop}
  })
}

// A cloth shop on the angle. A brass rod holds a bright swag inside
// each sash and rolls of cloth lie on the ledge, behind the glass.
function cloth(w:Houses,g:Frame,x:number,low:number,top:number,width:number,i:number){
  const put=dress(g),y=low+.126
  const side=i%2?1:-1
  const b=w.goods
  b.wood.box(walnut,g,x,y-.045,-.595,width,.083,.712)
  put('bolts',x+.253*side,y,-.572,.047*i,.893)
  put('rugs',x-.227*side,y,-.469,.127,.887)
  put('rugs',x-.225*side,y+.129,-.48,.087,.812,0,0,0xe8c8a9)
  const h=top-.331
  rod(w.metal,gilt,g.pos(x-width*.5,h,-.397),g.pos(x+width*.5,h,-.397),.014)
  const field=i%3===0?ochre:i%3===1?madder:0xcd6840
  w.cloth.patch(37,13,width,{field,trim:flax,braid:4},(u,v)=>{
    const s=Math.sin(u*Math.PI)
    const drop=.478*s+.272*v*(.542+s)+.024*Math.sin(11*u+v*1.54)
    return {p:g.pos(x+(u-.5)*width,h-drop,-.411+.04*Math.sin(v*11+.154*u)+s*.077),
      grain:[u*width,v*.372],slack:0,hem:(1-v)*.372}
  })
  for(let j=0;j<3;j++){
    const u=x+(j-1)*width*.304
    swatch(w,g,u,top-.128,-.703,width*.31,.967+.186*Math.cos(i+j),signals[(i*3+j)%6],i+j,false)
  }
}

function groceries(w:Houses,g:Frame,x:number,low:number,top:number,width:number,i:number){
  const put=dress(g)
  const b=w.goods.wood
  const y=low+.138
  b.box(walnut,g,x,y-.046,-.563,width,.092,.776)
  b.box(bark,g,x,top-.639,-.739,width,.067,.484)
  for(let j=0;j<3;j++){
    const u=x+(j-1)*width*.322
    const k=(i+j)%3
    put(k===0?'oranges':k===1?'candles':'biscuits',u,y,-.436,.169*j,.87+.092*k)
    put(j===1?'decanter':'ewer',u,top-.601,-.69,.351*j,1.139)
  }
  put('balance',x,y,-.702,-.086,.847)
}

export function display(w:Houses,e:Elevation,x:number,low:number,top:number,width:number,i:number){
  const g=e.g,b=w.goods.wood,h=top-low
  reveal(w,g,x,low,top,width,-.836)
  showroom(w,g,x,low,top,width,4,2,e.id===142?0xb5ab93:cream)
  b.box(0x392d22,g,x,low+h*.5,-.978,width+.13,h+.106,.097)
  for(const s of sides)b.box(0x664a37,g,x+width*.5*s,low+h*.5,-.746,.046,h,.508)
  b.box(bark,g,x,top-.039,-.529,width,.078,.796)
  if(e.id===142)cloth(w,g,x,low,top,width,i+e.i)
  else groceries(w,g,x,low,top,width,i)
}

function amphora(w:Houses,g:Frame,x:number,y:number,n:number){
  const m=w.metal
  const profile=[[0,.073],[.031,.057],[.062,.026],[.086,.034],[.166,.084],[.211,.069],[.25,.04],[.267,.046],[.282,.065]]
  const a=(i:number,s:number)=>g.pos(x+profile[i][1]*s,y+profile[i][0],n)
  for(let i=1;i<profile.length;i++)m.quad(0xd0a76e,a(i-1,-1),a(i,-1),a(i,1),a(i-1,1))
  for(const s of sides)outline(m,0xdebe80,g,x+s*.087,y+.211,n,.032,.048,.009,9)
}

// Holm shows the wine cellar well below the first row of large windows.
// Its pale shutters carry little vessels, visible even from across the street.
export function cellarWindow(w:Houses,e:Elevation,x:number,low:number,top:number,width:number,id:number){
  const {g,step}=e
  const b=w.goods.wood,h=top-low
  const shelf=low+h*.49
  reveal(w,g,x,low,top,width,-.817)
  showroom(w,g,x,low,top,width,3,4,0xcac0a6)
  b.box(0x392720,g,x,(top+low)*.5,-.823,width+.128,h+.075,.084)
  b.box(bark,g,x,shelf,-.497,width,.051,.588)
  const r=random(id+8945)
  for(let i=0;i<5;i++){
    const u=x+(i-2)*width*.163
    for(const y of [low+.049,shelf+.03]){
      const n=-.419+r()*.119
      const size=.27+r()*.109
      turnings(w.goods.iron,i%3?0x3e4631:0x422924,g,u,n,[
        [y,.056],[y+size*.589,.056],[y+size*.729,.023],[y+size,.018]
      ],7)
      w.metal.post(0xaa8c51,g.point(u,n),y+size-.037,y+size+.004,.021,.022,6)
    }
  }
  for(const sign of sides){
    const l=(step-width)*.469
    const u=x+sign*(width*.5+l*.5+.013)
    const c=id%2?0x718078:0x73847f
    raised(b,c,g,u,(low+top)*.5,.034,l,h,.072,.013)
    raised(b,0x879287,g,u,(low+top)*.5,.107,l-.053,h-.097,.023,.013)
    amphora(w,g,u,low+h*.418,.136)
    for(const v of [.116,.859]){
      w.goods.iron.box(iron,g,u-sign*.051,low+v*h,.141,l-.079,.027,.014)
      w.goods.iron.box(iron,g,u-sign*l*.451,low+v*h,.138,.025,.089,.033)
    }
  }
}

function joinery(w:Houses,g:Frame,x:number,low:number,top:number,width:number,c:number,n:number){
  const h=top-low
  const put=dress(g)
  const b=w.joinery.wood
  w.body.wood.box(0x301f16,g,x,low+h*.5,n-.082,width,h,.154)
  for(const s of sides){
    const u=x+s*width*.251
    raised(b,c,g,u,low+h*.5,n-.012,width*.493,h,.088,.017)
    for(const [d,ht] of [[.214,.272],[.678,.512]]){
      const size=width*.47-.114
      raised(b,0x53432e,g,u,low+h*d,n+.074,size,h*ht,.034,.016)
      raised(b,c,g,u,low+h*d,n+.106,size-.057,h*ht-.081,.057,.024)
      raised(b,c,g,u,low+h*d,n+.166,size-.128,h*ht-.161,.016,.009)
    }
    raised(b,bark,g,x+s*width*.506,low+h*.5,n+.041,.084,h,.141,.019)
  }
  put('knocker',x+width*.25,low+h*.61,n+.174,.013,.752)
  put('latch',x-.129,low+h*.417,n+.173)
}

export function streetDoor(w:Houses,e:Elevation,x:number,start:number,top:number,width:number){
  const {g,id}=e
  const s=w.joinery.stone
  const cellar=e.i===1&&id===121
  const gate=e.i===0&&id===139
  const shop=e.i===1&&id===142
  const pane=e.i===1&&id===139
  const colour=shop?0x886046:pane?0x40524a:cellar?0x413528:gate?0x525247:0x51584b
  const n=cellar?-.524:gate?-.245:-.157,bar=top-(cellar?.319:gate?.577:.439)
  reveal(w,g,x,Math.max(.017,start),top,width,n-.105)
  joinery(w,g,x,start,bar,width,colour,n)
  w.body.wood.box(bark,g,x,top-.197,n-.064,width,.531,.036)
  showroom(w,g,x,bar,top,width,1,gate?6:4,cream,n+.059)
  w.joinery.wood.box(colour,g,x,bar,n+.044,width+.027,.106,.166)
  for(const y of [top+.066,bar]){
    raised(w.joinery.wood,colour,g,x,y,.012,width+.436,.115,.115,.021)
  }
  for(const sgn of sides){
    const u=x+sgn*(width*.5+.094)
    raised(s,sand,g,u,(top+start)*.5,.005,.176,top-start+.211,.157,.028)
    raised(s,0xb5a180,g,u,start+.164,.022,.253,.367,.151,.021)
  }
  const count=gate?0:cellar?0:e.i===1?3:start>.21?2:1
  for(let i=0;i<count;i++){
    const rise=start/count,step=e.i===1?.214:.192
    const u=step*(i+.5)
    w.joinery.stone.box(i===2?0x89806e:0xa0886c,g,x,(count-i-.5)*rise,step*(i+1)*.5,width+.292+.049*i,rise,.245+i*step)
    w.joinery.stone.box(0xab9981,g,x,(count-i)*rise-.024,u+.108,width+.357+.048*i,.051,.109)
  }
  if(shop){
    legend(w.goods,g,x,top+.338,.092,1.543,.361,['C. Zimsen'])
    for(const sign of sides){
      const u=x+sign*(width*.5+.446)
      const h=top-.031
      w.joinery.wood.box(0x755541,g,u,start+(h-start)*.5,.026,.467,h-start,.116)
      for(const d of [0,.284,.571]){
        w.joinery.wood.box(walnut,g,u,h-d,.215,.515,.053,.361)
        rod(w.goods.iron,iron,g.pos(u-.264,h-d+.033,.369),g.pos(u+.264,h-d+.033,.369),.016)
        swatch(w,g,u,h-d+.041,.368,.456,d>.55?1.31:.242,
          d>.55?sign<0?indigo:0x85694a:d>0?sign<0?flax:0xcead87:madder,sign+d*7)
      }
    }
  }
  if(pane)legend(w.goods,g,x,top+.342,.078,1.828,.377,['N. N. Borup'])
  if(cellar){
    legend(w.goods,g,x,top+.319,.128,1.636,.331,['Viinhandel'])
    for(const s of sides){
      const u=x+s*(width*.5+.191)
      const a=g.pos(u,.734,.064),b=g.pos(u,.842,.61)
      rod(w.joinery.iron,iron,a,b,.023)
      rod(w.joinery.iron,iron,b,g.pos(u,.015,.61),.022)
      sphere(w.metal,gilt,g,u,.852,.61,.039)
    }
  }
}
