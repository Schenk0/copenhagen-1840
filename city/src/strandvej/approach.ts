import {along,dist,random,type Frame,type P} from '../geometry'
import {drives} from '../glacis/site'
import type {Planting} from '../trees'
import {yardRoad} from './site'

// Keep a gap on each side of the drive where carts turn in. The
// previous avenue runs right through the mouths of both yards.
const [, ,gate,turn,lake]=drives[2]
const avenue=along(gate,turn),bend=along(turn,lake)
export function yardFront(x:number,z:number){
  const u=(turn[0]-x)*avenue.dx+(turn[1]-z)*avenue.dz
  return u>=3&&u<=86&&Math.abs((turn[0]-x)*avenue.dz-(turn[1]-z)*avenue.dx)<19
}

export function approach(trees:Planting[],bush:(p:P,d:number)=>void,cleared:(p:P)=>boolean){
  const rnd=random(18361841)
  // The drive already has a line of limes. Keep open views through it
  // by concentrating the younger trees near field corners and gates.
  const nearby=trees.filter(({at:[x,z]})=>x>20&&x<320&&z< -1770&&z> -2120)
  function tree(p:P,scale:number,height:number,poplar=false){
    if(cleared(p)||nearby.some(t=>dist(t.at,p)<3.42))return
    const specimen={at:p,scale,height,poplar}
    trees.push(specimen)
    nearby.push(specimen)
  }
  function hedge(f:Frame,x:number,end:number,n:number){
    const side=Math.sign(n)
    for(let i=x;i<end;i+=1.17+.54*rnd()){
      const p=f.point(i,n+side*(.521*Math.sin(i*.283)+.64*rnd()))
      if(!cleared(p))bush(p,(.834+.69*rnd())*Math.min(1,.54+.23*Math.min(i-x,end-i)))
    }
  }

  // Broken shade along the public road. Leave the outside of the bend
  // open towards the water and the view back down the avenue.
  for(const [x,n,w,h] of [
    [61,-14,1.96,2.127],[67,-17,1.19,1.34],[86,21,1.71,1.49],
    [92,18,1.124,.98],[107,-12,1.61,1.984]
  ])tree(avenue.point(x,n),w,h)
  hedge(avenue,49,71,-10.7)
  hedge(avenue,68,99,13.4)
  hedge(avenue,99,116,-8.6)
  for(const [x,n,w,h] of [
    [31,17,1.581,1.68],[36,21,1.223,1.103],[54,-17,1.513,1.56],
    [74,14,1.466,1.25],[101,-12,1.308,1.714],[107,-16,1.883,1.827]
  ])tree(bend.point(x,n),w,h)
  hedge(bend,22,44,10.6)
  hedge(bend,41,71,-9.6)
  hedge(bend,57,79,11.4)
  hedge(bend,91,114,-11.2)

  // Follow the bends of the track behind Rosendal. Sheltered stretches
  // alternate with gaps where the party can see across the pasture.
  for(let i=1;i<yardRoad.length;i++){
    const a=yardRoad[i-1],b=yardRoad[i]
    if(a[0]<50)continue
    const f=along(a,b),length=dist(a,b)
    const side=a[0]<90||a[0]>=172&&a[0]<241?1:-1
    hedge(f,1.8,length*.61,side*4.74)
    hedge(f,length*.723,length-1.6,-side*6.28)
    tree(f.point(4.23,side*5.45),1.383+rnd()*.647,1.521+rnd()*.593)
    tree(f.point(11.98,side*8.46),1.04+rnd()*.413,.971+rnd()*.332)
    if(a[0]===90||a[0]===202){
      for(const s of [-1,1])tree(f.point(length*.8+s*2.54,-side*(8+s*.83)),1.19+s*.162,1.123+s*.138,true)
    }
  }
}
