import {barrow} from '../carts'
import {along,type Frame} from '../geometry'
import {writingDesk} from '../ledger'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand,rectangle} from '../placement'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {onDuty,pine} from '../holmen/yard/exterior'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {north,quay as g} from './fronts'
import {backHouse,boundary,shed,sideHouse,store} from './lille'
import {yardWalls} from './yardPlan'

export function enclosure({body,trim}:YardWork,edges:ReturnType<typeof yardWalls>){
  for(const [j,{f,w}] of edges.entries()){
    const top=2.651+j%3*.243
    const brick=body.get(j%2?'red':'straw')
    for(const s of sides){
      wall(brick,j%2?0xa16443:0xd3ab80,f,0,w,-.066,top,s*.116)
      const p=(u:number,z:number)=>f.pos(u,top+z*.108,(1-z)*.201*s)
      body.roof.quad(0x9a4930,p(0,0),p(0,1),p(w,1),p(w,0),w*.521,.154)
    }
    const bays=Math.ceil(w/4.274)
    for(let i=0;i<bays;i++){
      const u=w*i/bays
      body.stone.box(0x96836a,f,u,top*.5,0,.313,top,.419)
      trim.stone.box(0xc0ad87,f,u,top-.026,0,.388,.166,.571)
    }
    body.stone.box(0x7d6953,f,w*.5,.087,0,w,.276,.301)
  }
}

// The clerk writes beside the consignments. The quill dips at the
// coordinates shared with the stationery at the exchange.
export function tally(f:Frame){
  const put=dress(f)
  put('table',0,0,-.284,0,[1.3,1.207,.944])
  prop(rectangle(f,0,-.284,1.421,.644))
  const clerk=writingDesk(f,(name,x,z=0,turn=0,k=1)=>put(name,x,.965,-.284+z,turn,k))
  put('volumes',.532,.965,-.199,.415,.716)
  onDuty(clerk,f.point(-.198,.313),2,'write')
  onDuty(f.point(.871,.664),clerk,5,'watch')
}

function airing(work:YardWork){
  const line=along(g(149.623,28.317),g(162.49,25.423))
  const p=(x:number)=>line.pos(x,3.911-.022*x-.451*Math.sin(x*.318),1.248)
  const put=dress(line)
  for(const x of [0,10]){
    rod(work.body.wood,pine,line.pos(x,0,1.248),line.pos(x,4.163,1.248),.053,7)
    prop(rectangle(line,x,1.248,.122,.11))
  }
  for(let i=0;i<27;i++)rod(work.trim.wood,0x563e26,p(i*10/27),p((i+1)*10/27),.012,5)
  for(let i=0;i<7;i++){
    const u=.81+1.383*i
    const slope=Math.atan2(p(u+.5)[1]-p(u-.5)[1],1)
    put(i===1||i===4?'towel':'sheet',u,p(u)[1],1.248,0,[.924,1.692+(i%3)*.153,1.181],0,slope,
      [0xf8f2de,0xfffcf6,0xced3db,0xeccba1,0xe9dcc9,0xf8edcc,0xfffefa][i])
  }
}

export function merchant(work:YardWork){
  office(work,sideHouse,{bays:6,eave:7.311,rise:2.718,paint:0xc69e67,door:2,chimney:[.341,.764]})
  office(work,backHouse,{bays:4,eave:6.482,rise:2.569,paint:0xc7ae84,door:3,wood:true})
  enclosure(work,yardWalls(boundary))
  warehouse(work,store,{bays:4,eave:6.394,rise:2.407,paint:0xc69762,upper:true,hatches:[1,3],frame:0x5f4633})
  timberHall(work,shed,4,3.267,1.966,0x776245)
  const lay=stand(north),put=dress(north)
  lay('cask',146.593,33.549,.214,1.145)
  lay('cask',147.617,33.017,.788)
  lay('cask',147.374,33.928,.413)
  lay('case',146.987,32.715,.041,.927)
  put('sack',146.872,.325,32.686,.358)
  put('basket',146.614,.993,33.367,.162,.876)
  tally(along(g(148.158,36.131),g(146.313,36.179)))
  lay('deals',158.611,40.734,-.098,.922)
  lay('cask',161.334,40.212,.177)
  barrow(g(159.97,31.768),-.914,'cargo')
  onDuty(g(161.47,31.987),g(160.114,31.452),3,'watch')
  lay('nested',151.291,28.691,.962)
  lay('washTub',152.413,28.792,.613,1.332)
  work.body.iron.post(0x544d37,g(152.413,28.792),.397,.426,.413,.396,24)
  onDuty(g(151.977,29.638),g(152.413,28.792),8,'brew')
  airing(work)
}
