import {type Frame} from '../geometry'
import {course,rod} from '../moulding'
import {sides} from '../mason'
import {line,panel,screen,surround} from '../nikolaj/masonry'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {cypher} from './ornament'
import {core,drumSide,gallery,stoneTop} from './site'
import {rail} from './helix'
import {ledge,octagon,watchFloor as raisedFloor} from './landings'
import {gold,ochre,spire,type Frelsers} from './fabric'
import {guard} from './spiral'

const copper=0x30443d
const edge=octagon*Math.tan(Math.PI/8)

function base(w:Frelsers){
  const sheet=w.steeple.get('sheet')
  const s=core+.753
  for(const i of [0,2,4,6]){
    const f=drumSide(i,s),g=drumSide(i,octagon)
    const p=f.pos(-s,stoneTop,0),q=f.pos(s,stoneTop,0)
    const tip=g.pos(edge,stoneTop+.382,0),heel=g.pos(-edge,stoneTop+.382,0)
    sheet.tri(copper,p,heel,tip,[0,0],[s-edge,1.56],[s+edge,1.56])
    sheet.tri(copper,p,tip,q,[0,0],[s+edge,1.56],[s*2,0])
    sheet.tri(spire,q,tip,drumSide(i-1,octagon).pos(-edge,stoneTop+.382,0),[0,0],[.5,2.51],[2.5,2.51])
  }
}

function bay(w:Frelsers,f:Frame,index:number){
  const r=edge
  const balcony={x:0,r:.578,y:raisedFloor+.173,spring:49.536}
  const eye={x:0,r:.523,y:50.631,spring:51.317,round:true}
  const small={x:0,r:.32,y:stoneTop+.58,spring:stoneTop+.986,round:true}
  const b=w.steeple.iron,metal=w.bright
  const holes=[balcony,eye,small]
  screen(w,f,-r,r,stoneTop+.035,gallery,.31,holes,spire,0x684b3b,'wood')
  for(const h of holes){
    const p=line(h)
    panel(w.windows,0xffffff,f,p,-.074)
    if(h!==balcony){
      panel(w.steeple.get('crownGlass'),0xb7c9bd,f,p,-.134)
      b.box(copper,f,0,h.spring,-.127,.028,2*h.r,.041)
      b.box(copper,f,0,h.spring,-.121,2*h.r,.036,.034)
    }
    surround(metal,gold,f,h,0,[[.001,-.118],[.002,.073],[.031,.109],[.053,.091],[.088,.109],[.138,.099],[.155,.076],[.155,-.016]])
  }
  for(const s of sides){
    const u=s*(r-.261)
    b.box(copper,f,u,.5*(raisedFloor+gallery),.053,.397,gallery-raisedFloor,.16)
    b.box(copper,f,u,stoneTop+1.054,.058,.451,1.39,.151)
    const left=s>0?.644:-r,right=s>0?r:-.644
    course(metal,gold,f,left,right,raisedFloor,[[.046,.026],[.073,.159],[.16,.138],[.192,.183],[.233,.166],[.249,.108],[.277,.102],[.314,.043]])
    for(const z of [.224,.131,.054]){
      const v=52.36+z
      metal.box(gold,f,u,v,.114,.454+z*.74,.1,.203+z*.67)
    }
    for(const k of [-1,0,1])sphere(w.filigree,gold,f,u+.143*k,52.391,.225,.098,7,.131)
    const shape:[[number,number],...[number,number][]]=[[.023,.382],[.1,.307],[.134,.337],[.115,.406],[.051,.419],[.016,.356],[.093,.272],[.176,.241],[.284,.322],[.31,.282],[.267,.235]]
    tongue(w.filigree,gold,f,0,raisedFloor+.93,.104,shape.map(([u,v])=>[s*u,v]),.018)
  }
  for(let i=-3;i<=3;i++)rod(metal,gold,f.pos(i*.153,raisedFloor+.146,.084),f.pos(i*.153,raisedFloor+1.123,.084),.021,5)
  rod(metal,gold,f.pos(-.59,raisedFloor+1.117,.084),f.pos(.59,raisedFloor+1.117,.084),.032)
  rod(metal,gold,f.pos(0,raisedFloor+1.092,.084),f.pos(0,raisedFloor+1.505,.084),.024)
  rod(metal,gold,f.pos(-.082,raisedFloor+1.419,.084),f.pos(.082,raisedFloor+1.419,.084),.021)
  for(const h of [raisedFloor,gallery-2.346]){
    course(b,copper,f,-r-.061,r+.061,h,[[-.156,0],[-.103,.104],[-.036,.203],[.054,.232],[.083,-.031]])
  }
  course(b,copper,f,-r-.13,r+.13,gallery,[
    [-1.262,0],[-1.209,.109],[-1.112,.13],[-1.026,.167],[-.894,.165],[-.853,.127],
    [-.61,.156],[-.537,.193],[-.462,.298],[-.392,.334],[-.273,.329],
    [-.262,.431],[-.163,.459],[-.128,.544],[-.031,.557],[0,-.021]
  ])
  if(index===4){
    const y=gallery-1.446
    sphere(b,copper,f,0,y,.263,.803,16,.942)
    outline(metal,gold,f,0,y,1.018,.501,.629,.048,26)
    cypher(w.filigree,f,0,y+.031,1.104,1.453,true)
  }
}

function walk(w:Frelsers,g:Frame){
  const b=w.steeple.get('sheet'),gilt=w.bright
  const r=rail*Math.tan(Math.PI/8)
  const p=(u:number,h:number,n:number)=>g.pos(u,gallery+h,n)
  // Leave the central floor open for the final return of the stairs.
  const a=-rail+ledge
  b.quad(0x675647,p(-(rail+a)*Math.tan(Math.PI/8),0,a),p(-r-.099,0,.231),
    p(r+.099,0,.231),p((rail+a)*Math.tan(Math.PI/8),0,a),r*2,-a)
  guard(w,p,-r,r,22,true)
  const high=w.filigree
  for(let v=-1;v<=1;v++){
    const u=v*r*.662
    const cap=v===0?1.474:1.292
    turnings(high,gold,g,u,0,[
      [gallery+1.092,.034],[gallery+1.159,.062],[gallery+1.197,.042],
      [gallery+cap-.07,.043],[gallery+cap,.01]
    ],10)
    for(const s of sides){
      const shape=[[.011,cap-.092],[.133,cap-.19],[.179,cap-.171],[.211,cap-.117],[.154,cap-.099],[.098,cap-.214],[.268,1.154],[.467,1.201],[.492,1.134],[.431,1.11]]
      tongue(high,ochre,g,u,gallery,0,shape.map(([x,h])=>[s*x,h]),.017)
    }
  }
  for(const s of sides){
    for(let k=0;k<2;k++){
      const n=k?.669:.418
      const x=s*(n-.15)
      outline(high,gold,g,x,gallery+.703,0,.172,.303,.019,13)
    }
  }
}

export function drum(w:Frelsers){
  base(w)
  for(let i=0;i<8;i++){
    bay(w,drumSide(i,octagon),i)
    walk(w,drumSide(i,rail))
  }
}
