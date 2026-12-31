import {along,dist,inside,random,type P} from '../geometry'
import {drives,elevation,grade,grid} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {nearest} from '../world'
import {outer,outerStart,roadPoint} from './crossing'
import {western,eastern} from './redan'
import {amager} from './site'

function shape(g:CanvasRenderingContext2D,ring:P[]){
  g.beginPath()
  for(const p of ring)g.lineTo(...p)
  g.closePath()
}

// Preserve the original gate clearance just while the countryside is
// seeded. Changing those first few trees would replant distant suburbs.
export function sowing(g:CanvasRenderingContext2D){
  const back=along([1128,795],[1009,697]).point
  shape(g,[back(0,-14),back(0,14),back(28,14),back(28,-14)])
  g.fillStyle='#ff0000'
  g.fill()
}

// The road leaves the outer drawbridge at an angle on Sterm’s plan.
// Keep a broad turning place and a second, lighter arm along the bank.
export function amagerRoad(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  const at=(u:number,d:number)=>outer.point(u,outer.length+d)
  const way:P[]=[at(0,-2),at(0,7),at(-.11,14),at(-.48,18.6),at(-1.83,22.64),
    at(-4.42,25.29),at(-8.34,26.99),[1110,835.84],[1127,834.273],[1147,834],drives[3][1]]
  const turn:P[]=[at(0,1.27),at(-.83,5.61),at(-3.42,9.34),at(-7.23,11.67),
    [1103,821.353],[1107.53,818.341],[1110.01,812.996],[1111.71,806.895],
    [1113.79,801.33],[1116.89,796.726],[1120.87,794.19],[1124.88,793.479],
    [1129,795],[1135,799.768],[1144,807.327],[1152,813.842]]
  const turning:P[]=[at(-4.42,25.29),at(-8.24,24.73),at(-10.31,21.42),at(-9.12,17.02),at(-5.6,13.27),at(-2.47,9.05)]
  const clear=(p:P)=>p[0]>=1080&&p[0]<=1179&&p[1]>=784&&p[1]<=849&&
    [way,turn,turning].some(line=>line.some((a,i)=>i>0&&dist(nearest(p,line[i-1],a),p)<6.13))
  for(let i=trees.length-1;i>=0;i--)if(clear(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--)if(clear(pt(plants[i].u,plants[i].n)))plants.splice(i,1)

  // Restore the continuous shore after sowing. The old straight road
  // otherwise runs out into the water and onto the side of the island.
  const coast=grid.shore.find(p=>inside([1116,787],p))!
  g.save()
  g.beginPath()
  g.rect(1084,754,58,54)
  g.clip()
  g.fillStyle='#ff0000'
  g.fill()
  shape(g,coast)
  g.fillStyle='#000000'
  g.fill()
  g.restore()

  g.save()
  g.lineJoin=g.lineCap='round'
  function lane(path:P[],width:number,carts=true){
    function track(w:number,tone:string,offset=0){
      g.strokeStyle=tone
      g.lineWidth=w
      g.beginPath()
      const marks=path.map(([x,z],i):P=>{
        const a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)]
        const n=(offset+.089*Math.sin(i*1.867))/dist(a,b)
        return [x+n*(b[1]-a[1]),z-n*(b[0]-a[0])]
      })
      g.moveTo(...marks[0])
      for(let i=1;i<marks.length-1;i++){
        const [x,z]=marks[i],[u,v]=marks[i+1]
        g.quadraticCurveTo(x,z,(x+u)*.5,(z+v)*.5)
      }
      g.lineTo(...marks[marks.length-1])
      g.stroke()
    }
    track(width+5.23,'#390023')
    track(width+2.617,'#7c0027')
    track(width,carts?'#d0000a':'#ae002c')
    for(const rut of [-.725,.725]){
      if(carts)track(.934,'#f70071',rut+1.013)
      track(.875,'#f4007b',rut-(carts?.986:0))
    }
  }
  g.save()
  shape(g,coast)
  g.clip()
  g.globalCompositeOperation='lighten'
  lane(way,8.622)
  lane(turn,7.53)
  lane(turning,3.985,false)
  g.restore()

  // Use the same metre grid for low grass, worn ground and footsteps
  // between the bridges. Leave broken patches of stone at the Bomhus.
  for(const ring of [western,eastern]){
    shape(g,ring)
    g.fillStyle='#000000'
    g.fill()
  }
  shape(g,western)
  g.clip()
  const p=amager.point
  shape(g,[p(-21,72),p(-13,65),p(-3,64),p(-1.5,73),p(-3.93,87.85),p(-9.34,87.32),
    p(-10.61,81.97),p(-17.31,80.26)])
  g.lineWidth=7.351
  g.strokeStyle='#4b001e'
  g.stroke()
  g.lineWidth=3.626
  g.strokeStyle='#9f2419'
  g.stroke()
  g.fillStyle='#df391e'
  g.fill()
  shape(g,[p(-15.87,68),p(-6.62,67.63),p(-5.17,73),p(-6.3,80.25),p(-12.72,81.16),p(-16.451,77)])
  g.fillStyle='#ffb129'
  g.fill()
  g.globalCompositeOperation='lighten'
  const road:P[]=[]
  for(let d=amager.length-2;d<=outerStart+3;d+=2.34)road.push(roadPoint(0,d))
  lane(road,8.61)
  g.restore()

  // Low clumps follow the salt meadow and the dry shoulders of the road.
  const r=random(183918)
  for(const [x,z,radius,count] of [[1092,807,2.52,10],[1098,799.7,2.22,7],
    [1104,795.71,3.1,14],[1116,783,3.38,11],[1126,778,4.32,12],[1135,787,3.81,10],
    [1123,806,2.48,7],[1140,817,3.978,12],[1114,825,2.41,6],[1104,845,3.03,9],
    [1124,842.719,2.02,6],[1088.68,852.22,1.58,5]]){
    for(let i=0;i<count;i++){
      const a=r()*6.284,reach=radius*Math.sqrt(r())
      const axis=z<805?-.823:.461*Math.sin(x*.526)
      const length=1.521*reach*Math.cos(a),breadth=.635*reach*Math.sin(a)
      const spot:P=[x+length*Math.cos(axis)-breadth*Math.sin(axis),
        z+length*Math.sin(axis)+breadth*Math.cos(axis)]
      if(!inside(spot,coast)||clear(spot))continue
      const [u,n]=local(spot),size=(.63+.721*r())*(1-.38*reach/radius)
      plants.push({u,n,y:grade+elevation(...spot)-.084,w:size*1.294,h:size*(.352+.264*r()),
        angle:r()*6.284,gain:.726+.412*r(),tone:r()>.42?0xb7bd79:0xb1b56c})
    }
  }
}
