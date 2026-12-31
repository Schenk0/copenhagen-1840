import {grade as ground,bankLevel,plankLevel} from '../opfyldning/land'
import {shoals,spoils} from '../opfyldning/shores'
import {arsenalPaths} from '../randen/site'
import * as T from 'three'
import {along,Batch,type P,random} from '../geometry'
import {orlog} from '../orlog/plan'
import {lofts,orlogTrees} from '../orlog/site'
import {soilMaterial} from '../rosenborg/meadow'
import {pt as garden} from '../rosenborg/site'
import {krudtloeb} from './plan'
import {heat,kiln,krudtTrees,line,pt,roads} from './site'

const origin=1270,top=-781,width=576,height=1024
const mask=new Uint8Array(width*height)
const holm=line([1371.25,-296.14],[1567.74,-770.98],[1646.58,-750.14],[1624.83,-698.18],
  [1671.65,-678.25],[1696.42,-736.55],[1803.35,-694.26],[1811.82,-633.84],[1824.79,-541.41],
  [1789.76,-306.17],[1789.45,-298.86],[1715.45,-159.91],[1675.73,-174.71])
const arsenal=line([1365.61,-271.31],[1439.18,-243.15],[1467.83,-234.14],[1786.34,-104.78],
  [1738.51,24.59],[1589.58,219.17],[1480.87,222.43],[1421.62,-6.94],[1413.47,-38.47],[1363.81,-68.18],
  [1294.7,-104.51],[1328.18,-183.24],[1328.51,-185.45],[1324.87,-190.68],[1331.4,-191.57])

export function yardSurface(p:P){
  const i=Math.floor(p[0]-origin),j=Math.floor(p[1]-top)
  if(i<0||i>=width||j<0||j>=height)return
  const area=mask[j*width+i]
  if(area)return area===1?'grass':'dirt'
}

export function yardField(u:number,n:number){
  const p=garden(u,n)
  if(yardSurface(p)==='grass'&&plankLevel(p)===undefined)return bankLevel(p)??ground
}

// Keep the large fields on the 1841 plate open. Tracks, old wheel ruts
// and close-cropped grass break up the gaps between the working yards.
export function markFields(parent:T.Group){
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d',{willReadFrequently:true})!
  canvas.width=width*2
  canvas.height=height*2
  g.fillStyle='#00ff00'
  g.fillRect(0,0,canvas.width,canvas.height)
  g.setTransform(2,0,0,2,-origin*2,-top*2)
  g.lineJoin=g.lineCap='round'
  const outline=(p:P[],close=true)=>{
    g.beginPath()
    for(const a of p)g.lineTo(...a)
    if(close)g.closePath()
  }
  function stroke(colour:string,w:number){
    g.strokeStyle=colour
    g.lineWidth=w
    g.stroke()
  }
  function patch(f:P[],c:string,w:number){
    outline(f)
    g.fillStyle=c
    g.fill()
    stroke(c,w)
  }
  const b=new Batch()
  for(const [i,p] of [holm,arsenal].entries()){
    outline(p)
    g.fillStyle=i?'#0c0012':'#18002e'
    g.fill()
    b.surface(0xffffff,p,()=>ground,p=>p)
  }
  const r=random(183141)
  for(const [u,d,w,h] of [
    [240,302,129,24],[187,184,47,38],[77,260,27,43],[46,325,57,38],
    [53,192,37,29],[355,219,38,31],[447,162,94,62],[470,267,36,22],
    [-180,222,48,25],[-127,303,79,63],[-165,103,54,33]
  ]){
    const p=pt(u,d)
    for(let i=0;i<24;i++){
      g.beginPath()
      const a=pt(u+w*(r()*2-1),d+h*(r()*2-1))
      g.ellipse(...a,4+r()*12,5+r()*11,-1.3,0,Math.PI*2)
      g.fillStyle=r()<.27?'#ac0084':'#610079'
      g.fill()
    }
    g.beginPath()
    g.ellipse(...p,w*.813,h*.694,-1.18,0,Math.PI*2)
    g.fillStyle='#770076'
    g.fill()
  }
  spoils(g)
  for(const p of [holm,arsenal]){
    outline(p)
    stroke('#74005d',17.189)
    stroke('#d0003b',10.26)
    stroke('#d80085',4.533)
  }
  for(const {footprints} of [...orlog.sites,...krudtloeb.sites]){
    for(const p of footprints){
      if(p[0][0]<1280||p[0][1]<-778)continue
      patch(p,'#880079',5.312)
      patch(p,'#ca0084',2.782)
    }
  }
  const [south,north]=lofts
  patch([pt(87,0),pt(95,11),south.p[0],north.p[1],pt(418,0)],'#c4004f',3.391)
  for(const [i,p] of [...roads,...arsenalPaths].entries()){
    const w=i<8?6.729:i<14?4.7:3.757
    outline(p,false)
    stroke('#78004b',w+2.641)
    stroke('#de002f',w)
    if(i>14)continue
    for(const s of [-1,1]){
      const track=p.map((a,j)=>{
        const {dx,dz}=along(p[j-1]??a,p[j+1]??a)
        const offset=s*(.87+.041*r())
        return [a[0]+dz*offset,a[1]-dx*offset] as P
      })
      outline(track,false)
      stroke('#cb0093',.524)
    }
  }
  for(const h of [kiln,heat]){
    g.beginPath()
    const p=h.point(0,0)
    g.ellipse(...p,9.34,8.48,0,0,6.284)
    g.fillStyle='#de00c4'
    g.fill()
    g.beginPath()
    g.ellipse(...p,4.31,4.264,0,0,6.284)
    g.fillStyle='#da00f7'
    g.fill()
  }
  for(const tree of [...krudtTrees,...orlogTrees]){
    g.beginPath()
    g.arc(...tree.at,tree.scale*1.66,0,6.284)
    g.fillStyle='#5e0073'
    g.fill()
  }
  // Broken fingers of exposed stone reach into the sand between
  // the ships and the cart ruts. Clear the full width under the arches.
  outline([pt(86,1.344),pt(99,2.686),pt(118,1.741),pt(147,3.54),pt(211,1.779),pt(260,2.631),
    pt(296,2.192),pt(355,2.716),pt(381,3.776),pt(418,2.784)],false)
  stroke('#c35548',6.238)
  stroke('#e6f428',3.965)
  for(let u=87;u<419;u+=.616+1.417*r()){
    const d=4.326+1.361*Math.sin(.281*u)+1.758*(r()-.5)
    g.beginPath()
    g.ellipse(...pt(u,d),.602+r()*2.832,.26+r()*1.359,-1.187+.42*(r()-.5),0,Math.PI*2)
    g.fillStyle=r()<.33?'#af345f':'#e2cb48'
    g.fill()
  }
  const gallery=[south.p[1],north.p[0],north.p[3],south.p[2]]
  patch(gallery,'#c6007c',6.214)
  patch(gallery,'#e5d847',1.117)
  const pixels=g.getImageData(0,0,canvas.width,canvas.height).data
  for(let i=0;i<height;i++)for(let j=0;j<width;j++){
    const a=4*((i*2+1)*canvas.width+2*j+1)
    if(pixels[a+1]<9)mask[i*width+j]=pixels[a]<74?1:2
  }
  const map=new T.CanvasTexture(canvas)
  map.flipY=false
  map.anisotropy=4
  const material=soilMaterial(map,-origin,-top,width,height)
  const mesh=b.mesh(parent,material,false)!
  shoals(parent,material)
  mesh.name='Frederiksholm og Arsenaløen · markveje'
  mesh.userData.fixedWorld=true
}
