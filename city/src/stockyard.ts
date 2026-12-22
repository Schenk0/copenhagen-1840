import * as T from 'three'
import {type Frame,Batch,along,random} from './geometry'
import {woodQuay,eastQuay,timberBerths,nyboersBerths,approachBank} from './havenPlan'
import {prop,overheadGate} from './world'
import {resident} from './crowd'
import {barrow} from './carts'
import {stand,rectangle} from './placement'
import {dress} from './models'
import {shadeCounters,counter} from './display'
import {exchangeAxis,westEnd} from './boursePlan'

// Timber from Finland was sold across the bulwark. The guys are low at
// the edge. Stacks beneath them keep the walking lane clear of the ropes.
function timber(quay:Frame,ships:typeof timberBerths){
  const put=dress(quay),load=stand(quay)
  const rand=random(1321+ships.length)
  for(const [i,{u,ink,angle,length}] of ships.entries()){
    const x=u-angle*length*.636
    const light=ink===3||ink===7
    const scale=length*.026+.531
    const c=light?0xeed6aa:i%2?0xd4c9b9:0xe9ded3
    put(i%2?'deals':'roundwood',x,.006,.872,.038*(rand()-.5),scale,0,0,c)
    put(i%3?'lumber':'deals',x+.134,.006,2.369,.051*(rand()-.5),scale,0,0,c)
    prop(rectangle(quay,x,1.514,(i%3?4.304:3.37)*scale,2.913))
    for(const [n,h] of [[2.841,2.416],[4.231,2.832],[5.712,3.368]]){
      if(n>length*.305+.517)continue
      overheadGate(rectangle(quay,x,n,.89,1.544),h)
    }
    if(i===2||i===5){
      load('roundwood',x-.28,3.89,-.052,.977)
      put('axe',x+.331,.71,3.883,.211)
    }else if(i%2 && i%3) {
      put('hawser',x-.798,.958*scale,2.434,.006,.996)
    }
  }
}

