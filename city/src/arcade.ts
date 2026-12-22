import type * as T from 'three'
import {Batch,frame,type Frame,type P,along,dist} from './geometry'
import {Work,sides,legend,shifted,wall} from './mason'
import {dress} from './models'
import {counter,shadeCounters} from './display'
import {raised,rod,course} from './moulding'
import {porticoHeight as level,exchangeAxis as axis,westCase,centreCase,eastCase,
  roundCase,counterDepth as offset,southFront,northFront,insideWall,bay} from './boursePlan'
import {across,down,ceiling} from './bourseInside'
import {panel,putty,teak,darkOak,ivory,cabinet,casing} from './joinery'
import {type Workshop,booth,cupboards,counterTopOnWall,colourVariation} from './booth'
import {cityPlan,richter,schubothe,jensen,furnishings} from './traders'
import {resident} from './crowd'
import {broadside} from './letterpress'
import {prop} from './world'
import {rectangle} from './placement'

const {point}=axis
const olive=0x84775a, sage=0x686b55, walnut=0x744930, drab=0x968367, green=0x4e5e52
const paint=[walnut,green,olive,drab,sage,0x92755a,0x5e4937]
function run(x:number,d:number){
  return shifted(down(offset*d,d),x*d,0)
}

function fixtures(parent:T.Group,u:number,name:string,make:(w:Workshop)=>void){
  const body=new Work(),trim=new Work(),shadows=new Batch()
  make({body,trim,shadows})
  shadeCounters(trim.group,shadows)
  body.finish(parent,name,point(u,0),57.3)
  trim.finish(parent,name+' details',point(u,0),25.7)
}

function sealed({body:b,trim:t}:Workshop,f:Frame,width:number,c:number,h:number){
  b.wood.box(c,f,0,level+h*.5,-.137,width,h,.251)
  b.wood.box(darkOak,f,0,level+.076,-.086,width,.152,.212)
  const count=Math.max(1,Math.round(width/1.211))
  for(let i=0;i<count;i++){
    const x=width*((i+.5)/count-.5)
    for(const [a,d] of [[.204,.251],[.618,.468]]){
      raised(t.wood,colourVariation(c,i),f,x,level+h*a,-.009,width/count-.117,h*d,.034,.023)
    }
  }
  b.wood.box(c,f,0,level+h-.127,-.093,width+.062,.269,.253)
  t.wood.box(0x9b8061,f,0,level+h-.05,.049,width+.084,.068,.103)
}

function westIsland(work:Workshop){
  const {body:b,trim:t}=work
  const head=3.111
  const v=westCase.map(([u,n])=>point(u,n))
  const f=shifted(along(v[3],v[0]),dist(v[0],v[3])/2,0)
  sealed(work,f,dist(v[0],v[3]),olive,head)
  sealed(work,across(westCase[1][0],-1),offset*2,olive,head)
  sealed(work,run(-9.97,1),7.147,olive,head)
  sealed(work,run(-8.647,-1),4.501,olive,head)
  b.wood.surface(darkOak,v,()=>level+head)
  // The office of the private marine insurers is listed on the exchange.
  // Position beside the meeting rooms follows Werner's description.
  const entrance=shifted(f,0,.097)
  cabinet(b,t,entrance,0,level,1.129,2.411,green,0x576a57)
  casing(b,t,entrance,0,level,1.137,2.418,0x9f9074)
  legend(t,entrance,0,level+2.807,.241,2.298,.274,['Sø-Assurance Contoir.'])
  cityPlan(t,entrance,-2.116,level+1.811,.046,1.581)
  const put=dress(f)
  put('empireChair',2.336,level,.476,-.048)
  prop(rectangle(f,2.336,.477,.463,.456))
  const wall=across(westCase[1][0],-1)
  legend(t,wall,0,level+2.288,.114,1.976,.247,['Bekjendtgjørelse.'])
  broadside(t,wall,0,level+1.679,.089,.686,.799,
    [[89,'Gibsafſtøbninger'],[58,'af'],[71,'Thorvaldsens'],[74,'Basrelieffer'],[19,''],
    [63,'faaes hos'],[81,'Antonettis Enke,'],[67,'Øſtergade Nr. 13.']])
}

