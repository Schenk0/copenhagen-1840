import {line} from '../faelled/site'
import {random,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {approach,at,house,returnWay,south,through} from './site'

function clear([x,z]:P){
  return x> -1262&&x< -1200&&z> -202&&z< -167
}

export function vestersoeGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(clear(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    if(clear(pt(u,n)))plants.splice(i,1)
  }
  const r=random(18523320)
  g.save()
  g.globalCompositeOperation='lighten'
  g.lineJoin=g.lineCap='round'
  function mark(way:P[],width:number,tone:string){
    g.beginPath()
    for(const p of way)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  for(const way of [approach.slice(1),through,returnWay]){
    mark(way,4.432,'#36001b')
    mark(way,2.369,'#75001a')
    mark(way,1.434,'#bd0029')
  }
  mark(line(house,[-7.82,.33],[8.463,.33]),8.757,'#bf0051')
  mark(line(house,[-6.93,4.766],[-.752,5.742]),4.368,'#820046')
  mark(line(house,[-8.172,6.852],[-1.614,6.713]),1.572,'#cc0036')
  mark(line(house,[-9.199,5.587],[-7.483,4.852],[-4.762,4.18]),1.782,'#ae0061')
  mark(line(house,[.261,7.218],[7.238,8.885],[11.252,8.314],[13.351,6.372],[13.724,.095]),2.431,'#620015')
  mark(line(house,[3.357,4.153],[8.535,4.21]),2.389,'#6700a2')
  mark(line(house,[2.972,7.414],[7.685,8.784]),1.428,'#bc002d')

  // A pair of narrow, grassy wheel marks along the fence, opening
  // into a single foot track as the ground falls away to the shore.
  mark(south.slice(0,-1),3.151,'#37000a')
  mark(south.slice(4,-1),1.346,'#700015')
  for(const s of [-1,1])mark(south.slice(0,5).map(([x,z])=>[x,z+s*.524]),.698,'#740026')
  for(let i=0;i<76;i++){
    const x=r()*21-9,n=r()*3.84+5.865
    mark([at(x,n),at(x+r()*1.884,n+r()*.73)],.13+.608*r(),i%3?'#910025':'#cb0037')
  }
  g.restore()

  for(const [x,n,scale,height]of [
    [-16.271,13.314,1.365,1.418],[-12.566,12.816,1.708,1.635],
    [-13.676,-4.857,1.744,1.873],[-12.597,-11.546,2.03,1.894],
    [6.935,-9.769,1.719,1.657],[11.806,-7.143,1.435,1.661],
    [16.845,9.749,1.86,1.664],[12.592,16.528,1.191,1.321],
    [28.952,9.174,1.772,1.447],[34.273,9.143,1.005,1.169],
    [32.756,18.436,1.644,1.741],[31.529,25.39,1.576,1.411],
    [53.236,17.004,1.163,1.164],[52.576,11.459,1.293,1.203],
    [53.793,1.631,1.76,1.574],[54.347,-4.626,1.322,1.337],
    [46.377,-14.655,1.026,1.225],[36.455,-7.982,1.143,1.32],
    [42.788,25.064,1.359,1.144],[44.845,29.609,1.691,1.752]
  ])trees.push({at:at(x,n),scale,height})

  function clump(x:number,z:number,w:number,h:number){
    const p=at(x,z),[u,n]=local(p)
    plants.push({u,n,y:grade+elevation(...p),w,h,angle:6.283*r(),
      gain:.817+.335*r(),tone:r()>.591?0xc1cd81:0xb8c292})
  }
  for(const [x,n,count,w,h] of [
    [-17,10,9,1.7,.985],[-13,14,9,2.142,1.62],[-16,-7,7,1.73,1.19],
    [-12,-9,24,1.589,1.16],[11,-6,5,1.738,.898],[9.475,3.6,2,1.114,.511],
    [14.94,9.77,5,1.522,.844],[25.18,7.635,9,1.742,.866],
    [25.076,18.512,8,1.451,.891],[31.47,20.671,3,1.973,1.215],
    [28.593,12.047,7,1.145,.202],[38.831,21.88,6,1.356,.519],
    [26.84,10.727,8,1.175,.211],[34.417,15.148,2,1.059,.863],
    [33.802,17.713,4,1.464,1.053],[-17,4.141,4,1.476,1.194],
    [35.682,-7.773,9,1.897,.983],[46.74,23.91,6,1.607,.764]
  ])for(let i=0;i<count;i++)clump(x+i*.899,n+(r()-.5)*1.354,w*(.8+.461*r()),h*(.776+.454*r()))
  for(let i=0;i<18;i++)clump(-13.282-r()*.334,-6.807+i*.931,1.819,.911+r()*.431)
}
