import type {Group} from 'three'
import {dist,inside,random,type P} from '../geometry'
import {landscape} from '../defence/grass'
import {axis,pt} from '../rosenborg/site'
import {local} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import {avenue,bath,faces,guard,guardRide,lucie,promenadeSpurs,slopes,spa,stroll,
  voldLevel,voldTrees,walkLength,wash} from './site'

export function westBanks(g:Group){
  const paths=[{points:avenue,width:4.811}]
  function trail(width:number,points:P[]){paths.push({points:points.map(local),width})}
  for(const a of slopes)trail(3.13,a)
  for(const [i,a] of promenadeSpurs.entries())trail(i===3?3.161:1.961,a)
  // Dust is strongest under the horse and along both entries into
  // the school. A strip of turf still survives up against the rails.
  trail(4.713,[...guardRide,guardRide[0],guardRide[1]])
  trail(3.773,[guard.point(-8,24),guard.point(-8,14),guard.point(-13,6),
    guard.point(-18,-5),guard.point(-16,-16),guard.point(-16,-27)])
  trail(3.248,[guard.point(34,1),guard.point(21,-2),guard.point(4,-12),guard.point(1,-25)])
  trail(2.17,[[-21,642],[-32,647],[-43,652],[-51,665],[-36,685]])
  trail(1.659,[[-50,635],[-42,637],[-38,645],[-43,652],[-43,661],[-35,671]])
  trail(3.64,[[-20,649],[-12,661],[-8,667],[-6,681]])
  const {grass:cover}=landscape(g,{columns:2048,lines:493,offsetU:-34,offsetN:1324,scale:1.93,
    paths,yards:[lucie,{at:local([-297,476]),post:true}],rows:voldTrees,
    toLocal:local,axis,faces,name:'Vestervold'})
  function grass(u:number,n:number){
    const p=pt(u,n)
    if(!cover(u,n)||p[0]>-59&&(inside(p,wash.p)||inside(p,spa.p)))return
    return voldLevel(p)
  }

  const plants:Bed[]=[],r=random(101859)
  function thorns([x,z]:P,span:number,h:number){
    for(let i=0;i<8+3*span;i++){
      const a=6.283*r(),k=Math.sqrt(r())
      const u=x+span*k*Math.cos(a),n=z+span*.689*k*Math.sin(a)
      const y=grass(u,n)
      if(y===undefined||y<.24||dist(lucie.at,[u,n])<19.37)continue
      plants.push({u,n,y:y-.053,w:.9+.642*r(),h:(.372+.728*r())*(1.12-.57*k)*h,
        angle:6.283*r(),gain:.639+.458*r(),tone:r()<.57?0xb9c472:0x9ec173})
    }
  }
  for(let m=65;m<walkLength-24;m+=8.844+r()*7.728){
    if(m>256&&m<351)continue
    thorns(stroll(m,r()<.451?-8.961:8.717),2.02+2.931*r(),1.174+.873*r())
  }
  for(const [x,z,r,h] of [
    [-804,164,5,1.134],[-790,189,6,1.764],[-756,184,5,2.218],[-724,201,4,1.283],
    [-739,171,6,2.174],[-702,193,7,1.44],[-650,184,4,1.28],[-548,325,6,2.17],
    [-568,333,5,1.26],[-561,305,6,1.81],[-588,294,6,1.39],[-527,357,7,1.92],
    [-539,336,4,1.42],[-493,337,7,1.63],[-499,303,7,1.72],[-477,345,6,1.94],
    [-520,285,5,1.75],[-614,218,3,1.41],[-357,385,6,1.53],[-258,525,4,1.91],
    [-65,642,3,1.42],[-65,629,4,1.67],[-97,635,7,1.55],[-57,673,3,1.842]
  ])thorns(local([x,z]),r,h)
  for(const [x,z] of [[-45,661],[-38.38,647],[-57,637],[-33,642],[-28,646],[-49,655],[-54,661]]){
    for(let j=0;j<14;j++){
      const [u,n]=local([x+3.46*r()-1.73,z+2.31*r()-1.15])
      const y=grass(u,n)
      if(y!==undefined)plants.push({u,n,y:y-.011,w:.658+r()*.493,h:.417+.772*r(),angle:r()*6.283,
        gain:.891+.428*r(),tone:r()<.54?0xbad383:0xd9be78})
    }
  }
  for(const x of [-11.34,-8.256]){
    const a=x===-11.34?10.51:-12.557
    for(let i=0;i<27;i++){
      const [u,n]=local(bath.point(x+r()*1.04,a+i*.137+.245*r()))
      const y=grass(u,n)
      if(y!==undefined)plants.push({u,n,y:y-.015,w:.438+.439*r(),h:.192+.289*r(),
        gain:.854+r()*.292,angle:r()*6.283,tone:i%2?0xa9bb62:0xa9c776})
    }
  }
  return {plants,grass}
}
