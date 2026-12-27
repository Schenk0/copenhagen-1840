import {type Batch,type Frame,type P} from '../geometry'
import {rake,type Workshop} from '../latin/craft'
import {sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {archTop,mould,outline,pointed,sphere,tongue} from '../trinity/carving'
import {fanlight,glass} from '../windows'
import type {Lettering} from './lettering'
import {brick,granite,iron,light,oval,sand,sill} from './lights'

const shadow=0x8c7661,wood=0x573a28,bronze=0xad7e37,gilt=0xe7b34d
const tau=Math.PI*2

// A flat-backed scroll. A continuous folded strip gives the volutes a
// light and a dark lip without putting a cylinder on each short segment.
function curl(b:Batch,f:Frame,x:number,y:number,n:number,r:number,s:number){
  const at=(i:number,t:number,d:number)=>{
    const a=2.86*Math.PI*i/23,q=r*(1.025-.925*i/23+t)
    return f.pos(x+s*q*Math.sin(a),y+q*Math.cos(a),n+d*r)
  }
  for(let i=0;i<23;i++){
    b.quad(sand,at(i,0,.23),at(i,-.23,-.14),at(i+1,-.23,-.14),at(i+1,0,.23))
    b.quad(light,at(i,.086,-.14),at(i,0,.23),at(i+1,0,.23),at(i+1,.086,-.14))
  }
}

function leaf(b:Batch,f:Frame,x:number,y:number,n:number,dx:number,dy:number,w:number){
  const l=Math.hypot(dx,dy)
  const p=(a:number,s:number,d:number)=>f.pos(x+a*dx+dy*s/l,y+a*dy-dx*s/l,n+d)
  for(const s of sides){
    const c=p(.48,0,w*.886),e=p(.431,s*w,0)
    b.tri(s<0?sand:light,p(0,0,0),e,c)
    b.tri(s<0?light:sand,p(1,0,.034),c,e)
  }
}

export function ionic(w:Workshop,f:Frame,x:number,low:number,top:number,width:number,small=false){
  const {body,trim,fine}=w,d=small?.175:.198,b=trim.stone
  body.stone.box(small?sand:0xd9cbb2,f,x,(low+top)*.5,d*.45,width,top-low,d*1.1)
  for(const [h,rise,add,out] of [[.071,.143,.228,.094],[.19,.102,.136,.115],[.277,.081,.068,.047],[.348,.058,.135,.066]]){
    const deep=d+out*width
    b.box(h===.277?shadow:sand,f,x,low+h*width,deep*.5,width*(1+add),rise*width,deep)
  }
  for(const [h,rise,add,out] of [[.424,.063,.029,.035],[.356,.082,.08,.063],[.194,.229,.183,.127],[.047,.113,.309,.163]]){
    const deep=d+out*width
    b.box(h===.194?0xb39c81:light,f,x,top-h*width,deep*.5,width*(1+add),width*rise,deep)
  }
  for(const s of sides){
    const u=x+s*width*.53,y=top-.264*width
    sphere(b,sand,f,u,y,d+.127*width,.173*width,7)
    curl(fine.stone,f,u,y,d+.296*width,.162*width,s)
  }
  for(let i=-2;i<=2;i++)leaf(fine.stone,f,x+i*.127*width,top-.156*width,d+.139*width,
    0,-.157*width,.059*width)
}

// Each carved leaf has two recessed panels and a narrow, raised moulding.
function door(w:Workshop,f:Frame,r:number,low:number,high:number,n:number,crypt=false){
  const {body,trim,fine}=w,tone=crypt?0x4c4940:wood,h=high-low
  body.wood.box(0x30271e,f,0,low+h*.5,n-.053,r*2,h,.102)
  for(const s of sides){
    const x=r*s*.505
    trim.wood.box(tone,f,x,low+h*.5,n+.016,r*.977,h-.028,.039)
    for(const v of [.265,.735]){
      const y=low+h*v
      raised(trim.wood,0x362a21,f,x,y,n+.027,r*.769,h*.409,.034,.011)
      raised(trim.wood,tone,f,x,y,n+.062,r*.724,h*.383,.036,.014)
      raised(fine.wood,crypt?0x565348:0x6a4830,f,x,y,n+.096,r*.572,h*.297,.039,.025)
      for(const sign of sides)trim.iron.box(iron,f,x*1.858,y+sign*h*.168,n+.076,.046,.138,.049)
    }
    const u=s*.139,y=low+1.069
    raised(trim.iron,bronze,f,u,y,n+.055,.125,.203,.036,.01)
    outline(fine.iron,bronze,f,u,y-.081,n+.146,.061,.084,.013,12)
    rod(trim.iron,bronze,f.pos(u,y,n+.076),f.pos(u,y,n+.152),.026,6)
  }
  trim.wood.box(tone,f,0,low+h*.5,n+.084,.043,h,.06)
}

export function sideDoor(w:Workshop,f:Frame,letters:Lettering,crypt:boolean){
  const {body,trim,fine}=w,r=.626,h=2.588
  const brickwork=body.get('red')
  wall(brickwork,brick,f,-.955,.955,h,sill)
  for(const s of sides){
    wall(brickwork,brick,f,s<0?-.955:r,s<0?-r:.955,.012,h)
    body.stone.box(sand,f,s*(r+.069),h/2,-.024,.177,h,.431)
    trim.stone.box(light,f,s*(r+.122),h/2,.196,.066,h,.063)
    trim.stone.box(granite,f,s*(r+.096),.203,.123,.234,.406,.23)
    curl(fine.stone,f,s*.657,h+.372,.177,.118,s)
    leaf(trim.stone,f,s*.743,h+.326,.151,-s*.2,.329,.099)
  }
  door(w,f,r,.198,h,-.161,crypt)
  body.stone.box(granite,f,0,.105,.113,1.779,.21,.692)
  body.stone.box(sand,f,0,h+.033,-.027,1.608,.186,.48)
  trim.stone.box(light,f,0,h+.149,.132,1.789,.089,.37)
  raised(trim.stone,sand,f,0,h+.514,-.011,1.109,.676,.218,.048)
  trim.stone.box(light,f,0,h+.883,.099,1.244,.087,.33)
  letters.tablet(crypt?'west':'east',f,h+.511,.21,.928,.535)
}

function arms(w:Workshop,f:Frame){
  const b=w.body.stone,t=w.trim.stone,c=w.fine.iron,p=f.pos
  const base=12.358,peak=14.136
  b.tri(sand,p(-3.472,base,.258),p(0,peak,.258),p(3.472,base,.258))
  const profile:P[]=[[-.069,-.46],[-.069,.287],[.021,.315],[.078,.39],[.104,.526],[.201,.58],[.239,.614],[.239,-.48]]
  for(const s of sides){
    rake(b,light,f,[s<0?-3.55:0,s<0?base:peak],[s<0?0:3.55,s<0?peak:base],profile)
    const x=s*.357,y=12.967
    sphere(t,light,f,x,y,.312,.369,10,.419)
    outline(t,sand,f,x,y,.621,.321,.346,.057,16)
    curl(t,f,s*.964,12.747,.449,.209,s)
    for(let i=0;i<4;i++)leaf(t,f,s*(.63+i*.217),12.537,.332,s*.373,.354-i*.071,.108)
    const monogram:P[]=[]
    for(let j=0;j<=12;j++){
      const a=.814+j*(tau-1.628)/12
      monogram.push([-.197*Math.cos(a),.208*Math.sin(a)])
    }
    tongue(c,gilt,f,x,y,.714,monogram,.027)
    tongue(c,gilt,f,x,y,.714,[[.089,-.148*s],[.004,.148*s],[-.094,-.148*s]],.022)
    if(s>0)tongue(c,gilt,f,x,y,.718,[[-.067,-.024],[.072,-.024]],.016)
    tongue(w.trim.iron,bronze,f,0,13.31,.584,[[s*.357,0],[s*.416,.151],[s*.226,.323],[0,.336]],.037)
    for(let j=0;j<3;j++)sphere(c,gilt,f,s*(.058+j*.104),13.397,.646,.042,6)
  }
  t.box(light,f,0,13.349,.456,.78,.128,.239)
  sphere(w.trim.iron,gilt,f,0,13.706,.56,.091,7)
}

// The relief on the central tablet is partly worn. The two palm
// branches spread above the break in the portal's cornice.
function tablet(w:Workshop,f:Frame,letters:Lettering){
  const {trim,fine}=w,b=trim.stone
  const edge:P[]=[[0,-.574],[.189,-.547],[.426,-.413],[.454,-.132],[.613,.203],[.444,.457],[.156,.499],[0,.565]]
  for(const s of sides){
    const q=(j:number,t:number,n:number)=>f.pos(s*t*edge[j][0],6.427+t*edge[j][1],n)
    for(let j=1;j<edge.length;j++){
      b.tri(light,f.pos(0,6.427,.389),q(j-1,1,.389),q(j,1,.389))
      b.quad(sand,q(j-1,1,.389),q(j,1,.389),q(j,1.143,.445),q(j-1,1.143,.445))
      b.quad(shadow,q(j-1,1.143,.445),q(j,1.143,.445),q(j,1.218,.105),q(j-1,1.218,.105))
    }
    for(const [x,h,r] of [[.564,6.77,.172],[.309,6.931,.148],[.419,5.899,.115],[1.105,6.287,.127]]){
      curl(fine.stone,f,s*x,h,.423,r,s)
    }
    const at=(v:number)=>f.pos(s*(.154+v*1.001),5.734+.114*v+.681*v*v,.26)
    for(let j=0;j<7;j++){
      const t=j/7
      rod(b,sand,at(t),at((j+1)/7),.048,5)
      const x=s*(.154+t*1.001),y=5.734+.114*t+.681*t*t
      leaf(b,f,x,y,.26,s*.375,.075+.223*t,.092)
      leaf(b,f,x,y,.274,-s*.044,.34,.086)
    }
    leaf(b,f,0,6.989,.369,s*.24,.226,.103)
  }
  letters.tablet('gate',f,6.423,.393,.806,.802)
  raised(b,sand,f,0,5.644,.046,1.877,.247,.471,.061)
}

function wreath(w:Workshop,f:Frame){
  const b=w.trim.stone,y=9.322,r=.944
  const ring=(t:number,d:number,n:number)=>f.pos((r+d)*Math.sin(t*Math.PI),y+(r+d)*Math.cos(t*Math.PI),n)
  mould(b,sand,ring,[[0,-.031],[0,.139],[.068,.217],[.212,.188],[.256,.07],[.256,-.021]],32)
  for(let j=0;j<24;j++){
    const a=j*tau/24,c=Math.cos(a),s=Math.sin(a)
    const x=(r+.144)*c,h=y+(r+.144)*s
    leaf(w.fine.stone,f,x,h,.198,-s*.224+c*.095,c*.224+s*.095,.079)
    if(!(j%3))sphere(w.fine.stone,light,f,x,h,.212,.103,6)
  }
  for(const s of sides){
    const x=s*1.097
    for(let j=0;j<8;j++){
      const h=y+.117-j*.181
      leaf(b,f,x+.049*s*Math.sin(j*.77),h,.103,-s*.081,-.317,.108-j*.006)
      if(j%2===0)sphere(w.fine.stone,sand,f,x,h-.1,.112,.127-j*.008,6,.138)
    }
    sphere(b,light,f,x,y-1.275,.114,.091,7,.124)
  }
}

export function portal(w:Workshop,f:Frame,letters:Lettering){
  const {body,trim,fine}=w,p=f.pos,b=body.get('red'),r=.978,spring=3.177
  const at=pointed(f,0,spring,r,r)
  for(const s of sides){
    wall(b,brick,f,s<0?-3.124:r,s<0?-r:3.124,.546,8.292)
    wall(body.stone,granite,f,s<0?-3.124:r,s<0?-r:3.124,-.026,.546)
    ionic(w,f,s*1.318,.512,4.384,.431,true)
    body.stone.box(sand,f,s*1.049,1.878,.012,.16,2.904,.367)
    trim.stone.box(light,f,s*1.067,spring,.131,.366,.178,.317)
    body.stone.box(granite,f,s*1.322,.343,.142,.562,.686,.509)
  }
  archTop(b,brick,at,0,8.292)
  mould(body.stone,sand,at,[[0,-.204],[0,.195],[.064,.202],[.102,.242],[.159,.27],[.22,.19],[.24,-.028]],20)
  raised(trim.stone,light,f,0,4.231,.166,.275,.379,.178,.032)
  door(w,f,r,.319,spring,-.164)
  glass(body.panes,iron,414,p(-r,spring,-.163),p(-r,spring+r,-.163),p(r,spring+r,-.163),p(r,spring,-.163),fanlight)
  mould(trim.wood,wood,at,[[0,-.182],[0,-.064],[-.083,-.064],[-.104,-.172]],20)
  trim.wood.box(wood,f,0,spring,-.092,2*r,.109,.137)
  for(let i=1;i<8;i++){
    const a=i*Math.PI/8
    rod(fine.wood,wood,p(0,spring,-.097),p(.91*Math.cos(a),spring+.91*Math.sin(a),-.097),.023,5)
  }
  for(const [y,h,width,d] of [[4.445,.164,3.126,.297],[4.602,.191,3.236,.367],[4.897,.419,3.141,.272],
    [5.124,.101,3.366,.448],[5.278,.207,3.513,.529],[5.421,.089,3.587,.561]]){
    body.stone.box(h>.4?sand:light,f,0,y,d*.47,width,h,d)
  }
  for(const s of sides)wall(b,brick,f,s<0?-3.124:1.03,s<0?-1.03:3.124,8.292,10.352)
  oval(w,f,0,9.322,.944,.944,636,false,true)
  wall(b,brick,f,-3.124,3.124,10.352,12.452)
  body.stone.box(granite,f,0,.161,-.199,2*r,.322,.232)
  for(const [y,n,width,d] of [[.089,.451,3.203,.838],[.221,.218,2.586,.723]]){
    body.stone.box(granite,f,0,y,n,width,.191,d)
    trim.stone.box(0xb29e86,f,0,y+.056,n+d*.5,width+.013,.062,.054)
  }
  tablet(w,f,letters)
  wreath(w,f)
  arms(w,f)
}
