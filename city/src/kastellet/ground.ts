import {CanvasTexture,type Group} from 'three'
import {Batch,type P,type V} from '../geometry'
import {bankSoil,markBank} from '../defence/banquette'
import {court,faces,gates,patrol,yard} from './banks'
import {lane as outerRoad} from '../frederik77/redoubt'
import {wheelRuts} from '../frederik77/planting'
import {citadelTracks} from '../patrouille/site'
import {citadelLimes,depots,sheds,houses,powder,ranks,church,command,wings,jail} from './plan'

// A single field keeps the worn paths legible across steep slopes. Let
// the city paving show through along the covered ways and under buildings.
export function ground(parent:Group){
  const mask=document.createElement('canvas')
  mask.width=mask.height=1024
  const g=mask.getContext('2d')!
  g.fillStyle='black'
  g.fillRect(0,0,1024,1024)
  g.setTransform(1.8,0,0,1.8,-640*1.8,1890*1.8)
  g.lineCap=g.lineJoin='round'
  function path(points:P[],width:number,tone='#dc0000'){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width*1.42
    g.strokeStyle='#680000'
    g.stroke()
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  const lane=(width:number,...points:P[])=>path(points.map(a=>court(...a)),width)
  path(patrol,2.88)
  path([[692,-1611],[730,-1612],[752,-1617],court(-131,24),court(-101,20)],3.16)
  path([[735,-1614],court(-143,-25),court(-115,-31),court(-80,-38)],2.8)
  path([[739,-1615],[746,-1616]],12.35,'#b30000')
  lane(4.5,[144,-144],[139,-108],[113,-82],[95,-80],[64,-73],[55,-79],[34,-97],[21,-99],[-10,-108],[-62,-106])
  lane(3,[-44,-197],[-42,-152],[-31,-118],[-19,-101])
  lane(3,[187,-109],[168,-103],[153,-105],[140,-108])
  lane(3,[-25,174],[-13,142],[-14,118],[-19,96],[-21,76])
  lane(3,[70,81],[106,85],[130,96],[143,119],[136,150])
  lane(3,[145,119],[148,84],[129,65],[116,38],[117,18],[117,-14],[129,-43],[136,-98])
  lane(3,[-52,-80],[-84,-74],[-118,-51],[-139,-35],[-142,0],[-132,39])
  lane(4,[-60,97],[-49,106],[-24,102],[14,96],[43,86],[72,78])
  lane(5,[-38,141],[-46,111],[-56,93],[-61,57],[-61,21],[-61,-67],[-44,-113])
  for(const s of [-1,1]){
    for(const x of [-30,-7,7,36,50,-65])lane(4.5,[x,0],[x,s*31],[x,s*(x>15?77:x< -50?69:94)])
    lane(5.5,[-19,0],[-18,s*87])
    lane(6.7,[24,0],[20.7,s*76],[28,s*95])
    lane(4,[62,0],[64,s*74])
    lane(3,[72,s*14],[89,s*19],[105,s*22],[105,s*78],[75,s*78])
    lane(2.1,[71,s*46],[102,s*46])
    lane(2.8,[83,s*17],[83,s*73])
    lane(3.1,[-68,s*61],[-90,s*51],[-97,s*37])
  }
  lane(31,[-98,0],[83,0])
  lane(13,[-18,-23],[-18,-43])
  lane(27,[98,-5],[98,5])
  for(const a of [51,66])lane(6,[a,-101],[60,-73],[67,-17],[68,83])
  lane(9.9,[52,-119],[47,-103],[26,-89])
  for(const f of gates){
    path([f.point(0,-29),f.point(0,-45),f.point(0,-52)],7.4)
    path([f.point(-11,-39),f.point(12,-39)],7)
  }
  path(outerRoad,6.42,'#d00024')
  citadelTracks(g)
  wheelRuts(g)
  for(const {at,scale} of citadelLimes){
    g.fillStyle='#650077'
    g.beginPath()
    g.arc(...at,1.4*scale,0,Math.PI*2)
    g.fill()
  }
  for(const {p} of [...ranks,...powder,...depots,...sheds,...houses,church,jail,command,...wings]){
    g.beginPath()
    for(const q of p)g.lineTo(...q)
    g.closePath()
    g.fillStyle=g.strokeStyle='#00ff00'
    g.lineWidth=2
    g.fill()
    g.stroke()
  }
  const map=new CanvasTexture(mask)
  map.flipY=false
  map.anisotropy=4
  const lawn=new Batch()
  const uv=([x,,z]:V):P=>[x,z]
  for(const {a,b,c} of faces){
    markBank(a,b,c)
    lawn.tri(0xffffff,a,b,c,uv(a),uv(b),uv(c))
  }
  lawn.surface(0xffffff,yard,()=>.029,p=>p)
  const turf=lawn.mesh(parent,bankSoil(map,-640,1890,1024/1.8,1024/1.8))
  if(turf)turf.name='Kastellet · voldgang og kirkeplads'
}
