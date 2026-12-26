import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame} from '../geometry'
import {arch,archFace,sides,type Work} from '../mason'
import {paint} from '../materials'
import {course,raised,rod} from '../moulding'
import {dress} from '../models'
import {outline,sphere,turnings} from '../trinity/carving'
import {deck} from '../defence/topography'
import type {YardWork} from '../wing'
import {back,front,type Gate,westGate} from './approaches'
import {light,shell,stone,weather} from './masonry'

const pitch=0x5d5147,soot=0x846f57

function inscription(work:Work,f:Frame,word:string,y:number,d:number,width:number,h:number,italic=false){
  const n=word.length>5?1024:512
  const map=paint(n,216,g=>{
    g.font=(italic?'italic 189px':'165px')+' Georgia, serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillStyle='#ffdea7'
    g.fillText(word,n*.5+3,119,n*.976)
    g.fillStyle='#584536'
    g.fillText(word,n*.5,116,n*.976)
  })
  const at=(u:number,v:number)=>f.pos(-u*width,y+v*h,d)
  const b=new Batch()
  b.quad(0xffffff,at(-.5,-.5),at(-.5,.5),at(.5,.5),at(.5,-.5))
  b.mesh(work.group,new MeshStandardMaterial({map,side:DoubleSide,alphaTest:.47}),false)
}

function lip(b:Batch,f:Frame,x:number,y:number,w:number,d:number){
  course(b,shell,f,x-w/2,x+w/2,y,[[0,0],[0,d-.128],[.052,d-.126],[.089,d-.07],
    [.163,d-.065],[.2,d],[.253,d],[.26,-.04]])
}
function coping(work:YardWork,f:Frame,half:number,y:number,c:number){
  work.body.stone.box(c,f,0,(y+deck)/2,-.311,half*2,y-deck,.641)
  work.body.stone.box(soot,f,0,y-.181,-.271,half*2+.18,.091,.783)
  lip(work.body.stone,f,0,y-.15,2*half+.37,.281)
  work.body.stone.box(light,f,0,y+.112,-.255,2*half+.383,.083,.977)
}
function ball(b:Batch,f:Frame,x:number,y:number,n:number){
  b.box(weather,f,x,y+.066,n,.514,.128,.558)
  turnings(b,shell,f,x,n,[[y+.114,.239],[y+.168,.196],[y+.212,.101],[y+.29,.133]],12)
  sphere(b,light,f,x,y+.429,n,.207,12)
}
function pediment({body,trim}:YardWork,f:Frame,width:number,y:number,rise:number,n:number,c:number){
  const p=f.pos
  const w=width/2
  body.stone.tri(c,p(-w,y,n),p(0,y+rise,n),p(w,y,n))
  lip(body.stone,f,0,y-.23,width+.22,n+.137)
  for(const s of sides){
    rod(body.stone,light,p(s*(w+.04),y+.041,n+.04),p(0,y+rise+.041,n+.04),.108,8)
    rod(trim.iron,pitch,p(s*(w+.08),y+.146,n+.04),p(0,y+rise+.146,n+.04),.041,8)
    rod(trim.stone,stone,p(s*(w-.61),y+.068,n+.043),p(0,y+rise-.137,n+.043),.047)
    body.stone.tri(weather,p(w*s,y,0),p(w*s,y,n),p(0,y+rise,n))
    body.stone.tri(weather,p(w*s,y,0),p(0,y+rise,n),p(0,y+rise,0))
  }
}

