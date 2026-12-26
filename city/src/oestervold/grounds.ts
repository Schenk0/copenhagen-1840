import {CanvasTexture,type Group} from 'three'
import {Batch,type P,type V} from '../geometry'
import {soilMaterial} from '../rosenborg/meadow'
import {edge,shore,verge} from './bank'
import {oestervold} from './plan'
import {axis,gates,hussarRide,pt,route} from './site'

function picture(){
  const mask=document.createElement('canvas')
  mask.width=768
  mask.height=960
  const g=mask.getContext('2d')!
  g.setTransform(2,0,0,2,-960,3160)
  g.fillStyle='#28000e'
  g.fillRect(480,-1580,384,480)
  g.lineJoin=g.lineCap='round'
  function lane(points:P[],width:number,tone='#ef0020'){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  lane(route([0,13],[230,14],[350,13],[406,14]),6.17)
  for(const u of gates)lane(route([u,4],[u,16]),5.33)
  lane(route([304,35],[369,43],[388,45],[393,17]),13.442,'#bb0048')
  lane(route([280,15],[310,21],[340,22],[395,28]),12.913,'#c20051')
  lane(route([318,16],[319.4,39.6],[319.4,61],[331,68]),5.478)
  lane(route([382,15],[379.4,46],[380,68],[395,74],[414,91]),4.324)
  lane(route([62,14],[46,27],[61,49],[89,76],[100,101]),3.196)
  lane(route([126,14],[157,41],[187,57],[206,55],[254,53],[281,57],[317,60.9]),3.17)
  lane(route([53,33],[93,45],[117,42],[157,41]),2.83)
  lane(route([150,14],[149,32],[114,40],[100,38],[77,21]),3.616)
  lane(route([208,71],[290,70]),24.357,'#9b0035')
  lane([...hussarRide,hussarRide[0]],5.169)
  lane(edge.map(([u,v])=>pt(u,v-13.59)),2.966)
  lane(route([16,5],[34,19],[70,72]),3.11)
  lane(route([175,19],[182,58],[184,90]),2.561)
  lane(route([259,72],[269,83],[280,107],[288,112]),2.889)
  lane(route([407,14],[407,57],[401,89],[409,124]),4.318)
  for(const s of oestervold.sites)for(const p of s.footprints){
    g.beginPath()
    for(const a of p)g.lineTo(...a)
    g.closePath()
    g.fillStyle=g.strokeStyle='#00ff00'
    g.lineWidth=1.391
    g.stroke()
    g.fill()
  }
  const map=new CanvasTexture(mask)
  map.flipY=false
  map.anisotropy=4
  return map
}

// Join rows at the bends in the shoreline. The paths in the material
// and the walker's eye height both follow these cross sections.
export function meadow(parent:Group){
  const skin=new Batch()
  const values=[0,2,4.2,6,8.35,10.5,11.86,14.44,16.3,18.3,20,22.58,24.38,26]
  function row(u:number){
    const limit=shore(u)
    const p=values.map(d=>axis.pos(u,verge(u,d),limit-d))
    p.push(axis.pos(u,.028,7.636))
    return p
  }
  const uv=([x,,z]:V):P=>[x,z]
  const tri=(a:V,b:V,c:V)=>skin.tri(0xffffff,a,b,c,uv(a),uv(b),uv(c))
  let last=17.831,strip=row(last)
  for(const u of [...edge.slice(1,-1).map(a=>a[0]),405.624]){
    const count=Math.ceil((u-last)/2.261)
    for(let i=1;i<=count;i++){
      const next=row(last+(u-last)*i/count)
      for(let j=1;j<next.length;j++){
        tri(strip[j],next[j],next[j-1])
        tri(strip[j],next[j-1],strip[j-1])
      }
      strip=next
    }
    last=u
  }
  const mesh=skin.mesh(parent,soilMaterial(picture(),-480,1580,384,480))
  if(mesh)mesh.name='Esplanaden · Kastelsgraven'
}