function central(work:Workshop){
  const {body:b,trim:t}=work
  const [l,r]=centreCase
  const h=3.294
  // Six supports marking the footprint of the spire.
  for(const s of sides)for(const x of [-1.436,0,1.436]){
    const n=s*2.568
    b.wood.box(0x8c8169,axis,x,(level+ceiling)/2,n,.283,ceiling-level,.283)
    for(const d of [.128,.386]){
      b.wood.box(putty,axis,x,ceiling-d,n,.371,.114,.371)
    }
    const edge=shifted(axis,x,n)
    for(const side of sides){
      rod(t.wood,0x837864,edge.pos(0,ceiling-.827,0),edge.pos(side*.747,ceiling-.146,0),.089,7)
    }
  }
  const ends=[l,2.166,6.457,10.761,15.292,r]
  for(const s of sides){
    for(let i=0;i<ends.length-1;i++){
      const half=(ends[i+1]-ends[i])*.5
      const x=ends[i]+half
      const f=run(x,s)
      const silk=s===1&&i===1,book=s===1&&i===3,wares=s===-1&&i===4
      const c=silk?0x8c7157:book?0x595c42:wares?0x836043:paint[(i+(s>0?1:3))%paint.length]
      const open=silk||book||wares
      const d=booth(work,f,half*2,c,h,!open)
      if(silk)richter(work,d)
      if(book)schubothe(work,d)
      if(wares)jensen(work,d)
      if(s<0&&i===2){
        d.front('case',.978,-.024,-.009)
        d.front('bundle',-.158,.053,.04,.624)
        d.front('stationery',-.817,.042,-.144)
      }
    }
  }
  b.wood.box(0x565040,axis,(l+r)/2,level+h-.051,0,r-l,.092,2*offset-.09)
  for(const s of sides){
    const wall=across(s<0?l:r,-s)
    sealed(work,wall,2*offset-.186,0x705238,h)
    cabinet(b,t,shifted(wall,0,.043),0,level,1.236,2.349,0x5d442f,0x795b3e)
    casing(b,t,wall,0,level,1.236,2.349,0x997355)
    if(s===1)cityPlan(t,wall,1.977,level+1.641,.077,1.733)
  }
}

function eastIsland(work:Workshop){
  const {body:b,trim:t}=work
  const [l,r]=eastCase
  const width=r-l
  const h=2.997
  // Towards the stair one case ends in a lower curved counter.
  for(const s of sides){
    const edge=run((l+r)*.5,s)
    if(s===1){
      for(const side of sides)booth(work,shifted(edge,width*.25*side,0),width*.5,side===1?sage:drab,h,true)
    }else{
      booth(work,shifted(edge,width*.25,0),width*.5,walnut,h,true)
      const f=shifted(edge,-width*.25,0)
      const d=booth(work,f,width*.5,drab,h)
      d.front('case',-.717,-.018,.117)
      d.front('books',.178,.097,.097)
      d.front('stationery',.253,-.099,-.078)
      const s=d.shelf(1.151)
      s('case',-1.157,-.04,0,.865)
      for(let j=0;j<3;j++)s('stationery',.321+j*.314,.035,.104)
      d.shelf(1.808)
      d.shelf(2.237)
      d.put('broom',1.936,level,-.931,-.03,.957,0,-.213)
      d.put('stool',1.002,level,-1.254,.088)
    }
  }
  b.wood.box(0x6a5237,axis,(l+r)/2,level+h-.068,0,width,.124,offset*2)
  sealed(work,across(l),offset*2-.092,drab,h)
  const face=across(r,-1)
  sealed(work,face,offset*2-.115,sage,h)
  cityPlan(t,face,.041,level+1.83,.061,1.917)
  const curve=roundCase.map(([x,n])=>point(x,n))
  for(let i=1;i<curve.length;i++){
    const a=curve[i-1],q=curve[i]
    const edge=along(a,q)
    const w=dist(a,q)
    const f=shifted(edge,w/2,0)
    b.wood.box(0x938469,f,0,level+.478,-.048,w+.016,.953,.111)
    raised(t.wood,olive,f,0,level+.486,.008,w-.081,.634,.038,.024)
    b.wood.box(darkOak,f,0,level+.079,-.04,w+.039,.157,.147)
    b.wood.box(teak,f,0,level+.941,-.197,w+.017,.066,.451)
    if(i>2&&i<17&&i%2===0){
      const stock=counter(work.shadows,f,level+.975,-.186)
      stock(i===6||i===12?'books':'stationery',0,0,i*.353,.962)
    }
  }
  const put=dress(face)
  put('chest',-.506,level,.633,1.541)
  put('case',.371,level,1.347,-.126)
  put('empireChair',.783,level,1.734,-.173)
  resident(face.point(-.64,1.961),Math.atan2(face.dz,-face.dx)+.293,1,'wait')
}

