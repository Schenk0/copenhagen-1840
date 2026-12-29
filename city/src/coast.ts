import * as T from 'three'
import {type P} from './geometry'
import {water} from './world'

// Artificial cuts through the islands occur twice in the simple rings.
// All the remaining edges run with the water on their right.
const edges=new Map<string,{a:P;b:P}>()
for(const polygon of water){
  polygon.forEach((a,i)=>{
    const b=polygon[(i+1)%polygon.length]
    const key=[a.join(','),b.join(',')].sort().join('/')
    if(!edges.delete(key))edges.set(key,{a,b})
  })
}
// These two edges just close the offshore polygon. Include them in
// the fill but never build quay walls across the Sound.
const east=2500
export const banks=[...edges.values()].filter(({a,b})=>
  !(a[0]===east&&b[0]===east||a[1]===-2500&&b[1]===-2500))

// Build a narrow signed distance field from the same metres as the
// collision polygons. Interpolation gives sub-texel precision along quays.
// One byte per square metre keeps the field compact across the entire city.
const size=4096,west=-1536,north=-2496
const data=new Uint8Array(size*size)
function coastField(){
  const rows:number[][]=Array.from({length:size},()=>[])
  const index=(x:number)=>Math.max(0,Math.min(size,Math.ceil(x-.5)))
  for(const {a:[x,z],b:[u,v]} of edges.values()){
    const end=index(Math.max(z,v)-north)
    for(let i=index(Math.min(z,v)-north);i<end;i++){
      // Fill through the last texel so the clamp continues the sea
      // beyond the mapped area when looking from the northern forts.
      rows[i].push(x===east&&u===east?size:index(x-west+(u-x)*(north+i+.5-z)/(v-z)))
    }
  }
  for(const [i,row] of rows.entries()){
    row.sort((a,b)=>a-b)
    for(let j=1;j<row.length;j+=2)data.fill(255,i*size+row[j-1],i*size+row[j])
  }
  for(const {a,b} of banks){
    const x=a[0]-west,z=a[1]-north,s=b[0]-a[0],t=b[1]-a[1]
    const len=s*s+t*t
    const l=index(Math.min(x,x+s)-5),r=index(Math.max(x,x+s)+5)
    const start=index(Math.min(z,z+t)-5),end=index(Math.max(z,z+t)+5)
    for(let j=start;j<end;j++){
      const dz=j+.5-z
      for(let i=l;i<r;i++){
        const dx=i+.5-x
        const u=Math.max(0,Math.min(1,(s*dx+t*dz)/len))
        const squared=(dx-u*s)**2+(dz-u*t)**2
        if(squared>=16)continue
        const depth=Math.floor(Math.sqrt(squared)*32)
        const n=j*size+i
        data[n]=data[n]<128?Math.max(data[n],127-depth):Math.min(data[n],128+depth)
      }
    }
  }
  const map=new T.DataTexture(data,size,size,T.RedFormat)
  map.minFilter=map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
export const tides={value:coastField()}
// Sample the same signed distances used by the water shader. This avoids
// invisible walls at the artificial cuts joining two parts of the harbour.
export function bankDistance(x:number,z:number){
  const u=x-west-.5,v=z-north-.5,i=Math.floor(u),j=Math.floor(v)
  const k=i+size*j,dx=u-i,dz=v-j
  const a=data[k]*(1-dx)+data[k+1]*dx
  const b=data[k+size]*(1-dx)+data[k+size+1]*dx
  return (a*(1-dz)+b*dz-127.5)/32
}
export const bankShader=`
  uniform sampler2D tides;
  float canalDepth(vec2 p) {
    return (texture2D(tides,(p-vec2(${west}.,${north}.))/${size}.).r-.5)*(255./32.);
  }`
