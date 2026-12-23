import {type V} from '../geometry'
import {sides} from '../mason'
import {type Stance,standing} from './drapery'
import {apostleBase,apostleFrame} from './furniture'
import {Figure,type Studio,add,mix,white,cream,shade,linen} from './studio'
import {head} from './portrait'
import {tau} from './site'

interface Apostle extends Stance {
  height:number
  symbol:(f:Figure,right:V,left:V)=>void
}

function scroll(f:Figure,p:V){
  f.curve(cream,[[...add(p,[-.021,.096,0]),.043],[...p,.031],[...add(p,[.017,-.176,-.01]),.038]])
}

function square(f:Figure,p:V){
  const u=add(p,[.154,.198,-.004]),v=add(p,[-.246,-.291,.05])
  f.bar(cream,u,v,.021,.022,4)
  f.bar(white,u,add(u,[.177,-.141,0]),.024,.017,4)
}

function knife(f:Figure,p:V,q:V){
  const high=add(p,[.036,.328,.016]),guard=add(p,[.02,.148,.029])
  f.bar(white,add(p,[.013,-.024,.022]),guard,.024)
  f.bar(cream,guard,high,.035,.005)
  f.bar(white,add(guard,[-.047,0,0]),add(guard,[.039,0,0]),.013)
  scroll(f,q)
}

function reed(f:Figure,p:V,q:V){
  const a=add(p,[.432,.395,.018]),b=add(p,[-.211,-.127,.029]),d=mix(a,b,.229)
  f.bar(white,a,b,.012)
  f.bar(white,add(d,[.141,-.161,0]),add(d,[-.119,.135,0]),.011)
  scroll(f,q)
}

function writing(f:Figure,p:V,q:V){
  const at=(u:number,v:number,t=0):V=>add(q,[(u-.518)*.247-.032*v,.019-.064*v-t,.168*v])
  for(const z of [0,.024]){
    f.triangle(z?shade:cream,at(0,0,z),at(0,1,z),at(1,1,z))
    f.triangle(z?shade:cream,at(1,1,z),at(1,0,z),at(0,0,z))
  }
  for(const i of [0,1]){
    f.bar(white,at(i,0,.012),at(i,1,.012),.013)
    f.bar(white,at(0,i,.012),at(1,i,.012),.013)
  }
  f.bar(cream,at(.436,.57),add(p,[.03,.129,.013]),.007,.006)
}

function matthew(f:Figure,p:V,q:V){
  writing(f,p,q)
  f.oval(cream,[-.247,.328,.014],.095,.187,.079)
  f.oval(linen,[-.239,.209,.029],.102,.128,.077)
  f.oval(cream,[-.247,.443,.028],.115,.039,.096)
  head(f,[-.251,.528,.038],{beard:0,turn:.438,inclination:-.42,hair:'curls'},.771)
  f.oval(linen,[-.182,.119,.143],.113,.13,.076)
  for(const s of sides)f.bar(white,[-.246+s*.066,.421,.042],[-.181+s*.066,.384,.142],.031)
}

function sword(f:Figure,_p:V,q:V){
  const u=add(q,[.021,.174,.017]),v=add(q,[-.072,-.76,.051]),guard=add(q,[.014,-.051,.019])
  f.bar(white,u,guard,.022)
  f.oval(cream,u,.031,.043,.033)
  f.bar(cream,add(guard,[-.099,.028,0]),add(guard,[.137,-.031,0]),.021,.018,5)
  f.bar(white,guard,v,.049,.008,4)
}

function keys(f:Figure,p:V){
  for(const s of sides){
    const q=add(p,[.027*s,-.113,.02])
    f.patch(white,11,4,(u,v)=>{
      const r=.036+.009*Math.sin(v*tau)
      return add(q,[r*Math.cos(u*tau),r*Math.sin(u*tau),.014*s+.009*Math.cos(v*tau)])
    },true)
    const end=add(q,[s*.084,-.174,s*.049])
    f.bar(cream,add(p,[0,-.013,0]),q,.013)
    f.bar(white,q,end,.013)
    f.bar(cream,end,add(end,[s*.057,.021,.008]),.019,.025,4)
  }
}

function eagle(f:Figure,p:V,q:V){
  writing(f,p,q)
  const c:V=[.229,.193,.196]
  f.oval(cream,c,.099,.156,.081)
  f.curve(white,[[.228,.226,.194,.074],[.204,.333,.222,.059],[.211,.371,.238,.053],[.222,.388,.246,.01]])
  f.bar(cream,[.222,.367,.247],[.291,.354,.259],.03,.005)
  for(let i=0;i<8;i++){
    const a=add(c,[.012*i,.041,.051])
    f.bar(i%2?white:cream,a,add(a,[.099,-.187,.029]),.028,.01)
  }
  for(const s of sides)f.bar(cream,add(c,[s*.033,-.074,0]),add(c,[s*.029,-.186,.026]),.019)
}

function pilgrim(f:Figure,p:V){
  const top=add(p,[-.034,.201,.021])
  const base:V=[p[0]+.149,.013,p[2]-.03]
  f.bar(cream,top,base,.021,.018)
  for(const t of [0,.077,.14])f.oval(white,mix(top,base,t),.031,.037,.031)
}