export function portTrade(){
  const g=new T.Group()
  const shadows=new Batch()
  const f=woodQuay
  const get=stand(f),put=dress(f)
  const a=Math.atan2(f.dz,f.dx)
  timber(f,timberBerths)
  timber(eastQuay,nyboersBerths)
  // Two traders display nested wares on top of upturned casks.
  for(const [x,n] of [[97.65,2.861],[30.337,2.188]]){
    const show=counter(shadows,f,.879,n)
    for(const j of [0,1,2]){
      get('cask',x+.811*j,n,.71+j*1.14)
      if(!j)show('utensils',x,0,-.076,.891)
      if(j===1)show('nested',x+.803,0,-.03,.86)
      if(j===2)show('washTub',x+1.605,.011,.223,.907)
    }
    get('nested',x+2.49,n-.313,.442,1.03)
    get('washTub',x+2.63,n+.498,-.102,.875)
    get('case',x-.905,n-.195,.044,1.011)
    put('pail',x-1.071,.354,n-.148,.47,1.121)
    get('pail',x-.901,n+.346,-.913)
    resident(f.point(x+.44,n-1.064),Math.atan2(f.dz,-f.dx)+.057,x>40?4:3,'tend')
    resident(f.point(x+.27,n+1.163),a*-1-.08,x>40?9:11,'talk')
  }
  get('roundwood',68.789,1.193,.046,1.097)
  get('case',70.961,2.84,.113)
  put('case',70.931,.347,2.829,-.11,.947)
  get('cask',70.027,3.019,-.132)
  get('cask',69.817,2.228,.31)
  put('hawser',67.117,.009,2.729,.121,.867)
  get('sack',70.146,3.68,-.46)
  get('sack',70.591,3.611,.311)
  get('bundle',70.951,3.471,-1.336)
  get('lumber',56.16,1.91,.083,.933)
  put('saw',56.34,.898,1.823,.098)
  get('deals',44.65,1.28,-.022,1.056)
  get('cask',44.503,2.644)
  get('sack',44.435,3.257,.256)
  put('flagon',44.541,.881,2.658,-.529)
  get('cask',6.163,1.841)
  get('cask',6.971,1.643,.12,.941)
  get('case',7.31,2.389,.171)
  put('case',7.369,.35,2.391,.037)
  barrow(f.point(82.54,3.459),a+.033,'empty')
  barrow(f.point(24.815,3.78),a+.173,'cargo')
  barrow(f.point(111.016,4.104),a+.221,'cargo')
  for(const [u,n,to,v,c] of [
    [109.017,4.938,109.33,3.794,4],[109.15,3.563,109.017,4.938,2],
    [94.322,1.041,94.332,-3.18,3],[91.841,2.731,92.565,3.787,4],[92.814,3.839,91.841,2.731,5],
    [84.571,2.06,82.546,2.248,1],[81.952,1.966,84.571,2.044,3],
    [68.798,4.031,70,2.914,7],[64.89,3.354,63.15,2.714,3],
    [53.096,2.569,54,1.14,4],[42.109,2.686,42.664,3.881,4],[42.776,3.684,42.029,2.851,2],
    [25.001,2.198,26,3.91,3],[16.338,1.242,17.006,-4,4],[6.508,3.189,6.724,1.611,3],
    [5.146,2.457,6.508,3.189,8],
  ]){
    const p=f.point(u,n),q=f.point(to,v)
    resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),c,c%2?'watch':'talk')
  }
  const also=stand(eastQuay)
  for(const x of [25.973,61.17]){
    also('nested',x+1,2.268,.091)
    also('washTub',x,2.444,-.461,.843)
    also('cask',x,1.498,1.37)
    also('case',x-1.093,1.452)
    also('case',x-.922,1.957)
    resident(eastQuay.point(x+1.3,1.152),-a+Math.PI-.127,x<40?4:8,'watch')
    resident(eastQuay.point(x+.517,3.361),-a+.257,x<40?7:2,'talk')
  }
  const b=approachBank
  const tackle=stand(b)
  for(const x of [4.514,24.3,54.1,70.52]){
    tackle('cask',x,1.877,.847+x,1.02)
    tackle('case',x+.977,2.103,-.041)
    tackle('case',x+1.055,1.568,.126)
    tackle('bundle',x-.741,1.682,1.31)
    dress(b)('hawser',x+.977,.353,1.802,-.099,.875)
  }
  for(const [x,n,heading,id] of [[21.115,1.575,1.7,4],[25.631,3.202,1.014,2],
      [26.775,2.633,-1.06,3],[62.14,1.616,.661,4],[38.632,2.241,2.611,6],[39.18,3.133,-.664,5]]){
    resident(b.point(x,n),heading,id,'talk')
  }
  // Visitors at different levels of the sloping approach.
  const west=westEnd
  const look=(u:number,n:number,x:number,d:number,id:number)=>{
    const p=west.point(u,n),q=west.point(x,d)
    resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),id,'talk')
  }
  look(1.816,3.176,1.377,4.36,2)
  look(1.377,4.36,1.816,3.176,5)
  look(-3.346,18.621,-3.95,19.812,6)
  look(-3.95,19.812,-3.346,18.621,10)
  look(8.157,25.79,7.165,25.113,3)
  look(7.165,25.113,8.157,25.79,5)
  look(4.799,30.493,5.2,31.716,9)
  look(5.2,31.716,4.799,30.493,7)
  const front=along(exchangeAxis.point(-63,9.5),exchangeAxis.point(63,9.5))
  const stores=stand(front)
  for(const [x,gap] of [[4.92,1.092],[38.732,1.2],[91.114,1.221]]){
    stores('cask',x,gap+.154,.631)
    stores('cask',x-.384,gap-.617,.223,.963)
    stores('case',x+.841,gap+.218,.024,.82)
    stores('case',x+.919,gap-.192,-.111)
    stores('sack',x+.422,gap-.644,.104)
  }
  resident(front.point(6.82,1.961),3.761,5,'watch')
  resident(front.point(40.751,1.878),-1.272,3,'talk')
  resident(front.point(41.849,1.122),-.842,1,'wait')
  shadeCounters(g,shadows)
  return g
}
