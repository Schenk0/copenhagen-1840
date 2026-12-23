import type {Frame,P} from '../geometry'
import type {Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {tau} from './site'
import {radial,rim,well} from './well'

const gold=0xc69b54,lustre=0xe6bf78,bronze=0x5c5340,green=0x566857,old=0x3f4a40
const white=0xe7d9c0,grey=0xafa691,stone=0xcac1b2
export const statueBase=2.536

function wreath(w:Chapel,f:Frame,royal:boolean){
  const {trim,fine}=w
  const p=f.pos,h=.981
  outline(trim.stone,stone,f,0,h,.024,.291,.331,.033,31)
  outline(fine.stone,grey,f,0,h,.021,.236,.277,.01,29)
  for(const s of sides)for(let k=0;k<16;k++){
    const a=k*Math.PI/16,v=(d:number,t:number)=>p((.287+d)*s*Math.sin(a+t),h-(.331+d)*Math.cos(a+t),.064)
    for(const j of sides)rod(trim.stone,k%2?stone:white,v(0,0),v(j*.061,.143),.021,5)
  }
  if(royal){
    outline(trim.stone,white,f,0,h,.077,.156,.208,.016,24)
    lettering(trim.stone,white,f,0,h-.071,.106,'C7',.136,.273)
  }else{
    for(const s of [-1,0,1]){
      const x=s*.112,y=h+(s?.012:.087)
      trim.stone.box(white,f,x,h-.039,.042,.071,.172,.074)
      trim.stone.box(white,f,x,y,.048,.083,.051,.093)
      trim.stone.tri(white,p(x-.046,y+.039,.094),p(x+.046,y+.039,.094),p(x,y+.122,.094))
      trim.stone.box(grey,f,x,h-.08,.093,.017,.067,.033)
    }
    for(let i=0;i<2;i++)trim.stone.box(white,f,0,h-.116-.039*i,.051,.346,.024,.074)
  }
  for(const s of sides)rod(fine.stone,white,p(0,h+.327,.069),p(s*.084,h+.403,.117),.027)
  sphere(fine.stone,white,f,0,h+.378,.115,.039,6)
}

function pedestal(w:Chapel){
  const {body,trim}=w
  body.stone.box(0xb8aa98,well,0,.136,0,1.323,.382,1.323)
  turnings(body.stone,stone,well,0,0,[[.238,.736],[.311,.752],[.351,.714],[.374,.655],
    [.419,.627],[.48,.615],[.543,.589],[.567,.548],[1.366,.552],[1.392,.589],
    [1.476,.589],[1.511,.663],[1.594,.713],[1.649,.871],[1.721,.937]],32)
  turnings(trim.stone,white,well,0,0,[[.465,.577],[.484,.621],[.542,.632],[.57,.601],[.598,.535]],31)
  for(let i=0;i<4;i++)wreath(w,radial(i*tau/4,.549),i%2===0)
  for(let j=0;j<36;j++){
    const f=radial(j*tau/36,.568)
    trim.stone.box(grey,f,0,1.46,0,.068,.142,.118)
    trim.stone.box(white,f,0,1.458,.038,.06,.133,.066)
  }
}

function dragon(w:Chapel,i:number){
  const {body,trim,fine}=w
  const f=radial(i*tau/10,1.373),p=f.pos
  // The ten downturned dragons sit beneath pierced, gilded copper bands.
  sphere(body.iron,green,f,0,1.958,.014,.143,10,.158)
  const spine:P[]=[[1.778,.017],[1.822,.086],[1.891,.136],[1.953,.143],[2.016,.098],[2.056,.017]]
  turnings(trim.iron,bronze,f,0,.194,spine,11)
  for(const s of sides){
    rod(trim.iron,gold,p(.041*s,1.963,.127),p(.142*s,2.067,.119),.035)
    rod(trim.iron,gold,p(.146*s,2.062,.116),p(.162*s,2.139,.143),.017)
    sphere(trim.iron,lustre,f,.094*s,1.931,.294,.037,7)
    sphere(fine.iron,old,f,.094*s,1.934,.324,.016,6)
    rod(trim.iron,gold,p(.073*s,1.888,.26),p(.04*s,1.812,.39),.035)
    tongue(trim.iron,gold,f,0,1.97,.242,
      [[s*.041,.053],[s*.131,.095],[s*.162,.079],[s*.166,.032],[s*.133,.029]],.016)
    if(i%2===1){
      for(let j=0;j<3;j++){
        const a=s*(.097+j*.041)
        tongue(fine.iron,lustre,f,0,1.994,.131,
          [[a*.411,0],[a,.126],[a,.164],[a*.717,.182],[a*.483,.159]],.008)
      }
    }else{
      sphere(trim.iron,lustre,f,s*.061,2.061,.184,.053,7)
      rod(fine.iron,gold,p(s*.071,2.076,.187),p(s*.044,2.166,.164),.019)
    }
  }
  sphere(trim.iron,green,f,0,1.852,.327,.08,9,.069)
  outline(trim.iron,gold,f,0,1.814,.402,.052,.043,.019,11)
  sphere(trim.iron,0x211c13,f,0,1.816,.39,.046,8,.041)
}

function leaf(w:Chapel,f:Frame,i:number){
  // The relief follows the double curvature of the dished bowl.
  const path=(x:number,y:number,n:number)=>{
    const r=y<.04?1.091+2.271*y:y<.181?1.187+(y-.04)*1.305:1.371+(y-.181)*.862
    return f.pos(x,1.702+y,Math.sqrt(Math.max(.01,r*r-x*x))+n)
  }
  const {trim,fine}=w
  const motifs:P[]=[
    [0,.003],[-.046,.072],[-.039,.179],[.021,.239],[.035,.311],[-.001,.364],[-.031,.422],[.012,.507],
  ]
  for(const s of sides){
    const c=i%3?gold:0xb68b53
    for(let j=1;j<motifs.length;j++){
      const [x,y]=motifs[j-1],[u,v]=motifs[j]
      rod(trim.iron,c,path(x*s,y,.077),path(u*s,v,.077),.033,5)
      const l=.074+v*.146,a=s*l*.812
      const root=path(x*s,y,.073),outer=path(u*s+a,v-.01,.124),inner=path(x*s+a*.649,y+.044,.141)
      const tip=path(u*s+a*1.14,v+.017,.117)
      fine.iron.tri(lustre,root,inner,tip)
      fine.iron.tri(gold,root,outer,tip)
    }
  }
  const at=(a:number)=>{
    const r=.124-.013*a
    return path(.222+r*Math.sin(a),.358+r*Math.cos(a),.051)
  }
  for(let i=0;i<18;i++)rod(fine.iron,gold,at(i*.39),at((i+1)*.39),.011)
}

function cup(w:Chapel){
  const {body,trim,fine}=w
  turnings(body.iron,green,well,0,0,[[1.639,.607],[1.648,.912],[1.668,1.011],
    [1.742,1.187],[1.883,1.371],[2.032,1.493],[2.171,1.622],[2.228,1.689],
    [rim,1.699],[rim,1.644],[2.184,1.566],[2.059,1.464],[1.84,1.242],[1.732,.911],[1.692,.121]],64)
  for(const [h,r,c] of [[1.672,1.035,bronze],[2.168,1.629,old],[2.262,1.697,lustre]]){
    turnings(trim.iron,c,well,0,0,[[h-.038,r-.028],[h-.018,r+.021],[h+.012,r+.028],[h+.027,r-.021]],59)
  }
  for(let j=0;j<102;j++){
    const f=radial(j*tau/102,1.674)
    sphere(trim.iron,gold,f,0,2.215,.018,.024,6)
    if(j%2===0)outline(fine.iron,old,f,0,2.219,.018,.038,.032,.006,8)
  }
  for(let j=0;j<10;j++){
    dragon(w,j)
    for(const u of [.232,.751])leaf(w,radial((j+u)*tau/10,0),j)
  }
  turnings(body.iron,bronze,well,0,0,[[2.038,.27],[2.177,.241],[2.42,.243],[2.47,.279],[2.511,.254],[statueBase,.21]],24)
  turnings(trim.iron,gold,well,0,0,[[2.439,.238],[2.473,.278],[2.492,.313],[2.516,.262]],26)
  for(let i=0;i<4;i++){
    const f=radial(i*tau/4,0)
    const p=(j:number)=>{
      const a=(j-5)*.148
      return f.pos(.247*Math.sin(a),2.327+.162*a*a,.247*Math.cos(a))
    }
    for(let k=0;k<10;k++)rod(trim.iron,lustre,p(k),p(k+1),.012,5)
    lettering(fine.iron,gold,f,0,2.203,.251,'C4',.069,.188)
    sphere(trim.iron,gold,f,0,2.31,.25,.029,6)
  }
}

export function monument(w:Chapel){
  pedestal(w)
  cup(w)
}
