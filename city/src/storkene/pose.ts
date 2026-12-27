import * as T from 'three'
import {clamp,type P} from '../geometry'
import {ground} from '../faelled/yard'
import {plumage} from './plumage'

const {PI,sin,cos,hypot,acos,atan2}=Math
const tau=2*PI,smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp
const up=new T.Vector3(0,1,0)

// The walk has a distinct double-support interval. Each planted foot
// moves backwards by the distance the bird travels over the field.
export function stork(parent:T.Group){
  const {mesh,neck,head,body,wings,legs}=plumage()
  mesh.name='Hvid Stork'
  parent.add(mesh)
  const tangent=new T.Vector3(),v=new T.Vector3(),tip=new T.Vector3()
  function pose(p:P,yaw:number,t:number,step:number,stride:number,dip:number,alert:number,
                height:number,spread:number,beat:number,bank:number,crouch:number){
    const flight=smooth(height,0,.597),reach=flight*.95+spread*.05
    const here=ground(p)
    const hip=.43+.012*cos(step*2*tau)*stride-.126*crouch+.063*flight
    mesh.position.set(p[0],here+hip+height,p[1])
    mesh.rotation.set(-.064*flight,yaw,bank,'YXZ')
    const pitch=dip*.22-.089*flight+.013*sin(3.21*t)
    body.bone.rotation.x=pitch
    // Walk the neck in equal lengths. The curve straightens for flight
    // and bends forward to let the bill reach the actual level of the turf.
    const bottom=neck[0].rest
    v.copy(bottom).applyQuaternion(body.bone.quaternion)
    const target=ground([p[0]+sin(yaw)*.554,p[1]+cos(yaw)*.554])+.212
    const feed=acos(clamp((target-here-hip-v.y)/.441,-.892,-.51))
    const turn=(.211*sin(.913*t)+.243*sin(.372*t))*(1-reach)
    const angle=mix(mix(.297-.235*alert+.096*sin(1.33*t),feed,dip),1.564,reach)
    for(let i=0;i<neck.length;i++){
      const u=i/(neck.length-1)
      const curve=(.323+.145*sin(.52*t))*(1-.82*reach-.56*dip)
      const a=angle+curve*cos(tau*u)
      const side=turn*(.42+.58*u)
      tangent.set(sin(side)*sin(a),cos(a),cos(side)*sin(a))
      const {bone}=neck[i]
      bone.position.copy(v)
      bone.quaternion.setFromUnitVectors(up,tangent)
      if(i<neck.length-1)v.addScaledVector(tangent,.445/(neck.length-1))
    }
    head.bone.position.copy(v)
    head.bone.rotation.set(mix(.403+.663*dip-.294*alert+.043*sin(2.1*t),.046,flight),
      turn*(1.71-.84*dip),.051*sin(1.4*t)*(1-dip),'YXZ')

    for(const {arm,wrist,side} of wings){
      // Swing the folded primaries clear of the tail before raising them.
      const lift=.168+beat*.909
      const sweep=side*mix(1.626,.066,spread)
      const roll=side*mix(-.033,lift,spread)
      arm.bone.position.set(side*(.085-.021*spread),.114-.021*spread,.09)
      arm.bone.rotation.set(-1.475*(1-spread),sweep,roll,'YZX')
      arm.bone.scale.set(mix(.482,1,spread),.836+.164*spread,mix(.293,1,spread))
      tip.copy(wrist.rest).sub(arm.rest).multiply(arm.bone.scale).applyQuaternion(arm.bone.quaternion)
      wrist.bone.position.copy(arm.bone.position).add(tip)
      wrist.bone.scale.copy(arm.bone.scale)
      wrist.bone.rotation.copy(arm.bone.rotation)
      wrist.bone.rotateZ(side*mix(-.322,.065-.487*beat,spread))
    }
    const a=sin(yaw),b=cos(yaw)
    for(const {thigh,shin,foot,side} of legs){
      const phase=(step+(side>0?.5:0))%1
      const stance=.611
      const s=clamp((phase-stance)/(1-stance),0,1)
      const amount=phase<stance?stance/2-phase:stance*(smooth(s,0,1)-.5)
      const z=amount*.553*stride
      const x=thigh.rest.x
      const turf=ground([p[0]+a*z+b*x,p[1]+b*z-a*x])
      const rise=.115*sin(s*PI)*stride
      const y=here+hip-.009-turf-rise
      const reach=mix(-z,.475,flight)
      const down=mix(y,.038,flight)
      const d=clamp(hypot(reach,down),.057,.48099)
      const flex=acos(clamp((d*d+.253**2-.228**2)/(2*d*.253),-1,1))
      const upper=atan2(reach,down)+flex
      thigh.bone.rotation.x=upper
      shin.bone.position.set(x,-.253*cos(upper),-.253*sin(upper))
      const lower=atan2(reach+shin.bone.position.z,down+shin.bone.position.y)
      shin.bone.rotation.x=lower
      foot.bone.position.set(x,shin.bone.position.y-.228*cos(lower),shin.bone.position.z-.228*sin(lower))
      foot.bone.rotation.x=mix(.615*sin(s*tau)*stride,PI-.24,flight)
    }
  }
  return {mesh,pose}
}
