import {random,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {at,orchard,road} from './site'

function clearing([x,z]:P){
  const u=x-orchard.x,n=orchard.z-z
  return u>-9.7&&u<5.4&&n>-8.9&&n<6.2
}

export function amagerbierGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(clearing(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    if(clearing(pt(u,n)))plants.splice(i,1)
  }

  // A small break in the windbreak keeps a view out to the grazing
  // ground between the orchard and the lane. The low apple is a separate tree.
  const r=random(40869)
  for(const [x,n,w,h] of [
    [-16.68,-1.466,1.055,.861],[-12.257,.693,1.312,.936],[-8.336,1.131,.947,.794],
    [-13.821,6.972,1.082,.854],[-7.152,7.236,1.187,.853],[-16.069,12.717,1.318,1.171],
    [-9.504,14.631,.889,.826],[8.796,3.519,1.127,.954],[11.463,6.136,1.344,.964],
    [15.429,9.438,1.314,1.17],[16.718,12.804,1.225,.947]
  ])trees.push({at:at(x,n),height:h,scale:w})
  for(const [x,n,m,w,h] of [
    [-17.782,.176,11,1.416,.977],[-9.411,3.55,9,1.279,1.024],
    [-6.639,2.388,4,1.392,.871],[-3.444,.339,4,.787,.402],
    [-1.109,2.411,4,.941,.415],[3.046,3.426,7,1.618,.751],
    [4.354,-.038,5,.95,.489],[7.541,9.919,6,1.557,1.126],
    [-8.06,-4.069,4,.986,.378],[-5.327,-8.948,7,1.218,.384],[4.862,-7.635,4,.949,.426]
  ])for(let i=0;i<m;i++){
    const p=at(x+.669*i+r()*.435,n+1.079*(r()-.5))
    const [u,v]=local(p)
    plants.push({u,n:v,w:w*(.716+.487*r()),h:h*(.74+.37*r()),angle:r()*6.28,
      tone:i%3===0?0xafc481:0xb5b76d,gain:.849+.418*r(),y:grade+elevation(...p)})
  }

  g.save()
  g.globalCompositeOperation='lighten'
  g.lineJoin=g.lineCap='round'
  function tread(way:P[],width:number,tone:string){
    g.beginPath()
    for(const [x,n] of way)g.lineTo(...at(x,n))
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  // Fade a lightly used shortcut into the established diagonal footpath.
  tread([[-23,road],[-5,road],[2,road-.167],[10.78,road]],2.713,'#27000a')
  tread([[-11,road-.181],[-4,road],[4,road+.047],[10.78,road]],1.409,'#430016')
  tread([[-6.14,road],[-2.389,-3.826],[.821,-2.047],[3.111,-.984],[5.208,2.408]],1.92,'#39000b')
  tread([[-4.75,-1.849],[-1.714,-.838],[1.296,.274]],2.47,'#49002a')
  for(let i=0;i<42;i++){
    const x=-3.687+5.109*r(),n=1.026-2.708*r()
    tread([[x,n],[x+.364*r(),n+.214*r()]],.192+.617*r(),i%3?'#5c001d':'#720041')
  }
  g.restore()
}
