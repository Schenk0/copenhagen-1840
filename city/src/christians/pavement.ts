import {type P,random} from '../geometry'
import {type Chapel,plaster,shadow} from '../latin/craft'
import {sides} from '../mason'
import {course} from '../moulding'
import {at,axis,back,ceiling,dais,floor,font,inside,landing,marches,porch,side,stair} from './site'

const tile=.489
// Checkerboard of russet and cool limestone from the Öland quarries.
function paving(w:Chapel){
  const blocks=w.trim.stone
  const rng=random(675)
  const red=[0xb17e6f,0xb68773,0xa97568,0xae8077,0xb18676],grey=[0xbdb9ad,0xb4afa5,0xc0bcb2,0xbeb3a4,0xb2aaa4]
  function lay(x0:number,x1:number,n0:number,n1:number,y:number){
    for(let i=Math.floor(x0/tile);i<x1/tile;i++){
      const a=Math.max(i*tile,x0)+.002,b=Math.min((i+1)*tile,x1)-.002
      for(let j=Math.floor(n0/tile);j<n1/tile;j++){
        const d=Math.max(n0,tile*j)+.002,e=Math.min(n1,tile*(j+1))-.002
        if(a>=b||d>=e)continue
        const tones=(i+j)%2?red:grey,h=y+rng()*.001
        blocks.quad(tones[Math.floor(tones.length*rng())],at(a,h,d),at(a,h,e),at(b,h,e),at(b,h,d))
      }
    }
  }
  w.body.stone.box(0x736658,axis,0,floor-.192,0,2*inside,.377,back*2)
  lay(-13.277,13.277,-back,back,floor)
  lay(-1.254,1.254,back,marches[0].n,floor)
  lay(-2.086,2.086,marches[0].n+marches[0].run,marches[1].n,landing)
  lay(-2.091,2.091,marches[1].n+marches[1].run,porch,stair.rise)
}
function platform(w:Chapel){
  const {edge,run,height,count,half}=dais
  const a=4.912,cen=-5.784
  for(let i=0;i<count;i++){
    const d=i*run/count,y=floor+(i+1)*height/count,front=edge-d,r=half-d-a
    const l=half-d
    function edgeProfile(k:number,h:number){
      const out:P[]=[[-l-k,-back]]
      for(const s of [-1,1]){
        for(let j=0;j<=12;j++){
          const theta=(s<0?j:12-j)*Math.PI/24
          out.push([s*(a+Math.cos(theta)*(r+k)),cen+Math.sin(theta)*(front-cen+k)])
        }
      }
      out.push([l+k,-back])
      return out.map(([x,n])=>at(x,h,n))
    }
    const profile:P[]=[[0,-.17],[.007,-.072],[.049,-.063],[.059,-.029],[.037,-.004],[0,0]]
    let prev=profile[0]
    for(const curr of profile.slice(1)){
      const p=edgeProfile(prev[0],y+prev[1]),q=edgeProfile(curr[0],y+curr[1])
      for(let j=1;j<p.length;j++)w.body.wood.quad(0x825c40,p[j-1],q[j-1],q[j],p[j])
      prev=curr
    }
    const top=edgeProfile(0,y)
    for(let j=1;j<top.length;j++)w.body.wood.tri(i===count-1?0x9e7954:0x9d7151,at(0,y,-back),top[j-1],top[j])
  }
  w.body.wood.box(0x846045,axis,0,floor+height-.068,-6.911,dais.half*2-1.771,.141,5.31)
  w.body.wood.box(0x876044,axis,font[0],floor+height-.178,font[1],1.613,.354,1.763)
}
function coving(w:Chapel){
  const {body,trim}=w
  const plasterwork=body.get('whitewash')
  plasterwork.box(plaster,axis,0,ceiling+.239,0,inside*2,.478,back*2)
  for(const s of sides){
    for(const [f,d] of [[side(0,s*back,-s,0),inside],[side(s*inside,0,0,s),back]] as const){
      const section:P[]=[[-2.473,-.031],[-2.433,.102],[-2.346,.103],[-2.279,.207],[-2.186,.208],
        [-2.114,.166],[-.893,.166],[-.797,.196]]
      for(let j=0;j<=12;j++){
        const a=j*Math.PI/24
        section.push([-.791+Math.sin(a)*.798,.216+.891*(1-Math.cos(a))])
      }
      course(plasterwork,plaster,f,-d,d,ceiling,section)
      for(const k of [1.207,1.517,2.741,3.028]){
        course(trim.stone,shadow,f,k-d,d-k,ceiling,[[-.012,k-.113],[-.096,k-.049],[-.097,k+.036],[.022,k+.108]])
      }
    }
  }
}
export function pavement(w:Chapel){
  paving(w)
  platform(w)
  coving(w)
}
