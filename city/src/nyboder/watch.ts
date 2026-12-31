import {along,dist,frame,type Frame} from '../geometry'
import {elevation,onDuty,rows} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,legend,sides,shifted,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {pitched} from '../pitched'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {box,watch,watchShed} from './site'
import {watchBoard} from './terrace'
import {roofLight} from './tiles'
import {approach} from '../raeve77/school'

const tile=0xb35733,lime=0xefd9a8,stone=0xb6a089,white=0xf5ebca
const soot=0x493a2d,pine=0x846349,teal=0x406054,bronze=0x967446

// The pre-1856 naval ensign has two very long tails.
function ensign(w:YardWork,f:Frame){
  const cloth=new MarketCloth(),u=.191
  const red=0x932729
  function panel(a:number,b:number,top:number,bottom:number,dye:number,tip?:number){
    cloth.patch(Math.ceil((b-a)*2),5,(b-a)*u,{field:dye,trim:dye,braid:0},(s,t)=>{
      const x=a+(b-a)*s
      const y=top+(bottom-top)*t
      const r=tip===undefined?y:y+(tip-y)*s
      const q=x/17
      const p=f.pos(x*u*.933+.059,14.427-u*r-q*.654,q*.214*Math.sin(x*.746+r*.292))
      return {p,grain:[x*u,r*u],slack:2*q,hem:1}
    })
  }
  for(const [x,r] of [[0,3],[3,4],[4,8.5]]){
    for(const [y,b] of [[0,3],[3,4],[4,7]])panel(x,r,y,b,x===3||y===3?white:red)
  }
  panel(8.5,17,0,3,red,0)
  panel(8.5,17,4,7,red,7)
  cloth.mesh(w.body.group)
}

function bell(w:YardWork,f:Frame){
  const {wood,iron}=w.body
  const p=f.pos
  for(const s of sides){
    const x=s*1.064
    wood.box(pine,f,x,5.96,0,.248,12.01,.248)
    for(const d of sides)rod(wood,soot,p(x,0,d*1.196),p(x,8.364,0),.165,4)
    for(const y of [6.818,8.212,10.988,11.57])iron.box(soot,f,x,y,0,.277,.083,.281)
    const r=(u:number,y:number,n:number)=>p(u,12.148+y,s*n)
    wood.quad(0x73634b,r(-1.447,0,.442),r(-1.447,.214,0),r(1.447,.214,0),r(1.447,0,.442))
    wood.tri(pine,p(s*1.447,12.148,-.442),p(s*1.447,12.362,0),p(s*1.447,12.148,.442))
  }
  for(let i=0;i<24;i++)w.trim.wood.box(0x917455,f,-1.064,.371+i*.329,.173,.446,.044,.107)
  prop(box(f,-1.15,1.15,-1.241,1.241))
  wood.box(pine,f,0,11.954,0,2.786,.341,.724)
  wood.box(pine,f,0,11.106,0,2.32,.193,.227)
  for(const s of sides)rod(wood,soot,p(-1.425,12.15,s*.336),p(1.425,12.15,s*.336),.071)
  turnings(iron,bronze,f,0,0,[[9.873,.527],[9.925,.518],[9.968,.541],[10.022,.461],[10.134,.383],
    [10.481,.309],[10.529,.336],[10.574,.297],[10.72,.274],[10.814,.207],[10.868,.127],[11.03,.095]],18)
  turnings(iron,soot,f,0,0,[[9.878,.523],[10.021,.312],[10.137,0]],18)
  turnings(iron,soot,f,0,0,[[9.674,0],[9.724,.103],[9.821,.135],[9.908,.071],[10.189,.048]],10)
  rod(w.trim.wood,0xb39568,p(0,9.753,.04),p(.887,8.803,.132),.023)
  rod(w.trim.wood,0xb39568,p(.887,8.803,.132),p(.928,1.496,.136),.023)
  const mast=f.point(1.064,0)
  wood.post(soot,mast,11.61,14.928,.078,.042)
  turnings(iron,bronze,f,1.064,0,[[14.836,0],[14.928,.109],[15.046,0]],9)
  rod(iron,soot,p(.743,14.749,0),p(1.387,14.749,0),.026)
  iron.tri(soot,p(.614,14.749,0),p(.811,14.638,0),p(.811,14.86,0))
  ensign(w,frame(mast,1,0))
}

