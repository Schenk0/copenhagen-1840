import {along,dist,type P} from '../geometry'
import {warehouse} from '../windows'
import {courtyard} from './courtyard'
import {pitched} from '../pitched'
import {legend,sash as casement,shifted,sides,wall,type Work} from '../mason'
import {rod,raised,course} from '../moulding'
import {type Exterior,type YardWork,buildWing} from '../wing'
import {resident} from '../crowd'
import {gold,granite,gunmetal,ledge,lightStone,outline,sandstone,sphere,tongue,turnings} from './carving'
import {crown} from './relief'
import {backWalls,brewery,lodgings,lot,porcelain,school,springgade,type Range} from './workshops'
import {tau} from './site'

type Paint=[family:Exterior['family'],wall:number,sash:number,door:number,tile:number]
const finish:Record<Range['use'],Paint>={
  factory:['render',0xcdad83,0x765844,0x69402a,0x62544b],
  brew:['render',0xccbfa4,0x756451,0x674229,0x8c4c36],
  school:['render',0xccbd97,0xdacdb0,0x4a5746,0x825342],
  schoolWing:['render',0xc2aa89,0xe3d5b7,0x555239,0xa6593d],
  book:['render',0xbdad92,0x786952,0x564633,0x994f36],
  store:['straw',0xb79269,0xb7ac91,0x745038,0xa04d35],
  fire:['render',0x776b5e,0x6d5f50,0x574130,0x693d30],
  wash:['render',0xc99059,0xdfd2b2,0x55573e,0xad5c40],
  blue:['render',0x79918e,0xe2d6c1,0x494130,0x864231],
  timber:['render',0xbba888,0xb49b77,0x504033,0x99482f],
  shop:['render',0xd6c6ab,0x786852,0x665437,0xb16443],
  mill:['red',0x9e593b,0xf1dfbb,0x625039,0x76402e],
}

