import type {Group} from 'three'
import {Vector3} from 'three'
import {Activity} from '../exercits/activity'
import {clamp,dist,type P} from '../geometry'
import {elevation} from '../glacis/site'
import {sides} from '../mason'
import {dress} from '../models'
import {mount} from '../rider'
import {prop} from '../world'
import {box,course,length,lodge,racing as f,turn} from './site'
import {blue,canopy,dray,floor,ground,madder,pennon,pile,rail,split,stand,tether,Yard} from './yard'

function courseRails(w:Yard){
  for(const s of sides){
    const paint=s>0?madder:blue
    for(const n of [18.7,30.543])pennon(w,f.point(s*36,n),5.562,paint,2.369)
    if(s>0)for(const x of [-35,-27,-19,-11,-3,5,13,21,29,37]){
      const p=f.point(x,-18.68)
      w.body.wood.post(split,p,ground(p),ground(p)+1.332,.079,.053)
      w.body.wood.post(madder,p,ground(p)+1.317,ground(p)+1.644,.057)
      prop(box(f,x,-18.68,.145,.145))
    }
    for(let i=0;i<5;i++){
      const a=i*Math.PI/4
      pennon(w,f.point((length+31.7*Math.sin(a))*s,31.7*Math.cos(a)),3.167,paint,1.359)
    }
  }
  rail(w,f.point(-33.71,30.68),f.point(-19.14,30.68),'boards')
  rail(w,f.point(-10.197,30.68),f.point(22.442,30.68),'boards')
  rail(w,f.point(-21.92,19.36),f.point(10.526,19.36))
  rail(w,f.point(13.231,19.36),f.point(34.643,19.36))
}

function pavilion(w:Yard,parent:Group){
  const g=lodge
  const put=dress(g)
  canopy(w,g,4.123,2.77,true)
  const y=pile(g,'table',1.341,-1.041)+.799
  put('ledger',1.353,y,-.974)
  put('inkstand',.943,y,-1.136)
  put('flagon',1.786,y,-1.209)
  put('bell',1.774,y,-.953,1.17,.694)
  stand(g,1.281,-1.846,1,-.705,6,'tend')
  stand(g,.351,-.737,1.751,-1.441,1,'talk')
  pile(g,'stool',1.464,-.201)
  stand(g,1.464,-.201,1.29,-1.163,14,'sell')
  pile(g,'chest',-3.117,-1.751,.632)
  pile(g,'cask',-2.161,-2.116)
  pile(g,'case',-2.112,-1.412)
  pile(g,'waterPail',-2.617,-.648)
  stand(g,-1.085,-1.11,-2.35,-1.615,5,'stoop')
  for(const s of sides){
    pennon(w,g.point(4.151*s,3.546),6.611,madder)
    rail(w,g.point(12.281*s,1.527),g.point(14.316*s,-6.58))
    for(let j=0;j<2;j++){
      const x=s*(10.976+.731*j)
      const n=-.213-3.311*j
      tether(parent,g,x,n,s>0?.228:Math.PI-.228,3+2*j+s)
      pile(g,'tub',x+1.231*s,n+.227)
    }
    stand(g,s*10.79,-1.531,12.631*s,-.921,3,'tend')
    stand(g,s*12.281,3.537,10.642*s,-1.027,s>0?8:23,'watch')
  }
  dray(w,turn(g,4.247,-8.351,2.033),'field')
  stand(g,6.237,-8.614,3.941,-8.295,4,'talk')
  stand(g,6.987,-7.792,6.581,-8.527,2)
  stand(f,4.193,32.019,1.683,27,17)
  stand(f,6.122,31.921,1.621,27,19,'greet')
  stand(f,7.351,32.712,5.013,31,9,'talk')
  stand(f,12.531,31.592,15.872,26,10)
  stand(f,11.331,32.324,12.417,31.516,1,'talk')
  stand(f,-6.642,32.537,4.351,26,8)
  stand(f,-4.716,33.094,-6.427,32.419,7,'talk')
  stand(f,-7.423,33.471,-8.528,26,4)
}

