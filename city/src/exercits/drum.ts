import * as T from 'three'
import {Batch,type V} from '../geometry'
import {rod} from '../moulding'
import type {Recruit} from './kit'

const {sin,cos,PI}=Math
const paint=0xa93b25,lead=0x594334,brass=0xc29851,flax=0xd6c197
const hide=0xd6b987,cream=0xe6d7b6

// A rope-tension field drum. Painted triangles on the hoops break up
// the rim at distance. The sticks and the two palms follow one motion.
export function drum({root,grasp}:Recruit){
  const skin=new T.MeshStandardMaterial({roughness:.568,vertexColors:true,
    side:T.DoubleSide,userData:{actor:true}})
  const drum=new Batch()
  const at=(i:number,y:number,r:number):V=>[sin(i*PI/12)*r,y,cos(i*PI/12)*r]
  drum.post(brass,[0,0],-.399,-.009,.199,.199,24)
  for(const y of [-.421,-.024])drum.post(paint,[0,0],y,y+.046,.215,.215,24)
  drum.post(hide,[0,0],.02,.024,.195,.195,24)
  drum.post(0xb39465,[0,0],.0241,.0245,.093,.092,22)
  for(let i=0;i<24;i++){
    for(const y of [-.42,-.023])drum.tri(cream,at(i,y,.216),at(i+.49,y+.045,.217),at(i+1,y,.216))
    const a=at(i,i%2?-.371:-.019,.212),b=at(i+1,i%2?-.019:-.371,.212)
    rod(drum,flax,a,b,.0067,5)
    if(i%2===0){
      rod(drum,lead,at(i-.281,-.119,.212),at(i+.281,-.119,.212),.017,5)
      rod(drum,lead,at(i-.341,-.137,.212),at(i+.341,-.137,.212),.015,5)
    }
  }
  for(const s of [-1,1]){
    rod(drum,lead,[s*.18,-.064,-.054],[s*.165,.023,-.236],.016)
    rod(drum,cream,[s*.165,.023,-.236],[s*.171,.355,-.361],.026)
  }
  const shell=drum.mesh(root,skin)!
  shell.layers.enable(1)
  const sticks=[-1,1].map(s=>{
    const b=new Batch()
    rod(b,0x56372b,[0,0,-.106],[0,0,.269],.011)
    rod(b,0xa36e39,[0,0,.269],[0,0,.303],.007)
    rod(b,0x764c2d,[0,0,.301],[0,0,.322],.011)
    const stick=b.mesh(root,skin)!
    stick.layers.enable(1)
    return {stick,s}
  })
  const axis=new T.Vector3(),forward=new T.Vector3(0,0,1)
  return function play(beat:number,bob:number,playing:number){
    const sway=.013*sin(beat*PI)
    shell.position.set(.033+sway,1.049+bob,.414)
    for(const [i,{stick,s}] of sticks.entries()){
      // The trough of each alternating stroke coincides with its cue.
      const dt=(beat+i+2)%2
      const t=Math.min(dt,2-dt)
      const lift=.022+playing*.293*T.MathUtils.smoothstep(t,.027,.686)
      const v=.181+.036*sin(t*PI)
      axis.set(-s*v,lift-.136,.21).normalize()
      stick.position.set(.031+sway+s*.053,1.059+bob+lift,.467)
      stick.position.addScaledVector(axis,-.31)
      stick.quaternion.setFromUnitVectors(forward,axis)
      grasp(i,stick.position,axis)
    }
  }
}
