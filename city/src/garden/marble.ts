import type {V} from '../geometry'
import {foot,gesture,standing,type Stance} from '../latin/drapery'
import {head} from '../latin/portrait'
import {cream,Figure,grey,linen,shade,Studio,white} from '../latin/studio'
import {sides,type Work} from '../mason'
import {loge} from './site'

const {cos,sin,PI}=Math

// On the central plinth Baratta’s group leans far off the axis of
// the niche. Balance the raised head with the lion below the hands.
function group(f:Figure){
  const ankles:V[]=[[-.163,0,-.078],[.09,0,.03]]
  for(const [i,s] of sides.entries()){
    const p=ankles[i],knee:V=i?[.184,.507,.206]:[-.112,.485,-.083]
    foot(f,p,s)
    f.curve(white,[[p[0],.078,p[2],.053],[p[0],.16,p[2],.042],
      [p[0]+.018,.293,p[2]+.051,.077],[...knee,.071],[.105*s,.731,.017,.106],[.084*s,.923,0,.119]],13)
    f.oval(linen,knee,.077,.091,.085,10)
  }
  f.rings(white,[[0,.783,0,.185,.135],[-.008,.869,0,.21,.157],[-.021,1.05,0,.17,.138],
    [-.044,1.157,.008,.163,.136],[-.074,1.313,.003,.198,.162],[-.114,1.411,-.007,.245,.173],
    [-.121,1.487,-.023,.241,.124],[-.113,1.568,-.029,.082,.062]],21)
  head(f,[-.132,1.719,-.018],{turn:.52,inclination:-.161,beard:.083,hair:'curls'},1.045)
  for(const s of sides){
    const elbow:V=s<0?[-.278,1.154,.174]:[.233,1.298,.162]
    const wrist:V=s<0?[.134,.99,.319]:[.298,1.044,.373]
    f.oval(white,[-.119+.181*s,1.445,-.022],.105,.097,.109,11)
    f.curve(cream,[[-.119+.179*s,1.455,-.027,.092],[-.102+.205*s,1.363,.062,.083],
      [...elbow,.068],[elbow[0]*.714+wrist[0]*.286,elbow[1]*.722+wrist[1]*.278,elbow[2]*.724+wrist[2]*.276,.066],[...wrist,.037]],10)
    gesture(f,elbow,wrist,s)
  }
  // Folded skin with a paw draped over the thigh.
  f.patch(linen,32,12,(u,v)=>{
    const a=2*PI*u,k=.222+.022*sin(27*u+v*3)+.024*v
    return [sin(a)*k-.012,1.082-v*(.279+.098*cos(a-.718))-.073*cos(a+.397),.01+.817*k*cos(a)]
  },true)
  f.curve(cream,[[-.19,1.471,-.119,.089],[-.287,1.426,-.102,.083],[-.224,.971,-.103,.132],[-.318,.334,-.146,.079],[-.265,.049,-.083,.066]])
  f.oval(linen,[.237,.593,.171],.187,.354,.217,14)
  f.oval(white,[.247,.83,.297],.154,.192,.172,14)
  for(let i=0;i<32;i++){
    const a=2*PI*i/32
    const x=.244+.167*sin(a),h=.823+.14*cos(a),z=.237+.037*cos(6*a)
    f.curve(i%3?cream:shade,[[x,h,.328,.04],[x+.053*sin(a),h-.058,z+.03,.053],
      [x+.066*sin(a),h-.123,z,.043],[x+.089*sin(a+.463),h-.213-.033*sin(5*a),z+.019,.006]])
  }
  f.oval(cream,[.245,.824,.432],.089,.066,.081,11)
  f.oval(grey,[.242,.86,.494],.039,.021,.029)
  for(const s of sides){
    f.oval(shade,[.245+s*.065,.899,.437],.017,.014,.017)
    f.oval(cream,[.245+s*.114,.961,.311],.052,.053,.041)
    f.curve(cream,[[.274,.641,.175,.094],[.244+s*.148,.29,.221,.053],[.267+s*.128,.081,.309,.06]])
    f.oval(white,[.267+s*.128,.069,.37],.081,.059,.126,10)
    for(let i=-1;i<2;i++)f.oval(cream,[.267+s*.128+.042*i,.059,.451],.026,.036,.048)
  }
}

const poses:Stance[]=[
  {lean:.041,turn:.243,inclination:.078,beard:0,hair:'part',lead:1,wrap:-1,sash:.824,cloth:'fall',
    right:[[-.334,1.234,.091],[-.149,1.372,.192]],left:[[.361,1.331,-.054],[.393,1.575,.107]]},
  {lean:-.028,turn:-.391,inclination:.073,beard:0,hair:'long',lead:-1,wrap:1,sash:.865,cloth:'raised',
    right:[[-.351,1.425,.016],[-.531,1.406,.156]],left:[[.298,1.13,.089],[.118,1.043,.224]]}
]

// Low horizontal panels above the triangular hoods.
function reclining(f:Figure,s:number){
  f.curve(cream,[[-.879*s,0,0,.036],[-.403*s,.18,0,.083],[.012*s,.085,0,.125],[.381*s,.242,0,.155],[.456*s,.412,0,.056]])
  f.curve(linen,[[-.791*s,0,.031,.042],[-.332*s,.297,.018,.069],[.018*s,.063,.029,.127]])
  f.oval(white,[.469*s,.443,.026],.089,.108,.073)
  f.curve(white,[[.399*s,.297,0,.054],[.691*s,.287,0,.053],[.818*s,.066,.064,.034]])
  f.bar(cream,[.316*s,.269,.074],[-.118*s,.172,.12],.049,.021)
}

export function marble(fine:Work){
  const studio=new Studio()
  group(new Figure(studio,loge,1.576,1.307,0,-.824,-.105))
  for(const [i,s] of sides.entries()){
    const f=new Figure(studio,loge,1.515,1.038,s*5.45,-.453,-.176*s)
    standing(f,poses[i])
    if(i===0){
      for(const q of sides)f.bar(cream,[.385+q*.079,1.159,.022],[.371+q*.104,1.721,.133],.023)
      for(let j=-3;j<=3;j++)f.bar(shade,[.385+j*.023,1.167,.022],[.371+j*.03,1.699,.133],.004)
      f.bar(cream,[.26,1.706,.127],[.473,1.706,.127],.019)
      f.oval(linen,[.381,1.126,.031],.153,.108,.099)
    }
    reclining(new Figure(studio,loge,5.761,1,s*5.45,.04),s)
  }
  studio.finish(fine,'Herkulesgruppen · marmor',0xf3efe4)
}