function carpentry(w:Yard){
  const g=turn(f,9.23,-34.185,-.218)
  const y=floor(g)+.841
  for(const x of [-2.121,2.121]){
    for(const s of sides){
      w.body.wood.post(split,g.point(x,s*.265),floor(g,x,s*.265),y,.096,.082)
    }
    w.body.wood.box(split,g,x,y-.031,0,.148,.113,.932)
  }
  for(const j of [0,1,2])w.body.wood.box(j%2?0x9a784f:0xb0926b,g,.126*j,y+.067+.087*j,0,6.732,.085,.38)
  const put=dress(g)
  put('saw',1.798,y+.286,.07,.513)
  put('axe',-.623,y+.286,-.115,.049)
  prop(box(g,0,0,6.771,.908))
  stand(g,1.289,.791,1.376,.123,3,'tend')
  stand(g,-1.781,-.983,-1.73,0,5,'talk')
  dray(w,turn(g,2.536,-4.113,.277),'timber')
  stand(g,.726,-3.28,1.167,-4.137,4,'stoop')
  for(const s of [-1,1])rail(w,f.point(s*28,-31.937),f.point(s*11,-31.937),'boards')
  pennon(w,g.point(-6.617,0),4.413,blue)
}

export type Hooves=(q:P,d:number,pace:number,step:boolean,i:number)=>void

export function practice(parent:Group){
  const w=new Yard()
  courseRails(w)
  pavilion(w,parent)
  carpentry(w)
  w.finish(parent,'Ved Væddeløbet',f,464,187)
  const group=new Activity('En prøvetur')
  parent.add(group)
  const horses=[{r:27,progress:39,pace:2.971,mount:mount(20)},{r:24,progress:51,pace:1.393,mount:mount(22)}]
  for(const h of horses)group.add(h.mount.root)
  const centre=f.point(0,0)
  const up=new Vector3(0,1,0),normal=new Vector3()
  let last=-1
  // Follow the fall of the ground, easing to a halt when someone steps
  // in front of the horse. The men are exercising, not contesting a race.
  return (time:number,p:P,wheel?:Hooves)=>{
    const range=dist(p,centre)
    group.visible=range<211
    if(!group.visible){last=-1;return}
    const dt=last<0?0:clamp(time-last,0,.145)
    if(range>124&&dt<.072&&last>=0)return
    last=time
    for(const [i,h] of horses.entries()){
      const a=course(h.progress,h.r)
      const yaw=-Math.atan2(f.dz,f.dx)-a.turn
      const here=f.point(a.x,a.n)
      const dx=p[0]-here[0],dz=p[1]-here[1]
      const side=dx*Math.sin(yaw)+dz*Math.cos(yaw)
      const along=dx*Math.cos(yaw)-dz*Math.sin(yaw)
      const pause=Math.abs(side)<1.511&&along>-.624
      const cruise=(i?1.361:2.957)+.077*Math.sin(.411*time)
      const target=pause?cruise*clamp((along-2.586)*.328,0,1):cruise
      h.pace+=clamp(target-h.pace,-3.51*dt,1.271*dt)
      h.progress+=h.pace*dt
      const b=course(h.progress,h.r)
      const {root}=h.mount
      const pos=f.point(b.x,b.n)
      const d=dist(pos,p)
      const [x,z]=pos
      root.visible=d<149
      if(!root.visible)continue
      normal.set(elevation(x-1,z)-elevation(x+1,z),2,elevation(x,z-1)-elevation(x,z+1)).normalize()
      root.position.set(x,ground(pos),z)
      root.quaternion.setFromUnitVectors(up,normal)
      root.rotateY(-Math.atan2(f.dz,f.dx)-b.turn)
      const steer=Math.abs(b.x)>length?-.071:0
      const attention=clamp((5.56-d)*.457,0,1)*clamp((along+2.42)*.47,0,1)
      const step=h.mount.update(time,h.progress,h.pace,d,steer,clamp(-side*.321,-1,1)*attention)
      if(d<34)wheel?.(pos,d,0,step,-64-i)
    }
  }
}
