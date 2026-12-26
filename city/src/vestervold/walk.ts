import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {outing} from '../defence/outings'
import {railwork} from '../defence/rail'
import {marketCart} from '../farm'
import {along,dist,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {office} from '../holmen/yard/houses'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {rectangle,stand} from '../placement'
import {stableHorse} from '../rider'
import {pt} from '../rosenborg/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {barrier,prop} from '../world'
import {climbs,guard,guardRails,saddlery,stroll,voldLevel,walkAt,walkLength} from './site'

const oak=0x775939,tar=0x47372c,pale=0xd6c6a4
export function handrails(w:YardWork,lines:P[][],colour:number,pickets=false){
  const {body,trim}=w
  for(const path of lines)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    const f=along(a,b),d=dist(a,b),n=Math.ceil(d/2.597)
    const at=(u:number)=>voldLevel(f.point(u,0))??0
    for(let j=0;j<=n;j++){
      const x=d*j/n
      body.wood.box(colour,f,x,at(x)+.545,0,.146,1.297,.143)
      if(!j)continue
      const u=x-d/n
      for(const h of pickets?[.292,.897]:[.427,1.112]){
        beam(body.wood,colour,f.pos(u,at(u)+h,.035),f.pos(x,at(x)+h,.035),.108,.133,0)
        trim.iron.box(0x302d28,f,x,at(x)+h,.097,.038,.044,.031)
      }
      if(!pickets)continue
      const count=Math.floor((d/n)/.176)
      for(let k=1;k<count;k++){
        const s=u+(d/n)*k/count
        const h=at(s)+1.085+.014*Math.sin(s*9.39)
        trim.wood.box(colour,f,s,h-.487,.101,.091,.982,.046)
        trim.wood.tri(colour,f.pos(s-.045,h,.124),f.pos(s,h+.083,.124),f.pos(s+.045,h,.124))
      }
    }
    barrier([a,b],'rail')
  }
}

export function seat(body:Work,f:Frame,length:number){
  const y=voldLevel([f.x,f.z])??0
  for(const s of sides){
    const x=(length*.5-.214)*s
    body.wood.box(tar,f,x,y+.188,0,.131,.684,.308)
    beam(body.wood,oak,f.pos(x,y+.314,-.184),f.pos(x,y+1.003,-.271),.092,.115)
    body.wood.box(0x896745,f,0,y+.453,s*.117,length,.071,.222)
  }
  body.wood.box(oak,f,0,y+.797,-.182,length,.173,.051)
  prop(rectangle(f,0,0,length,.493))
}

function panorama(w:YardWork){
  // The spectator comes up behind the short carriage guns. The raised
  // timber bed keeps both axles level across the undulations of the turf.
  for(const [x,z,u,v] of [
    [-784.66,184.56,-786,192],[-776.14,186.69,-778,194],[-767.43,188.41,-769,196]
  ]){
    const f=along([x,z],[u,v])
    let deck=0
    for(const side of sides)for(const edge of sides){
      deck=Math.max(deck,voldLevel(f.point(side*1.52,edge*1.26))??0)
    }
    deck+=.128
    w.body.wood.box(tar,f,0,deck-.341,0,3.271,.434,2.553)
    for(let j=0;j<10;j++){
      const x=(j-4.5)*.331
      w.body.wood.box(j%3?0x846448:oak,f,x,deck-.063,0,.324,.136,2.638)
      for(const s of sides)w.trim.iron.box(tar,f,x,deck+.006,s*1.208,.033,.019,.057)
    }
    carriage(w,f,deck)
    prop(rectangle(f,0,0,3.324,2.631))
  }
  seat(w.body,along([-736,193],[-743,192]),3.147)
  seat(w.body,along([-742,195],[-749,194]),2.981)
  onDuty([-777,182.73],[-781,194],12,'sentry')
  onDuty([-770.38,181.49],[-774.01,185.43],19,'watch')
  onDuty([-771.633,180.945],[-770.38,181.49],2,'talk')
  onDuty([-733.71,194.452],[-735.71,196],10,'watch')
  onDuty([-734.18,195.76],[-733.71,194.452],6,'talk')
  // Frame a second view back towards the mill at the end of the field.
  seat(w.body,along([-525.87,313.32],[-520.24,317.15]),2.883)
  onDuty([-546.41,325.78],[-549,323],8,'watch')
  onDuty([-545.89,324.834],[-546.41,325.78],5,'talk')
  onDuty([-564.57,349.05],[-572,371],2)
  onDuty([-562.984,349.429],[-564.57,349.05],7,'talk')
}

