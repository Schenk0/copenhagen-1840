import {along,dist,type Frame} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {pitched} from '../pitched'
import {outline,sphere} from '../trinity/carving'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {breakAt} from './lights'
import {ash,edge,ink,lead,plinth,roof,slab,stained} from './order'
import {axis,box,pt,side,span,yard} from './site'

function perimeter(w:Chapel){
  const {body,trim}=w
  const plants=shrubs(trim,axis,7156)
  for(let i=1;i<yard.length;i++){
    const a=pt(...yard[i-1]),b=pt(...yard[i]),f=along(a,b),d=dist(a,b)
    const h=i>1?2.871:3.162
    body.get('straw').box(0xb9a584,f,d*.5,h*.5,0,d+.208,h,.404)
    body.stone.box(slab,f,d*.5,.123,0,d+.233,.338,.484)
    const k=Math.ceil(d/4.29)
    for(let j=0;j<k;j++){
      const x=d*j/k
      body.get('straw').box(0xa58d6c,f,x,h*.5,0,.531,h,.683)
      trim.stone.box(ash,f,x,h-.035,0,.602,.16,.753)
    }
    body.wood.box(ink,f,d*.5,h+.024,0,d+.27,.103,.524)
    const top=body.roof
    for(const s of sides){
      const p=f.pos
      top.quad(roof,p(-.164,h+.189,0),p(d+.164,h+.189,0),p(d+.164,h,.337*s),p(-.164,h,.337*s),
        d*.541,.253)
    }
    rod(trim.wood,0x985442,f.pos(-.133,h+.189,0),f.pos(d+.133,h+.189,0),.064)
  }
  plants.row(-43.249,-35.174,-42.387,-47.271,.731,1.056)
  plants.row(-42.48,-48.128,-41.214,-58.225,.94,1.339)
  plants.row(-40.639,-60.912,-27.718,-56.945,.755,.994)
  plants.row(-37.516,-31.617,-37.645,-22.913,.436,.612)
  plants.finish()
}

// Shuttered hayloft and doors wide enough to take a carriage.
function boardedDoor(w:Chapel,f:Frame,x:number,h:number,n:number,r:number,height:number){
  const {body,trim}=w
  body.wood.box(0x302a20,f,x,h+height*.5,n-.127,2*r+.081,height+.016,.234)
  const p=f.pos
  for(const s of sides){
    const u=x+r*s*.5
    for(let j=0;j<8;j++){
      const a=x+s*(j+.5)*r/8
      trim.wood.box(j%3?0x4c554d:0x4c5241,f,a,h+height*.5,n+.032,r/8-.007,height-.116,.087)
    }
    const a=x+s*(r+.048)
    trim.wood.box(ink,f,a,h+height*.5,n+.04,.14,height,.203)
    for(const t of [.153,.854]){
      const y=h+height*t
      trim.iron.box(iron,f,u+s*r*.181,y,n+.096,r*.774,.064,.036)
      trim.iron.box(iron,f,a,y,n+.123,.129,.143,.111)
      for(let j=0;j<3;j++)sphere(w.fine.iron,lead,f,x+s*r*(.421+j*.239),y,n+.14,.023,6)
    }
    trim.wood.box(ink,f,x+.052*s,h+height*.5,n+.096,.097,height-.061,.084)
  }
  trim.wood.box(ink,f,x,h+height,n+.06,2*r+.239,.169,.207)
  trim.iron.box(iron,f,x-.147,h+height*.416,n+.142,.15,.233,.069)
  outline(w.fine.iron,lead,f,x-.139,h+height*.39,n+.197,.042,.071,.011,9)
  rod(trim.iron,iron,p(x-.215,h+height*.44,n+.204),p(x+.139,h+height*.44,n+.204),.032)
}

