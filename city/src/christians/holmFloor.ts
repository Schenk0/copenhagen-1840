import {type Frame,random} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {aisles,bents,centre,depth,middle,stacks,store,type Stack,width} from './holmPlan'
import {axis,side} from './site'

const joist=0x856247,pine=0x87613e,oak=0x684a34,rope=0xb39663
const {street,yard,start,end}=store

function timbers({body,trim,fine}:Chapel){
  const at=axis.pos
  body.get('floorboards').quad(0xc8b297,at(street,3.719,start),at(street,3.719,end),at(yard,3.719,end),at(yard,3.719,start),width/2.5,depth/3.2)
  for(const x of aisles){
    body.wood.box(oak,axis,x,3.241,centre,.317,.352,width-.513)
    for(const n of bents){
      body.stone.box(0x887968,axis,x,.163,n,.403,.329,.413)
      body.stone.box(0xa89378,axis,x,.321,n,.458,.128,.449)
      body.wood.box(oak,axis,x,1.713,n,.293,2.822,.269)
      trim.wood.box(joist,axis,x,2.983,n,.335,.203,1.123)
      for(const s of sides){
        beam(trim.wood,oak,at(x,2.014,n+s*.079),at(x,3.11,n+s*1.178),.184,.203)
        beam(trim.wood,pine,at(x+s*.11,2.157,n),at(x+s*1.444,3.468,n),.158,.187)
        for(const y of [.404,1.151,2.161]){
          if(y!==1.151||n===bents[2]){
            trim.iron.box(iron,axis,x,y,n,.303,.047,.294)
            rod(fine.iron,iron,at(x+.146*s,y,n-.076),at(x+.167*s,y,n-.076),.014,6)
          }
        }
        rod(fine.wood,pine,at(x+s*.127,2.192,n-.186),at(x+s*.174,2.192,n-.186),.026,7)
      }
    }
  }
  for(const n of bents)body.wood.box(joist,axis,middle,3.569,n,depth-.388,.339,.251)
  for(let i=1;i<40;i++){
    const n=start+i*width/40
    if(bents.some(v=>Math.abs(n-v)<.217))continue
    trim.wood.box(i%3===0?0x856246:0x725335,axis,middle,3.581,n,depth-.64,.291,.151)
  }
  for(const s of sides){
    const x=s>0?street+.63:yard-.63
    body.wood.box(oak,axis,x,3.383,centre,.305,.261,width-.81)
    for(const n of bents)beam(trim.wood,pine,at(x-s*.089,2.329,n),at(x+s*1.012,3.467,n),.153,.179)
  }
}

function pavement({body,trim}:Chapel){
  const at=axis.pos
  for(const s of sides){
    const n=centre+1.516*s
    const to=s<0?start:end
    body.get('floorboards').quad(0xccb899,at(street+.18,.027,n),at(street+.18,.027,to),
      at(yard-.21,.027,to),at(yard-.21,.027,n),(to-n)/2.31,depth/2.24)
    body.wood.box(0x7e5437,axis,middle,-.037,n,.943*depth,.128,.107)
    for(let i=0;i<13;i++){
      const x=street+(i+.5)*depth/13
      trim.stone.box(i%3?0x988676:0x887569,axis,x,-.037,centre+s*.739,depth/13-.007,.158,.331)
    }
  }
  body.get('graniteSetts').quad(0xa38e79,at(street,.026,centre-1.534),at(street,.026,centre+1.534),
    at(yard,.026,centre+1.534),at(yard,.026,centre-1.534),1.51,6.661)
}