function cross(f:Figure,p:V){
  const a=add(p,[-.061,.128,.021]),b:V=[.251,.012,-.084]
  const c=add(p,[.086,-.072,-.197]),d:V=[-.361,.019,.017]
  f.bar(white,a,b,.048,.048,4)
  f.bar(cream,c,d,.052,.054,4)
}

function saw(f:Figure,p:V,q:V){
  const a=add(q,[.031,.153,.045]),b=add(p,[-.088,-.573,-.063])
  f.bar(cream,a,b,.042,.032,4)
  for(let k=4;k<21;k++){
    const u=mix(a,b,k/21),d=mix(a,b,(k+1)/21)
    f.triangle(shade,u,d,add(u,[-.071,-.031,0]))
  }
}

// From the western doors to the choir. The positions of the hands set
// both the folds of the broad mantle and each apostle's identifying object.
const north:Apostle[]=[
  {height:2.47,turn:.178,inclination:.034,lean:-.015,lead:-1,wrap:-1,hair:'tonsure',beard:1.04,sash:.69,cloth:'belt',
    right:[[-.193,1.093,.144],[-.097,1.244,.238]],left:[[.229,1.154,.032],[.269,.877,.122]],symbol:knife},
  {height:2.521,turn:.35,inclination:.074,lean:-.038,lead:1,wrap:1,hair:'curls',beard:.39,sash:.391,cloth:'fall',
    right:[[-.221,1.062,.077],[-.05,1.155,.197]],left:[[.228,1.148,.071],[.075,1.253,.219]],symbol:(f,_p,q)=>square(f,q)},
  {height:2.503,turn:.064,inclination:.135,lean:.008,lead:1,wrap:1,hair:'long',beard:.366,sash:.413,cloth:'raised',
    right:[[-.219,1.127,.079],[-.129,1.259,.233]],left:[[.196,1.159,.064],[-.057,1.26,.235]],symbol:pilgrim},
  {height:2.471,turn:-.188,inclination:.052,lean:-.043,lead:-1,wrap:-1,hair:'part',beard:.672,sash:.611,
    right:[[-.247,1.117,.089],[-.062,1.233,.256]],left:[[.251,1.074,.039],[.277,.864,.119]],symbol:reed},
  {height:2.498,turn:.459,inclination:-.03,lean:.037,lead:1,wrap:1,hair:'curls',beard:.487,sash:.604,
    right:[[-.248,1.187,.058],[-.277,1.326,.238]],left:[[.223,1.139,.127],[-.093,1.232,.244]],symbol:matthew},
  {height:2.557,turn:.237,inclination:-.076,lean:-.04,lead:-1,wrap:1,hair:'tonsure',beard:1.142,sash:.59,
    right:[[-.282,1.121,.122],[-.361,1.331,.243]],left:[[.24,1.088,.016],[.316,.988,.152]],symbol:sword},
]
const south:Apostle[]=[
  {height:2.551,turn:-.223,inclination:.03,lean:.02,lead:-1,wrap:1,hair:'long',beard:.412,sash:.481,cloth:'fall',
    right:[[-.218,1.163,.041],[.018,1.026,.184]],left:[[.229,1.135,.045],[-.112,.988,.207]],symbol:saw},
  {height:2.423,turn:-.193,inclination:.116,lean:.035,lead:-1,wrap:1,hair:'part',beard:0,sash:.64,cloth:'belt',
    right:[[-.191,1.097,.12],[-.021,1.289,.213]],left:[[.183,1.094,.088],[.036,1.282,.215]],symbol:()=>{}},
  {height:2.48,turn:-.438,inclination:-.045,lean:-.029,lead:1,wrap:1,hair:'curls',beard:.731,sash:.498,cloth:'fall',
    right:[[-.237,1.137,.085],[-.264,1.343,.138]],left:[[.229,1.049,.109],[.238,.833,.146]],symbol:cross},
  {height:2.55,turn:.36,inclination:.081,lean:.021,lead:1,wrap:1,hair:'part',beard:.381,sash:.41,cloth:'fall',
    right:[[-.297,1.139,.068],[-.371,1.303,.117]],left:[[.194,1.106,.102],[.067,1.251,.207]],symbol:pilgrim},
  {height:2.489,turn:-.176,inclination:-.302,lean:.052,lead:1,wrap:-1,hair:'long',beard:0,sash:.716,cloth:'raised',
    right:[[-.208,1.113,.118],[-.027,1.246,.239]],left:[[.234,1.136,.064],[.128,1.194,.215]],symbol:eagle},
  {height:2.54,turn:-.415,inclination:.014,lean:-.025,lead:1,wrap:1,hair:'curls',beard:.452,sash:.379,
    right:[[-.248,1.138,.061],[-.229,.853,.152]],left:[[.236,1.108,.028],[.059,1.231,.214]],symbol:keys},
]

export function apostles(studio:Studio){
  for(const s of sides)(s>0?north:south).forEach((a,i)=>{
    const f=new Figure(studio,apostleFrame(i+1,s),apostleBase,a.height/1.8,0,.012)
    standing(f,a)
    a.symbol(f,a.right[1],a.left[1])
  })
}
