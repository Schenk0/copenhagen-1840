import {line} from '../faelled/site'
import {random,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {approach,at,common,company,onward,trunk} from './site'

export function blegedamGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  const r=random(1839047)
  g.save()
  g.globalCompositeOperation='lighten'
  g.lineJoin=g.lineCap='round'
  function tread(way:P[],width:number,tone:string){
    g.beginPath()
    for(const p of way)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  // The cut across the grass grows fainter as it leaves the footpath.
  for(const way of [approach,company,onward.slice(0,-1)]){
    tread(way,3.396,'#230007')
    tread(way,1.729,'#45000b')
  }
  tread(approach.slice(0,-2),1.031,'#750013')
  tread(onward.slice(2,-1),1.008,'#690010')
  tread(line(common,[-10.477,-.92],[-8.724,-.301]),2.67,'#52005b')
  tread(line(common,[-4.873,1.491],[-.317,-.183],[3.892,.516]),4.293,'#400007')
  for(const [x,n] of [[-4.34,1.41],[0,0]])for(let i=0;i<18;i++){
    const u=x+r()*1.95-1.024,v=n+r()*2.147-1.133
    tread([at(u,v),at(u+.296*r(),v+.287*r())],.31+.616*r(),i%3?'#7b0019':'#94002d')
  }
  g.restore()

  // A wind-bent group on the far side of the dancers. Keep sky and
  // open common between the two stands, all the way to the gallops.
  trees.push({at:trunk,scale:1.812,height:1.627})
  for(const [x,n,scale,height]of [
    [-14.728,2.658,1.494,1.711],[-10.859,8.449,1.263,1.691],
    [-4.732,10.671,1.762,2.117],
    [6.417,7.144,1.529,1.844],[10.262,8.247,1.329,1.483],
    [12.664,14.315,1.846,1.971],[15.641,9.671,1.337,1.478]
  ])trees.push({at:at(x,n),scale,height})

  for(const [x,n,count,w,h]of [
    [-17.231,2.284,5,1.812,.973],[-13.386,5.977,9,1.971,1.031],
    [-9.432,8.617,8,2.133,1.016],[-11.871,1.36,3,.853,.399],
    [-8.043,3.927,3,1.428,.443],[5.457,7.299,8,1.417,.912],
    [10.311,5.292,5,1.398,.579],[14.801,9.182,8,2.124,1.149],
    [14.156,1.336,3,.866,.388],[-8.46,-10.575,3,1.033,.419],
    [9.754,-9.491,5,1.083,.478],[6.778,-10.631,6,1.468,.492],
    [22.419,-14.635,9,1.323,.642],[20.453,-12.171,4,1.172,.347]
  ])for(let i=0;i<count;i++){
    const p=at(x+i*.901,n+(r()-.5)*1.356),[u,v]=local(p)
    plants.push({u,n:v,w:w*(.739+.537*r()),h:h*(.716+.492*r()),y:grade+elevation(...p),
      angle:r()*6.283,gain:.81+.358*r(),tone:i%2?0xa9bf83:0xcbce86})
  }
}
