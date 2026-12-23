import type {Group} from 'three'
import type {Range} from '../christianshavn/site'
import {along,type Frame,type P} from '../geometry'
import {sides,wall,shifted} from '../mason'
import {rod} from '../moulding'
import {type Hole,recess} from '../palace/masonry'
import {panel} from '../nikolaj/masonry'
import {Works} from '../rasphus/building'
import {pitch} from '../rasphus/tile'
import {beam,ring} from '../timbers'
import {dress} from '../models'
import {plank} from '../holmen/yard/exterior'
import {winch} from '../nyhavn/storehouse'

export const soot=0x43332a,oak=0x684329,iron=0x372f29,spar=0x876444,hemp=0x997347
export const chalk=0xdccdb0,putty=0xc3b297

export function finish(parent:Group,w:Works,name:string,p:P){
  w.main.finish(parent,name,p,699)
  w.joinery.finish(parent,name+' · tømmer',p,237)
  w.trim.finish(parent,name+' · beslag',p,138)
}

export function sidesOf(r:Range){
  return r.p.map((p,i)=>({f:along(p,r.p[(i+1)%4]),width:i%2?r.depth:r.w,end:Boolean(i%2)}))
}

export function roof(w:Works,r:Range,eave:number,rise:number,tile:number,hip=0){
  const c=.221,d=hip?.221:.066
  pitch(w,shifted(r.face,0,c),{x:-d,length:r.w+d*2,depth:r.depth+2*c,
    eave:eave-.157,rise:rise+.157,hip,tile})
}

// Sloping returns rest on the tiles of the roof beneath. The upper
// storeys of the large dormers were loading galleries in their own right.
export function hood(w:Works,g:Frame,span:number,foot:number,head:number,peak:number,
  reach:number,tone:number,tile:number){
  const p=g.pos,b=w.main.roof,half=span*.5
  const bottom=Math.min(reach-1.11,reach*(head-foot)/(peak-foot))
  panel(w.main.get('render'),tone,g,[[0,head],[half,peak],[span,head]])
  for(const s of sides){
    const u=s<0?0:span
    const a=p(u,head,.221),k=p(half,peak,.221),m=p(half,peak,-reach),z=p(u,head,-bottom)
    w.main.get('render').tri(tone,p(u,foot+.006,0),p(u,head,0),z,[0,20],[0,21],[-bottom*.3,21])
    b.tri(tile,a,k,m,[0,0],[0,span*.331],[reach*.502,span*.331])
    b.tri(tile,a,m,z,[0,0],[reach*.502,span*.331],[bottom*.502,0])
    beam(w.main.wood,0x80634e,p(u,head-.054,.151),p(half,peak-.054,.151),.174,.134)
    rod(w.main.stone,tile,a,k,.089,6)
    w.main.stone.box(tone,g,u,(foot+head)*.5,-.106,.151,head-foot,.261)
  }
  rod(w.main.stone,tile,p(half,peak,-reach),p(half,peak,.232),.091,8)
}

export function block(w:Works,f:Frame,x:number,head:number,drop:number,n=1.475){
  winch({body:w.main,trim:w.trim},f,x,head,n)
  const p=f.pos,y=head-.256
  for(const s of sides){
    rod(w.joinery.wood,hemp,p(x,y,n+s*.143),p(x,drop+.143,n+s*.079),.023)
    rod(w.trim.wood,hemp,p(x,drop+.101,n+s*.113),p(x,drop-.128,n),.027)
  }
  rod(w.joinery.wood,oak,p(x-.097,drop+.081,n),p(x+.097,drop+.081,n),.145,10)
  ring(w.trim.iron,iron,f,x,drop-.213,n,.117,.026)
}

function leaf(w:Works,g:Frame,o:Hole,s:number,tilt:number,tone:number){
  const {x,y,h,w:span}=o
  const width=span*.504
  const pivot=x+s*width
  const f=along(g.point(pivot,.103),g.point(pivot+s*Math.cos(tilt),.103+Math.sin(tilt)))
  const n=s*.083
  w.main.wood.box(tone,f,width*.5,y+h*.5,0,width,h-.021,.082)
  const count=Math.ceil(width/.172)
  for(let i=0;i<count;i++){
    const u=(i+.5)*width/count
    w.joinery.wood.box(tone,f,u,y+h*.5,n*.568,width/count-.007,h-.028,.035)
  }
  for(const v of [y+.22,y+h-.207]){
    w.joinery.wood.box(tone,f,width*.51,v,n,width*.94,.151,.078)
    w.trim.iron.box(iron,f,width*.36,v,n*1.63,width*.81,.046,.026)
    w.trim.iron.box(iron,g,pivot,v,.117,.079,.164,.099)
  }
  beam(w.joinery.wood,tone,f.pos(.079,y+.281,n),f.pos(width-.071,y+h-.278,n),.066,.093)
}

export function hatch(w:Works,g:Frame,o:Hole,tone:number,open:number){
  const {x,y,h,w:span}=o
  const p=g.pos
  recess(w.main.stone,g,o,0x766047,.272)
  w.main.wood.box(0x58402f,g,x,y-.036,.018,span+.276,.111,.451)
  if(!open){
    plank({body:w.main,trim:w.trim},g,{...o,tone},-.122)
    return
  }
  // An open hatch has real depth. Past the reveal the dark joists,
  // floor and neighbouring goods are visible at different angles.
  const extent=Math.max(1.7,span*1.39)
  for(const s of sides){
    leaf(w,g,o,s,s<0?.069:open,tone)
    const u=x+s*extent*.55
    w.main.wood.quad(0x382a22,p(u,y,-.269),p(u,y+h,-.269),p(u,y+h,-2.631),p(u,y,-2.631))
  }
  for(const v of [y,y+h])w.main.wood.box(0x544539,g,x,v-.023,-1.408,extent*1.102,.089,2.411)
  wall(w.main.wood,0x211910,g,x-extent*.55,x+extent*.55,y,y+h,-2.54)
  w.joinery.wood.box(soot,g,x,y+h-.103,-.684,extent,.212,.232)
  if(span>1.16){
    const put=dress(g)
    put('cask',x+.27,y+.024,-.91,-.312,.907,0,0,0x927157)
    put('sack',x-.341,y+.026,-1.395,.233,.939,0,0,0x98876e)
  }
}