function range(work:YardWork,r:Range,id:number){
  const {p,gate,use,entry,bays,back,side}=r
  const [high,rise]=use==='factory'?[11.712,3.519]:[r.high,r.rise]
  const {body,trim}=work
  const [family,colour,sash,wood,tile]=finish[use]
  const rich=use==='factory'||use==='book'
  const cellar=rich||use==='brew'||use==='school'||use==='schoolWing'
  const storeys=high>9.181?3:high>6?2:1
  const rows:[number,number][]=Array.from({length:storeys},(_,k)=>{
    const start=cellar?1.403:.889
    const usable=(high-start-.296)/storeys
    const y=start+k*usable
    return [y,y+Math.min(2.42,usable*(k===storeys-1?.623:.673))]
  })
  const front:Exterior={family,colour,sash,wood,rows,bays,door:entry,cellar,surrounds:rich}
  if(use==='book')front.room=7
  if(use==='factory'||r===porcelain[7])front.room=4
  if(use==='brew'||r===brewery[1])front.room=8
  if(use==='fire'||use==='mill'||use==='store')front.room=warehouse
  if(use==='timber')front.room=5
  if(use==='book'){
    front.rows=[[1.457,3.519],[4.914,7.471],[8.93,10.367]]
    front.door=[3]
  }else if(use==='factory'){
    front.rows=[[1.387,3.756],[5.079,7.476],[8.64,10.964]]
    front.centres=[1.749,5.325,7.994,11.56,15.244,17.92,21.393]
    front.door=[3]
  }else if(use==='shop'&&gate)front.door=[2]
  else if(r===lodgings[3])front.door=[3]
  if(use==='mill')front.shutter=[6]
  if(use==='shop')front.shutter=gate?[1]:[1,6]
  if(use==='wash'&&r===porcelain[4])front.shutter=[3,5]
  if(use==='brew')front.centres=[2.19,4.981,6.551,8.35,10.083,11.969,13.66,15.425]
  const rear:Exterior={...front,centres:undefined,surrounds:false,bays:back??bays,door:back&&back>5?[1,back-2]:undefined}
  if(use==='brew')rear.colour=0xcf9256
  const end=side?{...rear,bays:side,door:undefined}:undefined
  const opening=gate?{spring:rich?2.798:2.564,rise:rich?1.173:.819,colour:wood}:undefined
  const length=dist(p[0],p[1])
  const stacks=use==='fire'||use==='factory'?[]:bays<5?[.543]:bays<9?[.139,.838]:bays<17?[.098,.494,.891]:[.121,.344,.665,.862]
  const dormers=use==='book'?[2.053,10.987,22.141,31.613]:length>17&&use!=='factory'&&use!=='fire'?[length*.235,length*.762]:[]
  buildWing(work,r,{front,back:back?rear:undefined,end,entry:opening,roof:{high,rise,tile,hip:r.hip,dormers,stacks}},id)

  const f=along(p[0],p[1])
  if(use==='timber'){
    for(let i=0;i<=bays;i++){
      const u=i*length/bays
      const from=gate&&Math.abs(u-gate[0])<gate[2]*.633?3.441:.258
      body.wood.box(wood,f,u,(from+high)/2,.046,.16,high-from,.118)
      if(i===0||i===bays){
        const s=i===0?1:-1
        for(let j=0;j<storeys;j++){
          const y=.321+j*high/storeys
          rod(trim.wood,wood,f.pos(u+s*.063,y,.087),f.pos(u+s*length/bays*.168,y+high*.804/storeys,.087),.065,5)
        }
      }
    }
    for(let i=1;i<storeys;i++)body.wood.box(wood,f,length*.5,high*i/storeys,.088,length,.222,.154)
  }
  if(use==='school'||use==='schoolWing'){
    for(const i of entry??[]){
      const u=length*(i+.5)/bays
      for(const s of sides){
        body.stone.box(ledge,f,u+s*.981,1.902,.074,.148,2.833,.193)
        rod(trim.iron,gunmetal,f.pos(u+s*.941,1.367,.176),f.pos(u+s*.941,.839,1.016),.021)
        trim.iron.post(gunmetal,f.point(u+s*.942,1.014),0,.873,.023)
      }
      body.stone.box(lightStone,f,u,3.367,.155,2.377,.119,.366)
      for(let j=0;j<3;j++)body.stone.box(granite,f,u,.091+j*.103,.89-j*.248,2.031,.163+.208*j,.336)
    }
  }
}

function breweryFront(work:YardWork){
  const {body,trim}=work
  const {p,high}=brewery[0]
  const f=along(p[0],p[1]),x=dist(p[0],p[1])*.516
  const w=2.741, h=high+2.688
  body.get('render').box(0xcabca0,f,x,high+1.238,-.692,w*2,2.693,1.977)
  body.get('render').tri(0xbaaa92,f.pos(x-w,h,.302),f.pos(x,h+1.722,.302),f.pos(x+w,h,.302))
  for(const s of sides){
    const u=x+s*1.217
    casement(body,trim,shifted(f,0,.512),{x:u,width:1.129,y:high+.371,h:1.685,id:1447+s,frame:0xb9ac91})
    for(let i=-1;i<=1;i++)trim.wood.box(0xb9ac91,f,u+.499*i,high+1.218,.403,.053,1.744,.078)
    for(let i=-2;i<=2;i++)trim.wood.box(0xb9ac91,f,u,high+1.218+.41*i,.406,1.136,.056,.091)
    body.roof.quad(0x9b593e,f.pos(x+s*(w+.153),h,.477),f.pos(x,h+1.741,.477),f.pos(x,h+1.741,-5.616),f.pos(x+s*w,h,-4.57))
    rod(body.stone,sandstone,f.pos(x+s*(w+.176),h,.456),f.pos(x,h+1.745,.456),.111)
  }
  body.stone.box(lightStone,f,x,h-.039,.371,2*w+.419,.171,.218)
  outline(trim.stone,ledge,f,x,h+.553,.364,.326,.228,.062,16)
}