function gun({body,trim}:YardWork,f:Frame,x:number){
  // Cannon-shaped shafts on the approach side of Vesterport.
  const n=.47
  body.stone.box(weather,f,x,.38,n-.13,.662,.778,.708)
  raised(trim.stone,shell,f,x,.37,.681,.483,.545,.057,.024)
  body.stone.box(light,f,x,.806,n-.127,.739,.126,.786)
  turnings(body.stone,stone,f,x,n,[
    [.86,.13],[.94,.174],[1.017,.127],[1.144,.258],[1.239,.237],[1.32,.236],[1.413,.193],
    [1.617,.192],[1.642,.208],[1.704,.213],[1.76,.18],[2.248,.166],[2.27,.199],[2.339,.202],
    [2.41,.148],[2.62,.147],[2.737,.17],[2.816,.139],[3.745,.106],[3.811,.153],[3.91,.145],
    [3.939,.213],[4.02,.216],[4.08,.281]
  ],14)
  for(const h of [1.31,1.72,2.284,2.736,3.825])
    turnings(trim.stone,light,f,x,n,[[h-.018,.224],[h+.024,.224],[h+.047,.178]],12)
  rod(trim.stone,shell,f.pos(x-.265,2.096,n),f.pos(x+.265,2.096,n),.069)
  trim.stone.box(light,f,x,4.132,n,.531,.128,.513)
}

function western(w:YardWork,g:Gate,f:Frame){
  const {body,trim}=w,put=dress(f)
  coping(w,f,g.half,8.33,0xbaa082)
  const {opening:u,spring:h,rise}=g
  arch(body.stone,shell,archFace(f,0,h,u,rise),0,.511,-.026,.251,11)
  for(const s of sides){
    for(let i=0;i<7;i++)
      raised(body.stone,i<2?weather:shell,f,s*(u+.241),h*(i+.5)/7,-.015,.484,h/7-.011,.25,.016)
    const x=s*3.43
    raised(body.stone,weather,f,x,2.598,.019,1.946,3.174,.071,.031)
    raised(body.stone,shell,f,x,2.55,.069,1.352,2.482,.076,.031)
    // The recess between each pair contains a smaller upright barrel.
    turnings(body.stone,stone,f,x,.248,[[1.7,.164],[1.781,.204],[1.9,.132],[3.24,.104],[3.31,.153]],12)
    put('shellKey',x,3.277,.214,0,[.387,.552,.69],0,0,0xd7b28a)
    for(const k of sides)gun(w,f,x+.681*k)
    lip(body.stone,f,x,4.137,2.127,.762)
    raised(body.stone,stone,f,x,4.63,.036,2.067,.509,.403,.018)
    sphere(body.stone,light,f,x,4.647,.443,.141,10)
    lip(body.stone,f,x,4.931,2.346,.549)
    body.stone.box(shell,f,x,5.447,.146,2.197,.542,.39)
    put('festoon',x,5.269,.434,0,[.536,.724,.792],0,0,0xd7bf99)
    body.stone.box(light,f,x,5.791,.19,2.268,.133,.552)
    ball(body.stone,f,x,5.849,.208)
    for(let j=0;j<12;j++)
      raised(trim.stone,j%2?stone:shell,f,(g.half-.172)*s,4.901+j*.29,.034,j%2?.331:.573,.269,.113,.013)
    put('acanthus',s*1.578,5.761,.35,0,[.865,1.14,.91],0,s*.175,0xe4c492)
    put('festoon',s*1.567,6.095,.359,0,[.615,.81,.9],0,s*1.225,0xbda381)
    for(const k of [-1,0,1]){
      const x=s*(1.889+k*.219)
      rod(trim.stone,shell,f.pos(1.812*s,5.372,.329),f.pos(x,6.882,.354),.041)
      trim.stone.post(light,f.point(x,.353),6.87,7.037,.068,.009)
    }
  }
  raised(body.stone,stone,f,0,5.464,.018,2.761,.473,.167,.039)
  inscription(trim,f,'16    68',5.462,.197,1.877,.508)
  raised(body.stone,shell,f,0,6.24,.014,1.857,1.127,.211,.044)
  inscription(body,f,'F III',6.243,.234,1.42,1.362,true)
  put('giltCrown',0,6.593,.397,0,.643,0,0,0xcdab69)
  lip(body.stone,f,0,6.977,4.932,.55)
  pediment(w,f,5.027,7.373,.866,.292,weather)
  put('shellKey',0,7.373,.42,0,[1.067,.958,.846])
  put('giltCrown',0,8.089,.373,0,.657,0,0,0xd2ab67)
}

