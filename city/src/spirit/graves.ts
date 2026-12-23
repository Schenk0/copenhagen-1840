import type {Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {dormer} from '../pitched'
import {mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,gable} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {red} from './lights'
import {at,axis,eave,side,southWall,tau} from './site'
import {headstones,ledgers,sumps} from './yardPlan'

const edge=0x5d584d,rough=0x857867,stone=0xb6ab91,grey=0x9d9587,warm=0xaea393

function ledgersInGrass(w:Chapel){
  for(const [i,[x,n,width,length,lines,form]] of ledgers.entries()){
    const color=[stone,grey,warm,0x928879,0xbaab96][i]
    const b=w.body.stone
    b.box(edge,axis,x,.049,n,length-.095,.114,width-.071)
    b.box(rough,axis,x,.106,n,length,.071,width)
    b.box(color,axis,x,.144,n,length-.063,.048,width-.079)
    const p=(u:number,y:number,d=0)=>at(x-y,.168+d,n-u)
    const f:Frame={...side(x,n,0,-1),pos:p}
    for(const s of sides){
      const a=s*(width*.5-.081),l=length*.5-.081
      rod(w.trim.stone,edge,p(a,l),p(a,-l),.012,5)
      rod(w.trim.stone,edge,p(-a,l*s),p(a,l*s),.012,5)
      for(const q of sides){
        const u=(width*.5-.183)*s,y=(length*.5-.177)*q
        for(let i=0;i<8;i++){
          const a=tau*i/8
          w.fine.stone.tri(edge,p(u,y,.005),p(u+.058*Math.sin(a+.39),y+.052*Math.cos(a+.39),.006),p(u+.084*Math.sin(a),y+.084*Math.cos(a),.007))
        }
      }
    }
    if(form==='oval'){
      outline(w.trim.stone,edge,f,0,0,.001,width*.351,length*.373,.013,24)
      outline(w.trim.stone,cream,f,0,0,.002,width*.365,length*.388,.014,24)
    }
    if(form==='gable'){
      for(const s of sides)rod(w.trim.stone,edge,p(0,.801),p(s*.364,.641),.02,6)
    }
    for(const [j,t] of lines.entries())lettering(w.fine.stone,0x786a52,f,0,((lines.length-1)*.5-j)*.16-.024,.006,t,.069,width-.266)
  }
}

function memorial(w:Chapel,[x,n,width,height,name,year]:typeof headstones[number]){
  const {body,trim,fine}=w
  const f=side(x,n,0,-1)
  const c=[0xb8a787,0xb4a68f,0x8c8674,0xa0a093,0x97907e][year%5]
  const wide=width+.171
  const bottom=.249,high=height+bottom
  body.stone.box(rough,f,0,.058,.601,wide,.097,1.834)
  body.stone.box(c,f,0,.139,.014,wide,.224,.426)
  trim.stone.box(stone,f,0,.222,.014,wide+.017,.07,.451)
  for(const s of sides)trim.stone.box(warm,f,s*(wide*.5-.062),.119,.862,.124,.084,1.266)
  trim.stone.box(warm,f,0,.12,1.441,wide,.087,.113)
  if(year===1839){
    for(let i=0;i<20;i++){
      const p=(j:number,z:number)=>f.pos(width*.5*Math.sin(j*tau/20),bottom+height*.5*(1+Math.cos(j*tau/20)),z)
      for(const s of sides)body.stone.tri(c,f.pos(0,bottom+height*.5,s*.097),p(i,.097*s),p(i+1,.097*s))
      trim.stone.quad(c,p(i,-.097),p(i,.097),p(i+1,.097),p(i+1,-.097))
    }
    outline(trim.stone,stone,f,0,bottom+height*.5,.098,width*.448,height*.45,.014,18)
  }else{
    body.stone.box(c,f,0,bottom+.5*height,0,width,height,.194)
    raised(trim.stone,c,f,0,bottom+.5*height,.089,width-.065,height-.074,.025,.02)
    if(year===1801){
      gable(trim,f,0,high,.091,width*.51,.259,c,.308)
      trim.stone.box(cream,f,0,bottom+.039,.02,width+.035,.093,.239)
      for(let j=-5;j<=5;j++)sphere(fine.stone,grey,f,j*.097,bottom+.05,.121,.038,6)
    }
    if(year===1796){
      const arch=pointed(f,0,high,width*.5,width*.47)
      mould(trim.stone,c,arch,[[0,-.116],[0,.111],[-.016,.138],[-.041,.103]],14)
      for(const s of sides){
        const z=s*.102
        for(let j=0;j<14;j++)body.stone.tri(c,f.pos(0,high,z),arch(j/7-1,-.007,z),arch((j+1)/7-1,-.007,z))
        rod(fine.stone,stone,f.pos(s*.114,high+.023,.123),f.pos(-s*.089,high+.179,.123),.013,5)
      }
    }
  }
  const face=year===1839?.103:.121
  const h=bottom+height*.579
  lettering(fine.stone,edge,f,0,h,face,name,.05,width-.099)
  lettering(fine.stone,edge,f,0,h-.141,face,String(year),.06,width*.54)
  for(const s of sides)rod(trim.stone,rough,f.pos(-width*.254,h+s*.211,face),f.pos(width*.254,h+s*.211,face),.009)
}

// The church accounts mention soakaways for the flooded crypts,
// including one crowned with a carved vase in 1770.
function wells(w:Chapel){
  for(const [i,[x,n]] of sumps.entries()){
    const f=side(x,n,1,0),b=w.body.stone
    turnings(b,rough,f,0,0,[[.008,.579],[.136,.586],[.207,.48],[.504,.477],[.533,.538],[.662,.566],[.706,.481],[.706,0]],14)
    b.post(0x483e30,f.point(0,0),.705,.724,.421,.421,18)
    for(let j=-4;j<=4;j++){
      const u=j*.086,h=Math.sqrt(.163-u*u)
      rod(w.trim.iron,edge,f.pos(u,.738,-h),f.pos(u,.738,h),.023)
    }
    if(i===0){
      b.box(stone,f,0,.813,0,.899,.118,.911)
      turnings(w.trim.stone,0xbdab8d,f,0,0,[
        [.861,.207],[.922,.265],[.978,.252],[1.069,.134],[1.143,.106],[1.216,.164],[1.319,.311],
        [1.451,.335],[1.572,.242],[1.606,.257],[1.671,.311],[1.721,.276],[1.766,.132],[1.796,0],
      ],16)
      sphere(w.trim.stone,stone,f,0,1.838,0,.072,8,.112)
      for(const s of sides){
        outline(w.trim.stone,rough,f,s*.308,1.527,0,.107,.099,.027,10)
        rod(w.trim.stone,rough,f.pos(s*.411,1.544,0),f.pos(s*.331,1.341,0),.024)
      }
    }
  }
}

export function graves(w:Chapel){
  ledgersInGrass(w)
  for(const stone of headstones)memorial(w,stone)
  wells(w)
  // Two roof lights are visible above the Amagertorv wall in
  // C. W. Eckersberg's 1809 drawing.
  for(const x of [9.914,26.714])dormer(w.body,southWall,-x,eave+1.93,-1.784,1732,true,red)
}
