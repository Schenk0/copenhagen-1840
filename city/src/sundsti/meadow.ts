import {DoubleSide,MeshStandardMaterial} from 'three'
import {floor,type Yard} from '../faelled/yard'
import {Batch,random,type Frame} from '../geometry'
import {texture} from '../surfaces'
import reed from '../../assets/defence/thatch.webp'
import reedNormal from '../../assets/defence/thatch-n.webp'
import {game,meadow} from './site'

const {sin,cos,PI}=Math

// A few loose, low windrows. Reserve the shoulder of the foreground
// for the pale cut grass in front of Købke's shadowed hedge.
export function windrows({body,trim}:Yard){
  const cut=new Batch(),r=random(9407),bits=trim.get('chips')
  for(const [x,n,w,h]of [[-12.717,3.514,1.448,.517],[-10.965,3.194,1.576,.874],[-10.342,3.816,.851,.366]]){
    const y=floor(meadow,x,n)
    const at=(i:number,d:number,z:number)=>{
      const a=i*PI/9
      const k=d*(1+.132*sin(3*a+n)+.047*cos(a*8+x))
      return meadow.pos(x+w*k*cos(a),y+h*z+.053*sin(5*a+z),n+k*.921*sin(a))
    }
    const band=[[1.048,-.177],[.919,.273],[.632,.723],[.392,.937],[0,1.081]]
    for(let i=0;i<18;i++)for(let j=1;j<band.length;j++){
      const [u,a]=band[j-1],[v,b]=band[j],t=i/6
      const p=at(i,u,a),q=at(i+1,u,a),s=at(i+1,v,b)
      if(v)cut.tri(0xe4c38b,p,at(i,v,b),s,[t,a],[t,b],[t+.167,b])
      cut.tri(0xefd194,p,s,q,[t,a],[t+.167,b],[t+.167,a])
      for(let k=0;k<4;k++){
        const m=i+r(),c=k===1?0xc99d55:0xd9bf84
        bits.tri(c,at(m,v+.013,b),at(m+.042,v+.036,b),at(m-.87+r(),u+.114*r(),a-.083*r()))
      }
    }
  }
  cut.mesh(body.group,new MeshStandardMaterial({
    map:texture(reed,true),normalMap:texture(reedNormal),roughness:.963,side:DoubleSide,vertexColors:true
  }))
}

export function buttercups({trim}:Yard){
  const b=trim.get('chips'),r=random(73146)
  function drift(f:Frame,x:number,n:number,w:number,count:number){
    for(let i=0;i<count;i++){
      const u=x+w*(r()-.5),v=n+.57*w*(r()-.5),y=floor(f,u,v)
      const h=.186+.209*r(),lean=.068*sin(i*3.79),l=.019+.011*r()
      const a=r()*6.28,head=f.pos(u+lean,y+h,v)
      const colour=i%6?0xffce36:0xeee7c6
      b.tri(0x69763e,f.pos(u-.004,y-.012,v),f.pos(u+.004,y-.012,v+.003),head)
      for(let j=0;j<5;j++){
        const petal=(d:number,s:number)=>f.pos(u+lean+d*cos(a+s),y+h+.015+.007*cos(s),v+d*sin(a+s))
        const s=j*PI*.4
        b.tri(colour,head,petal(l,s+.52),petal(l,s-.52))
      }
      for(const sign of [-1,1]){
        const end=f.pos(u+sign*.048,y+h*.416,v+sign*.033)
        b.tri(0x899348,f.pos(u-.011,y-.015,v),f.pos(u+.013,y-.015,v+.006),end)
      }
    }
  }
  for(const [x,n,w]of [[1.033,5.566,1.64],[-3.538,8.225,2.819],[-4.773,6.389,1.419],
    [6.22,29.683,3.962],[-4.967,32.161,5.01],[1.226,38.368,1.876],[1.989,40.421,1.687],
    [-2.114,39.612,1.969],[-2.331,41.823,1.451],[9.477,2.833,2.612],[-8.183,2.38,1.166]])drift(meadow,x,n,w,19)
  for(const [x,n]of [[-5.581,-1.16],[-4.372,-2.116],[3.779,-2.22],[5.16,-1.127],[2.816,2.973]])drift(game,x,n,1.615,18)
}