function eastern(w:YardWork,g:Gate,f:Frame){
  const {body,trim}=w,put=dress(f)
  coping(w,f,g.half,6.08,0xc0ad8e)
  const x=3.358
  for(const s of sides){
    for(const y of [1.731,3.746]){
      raised(body.stone,weather,f,s*x,y,0,1.044,1.727,.112,.021)
      raised(body.stone,shell,f,s*x,y,.103,.91,1.603,.087,.015)
      raised(trim.stone,stone,f,s*x,y,.191,.746,1.447,.042,.016)
    }
    for(const u of [2.516,4.23]){
      body.stone.box(stone,f,s*u,2.599,.113,.412,5.207,.336)
      body.stone.box(weather,f,s*u,.472,.142,.57,.938,.394)
      for(const h of [.851,4.593])lip(body.stone,f,s*u,h,.618,.415)
      for(let j=-1;j<2;j++)body.stone.box(light,f,s*u+.117*j,5.293,.172,.074,.622,.302)
    }
    ball(body.stone,f,4.03*s,6.241,-.176)
  }
  lip(body.stone,f,0,4.768,g.half*2+.019,.286)
  raised(body.stone,shell,f,0,5.341,.021,4.272,.623,.081,.017)
  inscription(body,f,'A N N O   1 7 0 8',5.345,.118,4.208,.626)
  body.stone.box(stone,f,0,6.856,-.214,5.664,1.268,.644)
  lip(body.stone,f,0,7.381,5.992,.276)
  for(const s of sides){
    put('festoon',1.693*s,6.46,.182,0,[.646,1.031,1.27],0,.331*s,0xdeccaf)
    put('acanthus',2.447*s,6.31,.257,0,[.524,.739,.451],0,s*.194)
  }
  sphere(body.stone,shell,f,0,6.86,.137,.643,14,.651)
  outline(trim.stone,light,f,0,6.849,.547,.495,.541,.04)
  inscription(trim,f,'F IV',6.86,.79,1.09,.881,true)
  put('giltCrown',0,7.238,.52,0,.579,0,0,0xd6b87d)
}

function inside(w:YardWork,g:Gate){
  const f=back(g),{body,trim}=w
  const west=g===westGate
  coping(w,f,g.half,west?6.68:6.113,west?stone:0xc07e4a)
  lip(body.stone,f,0,5.28,2*g.half+.14,.334)
  if(west){
    for(const i of [-1,0,1]){
      const x=i*3.073
      raised(body.stone,weather,f,x,6.028,.018,2.79,.766,.116,.039)
      raised(body.stone,shell,f,x,6.028,.127,2.624,.624,.047,.021)
      raised(trim.stone,stone,f,x,6.028,.165,2.51,.542,.026,.008)
    }
    return
  }
  for(const s of sides){
    for(const x of [2.86,4.24]){
      ball(body.stone,f,s*x,6.24,-.21)
      body.stone.box(stone,f,s*x,2.689,.087,.422,5.375,.278)
      body.stone.box(weather,f,s*x,.481,.146,.635,.955,.424)
      lip(body.stone,f,s*x,5.052,.641,.393)
    }
  }
  pediment(w,f,7.441,6.214,1.739,.133,0xbb7444)
  body.get('red').tri(0xb87548,f.pos(-3.74,6.17,-.43),f.pos(0,7.969,-.43),f.pos(3.74,6.17,-.43))
}

export function facades(w:YardWork,g:Gate){
  if(g===westGate)western(w,g,front(g))
  else eastern(w,g,front(g))
  inside(w,g)
}
