import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,lot]=numberedHouses[524]
if(key!=='Købmager:42')throw Error('Missing Silkegade No. 42')
export const [a,b,c,d]=lot
export const axis=along(a,b),rear=along(c,d),width=dist(a,b)
export const point=(x:number,v:number)=>axis.point(x,-v)
export const entry={x:1.168,w:1.494,top:3.34}
export const listing={face:axis,x:2.421,n:0,y:.411}
const [far,n]=position(axis,c)
export const back=-n,exit=far-entry.x,floor=.531
export const origin=point(4.186,13.964),wagon=along(origin,point(5.186,13.602))
export const salesman=wagon.point(.279,-.907)
export const passage=point(entry.x,back*.5)
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
export const start=-.797,end=.076,run=end-start
function footprint(x:number,u:number,s:number,t:number){
  return [wagon.point(x,s),wagon.point(x,t),wagon.point(u,t),wagon.point(u,s)]
}
const footprints=[
  [a,point(l,0),point(l,back),d],[b,c,point(r,back),point(r,0)],
  footprint(-1.472,1.678,-.924,.924),
  footprint(-3.448,-1.465,-.613,.613),footprint(-.114,.677,-1.262,-.826)
]
function local([x,z]:P):P|undefined{
  const u=x-a[0],v=z-a[1]
  if(Math.abs(u)>12||Math.abs(v)>14)return
  const i=u*axis.dx+v*axis.dz,q=v*axis.dx-u*axis.dz
  if(i>=l&&i<=r&&q>start-.167&&q<back-start+.167)return [i,q]
}
function level(p:P){
  const q=local(p)
  if(q)return floor*clamp((Math.min(q[1],back-q[1])-start)/run,0,1)
}
function flight(p:P){
  const q=local(p)
  if(!q)return
  const v=Math.min(q[1],back-q[1]),s=q[1]===v?1:-1
  if(v<end+.617)return {station:end-v,dx:s*axis.dz,dz:-s*axis.dx,top:floor,run,drop:floor,count:3,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q[1]<-.121||q[1]>back+.121)return
  return q[0]<l+.143||q[0]>r-.143||y>(Math.min(q[1],back-q[1])<.303?2.553:3.104)
}

const street=point(2.943,-2.995),outside=point(entry.x,-2.116)
const sale=point(-1.956,13.003),view=point(2.074,12.524)
export const silkegade:District={
  sites:[{name:'Silkegade No. 42',x:passage[0],z:passage[1],omit:[key],footprints}],
  visits:[
    look('Silkegade No. 42',street,point(2.698,0),2.575,
      'Wednesday’s supplement advertises a used wagon. The directions are brief. Ask on the ground floor at No. 42. We have placed the wagon behind the house.'),
    look('Brædevognen',sale,wagon.point(-.347,.575),.816,
      'The seller describes a light, roomy wagon in good condition. The shafts are for one horse. The chestnut mare in the next advertisement is at a different address, on Vesterbro.'),
    look('Agestolen',view,wagon.point(.258,-.098),1.337,
      'Watch the leather straps as the man lets go. The seat swings free of the side boards to soften the jolts on the road. The notice mentions the leather upholstery. The demonstration is imagined.')
  ],
  passages:[
    [street,outside,point(entry.x,back+1.191),sale],
    [sale,point(.936,12.493),view]
  ],
  level,flight,blocked
}
