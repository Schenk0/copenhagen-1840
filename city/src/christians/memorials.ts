import {random,type Frame} from '../geometry'
import {type Chapel,cream,grey,iron,ivory} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {mould,pointed,sphere,turnings} from '../trinity/carving'
import {base,granite,lead,sandstone} from './lights'
import {side,tau} from './site'
import {cemeteryStones,graves} from './yardPlan'

const dun=0xb9a890,red=0xaa7560,tarnish=0x5c5142

function memorial(w:Chapel,f:Frame){
  const {body,trim,fine}=w
  const buff=0xbeae92
  for(const s of sides){
    body.stone.box(granite,f,s*3.093,.072,0,.126,.118,2.978)
    body.stone.box(granite,f,0,.073,s*1.426,6.18,.114,.117)
  }
  body.stone.box(granite,f,0,.142,0,1.161,.261,1.153)
  body.stone.box(dun,f,0,.33,0,.987,.287,.688)
  trim.stone.box(buff,f,0,.467,0,1.089,.091,.734)
  body.stone.box(buff,f,0,.983,0,.798,1.034,.419)
  for(const s of sides){
    trim.stone.box(buff,f,0,.552,s*.237,.826,.091,.086)
    trim.stone.box(sandstone,f,0,1.406,s*.189,.886,.083,.167)
    raised(trim.stone,0xcbbb9e,f,0,.968,s*.202,.693,.711,.024*s,.021)
    for(const k of sides)trim.stone.box(sandstone,f,k*.374,.982,s*.209,.049,.838,.078)
  }
  trim.stone.box(base,f,0,1.502,0,.932,.114,.568)
  trim.stone.box(buff,f,0,1.569,0,1.019,.068,.607)
  turnings(trim.stone,buff,f,0,0,[
    [1.587,.193],[1.637,.178],[1.671,.149],[1.752,.134],[1.772,.163],
    [1.81,.173],[1.849,.112],[1.911,.214],[1.967,.248],[2.033,.257],
    [2.116,.215],[2.144,.184],[2.167,.229],[2.201,.237],[2.218,.142],
    [2.259,.078],[2.263,0],
  ],14)
  sphere(trim.stone,buff,f,0,2.288,0,.054,10,.065)
  for(const s of sides){
    const c=f.pos(s*.322,2.117,0)
    rod(fine.stone,buff,f.pos(s*.186,2.031,0),c,.032,5)
    rod(fine.stone,buff,f.pos(s*.188,2.166,0),c,.032,5)
  }
  // The two subsequent family inscriptions postdate the walk.
  const names=['J. C. T.','BEHNCKE','AMTSBECKERMEISTER','1826','JOHANNE CHRISTIANE','1811','MARIA M. THONBOE','1829']
  names.forEach((line,i)=>lettering(fine.stone,tarnish,f,0,1.214-i*.073,.226,line,i===1?.06:.041,.569))
}

function massmann(w:Chapel,f:Frame){
  const {body,trim,fine}=w
  for(let i=0;i<3;i++)body.stone.box(red,f,0,.103+i*.091,0,.654-i*.032,.086,.473-i*.051)
  body.stone.box(red,f,0,.765,0,.48,.93,.243)
  trim.stone.box(0xbe8069,f,0,1.204,0,.516,.093,.282)
  raised(trim.stone,ivory,f,0,.87,.115,.382,.519,.024,.016)
  for(const [i,t] of ['N. H.','MASSMANN','1766','1816'].entries())lettering(fine.stone,lead,f,0,.989-i*.087,.139,t,i===1?.046:.042,.331)
  trim.iron.box(iron,f,0,1.442,0,.041,.421,.042)
  trim.iron.box(iron,f,0,1.521,0,.268,.044,.042)
}

