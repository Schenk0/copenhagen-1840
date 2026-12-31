import field from '../../data/fields.json'
import {along,dist,inside,random,type P} from '../geometry'
import {grade,elevation} from '../glacis/site'
import {northPost} from '../kastellet/plan'
import {pt} from '../rosenborg/site'
import {local,type Grove} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'

export const channel=field.norges as P[]
export function ditch(g:CanvasRenderingContext2D,colour:string){
  g.beginPath()
  for(const p of channel)g.lineTo(...p)
  g.fillStyle=colour
  g.fill()
}

export function northBank(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  const at=northPost.f.point
  // Leave the short route to the steps of the post open, and stop the
  // roadside trees where the carriageway bends to enter the outer span.
  function clear(p:P){
    const [x,z]=p
    if(x<850||x>1070||z< -1920||z> -1790)return false
    return inside(p,channel)||dist(p,at(-1,3))<10.824||dist(p,[1022,-1872])<11.38
  }
  for(let i=trees.length-1;i>=0;i--)if(clear(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--)if(clear(pt(plants[i].u,plants[i].n)))plants.splice(i,1)
  g.save()
  ditch(g,'#ff0000')
  g.globalCompositeOperation='lighten'
  g.beginPath()
  for(const p of [at(4,4.7),at(0,5.3),at(-5,5.7),at(-9,6.7),at(-14,9.3)])g.lineTo(...p)
  for(const [w,colour] of [[11,'#3f0022'],[7,'#81001d'],[4,'#be003b']] as const){
    g.strokeStyle=colour
    g.lineWidth=w
    g.stroke()
  }
  // Shade the inside of the work, leaving a gap in the thorns for
  // people climbing the earthen bank to look down on the bridge.
  const seed=random(183936)
  const shoulders:P[][]=[
    [[891,-1877],[916,-1865],[943,-1852]],
    [[954,-1852],[968,-1856],[978,-1866],[1003,-1865]],
    [[1024,-1837],[1031,-1842],[1028,-1852]]
  ]
  for(const path of shoulders)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],f=along(a,b)
    for(let d=0;d<dist(a,b);d+=1.13+seed()*.63){
      if(seed()<.18)continue
      const xz=f.point(d,seed()*1.14-.57),[x,z]=xz,[u,n]=local(xz)
      const w=1.293+seed()*.914
      plants.push({u,n,y:grade+elevation(x,z)-.123,w,h:w*(.427+seed()*.325),
        angle:seed()*Math.PI*2,gain:.644+seed()*.387,tone:seed()>.3?0xa2b874:0xc2b577})
      const shadow=g.createRadialGradient(x,z,.1,x,z,w*1.38)
      shadow.addColorStop(0,'#0000ad')
      shadow.addColorStop(1,'#000000')
      g.fillStyle=shadow
      g.fillRect(x-4,z-4,8,8)
    }
  }
  g.restore()
}
