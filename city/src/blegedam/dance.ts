import {Euler,Group,Quaternion,Vector3} from 'three'
import {performer,smooth,tau} from '../gadeliv/stage'
import type {P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {citizen} from './coat'
import {stepTime} from './rhythm'

const {PI,sin,cos,abs}=Math

// Place two partners on opposite ends of a diameter. One pair turns
// through a full circle, the other reverses a little sooner. Both slow
// into the change of direction and make a small bow to their partner.
export function couple(root:Group,[x,z]:P,lead:boolean){
  const half=lead?20:18,offset=lead?-2.8:6
  const heading=(k:number)=>{
    const a=(k+offset)*PI/half
    const turn=1-.946*cos(a)-.054*cos(3*a)
    return lead?.962+PI*turn:3.1-2.973*turn
  }
  const stance=(k:number)=>.136+.048*sin((k+offset)*PI/half)**2
  const radius=(k:number)=>.453-.039*Math.pow(cos((k+offset)*PI/half),10)+.013*sin(k*PI/4)

  function partner(lady:boolean,id:number,variant:number,scale:number){
    const shift=lady?PI:0
    const {actor,pose,plant,grip,expression}=performer(root,id,variant,scale)
    const {spine,pelvis,chest,head,sides}=pose
    const change=lead&&!lady?citizen(actor):undefined
    const fingers=shapeFingers(pose,false,false)
    const wrist=new Quaternion(),palm=new Vector3(),tilt=new Euler()
    under(actor,0,.012,.869,.708)

    return (t:number,eye:P)=>{
      const step=t/stepTime+(lead?0:.128)
      const beat=step*PI,turn=(step+offset)*PI/half
      const speed=(lead?1:-1)*sin(turn),spin=speed*speed
      const dip=(1-spin)**7
      const a=heading(step),d=radius(step),yaw=a+shift
      const sa=sin(yaw),ca=cos(yaw)
      const u=x+d*sa,v=z+d*ca,y=grade+elevation(u,v)
      actor.position.set(u,y,v)
      actor.rotation.y=yaw+PI

      const sway=sin(beat-.177)
      const rise=-cos(2*beat-.346)
      const lift=.903+.012*rise-(lady?.051:.029)*dip
      const handWave=sin(step*.725+.396)
      pelvis.bone.position.set(-.024*sway,lift,-.013+.017*dip)
      pelvis.bone.rotation.set(.013+.031*dip,-.054*speed,.019*sway)
      spine.bone.rotation.set(.028-.077*spin+(lady?.049:.227)*dip,.112*speed,-.06*sway)
      chest.bone.rotation.set(-.015,.043*handWave-.028*speed,.037*handWave)
      head.bone.rotation.set((lady?-.112:.063)+.121*dip+.03*rise,
        -.106*speed+.079*sin(t*1.669+shift),.087*handWave-.067*speed)

      for(let i=0;i<2;i++){
        const {s,hip,hem,train,knuckle,tips}=sides[i]
        // A heel stays on its original circle point while the body
        // advances. The other crosses to its next mark in a low arc.
        const phase=(step+i)%2,k=step-phase+.5
        const start=heading(k)-a,end=heading(k+2)-a
        const flight=Math.max(0,(phase-1.047)/.953)
        const weight=smooth(flight,0,1),support=1-weight
        const from=s*stance(k)*scale,to=s*stance(k+2)*scale
        const r=radius(k)+s*.034,h=radius(k+2)+s*.034
        const footX=support*(from*cos(start)-r*sin(start))+weight*(to*cos(end)-h*sin(end))
        const footZ=d-support*(r*cos(start)+from*sin(start))-weight*(h*cos(end)+to*sin(end))
        const y0=grade+elevation(u-ca*footX-sa*footZ,v+sa*footX-ca*footZ)
        plant(i,footX/scale,.093+(y0-y)/scale+(.068+.029*spin)*sin(PI*flight)**2,footZ/scale,
          .166*sin(tau*flight),s*.148+support*start+weight*end,1)

        // Keep the turned-out hems over the boots, the train following
        // a fraction behind through each reversal.
        const liftHem=(.936-lift)*.794
        hem.bone.position.y=.034+liftHem
        train.bone.position.y=liftHem-.001
        const swing=lady?Math.min(-.011,hip.bone.rotation.x*.446):0
        hem.bone.rotation.set(-.052-.042*spin-.041*s*sway+swing,-.108*speed,
          .044*speed+s*(.028+.058*spin)-.032*sway)
        train.bone.rotation.set(.082+.105*spin+.033*s*sway,-.154*speed,
          .048*speed+s*(.057+.066*spin)-.031*sway)

        // The man's palms support his partner's. The same two points
        // drive both pairs of wrists, including on the sloping patch.
        const side=lady?-s:s
        const height=1.278+.098*sin(step*.3927)+.032*rise+.09*side*handWave-.092*dip
        const width=.352+.068*spin+.047*cos(step*.424)-.026*dip
        const handY=grade+elevation(x,z)+height+(lady?.017:-.017)
        palm.set(s*width,handY-y,d+.009).divideScalar(scale)
        wrist.setFromEuler(tilt.set(-1.543+(lady?.095:-.087),.147*s,(lady?1:-1)*s*1.329,'ZXY'))
        grip(i,palm,wrist)
        knuckle.bone.rotation.z=-s*.443
        tips.bone.rotation.z=-s*.667
      }

      const range=Math.hypot(u-eye[0],v-eye[1])
      if(range<8)fingers(t,.016,0)
      expression(t+shift+(lead?0:1.291),range,.56+.244*spin+.124*handWave,.14+.246*dip)
      change?.()
    }
  }

  const man=partner(false,lead?12:5,0,lead?1.013:.988)
  const lady=partner(true,lead?10:9,lead?0:4,lead?.943:.96)
  return (time:number,eye:P)=>{
    man(time,eye)
    lady(time,eye)
  }
}