function ledger(w:Chapel,f:Frame,x:number,n:number,name:string,width:number,length:number){
  const {body,trim,fine}=w
  body.stone.box(0x875749,f,x,.139,n,width,.214,length)
  body.stone.box(red,f,x,.243,n,width+.065,.072,length+.061)
  trim.stone.box(0xb68468,f,x,.199,n,width+.041,.054,length+.038)
  trim.stone.box(0xb37c64,f,x,.289,n,width+.023,.043,length+.019)
  for(const s of sides){
    const a=width*.5-.088,b=length*.5-.091
    for(const k of sides){
      const u=x+s*a,v=n+k*b
      trim.stone.post(cream,f.point(u,v),.302,.338,.064,.071,11)
      for(let j=0;j<7;j++){
        const d=tau*j/7
        sphere(fine.stone,ivory,f,u+Math.cos(d)*.046,.341,v+Math.sin(d)*.046,.021,5,.013)
      }
      sphere(fine.stone,ivory,f,u,.347,v,.023,7,.021)
    }
    for(let i=0;i<23;i++)trim.stone.box(0x95614c,f,x+s*width*.5,.126,n+(i/22-.5)*(length-.132),.023,.129,.03)
  }
  const horizontal:Frame={...f,pos:(u,h,d)=>f.pos(x+u,.312+d,n-h)}
  const z=name.indexOf('OHM')!==-1
  if(z){
    for(let j=0;j<30;j++){
      const point=(k:number)=>f.pos(x+.371*Math.cos(k*tau/30),.313,n+.592*Math.sin(k*tau/30))
      rod(fine.stone,0xd3987c,point(j),point(j+1),.018,5)
    }
  }
  for(const [i,l] of name.split('|').entries())lettering(fine.stone,tarnish,horizontal,0,.179-i*.114,0,l,.046,width*.726)
}
function stela(w:Chapel,f:Frame,width:number,high:number,c:number,round:boolean,rng:()=>number){
  const {body,trim}=w
  const a=width*.385
  body.stone.box(granite,f,0,.143,0,width,.269,.508)
  trim.stone.box(c,f,0,.264,0,width+.046,.061,.55)
  body.stone.box(c,f,0,(high+.282)*.5,0,a*2,high-.28,.193)
  if(round){
    const arch=pointed(f,0,high,a,a*.676)
    for(const n of [-.096,.096])for(let i=0;i<11;i++)body.stone.tri(c,f.pos(0,high,n),arch(i/5.5-1,0,n),arch((i+1)/5.5-1,0,n))
    mould(trim.stone,c,arch,[[0,-.097],[0,.098],[-.038,.106]],11)
    trim.stone.box(tarnish,f,0,high,.098,.024,.212,.021)
    trim.stone.box(tarnish,f,0,high+.022,.098,.134,.021,.024)
  }else{
    body.stone.box(c,f,0,high,0,width,.117,.347)
    trim.stone.box(c,f,0,high-.088,0,width-.083,.071,.282)
    const p=f.point(0,0)
    trim.stone.post(c,p,high+.056,high+.166,.186,.153,9)
    trim.stone.post(c,p,high+.166,high+.337,.087,.138,9)
    trim.stone.post(c,p,high+.337,high+.437,.138,.025,9)
  }
  const h=high-.386,b=h>.634?.617:h*.966
  raised(trim.stone,rng()<.394?dun:grey,f,0,.329+b*.5,.093,a*1.668,b,.031,.023)
  for(let j=0;j<4;j++)trim.stone.box(0x766857,f,0,.329+b*(.323+j*.159),.125,width*(.19+.343*rng()),.014,.006)
}

export function burialGround(w:Chapel){
  const rng=random(1829)
  const names=['C. A. OHM|1801|C. A. OHM|1814','BARTHOLD|PETER PAHL|1806','DIEDERICH|LUDWIG MEYER|1804']
  for(const [i,[n,length,width]] of cemeteryStones.entries()){
    ledger(w,side(18.892+length*.5,n,0,-1),0,0,names[i],width,length)
  }
  for(const {x,n,w:width,d:depth,kind} of graves){
    const yaw=(rng()-.5)*.168
    const f=side(x,n,Math.cos(yaw),Math.sin(yaw))
    if(kind==='behncke')memorial(w,f)
    else if(kind==='massmann')massmann(w,f)
    else if(kind==='slab'){
      const c=rng()<.392?red:base
      w.body.stone.box(granite,f,0,.093,0,width,.146,depth)
      w.body.stone.box(c,f,0,.195,0,width+.054,.074,depth+.059)
      w.trim.stone.box(c,f,0,.241,0,width-.081,.024,depth-.08)
      for(const s of sides)for(const u of sides)w.trim.stone.post(cream,f.point(s*width*.336,u*.732),.248,.269,.044,.034,7)
    }else if(kind==='cross'||kind==='board'){
      const c=kind==='cross'?0x65523a:0x93806a,h=.819+rng()*.712
      w.body.stone.box(granite,f,0,.097,0,width*.473,.152,.337)
      w.body.wood.box(c,f,0,h*.5+.091,0,.131,h,.122)
      w.body.wood.box(c,f,0,h*.819,.076,width*.883,kind==='cross'?.117:.295,.074)
      if(kind==='board')w.trim.wood.box(0x6a5948,f,0,h*.819+.191,.051,width+.02,.078,.164)
    }else{
      const k=rng()
      stela(w,f,width,.695+rng()*.812,k<.252?red:k<.622?sandstone:grey,kind==='tablet',rng)
    }
  }
}