function school(w:YardWork,parent:Group){
  handrails(w,guardRails,0x806447)
  office(w,saddlery,{one:true,eave:3.532,rise:2.287,paint:0xc9a468,roof:0x864533,
    wood:true,bays:5,door:2,chimney:[.77]})
  const g=guard,put=dress(g),set=stand(g)
  const angle=Math.atan2(g.dz,g.dx)
  // Two unsaddled mounts and the grooming rail beyond the enclosure.
  for(const [x,q] of [[-2.37,4],[.581,2]]){
    const at=g.point(x,25.89)
    stableHorse(parent,at,.019,-angle-1.583,q)
    set('pail',x+.81,24.41,.331)
    put('hawser',x-.115,.039,23.1,.597,.512)
  }
  handrails(w,[[g.point(-4,24.21),g.point(2.2,24.21)]],tar)
  onDuty(g.point(-1.444,25.63),g.point(-2.218,25),3,'tend')
  onDuty(g.point(1.465,26.136),g.point(.49,25.98),12,'watch')
  for(const x of [-4.3,4.228,5.284]){
    set('cask',x,-24.273,.537*x,.986)
    if(x>0)put('bundle',x-.09,.855,-24.29,.35)
  }
  put('broom',7.141,.053,-24.62,0,1,.167,.319)
  set('waterPail',-3.018,-24.281)
  put('stool',-2.16,.038,-24.358)
  onDuty(g.point(5.41,-23.28),g.point(4.228,-24.273),5,'stoop')
  onDuty(g.point(1.72,-22.893),g.point(2,0),12,'sentry')
  onDuty(g.point(-.832,1.62),g.point(-21,9),13,'demonstrate')
  onDuty(g.point(11.57,21.266),g.point(9.47,20.14),9,'watch')
  onDuty(g.point(12.587,21.652),g.point(11.57,21.266),2,'talk')
  // Spare rails, striped at each end for judging the jumps.
  for(const x of [9.57,12.64]){
    w.body.wood.box(oak,g,x,.866,8,.117,1.745,.117)
    w.body.wood.box(tar,g,x,.126,8,.274,.197,1.065)
  }
  for(const h of [.31,.684]){
    for(let j=0;j<7;j++){
      const x=9.36+j*.494
      rod(w.body.wood,j%2?0x983d32:pale,g.pos(x,h,8),g.pos(x+.494,h,8),.062,8)
    }
  }
  prop(rectangle(g,11.07,8,3.43,.418))
}

function foot(){
  const cart=marketCart([-532.981,201.65],.427,3,'bundles')
  onDuty(cart.point(-.3,1.47),cart.point(-.28,0),3,'tend')
  onDuty(cart.point(1.04,1.673),cart.point(-.3,1.47),6,'talk')
  barrow([-540.671,200.362],.631,'cargo')
  onDuty([-542.476,199.417],[-540.671,200.362],4,'haul')
  const wagon=marketCart([-430.03,279.69],-2.322,0,'wicker')
  onDuty(wagon.point(-.582,1.346),wagon.point(2.761,0),24,'watch')
  onDuty(wagon.point(.571,1.791),wagon.point(-.582,1.346),11,'talk')
  onDuty([-369.289,344.268],[-371.1,345],9,'wait')
  onDuty([-370.542,344.679],[-369.289,344.268],2,'greet')
  barrow([-156.1,505.23],-2.366,'cloth')
  onDuty([-154.31,506.93],[-156.1,505.23],5,'watch')
  onDuty([-153.14,506.619],[-154.31,506.93],3,'talk')
  promenade([[-650,132],[-612,154],[-565,185],[-537,207],[-506,227],[-472,248],
    [-431,285],[-403,308],[-353,349],[-350,354],[-353,355],[-387,330],[-417,304],
    [-459,269],[-483,244],[-537,211],[-583,177],[-611,158],[-647,139],[-654,135]],626,[
    {at:11,clothes:[2,8]},{at:81,clothes:[11]},{at:204,clothes:[24]},
    {at:278,clothes:[4]},{at:357,clothes:[5,9]},{at:494,clothes:[12]},
    {at:555,clothes:[3]},{at:633,clothes:[5,11]}
  ])
}

export function walk(parent:Group){
  let from=61
  for(const [i,m] of [...climbs.map(([m])=>m),walkLength-26].entries()){
    railwork(parent,from,m-3.484,517+i,stroll,pt,(u,n)=>voldLevel(pt(u,n)))
    from=m+3.313
  }
  const views={body:new Work(),trim:new Work()}
  panorama(views)
  views.body.finish(parent,'Batterier og bænke',[-659,246],418)
  views.trim.finish(parent,'Voldens tømmer',[-730,201],195)
  const yard={body:new Work(),trim:new Work()}
  school(yard,parent)
  yard.body.finish(parent,'Gardens Ridebane',guard.point(0,0),405)
  yard.trim.finish(parent,'Ridetøj',guard.point(0,0),146)
  foot()
  for(const [i,[start,end]] of [[57,342],[356,587],[601,809],[828,1074]].entries()){
    promenade(outing(start,end,stroll),Math.round((end-start)*1.681),[
      {at:7+12*i,clothes:i%2?[12]:[8,2]},{at:67,clothes:i===1?[24]:[5,7]},
      {at:126,clothes:[11]},{at:224,clothes:[9,19],pause:[248,5.184]},
      {at:298,clothes:i%2?[6,10]:[3]},{at:351,clothes:[24]}
    ])
  }
  onDuty(walkAt(651,2.94),guard.point(0,0),9,'watch')
  onDuty(walkAt(652.376,3.14),walkAt(651,2.94),13,'talk')
  onDuty(walkAt(940,-2.62),walkAt(921,-32),12,'sentry')
}