// The original mansion retained the king's cypher over the middle bay.
// The old mail coach arch stands a bay to the left of the central stair.
function factoryFront({body,trim}:YardWork){
  const f=along(porcelain[0].p[0],porcelain[0].p[1])
  // The seven-bay street elevation contracts to five bays above its
  // paired scrolls. Leave the low hip exposed at either end of the roof.
  const fp=porcelain[0].p
  const rear=along(fp[3],fp[2])
  const plan:[P,P,P,P]=[f.point(3.19,0),f.point(19.93,0),rear.point(19.572,0),rear.point(3.179,0)]
  const end=porcelain[0].high
  const stack=pitched(body,plan,end,porcelain[0].rise,0x684d3f,.113)
  for(const q of [.081,.492,.918])stack(q,0x92755e,.768)
  for(const [j,l] of plan.entries()){
    const r=plan[(j+1)%4]
    const g=along(l,r),len=dist(l,r),plaster=body.get('render')
    if(j===1||j===3){wall(plaster,0xcdad83,g,0,len,11.669,end);continue}
    const centres=j===0?[2.135,4.804,8.37,12.054,14.73]:[1,3,5,7,9].map(k=>len*k/10)
    wall(plaster,0xcdad83,g,0,len,11.669,12.31)
    wall(plaster,0xcdad83,g,0,len,13.997,end)
    let lo=0
    for(const [index,u] of centres.entries()){
      wall(plaster,0xcdad83,g,lo,u-.693,12.31,13.997)
      casement(body,trim,g,{x:u,width:1.386,y:12.31,h:1.687,id:1409+index+j*17,frame:0x765844,trim:0xc2b290})
      lo=u+.693
    }
    wall(plaster,0xcdad83,g,lo,len,12.31,13.997)
  }
  const centre=11.56,arch=15.328
  const c=0xe0c7a2,y=15.515
  for(const s of sides){
    const lip=centre+s*8.183
    const end=centre+s*11.111
    for(const u of [lip,centre+s*1.747,end]){
      const high=u===end?12.257:y-.643
      body.stone.box(c,f,u,high*.5,.086,u===end?.423:.618,high,.246)
      for(const h of [.214,1.048,4.356,11.708,high]){
        if(h>high)continue
        body.stone.box(c,f,u,h,.157,.787,.184,.333)
        trim.stone.box(sandstone,f,u,h+.135,.184,.841,.069,.389)
      }
      for(const d of sides)trim.stone.box(ledge,f,u+.211*d,7.967,.216,.038,6.991,.036)
    }
    const p=(a:number,h:number,n:number)=>f.pos(lip+s*2.888*a,11.73+h,n)
    for(let j=0;j<18;j++){
      const q=j/18,d=(j+1)/18
      const top=(t:number)=>3.517-3.011*Math.sqrt(t*(2-t))
      body.get('render').quad(0xc4ad8e,p(q,.094,.238),p(q,top(q),.238),p(d,top(d),.238),p(d,.094,.238))
      rod(body.stone,c,p(q,top(q),.322),p(d,top(d),.322),.099)
    }
    sphere(body.stone,c,f,lip,15.946,.197,.167,8,.239)
    body.stone.box(ledge,f,lip,15.682,.158,.49,.199,.567)
    const p0: P[]=[[.095,4.922],[.232,4.579],[.82,4.513],[1.416,4.468],[1.631,4.174],[1.519,3.913],[1.294,4.012],[1.418,4.224]]
    tongue(trim.stone,sandstone,f,arch,0,.394,p0.map(([u,h])=>[s*u,h]),.106)
    for(let j=0;j<5;j++)sphere(trim.stone,c,f,arch+s*(.263+.219*j),4.479-.01*j,.421,.097+j*.011,7)
    tongue(trim.stone,c,f,centre,y,.271,[[s*1.346,0],[s*.748,.278],[s*.611,.692],[s*.517,1.339],[s*.662,1.522],[s*.731,1.406]],.113)
  }
  for(const u of [5.325,7.994,15.244,17.92]){
    for(const h of [7.651,11.146]){
      const from=(t:number)=>f.pos(u+.866*Math.cos(t),h+.373*Math.sin(t),.133)
      for(let j=0;j<10;j++)rod(trim.stone,lightStone,from(j*Math.PI/10),from((j+1)*Math.PI/10),.077,6)
      raised(trim.stone,ledge,f,u,h+.318,.156,.198,.393,.111,.032)
    }
  }
  for(let j=0;j<17;j++){
    const u=4.054+.94*j
    outline(trim.stone,sandstone,f,u,14.812,.194,.244,.268,.047,12)
  }
  course(body.stone,lightStone,f,3.004,20.015,15.313,[[0,.039],[0,.306],[.068,.339],[.168,.447],[.227,.453],[.286,.051]])
  raised(body.stone,0xb39c7c,f,centre,16.125,.023,1.028,1.429,.269,.071)
  const pen=(points:P[])=>tongue(trim.iron,gold,f,centre,15.748,.321,points.map(([u,h])=>[-u,h]),.043)
  pen([[-.253,.043],[-.078,.719],[.243,.719],[.263,.589]])
  pen([[-.243,.376],[.071,.376]])
  pen([[-.156,.583],[.057,.022],[.293,.624]])
  crown(trim,f,centre,16.814,.264,.928,true)
  crown(trim,f,arch,4.467,.323,.876)
  legend(trim,f,arch,4.202,.561,2.597,.341,['DEN KGL. PORCELAINSFABRIK'],true)
  for(let j=0;j<3;j++)body.stone.box(granite,f,centre,.089+j*.091,.919-j*.278,2.234,.169+.182*j,.362)
}