function serviceBlock(w:Chapel){
  const {body,trim}=w
  const a=-35.189,z=-36.265,v=-51.064
  const length=z-v,width=-span-a,h=6.779
  const fronts=[
    {f:side(a,z,1,0),d:width,xs:[1.623,width-1.618]},
    {f:side(a,v,0,1),d:length,xs:[1.636,4.527,10.218,13.139]},
    {f:side(-span,v,-1,0),d:width,xs:[1.676,width-1.669]},
  ]
  for(const [i,{f,d,xs}] of fronts.entries()){
    plinth(w,f,0,d,.222)
    const straw=body.get('straw'),lateral=i===1
    const c=0xc9ac83
    wall(straw,c,f,0,d,.233,4.092)
    if(i===2)boardedDoor(w,f,d*.5,.082,0,.813,2.788)
    else for(const x of (lateral?[2.536,7.422,12.129]:[1.819,4.947])){
      boardedDoor(w,f,x,.088,0,lateral?1.812:1.266,3.073)
    }
    breakAt(w,f,0,d,4.092,5.811,xs.map(x=>({x,w:1.148})),0xd1bb93)
    for(const x of xs)sash(body,trim,f,{x,y:4.092,width:1.148,h:1.719,frame:ink,id:871+x,small:true})
    if(lateral)boardedDoor(w,f,d*.5,3.918,.031,.797,2.247)
    wall(straw,c,f,0,d,5.811,h)
    course(trim.stone,edge,f,0,d,h-.336,[
      [-.011,-.081],[0,.081],[.06,.091],[.094,.143],[.194,.197],[.299,.282],[.382,.281],[.382,-.03],
    ])
    trim.wood.box(0x564738,f,d*.5,3.671,.054,d,.137,.216)
    for(const s of sides){
      const u=d*.5+s*(d*.5-.271)
      trim.get('straw').box(0xb09573,f,u,h*.5,.049,.491,h-.337,.124)
    }
    if(lateral){
      const p=shifted(f,d*.5,0)
      trim.wood.box(ink,p,0,h-.347,1.017,.257,.231,2.263)
      rod(trim.wood,0x665342,p.pos(.891,5.413,.083),p.pos(0,h-.411,1.516),.068)
      rod(trim.wood,0x665342,p.pos(-.891,5.413,.083),p.pos(0,h-.411,1.516),.068)
      outline(trim.iron,iron,p,0,h-.587,1.979,.118,.139,.043,12)
      rod(trim.iron,iron,p.pos(0,h-.637,1.969),p.pos(0,4.807,1.924),.015)
      outline(trim.iron,lead,p,0,4.759,1.928,.078,.099,.009,9)
      continue
    }
    trim.drain(f,width,1.824,423+i)
  }
  const ridge=pitched(body,[pt(a,v),pt(a,z),pt(-span,z),pt(-span,v)],h,3.015,0x984f35)
  ridge(.763,stained,.763)
  wall(body.get('straw'),0xa99473,side(-span,z,0,-1),0,length,0,h)
}

function stores(w:Chapel){
  const {body,trim}=w
  const f=side(-39.541,-55.131,1,0)
  const b=dress(f)
  b('roundwood',.328,.018,-2.131,.046,1.178)
  b('roundwood',.099,.044,-.593,-.147)
  b('roundwood',.332,.794,-1.741,-.033,.872)
  prop(box(-41.511,-36.867,-58.039,-54.893))
  const g=side(-37.934,-27.244,0,-1)
  const supply=dress(g)
  supply('cask',-2.117,.012,.786,.391)
  supply('cask',-1.393,.014,.811,-.828,.827)
  supply('washTub',-.968,.026,1.478,.817)
  supply('waterPail',-2.132,.012,1.417,.415)
  supply('broom',-.446,.031,.633,.182,.989,-.32)
  prop([g.point(-2.506,.133),g.point(-.573,.133),g.point(-.573,1.744),g.point(-2.506,1.644)])
  const cart=dress(axis)
  cart('barrow',-38.398,.024,-48.851,.094,.913)
  groundContact(pt(-38.398,-48.851),Math.atan2(axis.dz,axis.dx)-.094,3.427,1.413,.48)
  prop(box(-40.24,-36.585,-49.588,-48.141))
  const stall=side(-40.314,-35.076,-1,0)
  for(const s of sides){
    const u=s*1.94
    body.wood.box(0x63442c,stall,u,1.148,1.947,.16,2.431,.16)
    body.stone.box(slab,stall,u,.218,1.947,.31,.529,.298)
    rod(trim.wood,0x784e2f,stall.pos(u,1.463,1.973),stall.pos(u,2.481,.822),.083)
    rod(trim.wood,0x63442c,stall.pos(u,1.571,1.967),stall.pos(s*.971,2.272,1.967),.076)
  }
  body.wood.box(ink,stall,0,2.26,1.954,4.684,.238,.246)
  const p=stall.pos
  for(let j=-4;j<=4;j++)rod(trim.wood,0x704f35,p(j*.532,2.862,-.156),p(j*.532,2.278,2.568),.083)
  body.roof.quad(0xab603e,p(-2.465,2.963,-.174),p(2.465,2.963,-.174),
    p(2.465,2.318,2.592),p(-2.465,2.318,2.592),2.448,1.724)
  const store=dress(stall)
  store('chest',-.573,.018,1.042,1.493)
  store('wheel',1.701,.028,.668,.278,1.231,-.217)
  store('cask',.738,.027,1.162,.289)
  store('case',-1.348,.021,.973,.792)
  prop(box(-42.443,-38.197,-37.191,-34.712))
}

export function service(w:Chapel){
  perimeter(w)
  serviceBlock(w)
  stores(w)
}