function coiled(w:Chapel,f:Frame,u:number,n:number,r:number,count:number){
  const {body,trim,fine}=w
  const p=f.point(u,n),height=.143*count
  const colour=count%2===0?rope:0x957648
  body.wood.post(0x876840,p,.028,height,r-.017,r-.017,17)
  for(let i=0;i<count*2;i++)ring(trim.wood,colour,f,u,.05+i*.071,n,r-.021,.042,Math.PI*.5,16)
  for(let i=1;i<6;i++)ring(trim.wood,colour,f,u,height,n,r-.064*i,.037,Math.PI*.5,16)
  for(const v of sides){
    rod(fine.wood,oak,f.pos(u,.081,n+r*v),f.pos(u,height+.039,n+r*v),.022)
    rod(fine.wood,oak,f.pos(u,height+.039,n+r*v),f.pos(u,height+.062,n+.027*v),.022)
  }
}

function mooring(w:Chapel,{x,n,w:span,d}:Stack){
  const cols=2,rows=d>3.199?3:2
  const radius=Math.min(span/cols,d/rows)*.472
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const dx=((i+.5)/cols-.5)*span,dn=((j+.5)/rows-.5)*d
    coiled(w,axis,x+dx,n+dn,radius,3+((i*3+j*5)%4))
  }
}

function crates(w:Chapel,{x,n,w:span,d,height}:Stack,rng:()=>number){
  const {body,trim}=w
  const count=Math.round(span/.944),rows=Math.round(d/.719)
  const l=span/count-.033,v=d/rows-.033,h=.439
  for(let i=0;i<count;i++)for(let j=0;j<rows;j++){
    const a=x+span*((i+.5)/count-.5),b=n+d*((j+.5)/rows-.5)
    const levels=Math.max(1,height-(rng()<.34?1:0)-(rng()<.147?2:0))
    const c=rng()<.586?0xa57b48:0x946c47
    for(let k=0;k<levels;k++){
      const y=.027+(k+.5)*h,u=a+(rng()-.5)*.033,t=b+(rng()-.5)*.029
      body.wood.box(c,axis,u,y,t,l-.017,h-.007,v-.017)
      for(const s of sides){
        if(i===(s<0?0:count-1))trim.wood.box(pine,axis,u+s*l*.5,y,t,.027,.067,v-.036)
        if(j!==(s<0?0:rows-1))continue
        for(const p of sides){
          trim.wood.box(pine,axis,u+p*l*.401,y,t+s*v*.5,.062,h-.003,.026)
          if(k===levels-1)trim.wood.box(c,axis,u+p*l*.401,y+h*.5,t,.062,.016,v+.011)
        }
        if(k===1&&i%2===0){
          const f=side(u,t+s*v*.511,s,0)
          lettering(w.fine.wood,0x522f1d,f,0,y-.069,.013,'J H',.128,.391)
        }
      }
    }
  }
}

// The piles are grouped into collision envelopes so a person can walk
// the four aisles without catching a foot on every individual cask.
function stores(w:Chapel){
  const put=dress(axis),rng=random(1838)
  for(const pile of stacks){
    const {x,n,w:span,d,height,type}=pile
    if(type==='rope'){mooring(w,pile);continue}
    if(type==='case'){crates(w,pile,rng);continue}
    const sack=type==='sack'
    const count=Math.max(1,Math.round(span/(sack?.513:.786))),rows=Math.max(1,Math.round(d/(sack?.461:.798)))
    const k=Math.min(1.34,span/count/(sack?.395:.783),d/rows/(sack?.382:.789))
    for(let j=0;j<rows;j++)for(let i=0;i<count;i++){
      const u=x+((i+.5)/count-.5)*span,v=n+((j+.5)/rows-.5)*d
      const scale=sack?k*(.854+.294*rng()):k
      if(sack&&rng()<.164)continue
      put(type,u,.025,v,rng()*Math.PI,scale)
      if(!sack&&height===2&&(i===1||rng()<.476))
        put(type,u+.023,.025+scale*.866,v-.023,rng()*Math.PI,scale*.957)
    }
  }
}

export function warehouseFloor(w:Chapel){
  timbers(w)
  pavement(w)
  stores(w)
}
