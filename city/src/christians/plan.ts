import {lehn,trees} from './lehnPlan'
import {holm,store,carriage,home} from './holmPlan'
import {salt} from './saltPlan'
import {limes,schoolPlot,yardWalls,yardWays} from './yardPlan'
import type {District,Flight} from '../district'
import {clamp,type P} from '../geometry'
import {axis,back,balcony,box,churchName,dais,end,ends,flank,floor,front,frontDoor,landing,
  lengths,local,marches,pews,porch,pt,rear,route,stair,steps,tower,vestry,visit,wing} from './site'

const walls=[
  box(-vestry,vestry,-front,-rear),box(-end,end,-back,-front),
  box(-2.127,2.127,-back,-5.475),box(-3.132,3.132,-back,-8.198),
  ...[-1,1].flatMap(s=>[
    box(s*(ends-.458),s*end,-back,front),box(s*1.72,s*ends,balcony-.447,front),
    box(s*(end-.015),s*(end+.437),-4.052,4.052),
    box(s*(end+.322),s*(end+1.326),-1.672,1.672),
    box(s*pews.left,s*pews.right,pews.first,pews.last),
    box(s*dais.half,s*ends,-back,lengths[0]),
    route([s*4.857,-back],[s*4.857,-8.254],[s*5.829,-7.227],[s*7.704,-7.227],[s*7.704,-back]),
    box(s*3.133,s*3.53,-7.576,-7.163),
    box(s*1.579,s*2.206,balcony-.744,balcony),
    box(s*1.059,s*2.164,back-.231,front+1.414),box(s*1.152,s*1.764,balcony-.009,back),
    box(s*2.108,s*wing,front,steps),
    box(s*(frontDoor-.102),s*tower,steps,porch+.081),
  ]),
]
function stairs(p:P){
  const [x,n]=local(p),d=Math.abs(x)
  if(d>wing+1||n< -back-.107||n>stair.n+stair.run+.882)return
  const down={dx:axis.dz,dz:-axis.dx}
  if(n>porch-.169&&d<=tower){
    const along=n-stair.n,wide=d-stair.half
    const dir=along>=wide?down:{dx:axis.dx*Math.sign(x),dz:axis.dz*Math.sign(x)}
    return {...dir,station:Math.max(along,wide),top:stair.rise,run:stair.run,drop:stair.rise,count:stair.count}
  }
  if(n>=steps-.121&&d>tower){
    const u=d-flank.centre,b=n-flank.n
    const dir=u-flank.half>b?{dx:axis.dx*Math.sign(x),dz:axis.dz*Math.sign(x)}:down
    return {...dir,station:Math.max(u-flank.half,b),top:flank.rise,run:flank.run,drop:flank.rise,count:flank.count}
  }
  if(n>=back-.385&&d<2.311){
    const m=marches[n>(marches[0].n+marches[0].run+marches[1].n)/2?1:0]
    return {...down,station:n-m.n,top:m.top,run:m.run,drop:m.rise,count:m.count}
  }
  if(n<dais.edge+.769&&d<dais.half){
    const r=dais.half-4.912
    const u=Math.max(0,d-4.912),v=Math.max(0,n+5.784),l=Math.hypot(u,v)
    const du=u*Math.sign(x)/(l||1),dv=v/(l||1)
    return {dx:du*axis.dx+dv*axis.dz,dz:du*axis.dz-dv*axis.dx,station:l-r+dais.run,top:floor+dais.height,
      run:dais.run,drop:dais.height,count:dais.count}
  }
}
function flight(p:P):Flight|undefined{
  const f=stairs(p)
  if(f&&f.station>-.647&&f.station<f.run+.634)return {...f,first:0}
}
function level(p:P){
  const f=stairs(p)
  if(f)return f.top-f.drop*clamp(f.station/f.run,0,1)
  const [x,n]=local(p)
  if(n>=-back-.011&&n<back&&Math.abs(x)<=ends)return floor
  if(n>back&&n<front&&Math.abs(x)<frontDoor)return landing
}
function blocked(p:P,y:number){
  if(y<2.6)return
  const [x,n]=local(p),d=Math.abs(x)
  if(n>store.start&&n<store.end&&x>=store.street-.076&&x<=store.yard+.076){
    if(y>3.013||((x<store.street+.735||x>store.yard-.735)&&y>2.664))return true
  }
  if(Math.abs(n-carriage)<1.513&&x>=home.street&&x<=home.yard&&y>2.936)return true
  if(y<3)return
  if(d>2.112||n<balcony-.776||n>porch+.194)return
  if(n<balcony+.492)return y>floor+2.473||d>1.161
  if(n<back-.147)return y>floor+2.48
  if(n<front+.146)return y>floor+2.512||d>1.063
  if(n>steps)return y>5.181||d>1.083
}

export const christiansTrees=[...limes,...trees].map(p=>pt(...p))
export const christians:District={
  sites:[{name:churchName,x:axis.x,z:axis.z,omit:['Christianshavns Kvarter:57'],footprints:walls},
    {name:'Frederiks Kirkegaard',x:pt(37.331,4.172)[0],z:pt(37.331,4.172)[1],omit:[],footprints:yardWalls},
    {name:'Borgerdydskolen',x:pt(63.53,34.171)[0],z:pt(63.53,34.171)[1],omit:[],footprints:[schoolPlot]},...salt.sites,...holm.sites,...lehn.sites],
  visits:[
    visit(churchName,[1.17,126.13],[0,9],-.263,
      'The church of the German congregation stands squarely across the end of Strandgade. Its sandstone tower rose in two campaigns, with the spire finished in 1770. The central steps lead to the church.'),
    visit('Kongestolen',[-11.782,-3.17],[-1.052,5.014],-.211,
      'Three tiers of private boxes surround a broad hall. The king’s box above the entrance faces the altar, pulpit and organ, stacked one above the other on the opposite wall.'),
    visit('Frederiks Kirkegaard',[49.57,-1.709],[19.783,4.413],-.231,
      'The larger burial ground still serves the congregation. Through the trees stand the south gable and the broad windows of the galleries. A second gate leads out to Lille Kongensgade.'),
    ...holm.visits,...lehn.visits,
  ],
  passages:[
    ...yardWays,...salt.passages,...holm.passages,...lehn.passages,
    route([1.173,60.123],[.74,36.57],[0,25.172],[0,21.03],[0,13.47],[0,6.57],[0,1.344],[0,-4.807]),
    route([-12.029,-4.738],[-12.073,4.917],[-6.392,4.89],[0,4.399],[6.457,4.918],[12.028,4.96],[12.084,-5.026]),
    route([-12,-2.085],[-3.508,-2.17],[.022,-2.168],[3.529,-2.201],[12.048,-2.124]),
  ],
  flight,level,blocked,
}
