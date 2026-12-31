import type {District, Visit} from '../district'
import {look} from '../gates/site'
import {along, frame, type P} from '../geometry'
import type {Plan} from '../courts'

// Use the corners of Strand 89 to lay out the 1828 palace. Positive u
// runs south-east along its front, positive n out into Slotspladsen.
export const front = along([100,81.5],[167.5,174.8])
export const point = front.point
export const axis = (u:number,n:number) => frame(point(u,n), front.dx, front.dz)
export const local = ([x,z]:P):P => [
  (x-front.x)*front.dx + (z-front.z)*front.dz,
  (x-front.x)*front.dz - (z-front.z)*front.dx
]

export function rectangle(l:number,r:number,a:number,b:number):Plan {
  return [point(l,b), point(r,b), point(r,a), point(l,a)]
}

export function visit(name:string, at:P, toward:P, high:number, detail:string):Visit{
  const pos=point(...at), q=point(...toward)
  const dx=q[0]-pos[0], dz=q[1]-pos[1]
  return {name, pos, angle:Math.atan2(dx,-dz), pitch:Math.atan2(1.62-high, Math.hypot(dx,dz)), detail}
}

// Hansen's plate gives the relative widths at the end of the church.
// The outer walls fit the surviving north and east property boundaries.
export const chapel={centre:-56.18,half:13.81,face:-1.045,rear:-59.245,porch:3.58}
const {centre:c,half:r,face,rear,porch} = chapel
export const columns = [-5.68,-1.98,1.98,5.68]
export const gallery = {left:c+r, right:.21, x:-21.14, near:-5.91, far:-11.82, half:2.724}

const church = point(c, face)
const g=gallery
const platform=point(c,porch)
function steps(p:P){
  if (Math.abs(p[0]-platform[0])>20 || Math.abs(p[1]-platform[1])>20)return
  const [u,n] = local(p), x=Math.abs(u-c)
  if(n<face || n>porch+3.516 || x>15.34)return
  const access = Math.max(n-porch-1.959,x-12.944)
  const podium = .646*Math.max(0, Math.min(1,1-access/1.49))
  const top = .363*Math.max(0,Math.min(1,1-Math.max(n-porch-.387,x-6.843)/.83))
  return podium+top
}
const base=columns.map(x=>rectangle(c+x-.801,c+x+.801,porch-.801,porch+.801))
export const churchQuarter:District={
  sites:[
    {name:'Christiansborg Slotskirke',x:church[0],z:church[1],omit:[],footprints:[
      rectangle(c-r,c+r,rear,face),...base,
      ...[-1,1].map(s=>rectangle(c+8.28*s-.28,c+8.28*s+.28,porch+.99,porch+1.55))
    ]},
    {name:'Nordre Løngang',x:point(g.x,g.near)[0],z:point(g.x,g.near)[1],omit:[],
      footprints:[rectangle(g.left,g.x-g.half,g.far,g.near),rectangle(g.x+g.half,g.right,g.far,g.near)]}
  ],
  visits:[
    look('Maleren paa Slotspladsen',[160.37,70.901],[164.277,72.383],1.213,
      'Look over the painter’s shoulder and find the dragon spire of Børsen in his sketch. H. G. F. Holm drew the view from this square. Our artist and the children playing beside him are imagined.'),
    look('Paa Slotspladsen',[155,69],[176.34,88.82],1.23,
      'Look past the riders to the masts beyond the church. Yesterday’s customs list names Slotspladsen as the destination of a load of bricks, wheat, caraway and butter. The entry gives us a waterfront, without saying where the goods went ashore.'),
    look('Tømmer fra Vogngaarden',[45.847,97.821],[56.816,91.329],1.015,
      'The king gave the old carriage house to the city for Thorvaldsen’s museum. By November 1840 the accounts record the taking down of the roof. This early load of salvaged timber is imagined.'),
    visit('Christiansborg Slotskirke',[-66.13,27.32],[c,-5],10.37,
      'C. F. Hansen retained the walls of the earlier chapel. Four Ionic columns stand in front of the plain east wall. His drawing showed figures in the niches and the pediment. Neither was installed.'),
    visit('Nordre Løngang',[-28.56,13.94],[g.x,g.near],6.78,
      'The upper passage linked the royal rooms to the chapel. Pass under its single arch to reach the court. The two smaller openings seen today came with the rebuilding of the palace.'),
  ],
  passages:[
    [point(-78,15.2),point(-63.2,15.2),point(c,10),point(c,porch),point(c,.3)],
    [point(g.x,17),point(g.x,g.near),point(g.x,g.far),point(g.x,-46)],
  ],
  level:steps
}
