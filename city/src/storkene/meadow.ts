import type {Group} from 'three'
import {ground} from '../faelled/yard'
import {random,type P,type V} from '../geometry'
import {Work} from '../mason'
import {pt} from '../rosenborg/site'
import {local,type Grove} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import {feeding} from './plan'

// Leave the flight path down the middle open. A few old trees shelter
// the edge beside the road and two groups of scrub mark the wetter turf.
const shoulders:P[]=[
  [1857.29,973.74],[1869.74,960.614],[1872.045,958.167],
  [1818.28,973.41],[1816.343,972.656],[1825.031,951.924]
]

function open([x,z]:P){
  return z>941&&z<975&&x>1819&&x<1874
}

export function storkeneGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(open(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    if(open(pt(u,n)))plants.splice(i,1)
  }
  const r=random(183910)
  for(const [i,at] of shoulders.entries()){
    const k=[1.152,.875,1.05,1.287,.799,1.113][i]
    trees.push({at,height:k*.867,scale:k})
    for(let j=0;j<6;j++){
      const p:P=[at[0]+4*r()-2,at[1]+3*r()-1.6]
      const [u,n]=local(p)
      plants.push({u,n,y:ground(p),w:.8+1.23*r(),h:.516+.903*r(),angle:r()*6.28,
        gain:.938,tone:j%3?0xb7bd79:0x9fad86})
    }
  }
  g.save()
  g.globalCompositeOperation='lighten'
  // Shorter grass in the feeding patches. The blue channel darkens
  // exposed damp earth without putting shiny water on a tilted field.
  for(const spots of feeding)for(const [x,z] of spots){
    for(let i=0;i<8;i++){
      g.beginPath()
      g.ellipse(x+r()*2-1,z+r()*1.38-.69,.955+2.015*r(),.294+r(),r()*3,0,Math.PI*2)
      g.fillStyle=['#24003c','#4f0072','#27003a','#390051'][i%4]
      g.fill()
    }
  }
  g.restore()
}

// Small drifts of yellow flowers and taller umbels follow the ragged
// edges of the grass. Leave space around the birds' legs.
export function flowers(parent:Group){
  const w=new Work(),b=w.get('chips'),r=random(31584)
  const {cos,sin,PI}=Math
  for(const [cx,cz,a,count] of [
    [1864.431,973.087,.129,63],[1862.4,970.78,.985,42],[1867.66,968.93,2.073,46],
    [1864.872,966.47,.112,68],[1868.49,966.901,.772,31],[1860.61,971.603,.41,53],
    [1859.634,961.865,2.388,35],[1857.13,965.38,1.875,29],[1848.72,966.602,.234,43],
    [1829.973,967.677,1.775,48],[1826.438,971.462,.239,64],[1823.483,967.441,.425,44],
    [1831.222,969.891,2.225,39],[1827.993,965.611,1.984,51],[1819.461,970.849,1.75,41]
  ]){
    const white=r()<.38
    for(let j=0;j<count;j++){
      const u=(r()+r()-1)*2.48,v=(r()+r()-1)*1.11
      const x=cx+u*cos(a)+v*sin(a),z=cz-u*sin(a)+v*cos(a)
      const y=ground([x,z]),angle=r()*2*PI
      const h=(white?.287:.173)+r()*(white?.399:.225)
      const lx=.132*h+.159*sin(angle)*h,lz=.16*h*cos(angle)
      const stem=(t:number,d=0):V=>[x+lx*t+d,y+h*t,z+lz*t+.584*d]
      b.quad(0x69763f,stem(-.01,-.004),stem(-.01,.004),stem(1,.002),stem(1,-.002))
      for(const sign of [-1,1]){
        const end:V=[x+sign*.106*cos(angle)+lx*.66,y+h*.729,z+sign*.106*sin(angle)]
        b.tri(sign>0?0x899648:0x677340,stem(.182,-.016),stem(.182,.016),end)
      }
      const top=stem(1),span=white?.027+r()*.027:.012+.016*r()
      for(let k=0;k<5;k++){
        const s=angle+k*PI*.4
        const tip=(a:number):V=>[top[0]+span*cos(a),top[1]+.013+.011*sin(s),top[2]+span*sin(a)]
        b.tri(white?(k%3?0xf9eed6:0xd9d3b6):k%3?0xfac633:0xe9a323,top,tip(s+.523),tip(s-.523))
      }
    }
  }
  w.finish(parent,'Engblomster',[1847,968],81)
}
