import {type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {axis,balcony,base,inner,loft,organ,pewBanks,pewCount,pewEnd,pewStart,pulpit,side,west} from './site'

const pew=0x77523c,dark=0x483126,chestnut=0x985e3a,deep=0x654730
const marble=0xa79d8d,moulding=0xd5c4a4,grey=0x857867,slate=0x695f51

export function benches(w:Chapel){
  const {body,trim,fine}=w
  const gap=(pewEnd-pewStart)/pewCount,h=base+.073
  for(const s of sides)for(const [k,{a,b}] of pewBanks.entries()){
    const n=s*(a+b)*.5
    const f=side(0,n,0,-1)
    const length=b-a
    body.wood.box(deep,axis,(pewStart+pewEnd)*.5,h-.026,n,pewEnd-pewStart+.074,.098,length+.074)
    for(let i=0;i<=pewCount;i++){
      const x=pewStart+i*gap
      body.wood.box(pew,f,0,h+.407,x,length,.856,.073)
      trim.wood.box(chestnut,f,0,h+.821,x,length+.024,.052,.082)
      trim.wood.box(0x573827,f,0,h+.87,x,length+.067,.069,.112)
      trim.wood.box(dark,f,0,h+.978,x,length+.093,.046,.071)
      for(let j=0;j<Math.ceil(length/.172);j++){
        const u=(j+.5)*length/Math.ceil(length/.172)-length*.5
        fine.wood.post(deep,f.point(u,x),h+.898,h+.973,.017,.024,5)
      }
      if(i<pewCount){
        body.wood.box(chestnut,f,0,h+.424,x+.222,length-.021,.047,.374)
        trim.wood.box(deep,f,0,h+.751,x+.606,length-.026,.043,.194)
        trim.wood.box(chestnut,f,0,h+.139,x+.552,length-.02,.088,.172)
      }else for(let j=-1;j<=1;j++){
        raised(trim.wood,dark,f,j*length/3,h+.417,x+.038,length/3-.058,.674,.069,.036)
        raised(fine.wood,pew,f,j*length/3,h+.417,x+.106,length/3-.116,.576,.018,.016)
      }
      const door=side(x,s*(k===0?a:b),k===0?-s:s,0)
      for(const q of sides){
        body.wood.box(deep,f,q*(length-.064)*.5,h+.506,x,.102,1.016,.136)
        trim.wood.box(chestnut,f,q*(length-.057)*.5,h+.952,x,.144,.069,.173)
        fine.wood.box(dark,f,q*(length-.056)*.5,h+1.004,x,.142,.037,.157)
      }
      if(i===pewCount)continue
      const u=(k===0?-s:s)*gap*.5
      body.wood.box(pew,door,u,h+.447,0,gap-.089,.824,.064)
      raised(trim.wood,deep,door,u,h+.441,.033,gap-.163,.641,.039,.023)
      raised(fine.wood,chestnut,door,u,h+.445,.073,gap-.22,.572,.018,.012)
      trim.wood.box(chestnut,door,u,h+.879,.013,gap-.105,.052,.097)
      fine.iron.box(brass,door,u+.17,h+.813,.062,.047,.037,.044)
      if(!k)lettering(fine.iron,0xd1ae70,door,u,h+.771,.044,String(i+1+(s>0?24:0)),.038,.106)
    }
  }
}

function facing(w:Chapel,f:Frame,a:number,b:number,h:number,royal=false){
  const {body,trim,fine}=w,p=f.pos
  const span=b-a,u=(a+b)*.5,count=Math.round(span/1.492)
  body.stone.box(royal?0x72787a:marble,f,u,h+.379,-.075,span,1.169,.144)
  course(body.stone,slate,f,a,b,h,[[-.426,-.18],[-.377,.042],[-.294,.134],[-.221,.133],[-.156,.098],[-.077,.098],[-.051,-.002]])
  course(trim.stone,moulding,f,a,b,h+.093,[[-.169,.024],[-.153,.117],[-.077,.127],[-.054,.064],[0,.067],[.052,0]])
  course(body.stone,moulding,f,a,b,h+.994,[[-.079,0],[-.057,.072],[.029,.13],[.091,.139],[.111,-.159]])
  for(let i=0;i<count;i++){
    const x=a+(i+.5)*span/count,r=span/count
    raised(trim.stone,royal?brass:grey,f,x,h+.471,.014,r-.148,.702,.069,.046)
    raised(trim.stone,royal?0x635f55:moulding,f,x,h+.476,.081,r-.237,.594,.021,.017)
    raised(fine.stone,royal?0x75848b:marble,f,x,h+.476,.101,r-.332,.502,.041,.018)
    if(i%2===0)for(const y of [.237,.707])rod(fine.stone,royal?gilt:grey,p(x-.271,h+y,.153),p(x+.271,h+y,.153),.016)
  }
  for(let i=0;i<=count;i++){
    const x=a+i*span/count
    trim.stone.box(cream,f,x,h+.443,.074,.143,.897,.176)
    for(const y of [.137,.756])fine.stone.box(royal?gilt:grey,f,x,h+y,.141,.184,.073,.131)
  }
}

function boxSeat(w:Chapel,f:Frame,a:number,b:number,h:number){
  const {body,trim,fine}=w,span=b-a
  body.wood.box(0x36393c,f,(a+b)*.5,h+1.97,-.083,span,2.067,.152)
  for(let i=0;i<5;i++){
    const u=a+(i+.5)*span/5
    body.panes.box(0x706957,f,u,h+1.995,.037,span/5-.114,1.737,.024)
    trim.wood.box(0xc9bd9e,f,u,h+1.977,.087,.039,1.692,.051)
    for(const y of [1.476,1.862,2.248,2.634])fine.wood.box(0xd0c7af,f,u,h+y,.074,span/5,.033,.077)
  }
  for(let i=0;i<=5;i++){
    const x=a+i*span/5
    body.stone.box(0x8e8477,f,x,h+1.971,.149,.143,1.867,.169)
    for(const y of [1.142,2.824])trim.iron.box(brass,f,x,h+y,.179,.213,.141,.264)
  }
  course(body.stone,moulding,f,a,b,h+2.964,[[-.104,-.203],[-.093,.204],[0,.238],[.111,.344],[.191,.352],[.271,-.279]])
  raised(trim.wood,0x443329,f,(a+b)*.5,h+.488,.157,1.171,.568,.126,.041)
  lettering(trim.iron,gilt,f,(a+b)*.5,h+.353,.291,'C VIII',.243,.892)
}

function deck(w:Chapel,a:number,b:number,f:Frame,h:number,depth:number,royal=false,well?:[number,number]){
  const {body,trim}=w
  const floor=(l:number,r:number,d:number)=>{
    if(r<=l)return
    body.wood.box(0x87674c,f,(l+r)*.5,h-.197,-d*.5,r-l,.384,d)
    body.get('whitewash').box(0xc9bb9f,f,(l+r)*.5,h-.414,-d*.5,r-l,.046,d)
  }
  if(well){
    floor(a,well[0],depth)
    floor(well[0],well[1],.574)
    floor(well[1],b,depth)
  }else floor(a,b,depth)
  for(let j=0;j<(b-a)/1.117;j++){
    const x=a+.357+1.117*j
    if(x>b)continue
    const d=well&&x>well[0]&&x<well[1]?.563:depth
    trim.wood.box(0x7d6856,f,x,h-.47,-d*.5,.087,.104,d)
    trim.stone.box(0xb7a990,f,x,h-.531,-.139,.191,.213,.297)
  }
  facing(w,f,a,b,h,royal)
  if(royal)boxSeat(w,f,a+.161,b-.161,h)
}

export function galleries(w:Chapel){
  const {body,trim}=w
  const south=side(0,-5.671,1,0),north=side(0,5.712,-1,0)
  deck(w,west,15.371,south,loft,inner-5.581,false,[west,2.567])
  deck(w,15.371,21.103,south,loft,inner-5.581,true)
  deck(w,21.103,29.621,south,loft,inner-5.581,false,[27.518,28.848])
  deck(w,west,29.621,south,balcony,inner-5.581)
  deck(w,-15.103,-west,north,loft,inner-5.597)
  deck(w,-29.54,-21.137,north,loft,inner-5.597)
  for(const s of sides){
    const u=s*2.791
    turnings(body.iron,0x4d4239,axis,6.157,u,[
      [base,.216],[.366,.247],[.402,.257],[.519,.161],[.589,.126],
      [loft-.849,.104],[loft-.783,.158],[loft-.493,.219],[loft-.37,.269]
    ],11)
    for(const x of [6.943,12.598,18.271,23.938,29.608]){
      if(s>0&&x===pulpit)continue
      body.wood.box(grey,axis,x,(loft+base)*.5,s*5.751,.271,loft-base,.247)
      if(s<0){
        body.stone.box(marble,axis,x,(loft+balcony)*.5,s*5.751,.266,balcony-loft,.313)
        for(const y of [loft+1.194,balcony-.583])trim.stone.box(moulding,axis,x,y,s*5.751,.361,.192,.367)
      }
    }
  }
  const eastEnd=side(29.624,0,0,-1)
  for(const height of [loft,balcony])facing(w,eastEnd,5.701,inner,height)
  facing(w,side(15.137,0,0,-1),-inner,-6.788,loft)
  facing(w,side(21.124,0,0,1),5.791,inner,loft)
  const front=side(organ,0,0,-1)
  deck(w,-5.762,5.762,front,loft,organ-west+.116)
  for(const s of sides){
    const x=s>0?28.181:1.817,z=-9.287
    const p=axis.pos
    for(let j=0;j<17;j++){
      const h=base+(loft-base)*(j+1)/17,v=z+.188*j
      body.wood.box(0x664a32,axis,x,h-.108,v,1.28,.216,.199)
      trim.wood.box(0x93724c,axis,x,h-.024,v-.079,1.28,.053,.074)
      for(const q of sides){
        if(q<0&&s<0)continue
        const u=x+q*.58
        trim.wood.post(0x835738,axis.point(u,v),h,h+.907,j?.036:.069,j?.044:.069,7)
        trim.wood.post(0x654730,axis.point(u,v),h+.238,h+.443,.063,.071,7)
      }
    }
    for(const q of sides){
      const u=x+q*.58
      rod(body.wood,0x77553b,p(u,base+1.082,z),p(u,loft+.897,z+3.031),.067)
      rod(body.wood,0x5d402c,p(u,base+.073,z-.116),p(u,loft-.103,z+3.031),.148,6)
      body.wood.post(0x694b33,axis.point(u,z+3.035),base,loft+.938,.082,.084,7)
      body.wood.box(0x8c6b4d,axis,u,base+.239,z+3.035,.194,.489,.194)
    }
  }
}
