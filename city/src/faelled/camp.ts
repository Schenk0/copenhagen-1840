import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {recruit} from '../exercits/kit'
import {dist,frame,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {prop} from '../world'
import {at,avenue,box,camp,drill,hedge,shelter,turn} from './site'
import {dray,flax,floor,ground,iron,madder,oak,pile,rail,split,stand,tar,tether,Yard} from './yard'

const {sin,PI}=Math

function tent({body,trim,cloth}:Yard,x:number,i:number){
  const f=turn(camp,x,9.76,Math.PI)
  const high=floor(f)+3.916
  const p=f.pos
  const dye=[0xe3d6b2,0xdfd5c3,0xc3b598,0xdfc79e][i%4]
  const pattern={field:dye,trim:i%2?0xa78a60:madder,braid:0}
  const pin=(s:number,n:number)=>floor(f,s*2.341,n)
  for(const s of sides){
    const base=pin(s,0)
    const top=high-.144
    const wall=base+.816
    body.wood.post(oak,f.point(0,s*2.39),floor(f,0,s*2.39),high+.217,.086,.061)
    for(const n of [-2.46,0,2.46]){
      const foot=f.point(s*3.13,n*1.082)
      trim.wood.post(tar,foot,ground(foot)-.021,ground(foot)+.232,.057,.042)
      rod(trim.wood,split,p(s*2.381,wall,n),p(s*3.13,ground(foot)+.187,n*1.082),.016,4)
    }
    cloth.patch(13,7,5.24,pattern,(u,v)=>{
      const slack=sin(PI*v)*sin(PI*u)
      const n=(u-.5)*5.24
      return {p:p(s*v*2.361,high-.13*sin(PI*u)-(high-wall)*v-.143*slack,n),
        grain:[5.24*u,4.217*v],slack:.332*slack,hem:v*4.217}
    })
    cloth.patch(11,3,5.26,pattern,(u,v)=>{
      const n=(u-.5)*5.26
      return {p:p(s*(2.36+.037*v+.03*sin(n*6)*v),wall+(pin(s,n)-wall)*v-.061,n),
        grain:[5.26*u,v],slack:v*.187,hem:1-v}
    })
    for(const end of sides){
      const open=end>0&&i!==1&&i!==4
      cloth.patch(7,11,2.361,pattern,(u,v)=>{
        const lift=open?(1-u)*sin(v*PI*.749)*.937:0
        const reach=Math.min(1,v*1.233)
        const h=top-(top-wall)*reach+.142*(1-reach)+(pin(s,2.631*end)-wall)*Math.max(0,5.34*v-4.34)
        return {p:p(s*(u*2.366*reach+lift),h-.042,end*2.603+.081*lift+.034*sin(u*17)*v),
          grain:[u*2.361,v*3.81],slack:lift*.347,hem:v*3.87}
      })
    }
  }
  body.wood.box(oak,f,0,high-.137,0,.129,.117,5.42)
  if(i===1||i===4)return
  const put=dress(f)
  put('case',-.893,floor(f,-.893,.383),.383)
  put('chest',1.112,floor(f,1.112,.693),.693,.218)
}

function colours(w:Yard){
  const at=camp.point(-1.274,-3.617)
  const g=frame(at,.954,-.3)
  const h=floor(g)+10.417
  w.body.wood.post(split,at,floor(g),h+.17,.128,.057)
  w.trim.iron.post(iron,at,floor(g),floor(g)+1.412,.152,.147)
  prop(box(g,0,0,.287,.287))
  for(const [a,b] of [[0,3],[3,4],[4,9]])for(const [c,d] of [[0,3],[3,4],[4,7]]){
    const shade=a===3||c===3?0xffefd7:0xad352b
    w.cloth.patch(3*(b-a),2*(d-c),3.181,{field:shade,trim:shade,braid:0},(u,v)=>{
      const x=(a+(b-a)*u)/9,n=(c+(d-c)*v)/9
      return {p:g.pos(.061+3.18*x,h-3.18*n-.458*x,.267*x*sin(13*x+3*n)),
        grain:[x*3.18,n*3.18],slack:x*2,hem:1}
    })
  }
}

// Stack the muskets around one point, leaning together just below
// the socket bayonets. The feet make a wider triangle in the grass.
function stack(w:Yard,f:Frame){
  const y=floor(f)
  for(let i=0;i<4;i++){
    const g=turn(f,0,0,i*PI*.5)
    const h=floor(g,0,.523)
    const p=(t:number,d=0)=>g.pos(0,h+(y+1.689-h)*t,.51-.669*t+d)
    beam(w.body.wood,0x603826,p(0),p(.83),.06,.089,0)
    beam(w.trim.wood,0x774832,p(0),p(.222,-.04),.067,.133,0)
    rod(w.body.iron,iron,p(.248,.038),p(.86,.038),.031)
    rod(w.trim.iron,0x8c9091,p(.844,.067),p(1.084,.067),.016)
    for(const t of [.443,.622,.806])rod(w.trim.iron,0xad8849,p(t),p(t+.017),.061)
  }
  prop(box(f,0,0,1.075,1.083))
}

export function encampment(parent:Group){
  const w=new Yard()
  const f=camp
  for(const [i,x] of [-17,-10,-3,4,11].entries()){
    tent(w,x,i)
    if(i%2===0)stack(w,turn(f,x-1.42,5.236))
  }
  colours(w)
  stand(f,-2.262,-3.209,-1,-1,12,'sentry')
  stand(f,11.591,5.325,7.218,-16.31,13,'sentry')
  stand(f,4.782,4.672,3.951,5.545,12,'talk')
  stand(f,3.852,5.463,4.24,4.672,24)
  const table=turn(f,-6.775,.021)
  const put=dress(table)
  const y=pile(table,'table',0,0)+.801
  put('inkstand',.302,y,.083)
  put('ledger',-.172,y,.006,.819,.81)
  put('bell',.466,y,-.235,.117,.748)
  stand(table,-.116,-.711,-.107,.11,13,'tend')
  stand(table,.411,.787,-.139,-.715,24,'talk')
  stand(table,1.551,.523,.093,-.061,12)
  stand(f,-12.166,1.017,-11.52,-2.73,3,'watch')
  dray(w,turn(f,-13.135,-1.685,PI-.223),'field')
  pile(f,'cask',-10.747,-1.018,.33)
  pile(f,'case',-11.51,-.381)
  pile(f,'tub',-10.697,.273)
  stand(f,-11.37,-1.953,-11.062,.61,4,'stoop')
  rail(w,f.point(-26,-6.488),f.point(-17,-6.353))
  for(const x of [-23.149,-20.636]){
    tether(parent,f,x,-8.173,1.622,x< -22?3:2)
    pile(f,'waterPail',x,-6.845)
  }
  stand(f,-18.956,-7.278,-20.416,-7.11,4,'stoop')
  stand(f,-17.167,-7.776,-18.492,-7.121,5)
  for(let k=0;k<4;k++)stack(w,turn(f,6.712+2.227*k,-3.651))
  w.finish(parent,'Lejren paa Nørrefælled',f,437,113)
}

export function muster(parent:Group){
  const w=new Yard()
  const f=drill
  // Six men at a halt. The slight delay runs from the sergeant's end of
  // the file on each command. Keep the rig allocation local to the camp.
  const posts=[-3.71,-2.23,-.74,.74,2.23,3.71].map(x=>{
    const p=f.point(x,0)
    prop(box(f,x,0,.429,.354))
    return {p,y:ground(p),body:null as ReturnType<typeof recruit>|null}
  })
  const party=new Activity('Geværgreb')
  parent.add(party)
  stand(f,5.124,.142,-1,0,12,'sentry')
  stand(f,.822,5.718,0,0,13,'talk')
  stand(f,-6.246,-5.124,0,0,24)
  stand(f,8.231,3.157,.298,.137,8)
  stand(f,8.877,4.421,5.711,3.161,19,'greet')
  for(const x of [-8,8])stack(w,turn(f,x,-2.921,.114))
  for(const s of sides){
    const p=f.point(s*10,-6.6)
    w.body.wood.post(split,p,ground(p),ground(p)+2.831,.057,.039)
    w.body.wood.post(madder,p,ground(p)+2.64,ground(p)+2.893,.047)
    prop(box(f,s*10,-6.6,.142,.142))
  }
  w.finish(parent,'Geværgreb',f,129,66)
  const yaw=Math.atan2(f.dz,-f.dx)
  let last=-1
  const origin=f.point(0,0)
  return (time:number,p:P)=>{
    const range=dist(p,origin)
    party.visible=range<96
    if(!party.visible||range>36&&time-last<(range>62?.102:.043))return
    last=time
    for(const [i,v] of posts.entries()){
      if(!v.body){
        const soldier=recruit(37+i,true)
        soldier.root.position.set(v.p[0],v.y,v.p[1])
        soldier.root.rotation.y=yaw
        party.add(soldier.root)
        v.body=soldier
      }
      const beat=(time-1.671+.047*i+29.64)%14.82
      const ease=(a:number,b:number)=>{
        const t=Math.max(0,Math.min(1,(beat-a)/(b-a)))
        return t*t*(3-2*t)
      }
      const present=ease(1.8,3.3)-ease(7.145,8.669)
      const rest=ease(9.744,11.022)-ease(13.547,14.68)
      v.body.update(time,0,1.36,0,0,present,rest,dist(p,v.p))
    }
  }
}

export function sheep(parent:Group){
  const w=new Yard()
  const f=shelter
  const y=floor(f)+2.231
  for(const s of sides){
    w.body.wood.post(oak,f.point(2.42*s,1.716),floor(f,2.42*s,1.716),y+.219,.104,.074)
    prop(box(f,2.42*s,1.716,.19,.19))
  }
  w.body.wood.box(split,f,0,y,1.716,5.056,.144,.133)
  const put=dress(f)
  for(const s of sides){
    const at=(u:number,v:number)=>f.pos((u-.5)*4.912,y+.091-v*(2.21-.321*s)-sin(v*PI)*.079,1.716+s*v*2.132)
    w.cloth.patch(9,8,4.91,{field:s>0?0xc2aa7e:0xd9c298,trim:0x856548,braid:3},(u,v)=>({
      p:at(u,v),grain:[4.91*u,2.916*v],slack:u*(1-u)*v*.877,hem:v*2.97
    }))
  }
  prop(box(f,0,1.772,4.914,4.12))
  put('sack',.713,floor(f,.713,1.61),1.61,.327,1.457)
  put('bundle',-.912,floor(f,-.912,1.346),1.346,.624,1.31)
  rail(w,at(516,120),at(516,144),'hurdle')
  rail(w,at(516,120),at(531,120),'hurdle')
  rail(w,at(540,120),at(560,120),'hurdle')
  rail(w,at(560,120),at(575,143),'hurdle')
  rail(w,at(560,183),at(570,161),'hurdle')
  stand(avenue,538.328,125.278,537,143,4)
  stand(avenue,533.944,129.483,531.166,130.493,6,'talk')
  pile(f,'stool',-2.968,-.892)
  stand(f,-2.968,-.892,-3.032,-2.833,15,'sell')
  for(const [x,n] of [[-2.972,-1.787],[-3.843,-1.393],[-3.941,-.413],[-3.311,-.118]])pile(f,'bundle',x,n,x*n,1.262)
  pile(f,'tub',2.709,-1.128)
  stand(f,2.762,-2.112,2.436,-.311,8,'stoop')
  stand(hedge,4.67,19.812,1.82,36.926,19,'greet')
  w.finish(parent,'Faarefolden',f)
}
