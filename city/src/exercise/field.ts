import {CatmullRomCurve3,Vector3} from 'three'
import {random,type P} from '../geometry'
import {local,pt} from '../frelsers/site'
import {local as toField} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import {boards,exerciseCanter,exerciseWalk,exerciseTrees,peas,stacks} from './site'

const r=random(84134)
export const exerciseBeds:Bed[]=[]
function shrub(at:P,w:number,h:number,tone:number){
  const [u,n]=toField(at)
  exerciseBeds.push({u,n,w,h,y:.035,tone,angle:6.28*r(),gain:.653+r()*.411})
}
for(const {at,scale} of exerciseTrees){
  const [x,n]=local(at)
  for(let i=0;i<6;i++){
    const a=6.28*r(),d=r()*2.68*scale
    shrub(pt(x+d*Math.cos(a),n+d*Math.sin(a)),.862+r()*.894,.344+r()*.689*scale,
      i%3?0x9dbc65:0xc2b573)
  }
}
for(const f of peas)for(let i=0;i<12;i++)
  shrub(f.point(i*.89,(i%2?.288:-.292)),.548+r()*.49,.394+r()*.979,0x93bd70)

// A coppice of low osiers and dry, wind-bleached clumps along the former marsh.
for(const [x,n,w,h] of [[288,-85,8,2],[275,-172,12,3],[295,-224,11,2],[238,-211,5,4],
  [331,-177,3,7],[337,-258,6,6],[311,-150,8,2],[276,-42,7,3],[92,-187,9,3]]){
  for(let j=0;j<20;j++)shrub(pt(x+w*(r()-.5),n+h*(r()-.5)),.351+r()*1.34,.173+r()*.769,
    r()<.59?0xc7b160:0x9ea862)
}

// Grass escapes the horses along the rails, in the corners of the field
// and in the patches between the tracks. Leave the trodden paths clear.
for(const row of boards){
  const [x,n]=row[0],[u,v]=row.at(-1)!
  for(let j=0;j<24;j++){
    const t=r()
    shrub(pt(x+t*(u-x)+r()-.5,n+t*(v-n)+r()-.5),.391+.66*r(),.116+.318*r(),
      r()<.49?0xc1ac61:0x9cad57)
  }
}
for(const [x,n] of [[169,-101],[193,-98],[221,-106],[237,-100],[226,-82.4],[200,-119.9],
  [187,-83],[157,-119],[270,-57],[286,-142],[155,-132],[211,-142],[149,-57],[325,-151]]){
  for(let i=0;i<13;i++)shrub(pt(x+8*(r()-.5),n+3*(r()-.5)),.414+.791*r(),
    .081+.178*r(),r()<.52?0xae954a:0xb8a66a)
}

// Use the very same closed spline as the horses. Heavier traffic polishes the inside
// of the ring. Grass survives in the centre and between the two wheel ruts.
export function exerciseWear(g:CanvasRenderingContext2D){
  const rnd=random(342062)
  function track(width:number,points:P[]){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    for(const [w,c] of [[2.42,'#84004462'],[1.735,'#a70039a7'],[1.253,'#bf001ec3'],[.86,'#da0011'],[.495,'#dd0030']] as const){
      g.strokeStyle=c
      g.lineWidth=w*width
      g.stroke()
    }
  }
  g.save()
  g.fillStyle='#38001641'
  g.beginPath()
  g.ellipse(203,-102,52,25,0,0,2*Math.PI)
  g.fill()
  for(const p of [exerciseCanter,exerciseWalk]){
    const curve=new CatmullRomCurve3(p.map(q=>new Vector3(...local(q),0)),true)
    const points=curve.getPoints(145)
    track(p===exerciseCanter?2.71:1.943,points.map(({x,y})=>[x,y]))
    for(const {x,y} of points)for(let i=0;i<7;i++){
      const d=(rnd()-.5)*5.304
      g.fillStyle=rnd()<.5?'#ed001084':'#64006675'
      g.beginPath()
      g.ellipse(x+d,y+(rnd()-.5)*4.27,.243+rnd()*.721,.156+rnd()*.438,3.141*rnd(),0,2*Math.PI)
      g.fill()
    }
  }
  track(2.87,[[158,-54],[184,-57],[207,-56],[253,-55],[283,-63]])
  track(4.44,[[252,-139],[260,-132],[267,-117],[268,-93],[258,-68],[202,-67]])
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=205.18+i*11.41+s*.83
      track(.624,[[x+rnd(),-53],[x,-60],[x,-65.11]])
    }
    const a=s*.81
    track(1.088,[[206+a,-142],[226+a,-157],[249+a,-186],[272,-194+a],
      [309,-194+a],[324+a,-195],[329+a,-218],[324+a,-245],[315+a,-273]])
  }
  track(1.65,[[313,-190],[319,-169],[313,-124],[301,-95],[286,-78]])
  track(1.723,[[41,-130],[56,-136],[64,-155],[61,-179],[76,-193],[85,-211]])
  for(const f of stacks){
    const p=local(f.point(0,0))
    g.fillStyle='#940073bf'
    g.beginPath()
    g.arc(...p,3.664,0,Math.PI*2)
    g.fill()
  }
  // Break up the long, otherwise clean swathes of sand with dust and turf.
  for(let i=0;i<595;i++){
    const x=135+rnd()*173,n=-41-rnd()*119,d=1+rnd()*6.38
    const blot=g.createRadialGradient(x,n,0,x,n,d)
    blot.addColorStop(0,rnd()<.5?'#e80050b8':'#0900577c')
    blot.addColorStop(1,'#42000d00')
    g.fillStyle=blot
    g.fillRect(x-d,n-d,2*d,2*d)
  }
  g.restore()
}