function kilns({body,trim}:YardWork){
  const f=along(porcelain[5].p[0],porcelain[5].p[1])
  const x=8.581,n=-4.374,flue=body.get('red')
  // An iron-bound kiln with a tapering stack and four vents above the
  // roof. Firings were described on Fridays, so the stack is cold today.
  const profile:P[]=[[6.913,2.292],[9.391,2.032],[11.143,1.746],[13.909,1.156],[15.896,.731],[16.49,.708],[16.581,.775],[16.748,.784]]
  turnings(flue,0x764a32,f,x,n,profile,24)
  for(const [h,r] of profile.slice(1,-2))turnings(trim.iron,gunmetal,f,x,n,[[h-.121,r+.039],[h+.024,r+.049]],24)
  for(let j=0;j<4;j++){
    const u=x+.479*Math.cos(j*tau/4),z=n+.479*Math.sin(j*tau/4)
    turnings(flue,0x76513b,f,u,z,[[16.641,.31],[17.449,.281],[17.541,.347],[17.689,.341]],10)
    body.iron.post(gunmetal,f.point(u,z),17.621,17.696,.272,.264,10)
  }
  body.iron.post(0x302722,f.point(x,n),16.612,16.748,.754,.756,16)
  for(const s of sides)for(const centre of [2.78,14.458]){
    const a=centre+s*.843
    body.get('red').box(0x825435,f,a,3.336,.137,.366,6.703,.419)
    body.stone.box(0x795b43,f,a,.363,.224,.459,.746,.542)
    rod(trim.wood,0x684a38,f.pos(a,.187,.421),f.pos(a,2.961,.341),.119,6)
  }
  const mill=along(porcelain[8].p[0],porcelain[8].p[1])
  const h=7.433
  const u=7.929
  body.wood.box(0x463729,mill,u,5.347,.038,1.977,2.456,.117)
  for(const s of sides){
    const r=u+s*1.021
    body.wood.box(0x896143,mill,r,5.221,.121,.137,2.867,.219)
    body.wood.box(0x855b3d,mill,u+s*.448,5.341,.14,.898,2.223,.116)
    for(let j=0;j<7;j++)trim.wood.box(0x6c4830,mill,u+s*(.062+.134*j),5.341,.207,.016,2.139,.035)
  }
  body.wood.box(0x574431,mill,u,h,.877,.167,.214,2.281)
  rod(trim.wood,0x795234,mill.pos(u,h-1.302,.253),mill.pos(u,h-.09,1.605),.083)
  rod(trim.iron,gunmetal,mill.pos(u,h,1.92),mill.pos(u,3.217,1.92),.021)
  outline(trim.iron,gunmetal,mill,u,3.166,1.92,.109,.148,.019,10)
}

