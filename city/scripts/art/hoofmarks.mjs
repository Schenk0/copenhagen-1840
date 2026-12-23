// Generate a linear height field for old impressions and scuffed tracks.
// Run with node scripts/art/hoofmarks.mjs. ImageMagick is used for WebP encoding.
import {execFileSync} from 'node:child_process'
import {CatmullRomCurve3,Vector3} from 'three'

const scale=32,width=96*scale,height=120*scale
const packed=Buffer.alloc(width*height*3)
const bed=new Float32Array(width*height)
const wear=new Float32Array(width*height)
let seed=1840
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const {min,max,sqrt,cos,sin,abs}=Math
const saturate=n=>min(1,max(0,n))
const oval=[[8,243],[23,241],[31,234],[34,212],[34,178],[30,164],[15,156],
  [-11,155],[-29,162],[-34,187],[-34,215],[-30,234],[-18,241]]
const school=[[0,235],[-13,232],[-23,223],[-26,204],[-24,180],[-15,167],
  [4,164],[19,172],[26,189],[26,210],[18,229]]
const weave=[[-11,219],[0,221],[11,218],[15,210],[8,202],[-9,194],
  [-14,185],[-8,177],[5,176],[14,182],[14,192],[2,199],[-12,206],[-15,213]]

function ride(stops,spread,gain,loop=true){
  const curve=new CatmullRomCurve3(stops.map(([x,z])=>
    new Vector3(x+spread*(rand()-.5),0,z+spread*(rand()-.5))),loop)
  curve.arcLengthDivisions=1200
  const length=curve.getLength()
  // The crown of the churned-up sand is lighter. The compacted oval
  // immediately inside it is still damp from the previous day.
  for(let d=0;d<length;d+=.22){
    const p=curve.getPointAt(d/length)
    const a=Math.round((p.x+48)*scale),b=Math.round((259-p.z)*scale)
    const r=31,k=gain*(.037+rand()*.041)
    for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
      const n=(j+b)*width+a+i
      const t=max(0,1-(i*i+j*j)/(r*r))
      wear[n]+=t*t*k
    }
  }

  let side=1
  const stride=.814+rand()*.43
  for(let d=rand();d<length;d+=stride*(.87+rand()*.14)){
    const pos=curve.getPointAt(d/length)
    const t=curve.getTangentAt(d/length)
    side=-side
    for(const lead of [false,true]){
      if(rand()<.203)continue
      const across=side*(.139+rand()*.049)+.034*sin(.98*d)
      const off=lead?.137*rand()+.04:-.024
      const cx=scale*(pos.x+48+t.z*across+t.x*off)
      const cy=scale*(259-pos.z+t.x*across-t.z*off)
      const slope=Math.atan2(-t.z,t.x)+(rand()-.5)*.51,c=cos(slope),s=sin(slope)
      const force=gain*(.37+rand()*.74)
      for(let j=Math.floor(cy)-6;j<cy+7;j++)for(let i=Math.floor(cx)-6;i<cx+7;i++){
        const u=((i-cx)*c+(j-cy)*s)*.346,v=((j-cy)*c-(i-cx)*s)*.391
        const l=sqrt(u*u+v*v)+.067*rand()
        if(l>2.065)continue
        const rim=.463*max(0,1-abs(l-1.21)*2.734)
        const shoe=saturate(1-abs(l-.753)*3.79)*saturate((u+.775)*3.98)
        const n=j*width+i
        bed[n]+=force*(rim-.738*shoe-.223*saturate(1.37-l)+.167*(rand()-.5))
      }
    }
  }
}

for(const track of [oval,school,weave])for(const [width,gain] of [[6,.31],[2,.449],[3,.527],[7,.296],[1,.81],[.14,1]])ride(track,width,gain)
for(const route of [
  [[48,201],[31,197],[2,184],[-36,174]],
  [[47,198],[26,224],[9,236],[-33,221],[-47,194]],
  [[-31,165],[-8,191],[37,226]],
  [[-45,202],[-21,207],[11,200],[48,198]],
  [[-2,254],[3,239],[12,190],[27,158]]
])ride(route,2.4,.453,false)

for(let i=0;i<bed.length;i++){
  const h=bed[i],w=wear[i]
  packed[i*3+1]=Math.round(255*saturate(.5+h*.489))
  packed[i*3]=Math.round(255*(1-Math.exp(-w*.646)))
  packed[i*3+2]=packed[i*3]
}
execFileSync('magick',['-size',width+'x'+height,'-depth','8','rgb:-','-quality','94',
  'assets/details/hoofmarks.webp'],{input:packed})
