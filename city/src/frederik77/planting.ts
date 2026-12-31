import {along,dist,type P,random} from '../geometry'
import {court,gates,king,level,norway} from '../kastellet/banks'
import {type Grove,local} from '../rosenborg/walks'
import {lane,offset,ridge} from './redoubt'
import type {Bed} from '../rosenborg/thicket'

// Keep clear fields of fire. Larger trees stand inside the enclosure,
// behind the guardhouses and in the lee of the barracks and magazines.
export const fortLimes:Grove[]=[]
const r=random(315829)
function lime(at:P,size:number){
  fortLimes.push({at,scale:size*(.82+.18*r()),height:size*(.94+.23*r())})
}
for(const [x,n,size] of [
  [-12.2,-67.82,1.08],[-23.44,-52.7,.87],[-13.74,-32.62,.75],
  [-15.03,34.06,1.14],[-22.36,44.71,.89],[-13.52,68.58,.81],
  [-73.31,-14.75,1.36],[-91.41,-15.58,1.19],[-101.44,-17.23,.86],
  [-74.59,15.82,1.052],[-96.25,15.09,1.33],[-101.61,18.42,.84],
  [-52.71,-87.56,.86],[-64.73,-91.13,1.15],[-47.32,54.64,1.2],[-61.23,74.87,1.02],
  [11.77,-78.2,1.11],[32.18,-51.67,.84],[30.71,-31.25,.95],
  [10.47,66.93,1.06],[32.82,43.04,.98],[33.97,49.19,.73]
])lime(court(x,n),size)
for(const f of gates)for(const s of [-1,1]){
  const lead=f===king?17:13
  lime(f.point(s*lead,-34.86),1.31+r()*.217)
  lime(f.point(s*(lead+6.32),-38.43),1.52+r()*.265)
}

for(const [x,n,size]of [[3.47,73,1.073],[-24.57,95.14,1.177],[-21.134,100.16,.85],[-9.87,72.22,.879]]){
  lime(king.point(x,n),size)
}
lime(norway.point(-17.71,80.34),1.161)
lime(norway.point(-19.89,85.88),.854)

// Hawthorn and wild roses reinforced the defences. Follow each crest
// and break it up where trampling, exposure and a falling bank meet.
function shoulders(clump:(at:P,w:number,h:number)=>void){
  const rnd=random(195167)
  for(let i=1;i<ridge.length;i++){
    const a=ridge[i-1],b=ridge[i],f=along(a,b)
    for(let x=.28;x<dist(a,b);x+=.65+rnd()*.911){
      const p=f.point(x,rnd()-.5)
      if(offset(p)<6.13)continue
      clump(p,.72+rnd()*.553,.32+.141*Math.sin(.527*x)+rnd()*.373)
    }
  }
  for(const f of gates)for(const side of [-1,1]){
    const length=f===king?34:22
    const phase=rnd()*6.28
    for(let i=4.47;i<length;i+=.476+.544*rnd()){
      const height=.53+.237*Math.cos(i*.537+phase)+.141*rnd()
      clump(f.point(i*side,-7.42-.656*rnd()),.759+rnd()*.436,height)
      if(rnd()<.659)clump(f.point(i*side,-6.289+.731*rnd()),.691+.312*rnd(),height*.858)
    }
    for(let i=7;i<length;i+=4.5+5.265*rnd()){
      const low=i>10&&rnd()<.63
      const n=low?1.716:-2.47-1.228*rnd()
      for(let j=0;j<12;j++){
        const d=rnd()*2-1
        clump(f.point((i+2.996*d)*side,n+rnd()-.5),.486+rnd()*.521,(.677-.31*Math.abs(d))*(.622+rnd()*.583))
      }
    }
  }
}

export function thorns(patches:Bed[]){
  const rnd=random(1473)
  function bush(p:P,w:number,h:number){
    const y=level(p)
    if(y===undefined||y<.046)return
    const [u,n]=local(p)
    patches.push({u,n,y:y-.093,w,h,angle:rnd()*6.283,tone:rnd()>.225?0x9db579:0xc2b772,gain:.612+.416*rnd()})
  }
  shoulders(bush)
}

export function wheelRuts(g:CanvasRenderingContext2D){
  const rnd=random(193985)
  g.save()
  function track(points:P[],width:number,tone:string){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  function mark([x,z]:P,radius:number,colour:string){
    const patch=g.createRadialGradient(x,z,.036,x,z,radius)
    patch.addColorStop(0,colour)
    patch.addColorStop(1,'#000000')
    g.fillStyle=patch
    g.fillRect(x-radius,z-radius,2*radius,2*radius)
  }
  for(const v of [-1,1]){
    track([court(-19,0),court(-19.1,38*v),court(-18.38,64*v),court(-17.09,82*v),court(-7,92*v)],
      4.27,'#c90022')
    // Wheel marks and smaller paths across the yard between the rows.
    for(const n of [24,48,68,80])track([court(-30,n*v),court(-18,(n-.275)*v),court(-7,(n+.225)*v)],
      n===48?2.45:1.021,'#b40040')
  }
  g.globalCompositeOperation='lighter'
  for(const tree of fortLimes)mark(tree.at,3.994*tree.scale,'#1100cb')
  shoulders((a,w)=>mark(a,w*1.865,'#000069'))
  for(const s of [-1,1]){
    const off=s*.741
    for(let j=1;j<lane.length;j++){
      const a=lane[j-1],b=lane[j],road=along(a,b)
      track([road.point(0,off),road.point(dist(a,b),off)],.814,'#0000bb')
    }
    const line=(...points:P[])=>track(points.map(a=>court(...a)),.683,'#000092')
    line([-98,off],[-71,off+.48],[-38,off+.1],[-1,off-.432],[25,off-.072],[73,off+.387])
    line([-19+off,45],[-19.36+off,25],[-19.03+off,10],[-18.79+off,-14],[-19.16+off,-38],
      [-18.39+off,-63],[-17.42+off,-81],[-10+off,-88],[2,-98-off],[16,-99-off],[27,-97-off])
    for(const x of [-30,-7,7,36,50,-65]){
      const d=x<-50?65:x===-30||x<36?91:72
      line([x+off,0],[x-.73+off,26*s],[x+.148+off,42*s],[x+.375+off,d*s])
    }
    for(const n of [-18,18]){
      line([-62,n+off],[-40,n-.752+off],[-11,n+.11+off],[12,n+off],[38,n+.545+off],[53,n+off])
    }
  }
  for(let i=0;i<127;i++)mark(court(-104+195*rnd(),-15+30*rnd()),1.427+rnd()*3.233,'#000051')
  g.restore()
}
