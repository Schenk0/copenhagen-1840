import {clamp,random,type P} from '../geometry'
import {elevation,grade,grid} from '../glacis/site'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import type {Grove} from '../rosenborg/walks'
import {rows,udenforTracks,udenforTrees,yards} from './site'

function yard([x,z]:P){
  if(x<983||z<519)return false
  return yards.some(([f,a,b])=>{
    const dx=x-f.x,dz=z-f.z
    return Math.abs(dx*f.dx+dz*f.dz)<a+1.732&&Math.abs(dx*f.dz-dz*f.dx)<b+1.732
  })
}

// Apply the same easing to the ground mesh and the player's footing.
// The middle of each work yard meets the existing road datum.
export function gradeYards(){
  const {origin:[x,z],data,width,step}=grid
  for(const [f,a,b] of yards){
    const span=Math.hypot(a,b)+31
    for(let i=Math.floor((f.x-x-span)/step);i<(f.x-x+span)/step;i++){
      for(let j=Math.floor((f.z-z-span)/step);j<(f.z-z+span)/step;j++){
        const dx=x+i*step-f.x,dz=z+j*step-f.z
        const u=Math.max(0,Math.abs(dx*f.dx+dz*f.dz)-a)
        const v=Math.max(0,Math.abs(dx*f.dz-dz*f.dx)-b)
        const k=clamp((Math.hypot(u,v)-7)/18,0,1)
        if(k<1)data[j*width+i]=Math.round(data[j*width+i]*k*k*(3-2*k))
      }
    }
  }
}

export function udenforGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  gradeYards()
  for(let i=trees.length-1;i>=0;i--)if(yard(trees[i].at))trees.splice(i,1)
  for(let i=plants.length-1;i>=0;i--){
    const plant=plants[i],at=pt(plant.u,plant.n)
    if(yard(at))plants.splice(i,1)
    else if(at[0]>940&&at[1]>485)plant.y=grade+elevation(...at)
  }
  function track(points:P[],width:number,tone:string){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  g.save()
  g.globalCompositeOperation='lighten'
  for(const trail of udenforTracks){
    track(trail,5.841,'#550036')
    track(trail,3.717,'#a5002c')
    track(trail,2.387,'#db0042')
  }
  const r=random(5477)
  for(const [f,u,n] of yards){
    const segment=[f.point(-u+.944,0),f.point(u-.944,0)]
    track(segment,n*1.697,'#3f0022')
    track(segment,n*1.113,'#600027')
    track(segment,n*.337,'#920023')
    for(let i=0;i<24;i++){
      const x=u*(r()-.5)*1.541,z=n*(r()-.5)*1.217
      track([f.point(x,z),f.point(x+3.457*r(),z+r()-.5)],2+r()*4,r()<.5?'#b60031':'#eb0032')
    }
  }
  for(const f of rows){
    for(let i=0;i<6;i++)track([f.point(-5.83,(i-2.5)*2.329),f.point(5.83,(i-2.5)*2.329)],1.779,'#ea00de')
  }
  for(const {at:[x,z],scale} of udenforTrees){
    track([[x-.116,z],[x+.116,z]],scale*2.013,'#1a003b')
  }
  g.restore()
}
