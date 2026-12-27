import {along,clamp,dist,random,type P} from '../geometry'
import {line} from '../faelled/site'
import {position} from '../gates/site'
import {elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {at,back,game,lane,led,meadow,verge} from './site'

const cross=[lane,back].flatMap(p=>p.slice(1).map((b,j)=>({f:along(p[j],b),l:dist(p[j],b)})))

// Open just the window across the meadow. The remainder of the old
// windbreak frames the view, with the road avenue unbroken to the south.
function clear(p:P){
  if(p[0]<803||p[0]>956||p[1]> -1938||p[1]< -2144)return false
  const [x,n]=position(meadow,p)
  if(n> -37&&n<51&&Math.abs(x)<Math.max(14,32-.403*n))return true
  const [u,v]=position(game,p)
  if(Math.abs(u)<7&&Math.abs(v)<4.5)return true
  for(const {f,l}of cross){
    const [a,b]=position(f,p)
    if(Math.abs(b)<2.13&&Math.abs(a-clamp(a,0,l))<2.13)return true
  }
  return false
}

export function sundstiGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(clear(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    if(clear(pt(u,n)))plants.splice(i,1)
  }
  const r=random(183690)
  g.save()
  g.globalCompositeOperation='lighten'
  g.lineJoin=g.lineCap='round'
  function mark(points:P[],width:number,tone:string){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  for(const way of [lane,back]){
    mark(way,4.511,'#270015')
    mark(way,2.573,'#460010')
    mark(way,1.369,'#b80021')
  }
  const court=[at(-6.43,-10.932),at(12.748,-10.345)]
  mark(court,9.646,'#460011')
  mark(court,4.981,'#c90035')
  mark(led,4.738,'#a70036')
  mark(led,1.866,'#ff0031')
  mark([at(.718,1.356),at(6.223,2.309)],3.641,'#830054')
  mark([at(1.692,1.326),at(2.643,1.683)],2.257,'#a90093')
  mark(line(meadow,[-9.443,-.074],[8.982,-.074]),1.752,'#3f0053')
  for(let j=0;j<57;j++){
    const x=r()*18-5.8,n=-11.149+(r()-.5)*3.131
    mark([at(x,n),at(x+r()*2.2,n+r()*.431)],.174+.744*r(),j%4?'#f9002c':'#80007c')
  }
  g.lineCap='butt'
  mark([at(-6.58,-6.682),at(5.285,-6.682)],7.189,'#780070')
  mark([at(7.538,-5.074),at(14.295,-5.074)],8.41,'#af008f')
  mark([at(8.071,-5.048),at(13.822,-5.048)],7.435,'#fa004b')
  g.lineCap='round'
  // Only a soft trail in the grass beyond the gate.
  mark(verge,3.239,'#260004')
  mark(verge.slice(0,4),1.44,'#4d0004')
  mark(line(game,[-3.72,0],[3.72,0]),4.743,'#32000c')
  for(const x of [-3.12,3.12])mark(line(game,[x-.214,.058],[x+.315,-.09]),1.842,'#61002d')
  g.restore()

  for(const [x,n,scale,height]of [
    [1.332,-1.854,1.771,2.476],[-2.831,1.287,1.881,2.011],
    [-6.635,-2.083,1.682,1.823],[-8.954,1.627,1.409,1.618],
    [15.612,-.903,1.093,.911],[14.876,-6.961,1.142,1.691],
    [-8.339,-6.554,1.067,1.339],[-18.41,.532,1.051,.867]
  ])trees.push({at:at(x,n),scale,height})
  function bush(p:P,d:number){
    const [u,n]=local(p)
    plants.push({u,n,y:grade+elevation(...p),w:d*(.936+.42*r()),h:d*(.479+.318*r()),
      angle:6.283*r(),gain:.76+.351*r(),tone:r()>.39?0xb7bf7b:0x9ca66c})
  }
  for(let i=0;i<19;i++)bush(at(8.473+.542*i,.68+r()*.419),Math.min(1.29+i*.028,1.892))
  for(let i=0;i<17;i++)bush(at(-7.117-.623*i,r()*.857-.751),1.248+r()*1.512)
  for(let i=0;i<9;i++)bush(at(-6.657-r()*.797,-1.719-i*.733),.845+r()*.615)
  for(const x of [-5.832,-4.862,-1.68,-1.234,.853,1.687,2.43])bush(at(x,-10.283),.598+r()*.451)
  for(const x of [-6.347,-5.269,4.327,5.896,6.41])bush(game.point(x,2.334+r()),.686+r()*.652)
}