function books({body,trim}:YardWork){
  const {high,p}=school[0]
  const f=along(p[0],p[1])
  const x=dist(p[0],p[1])*.5
  for(const k of [-4,0,4]){
    const u=x+k*2.219,w=3.329
    body.stone.box(sandstone,f,u,high+.022,.101,w*2+.327,.179,.632)
    body.stone.box(ledge,f,u,high-.219,.063,w*2+.517,.158,.541)
    for(const s of sides){
      const a=u+s*w
      body.stone.box(0xc9baa1,f,a,high*.51,.061,.353,high,.261)
      for(const y of [.863,4.213,8.241,high-.466])trim.stone.box(ledge,f,a,y,.148,.431,.197,.295)
      if(!k){
        body.get('render').tri(0xcbb99a,f.pos(a,high,.166),f.pos(u,high+1.264,.166),f.pos(u,high,.166))
        rod(body.stone,lightStone,f.pos(a,high+.066,.226),f.pos(u,high+1.321,.226),.143,7)
      }
    }
    if(k){
      const at=(a:number,n:number)=>f.pos(u+w*a,high+1.063*(1-a*a),n)
      for(let j=0;j<18;j++){
        const a=j/9-1,d=(j+1)/9-1
        rod(body.stone,lightStone,at(a,.248),at(d,.248),.129,7)
        body.get('render').tri(0xc7b598,at(a,.167),at(d,.167),f.pos(u,high,.167))
      }
    }
    outline(trim.stone,lightStone,f,u,high+.47,.252,.614,.296,.057,16)
  }
  legend(trim,f,x,4.473,.278,5.288,.406,['DET KGL. WAISENHUUS'])
  legend(trim,f,x-8.887,4.071,.184,4.924,.452,['C. A. REITZELS BOGLADE'])
}

function enclosure({body}:YardWork){
  for(const [a,d] of backWalls){
    const f=along(a,d),len=dist(a,d)
    body.get('straw').box(0xbe9d73,f,len*.5,1.226,0,len+.043,2.488,.236)
    body.stone.box(ledge,f,len*.5,2.437,0,len+.158,.137,.327)
    body.roof.quad(0x8e452c,f.pos(-.15,2.506,-.236),f.pos(-.15,2.606,.221),f.pos(len+.15,2.606,.221),f.pos(len+.15,2.506,-.236),len*.41,.252)
  }
}

function workers(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  for(const [a,b,i,j] of [
    [lot(3.724,51.036),lot(3.916,52.364),2,7],
    [lot(22.313,58.301),lot(23.272,57.345),5,4],
    [lot(51.435,53.263),lot(52.884,53.03),4,2],
    [lot(24.261,115.319),lot(23.681,116.584),2,5],
  ] as const){
    resident(a,direction(a,b)+.043,i,'talk')
    resident(b,direction(b,a)-.231,j,'watch')
  }
}

export function factories(body:Work,trim:Work){
  const work={body,trim}
  for(const [index,list] of [brewery,porcelain,lodgings,school,springgade].entries()){
    list.forEach((v,i)=>range(work,v,313+100*index+7*i))
  }
  breweryFront(work)
  factoryFront(work)
  kilns(work)
  books(work)
  enclosure(work)
  courtyard(work)
  workers()
}