function doors(w:YardWork,f:Frame,x:number,paint:number,vent=false){
  const {wood,iron}=w.trim
  const rad=1.059,base=1.943,rise=.493
  const at=archFace(f,x,base,rad,rise)
  arch(w.body.stone,white,at,0,.192,.082,.211,11)
  for(const s of sides){
    w.body.stone.box(white,f,x+s*(rad+.095),base*.5,.135,.183,base,.224)
    for(let i=0;i<6;i++){
      const end=(t:number,d:number)=>f.pos(x+s*(rad*t+.005),base+rise*Math.sqrt(1-t*t),d)
      const a=i/6,b=(i+1)/6
      w.body.wood.quad(paint,f.pos(x+s*(rad*a+.005),0,.135),end(a,.135),
        end(b,.135),f.pos(x+s*(rad*b+.005),0,.135))
      const u=x+s*(rad*a+.005)
      wall(wood,soot,f,u-.006,u+.006,0,base+rise*Math.sqrt(1-a*a),.142)
    }
    for(const y of [.338,1.645]){
      iron.box(soot,f,x+s*.788,y,.149,.573,.052,.045)
      wood.box(0x563925,f,x+s*.053,y,.144,.06,.122,.037)
    }
    const ring=(u:number,v:number,r:number,i:number,d:number)=>
      f.pos(x+u*s+r*Math.sin(i*Math.PI/7),v+r*Math.cos(i*Math.PI/7),d)
    for(let i=0;i<14;i++){
      rod(iron,soot,ring(.154,.871,.073,i,.198),ring(.154,.871,.073,i+1,.198),.016,4)
      if(vent)iron.tri(0x201e18,f.pos(x+s*.494,1.944,.153),ring(.494,1.944,.112,i,.153),ring(.494,1.944,.112,i+1,.153))
    }
    iron.box(0x33291f,f,x+s*.154,.945,.175,.094,.096,.073)
  }
  w.body.wood.box(0x382519,f,x,.967,.144,.034,1.934,.021)
}

// White rustication frames the wings and the deep, shaded sentry bay.
// The individual lintel blocks splay out from the openings below them.
function quoins(w:YardWork,f:Frame,x:number){
  for(let i=0;i<7;i++)
    raised(w.trim.stone,i%3?white:0xe6d7b6,f,x,.425+i*.348,-.036,.466,.342,.177,.024)
}

function lintel(w:YardWork,f:Frame,x:number,width:number){
  for(let i=-3;i<=3;i++){
    const p=(s:number,t:number,n:number)=>f.pos(x+(i+s*.486)*(width+.791*t)/7,2.669+.329*t,n)
    const n=i===0?.178:.138
    w.body.stone.quad(white,p(-1,0,n),p(-1,1,n),p(1,1,n),p(1,0,n))
    for(const s of sides)w.body.stone.quad(stone,p(s,0,n),p(s,1,n),p(s,1,-.027),p(s,0,-.027))
    w.body.stone.quad(stone,p(-1,0,n),p(-1,0,-.027),p(1,0,-.027),p(1,0,n))
  }
}

function watchRoof({body,trim}:YardWork){
  const {p,f,width,depth}=watch
  const roof=pitched(body,p,3.179,4.173,tile)
  // Keep the stove clear of the line of sight to the bronze bell.
  const top=roof(.146,0xc89662,.921)
  const x=(top[0]-f.x)*f.dx+(top[2]-f.z)*f.dz
  const hood=(i:number,d:number,r:number)=>{
    const a=i*Math.PI/12
    return f.pos(x+r*Math.cos(a),top[1]+r*Math.sin(a)-.024,-depth*.5+d)
  }
  for(let i=0;i<12;i++){
    body.stone.quad(lime,hood(i,-.451,.491),hood(i+1,-.451,.491),hood(i+1,.451,.491),hood(i,.451,.491))
    for(const s of sides){
      const d=s*.451
      body.stone.quad(white,hood(i,d,.491),hood(i+1,d,.491),hood(i+1,d,.344),hood(i,d,.344))
      body.wood.tri(0x382d27,hood(i,d*.78,.344),hood(i+1,d*.78,.344),hood(0,d*.78,0))
      trim.stone.quad(stone,hood(i,d,.344),hood(i+1,d,.344),hood(i+1,d*.78,.344),hood(i,d*.78,.344))
    }
  }
  const run=depth*.5+.331
  roofLight({body,trim},f,width*.532,3.179+4.173*.39,.331-run*.39,4.173/run,1.384)
}