function sideShops(work:Workshop){
  const {body:b,trim:t}=work
  const depth=insideWall+southFront
  for(let i=0;i<8;i++){
    const u=(i-4)*bay
    const l=i?u-bay*.5:-13.313,r=u+bay*.5
    const x=(l+r)/2,w=r-l
    const f=shifted(axis,x,southFront)
    const c=paint[(i+2)%paint.length]
    const height=level+3.066
    for(const s of sides){
      b.wood.box(c,f,s*(w*.5-.026),level+1.528,-depth*.5,.051,3.051,depth)
      t.wood.box(0x9e8a68,f,s*(w*.5-.031),level+1.528,-.046,.063,3.061,.115)
    }
    const display=i===3||i===5||i===6
    if(display){
      const drawers=counterTopOnWall(work,f,w-.086,.874,.68,c)
      if(i===5){
        drawers('coffeeCup',.787,.084,.331)
        drawers('saucers',.446,.059,-.119)
        drawers('coffeeCup',.83,-.124,-.423)
        drawers('pan',.101,.061,.783)
        drawers('pitcher',-.345,-.173,-.091)
        drawers('bowl',-.73,.018,-.63)
        drawers('lampChimney',-1.214,.097)
        drawers('saucers',1.224,-.127)
        resident(f.point(.174,-1.103),Math.atan2(f.dz,-f.dx)+.215,9,'watch')
      }else if(i===3){
        drawers('stationery',-.421,-.138,.254,1.136)
        drawers('ink',.615,-.072,-.31)
        drawers('calf',1.118,.019)
        const put=dress(f)
        put('empireChair',.337,level,-1.329,.048)
        put('chest',-.891,level,-1.624,.481)
      }else{
        drawers('rugs',-.621,.033,.007)
        drawers('rugs',.466,-.082,.141,1.077,0xe4dbba)
        drawers('bolts',1.029,-.081,1.678,.812)
        dress(f)('table',-.391,level,-1.377,.053)
        dress(f)('rugs',-.436,level+.805,-1.383,.15,1.324)
      }
    }else{
      const door=shifted(f,w*.258,-.079)
      const width=w*.34
      const left=-w*.5+.068,right=w*.258-width*.5-.154
      const centre=(left+right)*.5
      const span=right-left
      cabinet(b,t,door,0,level,width,2.336,c,colourVariation(c,i))
      casing(b,t,door,0,level,width,2.336,c)
      cupboards(work,shifted(f,centre,0),span,.893,.495,c)
      for(let j=0;j<=4;j++)b.wood.box(c,f,left+span*j/4,level+1.928,-.053,.046,2.047,.082)
      for(let j=0;j<5;j++)b.wood.box(c,f,centre,level+.878+j*.522,-.053,span+.036,.055,.086)
      const p=f.pos
      b.get('crownGlass').quad(0xc8d7cb,p(left,level+.889,-.056),p(left,height,-.056),p(right,height,-.056),
        p(right,level+.889,-.056),4,4)
      b.wood.box(c,f,w*.258,level+2.722,-.041,width+.348,.641,.107)
      if(i===1||i===4){
        dress(f)('table',-.491,level,-1.804)
        dress(f)('empireChair',.042,level,-1.063,.493)
        dress(f)('calf',-.416,level+.804,-1.81)
        dress(f)('ink',-.889,level+.801,-1.646)
      }
    }
    b.wood.box(c,f,0,height-.109,-.061,w+.003,.197,.173)
    t.wood.box(teak,f,0,height-.027,.013,w+.003,.063,.149)
  }
}

