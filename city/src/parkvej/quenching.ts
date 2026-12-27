import * as T from 'three'
import {random} from '../geometry'
import {paint} from '../materials'
import {hammer,hub,quench,water} from './motion'
import {shoe} from './rim'
import {nails} from './shoeing'

const {sin,cos,sqrt,PI}=Math
const contact=-sqrt(shoe*shoe-(hub-water)**2)

function mist(){
  const rng=random(8901)
  const map=paint(128,128,g=>{
    for(let i=0;i<80;i++){
      const a=i*2.399,r=41*sqrt(rng()),x=64+r*sin(a),y=64+r*cos(a)
      const w=9+11*rng()
      const puff=g.createRadialGradient(x,y,0,x,y,w)
      puff.addColorStop(0,'#f9eee2a7')
      puff.addColorStop(.581,'#ede7dd49')
      puff.addColorStop(1,'#e1e4dc00')
      g.fillStyle=puff
      g.fillRect(x-w,y-w,w*2,w*2)
    }
  })
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  return map
}

// Scale flies in a shallow arc at each blow. Water drops share the
// same ballistic paths with a shorter fall back to the surface.
function flecks(root:T.Group){
  const n=19,rng=random(212)
  const speed=Array.from({length:n},()=>{
    const a=2*PI*rng(),v=.277+rng()*.847
    return {dx:v*cos(a),dz:v*sin(a),dy:.69+1.238*rng(),start:.116*rng()}
  })
  const geometry=new T.BufferGeometry()
  const points=new T.BufferAttribute(new Float32Array(6*n),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',points)
  const material=new T.LineBasicMaterial({transparent:true,opacity:.706,depthWrite:false})
  const lines=new T.LineSegments(geometry,material)
  lines.frustumCulled=false
  root.add(lines)
  return (t:number)=>{
    const wet=t>=quench
    const index=hammer.findIndex(h=>t>=h&&t<h+.464)
    lines.visible=index>=0||wet&&t<quench+.544
    if(!lines.visible)return
    const h=wet?quench:hammer[index],a=wet?0:nails[index]
    const x=wet?contact:-shoe*sin(a),y=wet?water+.027:hub+shoe*cos(a)
    material.color.setHex(wet?0xcad4c5:0xec8b49)
    for(const [i,{dx,dy,dz,start}] of speed.entries()){
      const elapsed=t-h-start*(wet?1:.231)
      const u=Math.max(0,elapsed)
      const v=wet?1:.793
      const high=v*dy*u-4.905*u*u
      const dt=high<0&&wet||u===0||u>.35?0:Math.min(u,.011)
      for(let j=0;j<2;j++){
        const s=u-dt*j
        points.setXYZ(2*i+j,x+s*dx,y+s*(v*dy-4.905*s),.029+s*dz*v)
      }
    }
    points.needsUpdate=true
  }
}

export function quenching(root:T.Group){
  const scatter=flecks(root)
  const map=mist()
  const clouds=Array.from({length:5},()=>{
    const cloud=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
    root.add(cloud)
    return cloud
  })
  return (t:number)=>{
    scatter(t)
    for(const [i,cloud] of clouds.entries()){
      const u=(t-quench-.113*i)/(1.167+.173*i)
      cloud.visible=u>0&&u<1
      if(!cloud.visible)continue
      const w=.155+u*(.526+.068*i)
      cloud.material.rotation=1.773*i+.596*u*sin(i+.153)
      cloud.material.opacity=.483*fade(u)
      cloud.position.set(contact+.08*i+u*(.326+.109*sin(i*1.319)),
        water+.058+.907*u,.063+.137*sin(i*2.133)+u*.12)
      cloud.scale.set(w,w*1.21,1)
    }
  }
}

function fade(u:number){
  return T.MathUtils.smoothstep(u,0,.137)*(1-T.MathUtils.smoothstep(u,.167,1))
}