export function guardhouse(w:YardWork){
  const {f,width,depth}=watch
  const centre=width/2
  const flank=3.276
  const {body,trim}=w
  const back=shifted(f,flank,-1.568)
  const recess=width-2*flank
  const openings=rows(recess,3,[[.824,1.299]],1.069)
  openings[1]={...openings[1],type:'door',tone:0x588579,y:.124,h:2.022,w:1.425}
  elevation(w,back,recess,{eave:3.164,paint:0xfff2d6,sash:white,base:.116},openings)
  watchBoard(trim,back,recess*.5)
  for(const s of sides)raised(trim.wood,0xaac0a2,back,recess*.5+s*.788,1.147,-.035,.152,2.121,.122,.023)
  trim.wood.box(0xaac0a2,back,recess*.5,2.205,.047,1.787,.137,.177)
  body.stone.box(stone,f,centre,.032,-.442,recess,.216,2.274)
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)
    raised(trim.stone,[0xb19a83,0x927c6a,0xb5ab96][(i+j)%3],f,flank+(i+.5)*recess/7,.127,.685-(j+1)*.744,
      recess/7-.011,.058,.736,.013)
  for(const s of sides){
    const x=centre+(width-flank)*.5*s
    const u=centre+recess*.5*s
    wall(body.get('render'),lime,f,x-flank*.5,x+flank*.5,-.047,3.18)
    const cheek=along(f.point(u,0),f.point(u,-1.588))
    wall(body.get('render'),0xe7d2ab,cheek,0,1.588,.082,3.17)
    body.stone.box(soot,f,x,.106,.017,flank,.278,.175)
    for(const d of sides)quoins(w,f,x+d*(flank*.5-.213))
    lintel(w,f,x,2.34)
    for(const h of [.512,.559,.924,1.103])
      trim.wood.box(pine,f,u-.613*s,h,h<.6?-.976:-1.192,1.136,h<.6?.067:.143,h<.6?.402:.058)
    for(const v of [.228,.94])trim.wood.box(soot,f,u-v*s,.267,-.968,.086,.467,.213)
    for(const v of [.228,.94])trim.wood.box(soot,f,u-v*s,.814,-1.237,.063,.732,.062)
  }
  doors(w,f,centre+(width-flank)*.5,0x855039)
  for(const h of [watch,watchShed]){
    const shed=h===watchShed
    const top=shed?3.012:3.182
    for(let i=1;i<4;i++){
      const a=h.p[i],b=h.p[(i+1)%4]
      const face=along(a,b),len=dist(a,b)
      if(!shed&&i===2){
        elevation(w,face,len,{eave:top,paint:lime,sash:teal},rows(len,4,[[.882,1.325]]))
      }else if(!shed||i!==3){
        wall(body.get('render'),lime,face,0,len,-.061,top)
        body.stone.box(soot,face,len*.5,.094,.038,len,.294,.136)
        course(body.stone,white,face,0,len,top,[[-.36,-.03],[-.321,.083],[-.241,.154],[-.148,.172],[-.062,.295],[-.01,-.039]])
        if(!shed)for(const x of [.208,len-.208])quoins(w,face,x)
      }
    }
    if(shed){
      wall(body.get('render'),lime,h.f,0,h.width,-.052,top)
      body.stone.box(soot,h.f,h.width*.5,.088,.022,h.width,.327,.137)
      doors(w,h.f,h.width*.475,0x86523c,true)
      dress(h.f)('oil',h.width-.406,2.629,.061,0,.625)
      pitched(body,h.p,top,1.483,0x90412d)
    }
  }
  body.stone.box(white,f,centre,2.994,-.786,width+.14,.283,1.752)
  course(body.stone,white,f,-.097,width+.097,3.179,[[-.228,.058],[-.212,.188],[-.153,.191],[-.115,.23],[-.098,.298],[-.041,.297],[-.004,-.08]])
  watchRoof(w)
  bell(w,shifted(f,width*.73,-depth-3.243))
  onDuty(f.point(4.128,.474),f.point(2.596,5),12,'sentry')
  onDuty(f.point(width+4.613,.92),f.point(width+5.413,1.61),13,'talk')
  onDuty(f.point(width+5.413,1.61),f.point(width+4.613,.92),7,'greet')
}

type Use='school'|'store'|'powder'

export function wings(w:YardWork,buildings:(typeof watch)[],use:Use){
  const powder=use==='powder',store=use==='store',school=use==='school'
  const eave=powder?5.367:store?4.418:6.336
  const paint=powder?0xb18564:store?0xd4b080:0xe7d3af
  for(const [j,{p}] of buildings.entries()){
    for(let i=0;i<4;i++){
      const a=p[i],b=p[(i+1)%4],f=along(a,b)
      const width=dist(a,b)
      const count=powder?3:Math.max(1,2*Math.floor(width/(store?9:5.82))+1)
      const lights=rows(width,count,school?[[.896,1.53],[3.768,1.56]]:powder?[[2.211,.791]]:[[.882,1.506]],powder?.346:1.146)
      for(let k=0;k<count;k++){
        const o=lights[k]
        const centre=k===count>>1
        if(i%2===0&&(centre||Math.abs(k-(count>>1))%10===0||store&&k%3===0)){
          lights[k]={...o,type:store?'hatch':'door',tone:store?0x644233:teal,
            y:store?0:.238,h:store?3.18:2.212,w:store?2.45:1.43}
        }else if(store||powder)o.type='cellar'
      }
      elevation(w,f,width,{eave,paint,sash:school?0xeee3c5:teal,drain:school},lights)
      if(school&&i===0)approach(w,f,width,lights,j)
      if(school&&i===0&&!j){
        legend(w.trim,f,width/2,2.894,.052,3.434,.462,['Søetatens Drengeskole'])
      }
    }
    const stack=pitched(w.body,p,eave,powder?4.579:store?2.927:3.526,store?0x93492e:tile)
    const n=store?0:powder?1:2
    for(let i=0;i<n;i++)stack((i+.5)/n,paint,.678)
  }
}