function windowSide(work:Workshop,s:number){
  const start=s>0?-13.309:10.948
  const end=s>0?37.509:37.623
  const width=end-start, count=Math.round(width/3.263)
  const span=width/count
  const low=s>0?northFront:southFront-.178
  const depth=insideWall-Math.abs(low)
  const h=level+.184
  const run=down(low,-s)
  const {body:b,trim:t}=work
  for(let i=0;i<count;i++){
    const x=start+(i+.5)*span
    const f=shifted(run,-s*x,0)
    const c=paint[(i*2+3)%paint.length]
    const put=dress(f)
    if(i===1||i===count-2||i===5){
      b.wood.box(0x967958,f,0,level+.089,-depth*.5,span,.19,depth)
      b.wood.box(0x684d2e,f,0,level+.081,-.019,span,.127,.072)
      if(i===5&&s>0){
        put('bornholm',-1.022,h,-1.367,.091)
        put('standur',-.303,h,-1.29,-.026)
        put('empireChair',.657,h,-.682,.293)
      }else furnishings(work,f,span,h,-1.02)
      continue
    }
    const height=i%3?.943:.886
    const stock=counterTopOnWall(work,f,span,height,.641,c)
    const y=level+height
    for(const e of sides){
      b.wood.box(c,f,e*(span*.5-.026),level+.604,-depth*.5,.052,1.216,depth-.037)
      b.wood.box(0x9a7850,f,e*(span*.5-.026),level+1.224,-depth*.5,.068,.035,depth+.003)
    }
    if(i%5===0){
      put('case',-.865,level,-1.714,.108)
      put('case',-.828,level+.343,-1.724,-.046)
      put('bundle',.234,level,-1.401,.314)
      put('sack',.914,level,-1.339,.048)
      stock('stationery',.76,-.022,.114)
    }else if(i%6===3){
      const board=counter(work.shadows,f,y+.043,-.283)
      b.wood.box(0x806344,f,0,y+.021,-.283,span-.045,.042,.641)
      board('rugs',1.144,-.016,-.066,.953)
      board('rugs',.55,.026,.051,.985,0xe1eccc)
      board('bolts',-.145,-.079,1.612,.99)
      board('books',-.771,.031,.047)
      board('balance',-1.261,-.031,.126,.72)
      put('stool',.47,level,-1.471,.322)
    }else{
      if(i%3===0)put('case',-.994,level,-1.109)
      if(i%2===0)put('stool',-.011,level,-1.371)
      if(i%4===2)stock('stationery',-.354,-.06,.056)
    }
  }
}

export function bazaar(parent:T.Group){
  fixtures(parent,-9.991,'Assurance',westIsland)
  fixtures(parent,7.004,'Boderne',central)
  fixtures(parent,29.027,'Østenden',eastIsland)
  fixtures(parent,0,'Søndre boder',sideShops)
  for(const s of sides)fixtures(parent,s>0?12:24,'Skabe ved vinduet',work=>windowSide(work,s))
}
