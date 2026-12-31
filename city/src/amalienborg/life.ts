import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {resident} from '../crowd'
import {errands} from '../errands'
import type {P} from '../geometry'
import {sides} from '../mason'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {sentryBox} from '../sentry'
import type {YardWork} from '../wing'
import {axis,gate,levetzau,moltke,pt,route,schack,span,type Palace} from './site'

function face(p:P,q:P){
  return Math.atan2(q[0]-p[0],q[1]-p[1])
}

export function household(parent:Group,w:YardWork,h:Palace){
  const at=h.at
  const f=h.fronts[0].heads
  const out=Math.atan2(f.dz,-f.dx)
  for(const s of sides){
    const u=span/2+2.312*s
    sentryBox(w.body,f.point(u,1.013),out)
    if(s<0||h===levetzau)resident(f.point(u+.123*s,2.139),out-.158*s,s>0?13:12,'sentry')
  }
  if(h===levetzau){
    const g=h.fronts[1].heads,heading=Math.atan2(g.dz,-g.dx)
    sentryBox(w.body,g.point(span/2+2.528,1.121),heading)
    resident(g.point(span/2+2.587,2.218),heading-.076,12,'sentry')
  }
  // Errands pass under both carriage arches and across the back gardens.
  const path:P[]=[[50,gate],[59,gate],[72,gate],[78,gate],[83,27],[87,35],[87.71,46],
    [87.71,56],[84,60.87],[75,60.87],[67.42,60.87],[61.8,66.93],[43,79.591],[34,80],
    [26,78],[gate,75],[gate,70],[gate,62],[gate,55],[26,47],[42,29]]
  errands(path.map(p=>at(...p)),h.t>0?[10,3,7,5]:[11,2,6],1.164,[1])
  const place=stand(axis)
  if(h===schack||h===moltke){
    const p=at(82.614,21.247),q=at(82.983,19.5)
    stableHorse(parent,p,.018,Math.atan2(p[1]-q[1],q[0]-p[0]),h===schack?0:1)
    const groom=at(81.835,20.688)
    resident(groom,face(groom,p),4,'tend')
    place('tub',83.145*h.s,19.568*h.t)
    place('pail',81.896*h.s,19.412*h.t)
  }
  if(h===schack||h===levetzau){
    barrow(at(91.427,32.868),Math.atan2(axis.dz,axis.dx)+h.s*.271,h===schack?'empty':'cargo')
    for(let i=0;i<4;i++)place(i===1?'case':'cask',(93.343-.25*(i%2))*h.s,(32+i*1.15)*h.t,i+.21)
    const p=at(91.347,34.229)
    resident(p,face(p,at(93.185,33.671)),11,'stoop')
  }
  const bags=at(32.978,h.back-9.045)
  place('bundle',33.184*h.s,(h.back-8.042)*h.t,.231)
  place('case',34.05*h.s,(h.back-8.147)*h.t,.128)
  if(h.s>0)resident(bags,face(bags,at(33,h.back-8.147)),7,'browse')
}

export function visitors(){
  for(const [x,n,s] of [[-60.487,2.833,-1],[-60.478,-8.109,1],[-71.337,8.099,-1],[-71.315,-2.797,1]]){
    const p=pt(x,n)
    resident(p,face(p,pt(x+(x<-64?-2:2),n+s*.482)),s===1?12:13,'sentry')
  }
  const a=pt(-59.243,-9.484),b=pt(-58.248,-8.727)
  resident(a,face(a,b),12,'talk')
  resident(b,face(b,a),13,'talk')
  const c=pt(-57.325,-18.235),d=pt(-56.611,-18.934)
  resident(c,face(c,d),6,'talk')
  resident(d,face(d,c),2,'talk')
  promenade(route([-22,-2],[-16,-16],[-1,-23],[15,-21],[24,-9],[22,9],[12,21],[-7,23],[-22,13]),133,[
    {at:11,clothes:[3,7],pause:[52,8.7]},
    {at:61,clothes:[2],pause:[91,14.4]},
    {at:81,clothes:[10,5],pause:[106,7.29]},
    {at:109,clothes:[9]}
  ])
  errands(route([-95,8.212],[-79,9.082],[-72.172,9.642],[-60.84,9.683],[-51.6,10.431],
    [-25,15.947],[2,18.954],[23,14.941],[51,8.371],[77,7.473],[91,-1],[83,-6],
    [58,-6],[24,-15],[0,-19],[-31,-12],[-49,-8.688],[-58,-5.459],[-73,-5.451],[-91,-7.171]),
    [11,8,2,3,7,10,5,6,9,3,10,4,8,6,5,19,3,2],1.212)
  const p=pt(-11.625,6.796),q=pt(-11.661,7.866)
  resident(p,face(p,pt(-3,4)),19,'watch')
  resident(q,face(q,p)+.293,2,'talk')
}
