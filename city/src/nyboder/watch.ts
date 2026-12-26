import {along,dist,frame,type Frame} from '../geometry'
import {elevation,onDuty,rows} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,legend,sides,shifted,wall} from '../mason'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {box,watch,watchShed} from './site'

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
    for(const y of [6.818,8.212,10.629,11.57])iron.box(soot,f,x,y,0,.277,.083,.281)
  }
  prop(box(f,-1.15,1.15,-1.241,1.241))
  wood.box(pine,f,0,11.954,0,2.786,.341,.724)
  wood.box(pine,f,0,10.698,0,2.32,.19,.219)
  for(const s of sides)rod(wood,soot,p(-1.425,12.15,s*.336),p(1.425,12.15,s*.336),.071)
  turnings(iron,bronze,f,0,0,[[9.515,.483],[9.581,.478],[9.638,.387],[9.879,.306],[10.207,.263],
    [10.295,.166],[10.509,.125],[10.641,.104]],18)
  turnings(iron,soot,f,0,0,[[9.52,.484],[9.516,.002]],18)
  sphere(iron,soot,f,0,9.451,0,.136)
  const mast=f.point(1.064,0)
  wood.post(soot,mast,11.61,14.928,.078,.042)
  sphere(iron,bronze,f,1.064,14.927,0,.095)
  ensign(w,frame(mast,.955,-.2965))
}

function doors(w:YardWork,f:Frame,x:number,paint:number){
  const {wood,iron}=w.trim
  const rad=1.096,base=2.013,rise=.627
  const at=archFace(f,x,base,rad,rise)
  arch(w.body.stone,white,at,0,.192,.082,.211,11)
  for(const s of sides){
    w.body.stone.box(white,f,x+s*(rad+.095),base*.5,.135,.183,base,.224)
    for(let i=0;i<6;i++){
      const u=(i+.5)/6,h=base+rise*Math.sqrt(1-u*u)
      w.body.wood.box(paint,f,x+s*rad*u,h*.5,.076,.175,h,.118)
    }
    for(const y of [.338,1.645]){
      iron.box(soot,f,x+s*.788,y,.149,.573,.052,.045)
      wood.box(0x563925,f,x+s*.053,y,.144,.06,.122,.037)
    }
    sphere(iron,soot,f,x+s*.138,.871,.186,.056)
  }
}

export function guardhouse(w:YardWork){
  const {f,width,depth,p}=watch
  const centre=width/2
  const flank=3.276
  const {body,trim}=w
  const back=shifted(f,flank,-1.568)
  const recess=width-2*flank
  const openings=rows(recess,3,[[.824,1.299]],1.069)
  openings[1]={...openings[1],type:'door',tone:teal,y:.124,h:2.022,w:1.425}
  elevation(w,back,recess,{eave:3.164,paint:0xc2aa7f,sash:white,base:.116},openings)
  legend(trim,back,recess/2,2.57,.055,1.793,.386,['Nyboders Vagt'])
  body.stone.box(stone,f,centre,.032,-.442,recess,.216,2.274)
  for(const s of sides){
    const x=centre+(width-flank)*.5*s
    const u=centre+recess*.5*s
    body.get('render').box(lime,f,x,1.576,-.803,flank,3.187,1.616)
    body.stone.box(soot,f,x,.106,.017,flank,.239,.102)
    for(const d of sides){
      for(let j=0;j<7;j++)trim.stone.box(j%2?lime:white,f,x+d*(flank*.5-.219),.316+j*.383,.036,.45,.363,.141)
    }
    body.wood.box(pine,f,u-.613*s,.531,-.976,1.136,.092,.402)
    for(const v of [.228,.94])trim.wood.box(soot,f,u-v*s,.267,-.968,.086,.467,.213)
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
      }else if(!shed||i!==3)wall(body.get('render'),lime,face,0,len,-.061,top)
    }
    if(shed){
      wall(body.get('render'),lime,h.f,0,h.width,-.052,top)
      doors(w,h.f,h.width*.475,0x774832)
      pitched(body,h.p,top,1.483,0x90412d)
    }
  }
  body.stone.box(white,f,centre,2.994,-.753,width+.14,.376,1.921)
  pitched(body,p,3.179,4.173,tile)(.5,lime,.891)
  bell(w,shifted(f,width*.73,-depth-3.243))
  onDuty(f.point(4.128,.474),f.point(2.596,5),12,'sentry')
  onDuty(f.point(width+4.613,.92),f.point(width+5.413,1.61),13,'talk')
  onDuty(f.point(width+5.413,1.61),f.point(width+4.613,.92),7,'greet')
}

type Use='hospital'|'school'|'store'|'powder'

export function wings(w:YardWork,buildings:(typeof watch)[],use:Use){
  const powder=use==='powder',store=use==='store',school=use==='school'
  const eave=powder?5.367:store?4.418:school?6.336:3.479
  const paint=powder?0xb18564:store?0xd4b080:school?0xe7d3af:0xe9dbbf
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
      if(!store&&!powder&&i===0&&!j){
        legend(w.trim,f,width/2,2.894,.052,3.434,.462,[school?'Søetatens Drengeskole':'Søetatens Hospital'])
      }
    }
    const stack=pitched(w.body,p,eave,powder?4.579:store?2.927:3.526,store?0x93492e:tile)
    const n=store?0:powder?1:school?2:6
    for(let i=0;i<n;i++)stack((i+.5)/n,paint,.678)
  }
}
