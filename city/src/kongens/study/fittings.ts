import {random,type Frame} from '../../geometry'
import {panel} from '../../joinery'
import {sides} from '../../mason'
import {dress} from '../../models'
import {course,raised,rod} from '../../moulding'
import {sphere} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {physics} from './physics'
import {back,ceiling,entrance,face,floor,passage,point,salon,school} from './site'

const walnut=0x5d3523,cherry=0x754028,oak=0x8a5231,brass=0xc09755,iron=0x484035

function books({body,trim}:YardWork,f:Frame,length:number){
  const put=dress(f)
  const w=length/3,h=2.649,step=.434
  const rng=random(7831)
  body.wood.box(walnut,f,length*.5,floor+h*.5,.087,length,h,.154)
  body.wood.box(walnut,f,length*.5,floor+.361,.422,length,.722,.746)
  course(body.wood,oak,f,-.03,length+.03,floor+h,[
    [-.111,.079],[-.103,.556],[-.034,.596],[.003,.653],[.044,.656],[.048,.043]
  ])
  body.wood.box(cherry,f,length*.5,floor+.747,.439,length+.082,.066,.822)
  body.wood.box(walnut,f,length*.5,floor+.049,.453,length+.08,.111,.819)
  for(let j=0;j<=3;j++){
    const u=j*w
    body.wood.box(cherry,f,u,floor+1.702,.361,.081,1.867,.421)
    body.wood.box(0x92663d,f,u,floor+1.59,.563,.098,2.139,.053)
    if(j===3)continue
    for(let i=0;i<3;i++){
      const x=u+(i+.5)*w/3
      panel(body.wood,f,x,floor+.408,.795,w/3-.055,.524,cherry,walnut)
      for(const s of sides)sphere(trim.iron,brass,f,x+s*.16,floor+.467,.879,.018,6)
    }
    for(let i=0;i<4;i++){
      const y=floor+.788+step*i
      body.wood.box(cherry,f,u+w*.5,y-.018,.362,w,.041,.369)
      const n=Math.floor(rng()*9)
      for(let k=0;k<3;k++){
        if((i*3+j+k)%9===5)continue
        const height=.889+.254*rng()
        const v=u+.356+k*(w-.691)/2
        if(n===k||i===0&&k===1){
          put('books',v,y,.424,rng()*.16-.086,1.19)
          put('stationery',v-.024,y+.21,.392,.508-rng(),1.243)
        }else put(k===n-1?'volumes':'calf',v,y,.351,.061*rng(),[1.024,height,1.167])
      }
    }
  }
}

function bench({body,trim}:YardWork,f:Frame,w:number,height:number,z:number){
  const y=floor+height
  body.wood.box(walnut,f,0,y-.045,z*.5,w,.068,z)
  body.wood.box(oak,f,0,y-.014,z*.5,w+.028,.023,z+.026)
  body.wood.box(cherry,f,0,y-.131,z*.5,w-.092,.148,z-.102)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*(w-.238)/3
    for(const n of [.112,z-.112]){
      const p=f.point(x,n)
      body.wood.post(walnut,p,floor,y-.144,.028,.054,10)
      trim.wood.post(cherry,p,y-.312,y-.261,.065,.044,12)
      trim.iron.post(brass,p,y-.283,y-.264,.057,.055,12)
      trim.iron.post(brass,p,floor,floor+.063,.036,.034,12)
    }
    if(i===3)continue
    const u=x+(w-.238)/6
    raised(trim.wood,walnut,f,u,y-.124,z-.059,(w-.293)/3-.066,.127,.032,.011)
    for(const s of sides)sphere(trim.iron,brass,f,u+s*w*.071,y-.121,z-.015,.017,7)
  }
}

function lanterns({body}:YardWork){
  const put=dress(school)
  for(const [x,d,k] of [[29.319,5.118,1.717],[33.113,10.26,1.12],[41.073,10.26,1.12],[47.945,10.26,1.12]]){
    const p=point(x,d)
    body.stone.post(0xefe2cb,p,ceiling-.028,ceiling,.186,.244,23)
    body.iron.post(iron,p,3.456,ceiling,.014)
    put('lantern',x,3.473-.521*k,-d,.23,k)
  }
}

export function fittings(work:YardWork){
  const library=face(salon.left,1.242,salon.left,7.011)
  books(work,library,5.389)
  const benchFrame=face(52.963,back,54,back)
  bench(work,benchFrame,5.528,.883,1.034)
  physics(work,benchFrame)
  const put=dress(benchFrame),y=floor+.884
  put('calf',-2.287,y,.522,.117,1.214)
  put('books',-1.821,y,.418,.319)
  put('ink',-.924,y,.284,.297,1.105)
  put('ledger',-.662,y,.794,-.091,1.231)
  put('stationery',.031,y,.614,.333,1.276)
  put('empireChair',-.396,floor,1.341,.354,1.038)
  for(const [x,n] of [[.913,.511],[.815,.688],[.947,.782],[1.021,.651]]){
    work.body.wood.post(0x814223,benchFrame.point(x,n),y,y+.191,.079,.077,18)
    work.body.iron.post(brass,benchFrame.point(x,n),y+.192,y+.206,.08,.08,18)
  }
  const hall=face(entrance.left,4.427,entrance.left,5.732)
  bench(work,hall,4.642,.847,.816)
  const store=dress(hall),h=floor+.849
  store('ledger',.401,h,.597,.12,1.173)
  store('ink',-.008,h,.339,.542,1.331)
  store('bell',.944,h,.535,-.071,1.221)
  store('volumes',1.494,h,.397,.418,1.224)
  store('candles',-1.883,h,.426,.43,1.398)
  store('stationery',-1.272,h,.356,-.61,1.227)
  store('books',-1.137,h,.479,.019,1.378)
  store('empireChair',.519,floor,1.243,.485)
  dress(school)('bornholm',26.471,floor,-(back-.187),0,1.137)
  const time=face(passage.left,passage.near,passage.left,passage.far)
  dress(time)('standur',1.021,floor,.236,0,1.114)
  lanterns(work)
}
