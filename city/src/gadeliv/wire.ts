import type {Group} from 'three'
import {Vector3} from 'three'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {wire} from './plan'
import {applause,blue,cream,gilt,green,oak,oval,performer,piece,red,smooth,staging,
  tau,umber,type Stage} from './stage'

const {PI,cos,sin,abs}=Math
const span=3.63,height=1.579,step=.532,walk=9*step

function stands(stage:Stage){
  const {f,cloth,work:w,occupy}=stage
  occupy(0,0,span*2,.294,.15)
  for(const s of sides){
    const x=s*span
    occupy(x+.494*s,0,1.533,2.214)
    // A broad trestle, lashed to a small windlass on its outboard side.
    w.wood.box(blue,f,x,.132,0,.316,.208,2.288)
    w.wood.box(blue,f,x+s*.47,.152,0,1.473,.238,.243)
    w.wood.post(green,f.point(x,0),.13,height+.242,.133,.107,9)
    for(const n of sides){
      beam(w.wood,oak,f.pos(x,.214,n*.912),f.pos(x,1.416,n*.019),.132,.131)
      beam(w.wood,oak,f.pos(x,.121,n*1.019),f.pos(x+s*1.185,.123,n*.147),.087,.129)
      rod(w.wood,umber,f.pos(x+s*.11,height,n*.02),f.pos(x+1.092*s,.524,n*.15),.021)
      const u=x+1.093*s
      w.wood.box(blue,f,u,.347,n*.202,.151,.669,.087)
      w.iron.box(gilt,f,u,.489,n*.255,.113,.113,.042)
    }
    rod(w.wood,oak,f.pos(x+1.096*s,.483,-.316),f.pos(x+1.096*s,.483,.303),.112,9)
    for(const y of [.288,.494,1.434,1.497,height+.09,height+.17])
      w.wood.post(y<1.46?gilt:cream,f.point(x,0),y,y+.046,.146,.146,10)
    sphere(w.wood,gilt,f,x,height+.303,0,.108,10,.149)
    // Banners ride high above the ends so the pole can swing underneath.
    const u=x+s*1.168
    w.wood.post(blue,f.point(u,.736),0,4.676,.052,.041,8)
    sphere(w.iron,gilt,f,u,4.726,.736,.086,9,.106)
    for(const y of [3.509,4.573])w.wood.post(gilt,f.point(u,.736),y,y+.067,.071,.071)
    for(let i=0;i<2;i++){
      cloth.patch(13,5,1.617,{field:i===0?red:blue,trim:cream,braid:2},(a,v)=>{
        const d=.45*(1-.727*a)
        return {p:f.pos(u+1.64*a,4.107+d*(1-i-v)-.268*a+.067*a*sin(5*a),
          .731+a*.087*sin(14*a)),grain:[a*1.64,d*v],slack:a*1.236,hem:d*(i+v)}
      })
    }
    stage.set('chest',x+.028,-1.566,PI*.5+.079*s)
    stage.set('case',x+.914*s,1.448,.314*s)
  }
}

function balance(stage:Stage){
  const {root}=stage
  const {actor,grasp,pose,plant,expression}=performer(root,3,3)
  const {pelvis,head,spine,chest}=pose
  const pole=piece(actor,b=>{
    for(const s of sides){
      rod(b,umber,[0,0,0],[2.14*s,0,0],.024,9)
      rod(b,red,[s*.561,0,0],[s*1.846,0,0],.025,10)
      for(let j=0;j<4;j++)rod(b,gilt,[s*(1.576+j*.118),0,0],[s*(1.627+j*.118),0,0],.027,10)
      oval(b,blue,2.078*s,0,0,.093,.092,15)
      oval(b,gilt,2.175*s,0,0,.047)
    }
  })
  const axis=new Vector3(1,0,0),direction=new Vector3()
  const ropes=sides.map(s=>{
    const mesh=piece(root,b=>rod(b,0xa37e59,[0,0,0],[1,0,0],.033,9))
    mesh.position.set(s*span,height,0)
    return mesh
  })
  stage.cue((time,d)=>{
    const t=time%8,s=time%16<8?1:-1
    const turn=smooth(t,6.967,7.931)
    // Ten transfers of weight. On the first and last, the feet go
    // from touching to split and back again before pivoting together.
    const progress=Math.min(10,t/.687)
    const k=Math.min(9,Math.floor(progress)),phase=progress-k
    const swing=smooth(phase,.022,.976)
    const stance=k*step
    const loose=step*(Math.max(0,k-1)*(1-swing)+Math.min(9,k+1)*swing)
    const centre=(stance+loose)/2
    const x=s*(centre-walk/2)
    const wobble=smooth(t,4.841,5.239)*(1-smooth(t,5.441,6.817))
    const rock=.049*sin(tau*time/1.6)+.025*cos(tau*time*.75)+.514*wobble*cos((t-5.31)*8.333)
    const sag=(.378+.021*sin(PI*progress)**2)*(1-(x/span)**2)
    const z=.037*sin(tau*time*.625)+rock*.107
    actor.position.set(x,height-sag,z)
    actor.rotation.y=s*PI*(.5-turn)
    for(const rope of ropes){
      direction.copy(actor.position).sub(rope.position)
      rope.scale.x=direction.length()
      rope.quaternion.setFromUnitVectors(axis,direction.normalize())
    }
    pelvis.bone.position.set(.058*rock,.876+.024*sin(PI*phase)**2-.091*wobble,-.037)
    spine.bone.rotation.set(.044+.092*wobble,.015*sin(time*PI),-.382*rock)
    chest.bone.rotation.set(.019,.069*cos(time*PI),-.225*rock)
    head.bone.rotation.set(.129+.164*abs(rock)-.184*smooth(t,6.023,6.9),-.093*cos(time*PI),rock*.279)
    pole.position.set(.068*rock,1.091-.077*wobble+.034*sin(PI*progress),.369)
    pole.rotation.z=rock
    for(const [i,{s:sign}] of pose.sides.entries()){
      const moving=k%2===i
      const stepZ=(moving?loose:stance)-centre
      const lift=moving?sin(PI*swing):0
      const slope=sag/(span-(stepZ<0?-1:1)*s*x)
      plant(i,sign*(.019+.038*sin(turn*PI)+.061*lift),.123+abs(stepZ)*slope+.155*lift,
        stepZ,.234*lift*cos(PI*swing),.074*sign,1)
      const grip=.295*sign
      grasp(i,pole.position.x+grip*cos(rock),pole.position.y+grip*sin(rock),pole.position.z,
        -1.279,sign*.096,rock+.32*sign)
    }
    expression(time+.361,d,.211+.394*smooth(t,6.423,6.867),wobble)
  })
}

export function balancingAct(parent:Group){
  const stage=staging(parent,wire,'Paa Line')
  stands(stage)
  balance(stage)
  stage.crowd([-4.041,2.827,7],[-2.988,3.911,10],[-3.552,4.216,19],[-5.673,1.169,1],
    [3.832,3.181,2],[4.689,2.421,9],[3.173,2.378,19],[1.624,-3.216,8],
    [2.468,-2.729,3],[-1.171,-2.938,17],[-2.054,-2.717,5])
  applause(stage,-3.227,2.849,19,8,[6.92,7.117,7.325,7.537],true)
  applause(stage,3.181,3.744,1,8,[7.008,7.245,7.488])
  return stage.finish()
}
