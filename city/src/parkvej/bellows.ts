import * as T from 'three'
import {box,oval,performer,piece} from '../gadeliv/stage'
import {random,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {bellows} from './motion'

const {sin,cos}=Math
const black=0x392c26,oak=0x75502e,iron=0x50443a
const x=-2.673,y=1.032,z=-1.006
const pivot=2.142,axis=-1.578,length=1.209,tail=1.127

// The two chambers share one plank. A strap lifts the bottom board
// and the weighted upper bag keeps air flowing on the return stroke.
function bag(root:T.Group,lower:boolean){
  const skin=piece(root,b=>{
    const point=(i:number,j:number):V=>{
      const a=i*Math.PI/8,t=(1-cos(a))*.5
      const r=sin(a)*(.133+.292*t)
      const fold=j%2?.843:1
      return [r*fold,(.074+t)*j/6,-.813+(cos(a)*.813)*fold]
    }
    for(let i=0;i<16;i++){
      for(let j=0;j<6;j++)b.quad(j%2?0x553229:0x84523a,
        point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1))
      b.tri(oak,point(i,6),point(i+1,6),[0,.575,-.813])
      rod(b,0x9c6e36,point(i,6),point(i+1,6),.028,6)
      if(i%2===0)oval(b,0x96673b,...point(i,6),.022,.023,6)
    }
  })
  skin.position.set(x,y+(lower?-.035:.035),z)
  return skin
}

function blast(root:T.Group){
  const top=bag(root,false),bottom=bag(root,true)
  const lever=piece(root,b=>{
    box(b,oak,0,0,.026,.072,.089,length+tail+.053)
    box(b,iron,0,0,0,.098,.132,.178)
    for(const n of [-tail,length])box(b,iron,0,0,n,.084,.093,.092)
    rod(b,iron,[-.339,0,-tail],[.339,0,-tail],.017,7)
  })
  lever.position.set(x,pivot,axis)
  const loop=piece(root,b=>{
    for(const s of sides)rod(b,0x64462f,[s*.307,0,0],[s*.307,-1.416,.081],.012,5)
    rod(b,black,[-.307,-1.416,.081],[.307,-1.416,.081],.021,6)
  })
  const handle=piece(root,b=>{
    rod(b,0x765034,[0,0,0],[0,-.669,0],.014,7)
    rod(b,oak,[0,-.669,-.215],[0,-.669,.215],.026,9)
    for(const s of sides)rod(b,iron,[0,-.669,s*.122],[0,-.669,s*.138],.032,8)
  })
  piece(root,b=>{
    box(b,oak,x,y,z-.807,.451,.073,1.596)
    rod(b,iron,[x,y,z-.093],[x,y,z+.059],.065,8)
  })
  return (time:number)=>{
    const a=bellows(time)*.454-.224
    lever.rotation.x=a
    const down=pivot-sin(a)*length
    handle.position.set(x,down,axis+cos(a)*length)
    loop.position.set(x,pivot+tail*sin(a),axis-tail*cos(a))
    bottom.scale.y=loop.position.y-1.397-y+.035
    top.scale.y=.244+bellows(time-.294)*.218
    return handle.position
  }
}

function fire(root:T.Group){
  const glow=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const rng=random(80354)
  const embers=piece(root,b=>{
    // Break the bright bed into thin fissures under a dark clinker crust.
    for(let i=0;i<106;i++){
      const u=i%13/13-.458+.041*(rng()-.5),v=Math.floor(i/13)/8-.376+.071*(rng()-.5)
      const x=-1.582+u*.823,z=-.229+.615*v
      const k=Math.hypot(u,v)*1.571
      const y=.984-.115*k*k+rng()*.073,r=.043+.043*rng()
      const a=i*2.319
      const low=k>.838?0x41211b:k>.481?0xb3360e:k>.261?0xee6022:0xffbd63
      const crust=k>.806||rng()<.799
      const point=(j:number):V=>[x+r*sin(a+j*1.257),y+r*(rng()-.55)*.518,z+r*cos(a+j*1.257)]
      const tip:V=[x+r*(rng()-.5),y+.362*r,z+r*(rng()-.5)]
      const base:V=[x,.853,z]
      const ring=Array.from({length:5},(_,j)=>point(j))
      const crown=ring.map(([u,h,v]):V=>[u*.581+tip[0]*.419,h+.293*r,v*.581+tip[2]*.419])
      for(let j=0;j<5;j++){
        const q=ring[j],p=ring[(j+1)%5]
        b.tri(low,q,p,base)
        const c=crown[j],d=crown[(j+1)%5]
        const side=j<2?0x4c2b21:j===2?0x944025:0x322624
        b.quad(crust?side:low,p,q,c,d)
        b.tri(crust?j%2?0x43332a:0x33231e:0xb32c12,d,c,tip)
      }
    }
  },glow)
  embers.castShadow=false
  return (time:number)=>{
    const draught=bellows(time+.72)
    const flicker=.104*sin(16*time)+.082*sin(9.71*time)
    glow.color.setRGB(1+.468*draught+flicker,.68+.724*draught+flicker,.508+.391*draught)
  }
}

export function blower(root:T.Group){
  const beam=blast(root),coals=fire(root)
  const {actor,grasp,plant,expression,pose}=performer(root,4,2)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,true)
  const u=-2.348,v=-.571,a=-1.157
  actor.rotation.y=a
  actor.position.set(u,0,v)
  under(root,u,v,.71,.768)
  return (time:number,d:number)=>{
    const handle=beam(time)
    coals(time)
    const pull=bellows(time),reach=1-pull
    const strain=sin(time*2.169+.137)
    pelvis.bone.position.set(.014*strain,.879+.043*reach-.033*pull,-.052*pull)
    spine.bone.rotation.set(-.087+.176*pull,-.063-.084*strain,-.028*pull)
    chest.bone.rotation.set(-.036+.173*pull,-.091+.104*pull,.027*reach)
    head.bone.rotation.set(.122*pull-.211*reach,.093+.418*pull,.117*strain)
    plant(0,-.119,.093,-.159,0,-.284,1)
    plant(1,.14,.093,.122,0,.144,1)
    for(const [i,{s}] of pose.sides.entries()){
      const r=x-u,t=handle.z+s*.111-v
      grasp(i,r*cos(a)-t*sin(a),handle.y-.669,t*cos(a)+r*sin(a),-1.573-.423*reach,.117,s*.141)
    }
    expression(time+.31,d,.099,pull*.644)
    if(d<9)fingers(time,0,0)
  }
}
