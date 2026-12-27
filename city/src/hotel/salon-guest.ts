import {DoubleSide,type Group,MeshStandardMaterial,Vector3} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth} from '../gadeliv/stage'
import {dist,type P,type V} from '../geometry'
import {paint} from '../materials'
import {shapeFingers} from '../posture'
import {reader} from './salon-plan'
import {axis,floor,point} from './site'

const {sin,cos,PI}=Math
const place=point(reader.x,reader.d)
const half=.144

function letter(root:Group){
  // One sheet folded into its own address panel. Only the destination
  // is legible on the outside, with a torn red seal above the fold.
  const map=paint(768,272,g=>{
    g.fillStyle='#efe2bd'
    g.fillRect(0,0,768,272)
    g.lineWidth=1.2
    g.strokeStyle='#c9b68c'
    for(const x of [98,193,288,480,576,672])g.strokeRect(x,-1,1,274)
    for(const y of [83,178])g.strokeRect(-1,y,770,1)
    g.fillStyle='#614332'
    g.font='italic 22px Georgia, serif'
    g.fillText('Kjøbenhavn',134,154)
    g.font='italic 17px Georgia, serif'
    g.fillText('Kiære Ven!',407,42)
    g.strokeStyle='#624b36'
    for(let i=0;i<12;i++){
      const count=21+Math.round(7*cos(i*12.265))
      g.beginPath()
      for(let j=0;j<count;j++){
        const x=405+j*11.4,y=62+i*15+sin(j*.837+i)*1.32
        g.lineTo(x,y)
        g.bezierCurveTo(x+2,y-2,x+10,y-8-4*sin(i+j),x+6,y+.37)
        g.quadraticCurveTo(x+9,y-7,x+11,y-.049)
      }
      g.stroke()
    }
    g.fillStyle='#9f3921'
    g.beginPath()
    g.arc(194,83,12,0,PI*2)
    g.fill()
    g.strokeStyle='#da8456'
    g.strokeRect(190,79,8,7)
  },8)
  const paper=new MeshStandardMaterial({map,vertexColors:true,side:DoubleSide,roughness:.896})
  paper.userData.actor=true
  return piece(root,b=>{
    for(const side of [-1,1]){
      const at=(u:number,v:number):V=>[(u-.5)*half*2,(v-.5)*.216,-.029*Math.abs(u-.5)+.003*cos(9.43*v)+side*.0006]
      const uv=(u:number,v:number):P=>[side===1?u*.5:1-.5*u,v]
      for(let i=0;i<4;i++)for(let j=0;j<3;j++){
        const l=i/4,r=(i+1)/4,a=j/3,h=(j+1)/3
        b.tri(0xfffdf4,at(l,a),at(l,h),at(r,h),uv(l,a),uv(l,h),uv(r,h))
        b.tri(0xfffdf4,at(l,a),at(r,h),at(r,a),uv(l,a),uv(r,h),uv(r,a))
      }
    }
  },paper)
}

export function hotelGuest(parent:Group){
  const root=new Activity('Et Brev til Kjøbenhavn')
  root.position.set(place[0],floor,place[1])
  root.rotation.y=PI*.5-Math.atan2(axis.dz,axis.dx)-reader.angle
  parent.add(root)
  const {pose,plant,grasp,expression}=performer(root,24)
  const {pelvis,head,chest,spine}=pose
  const fingers=shapeFingers(pose,false,false),paper=letter(root),hold=new Vector3()
  let previous=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,place)
    root.visible=range<19
    if(!root.visible||range>10&&time-previous<.116)return
    previous=time
    const t=time%13.517
    // Follow the lines, turn the letter towards the window, then
    // pause above it before finding the same place on the page.
    const lift=smooth(t,3.546,4.987)-smooth(t,6.391,7.752)
    const look=smooth(t,6.231,7.108)-smooth(t,9.582,10.863)
    const scan=.044*sin(time*4.68+.327*sin(time*2.7))*(1-look)
    const turn=.139*lift+.498*look
    pelvis.bone.position.set(0,.558,-.018)
    spine.bone.rotation.set(.174-.097*lift-.108*look,turn*.312,.019*sin(time*.89))
    chest.bone.rotation.set(.034+.013*cos(time*1.541),turn*.287,.011)
    head.bone.rotation.set(.412-.148*lift-.456*look+.022*sin(time*1.76),turn+scan,-.046+.056*look)
    paper.position.set(.117*lift+.043*look,.866+.131*lift-.17*look+.009*sin(2.139*time),.418+.022*lift-.033*look)
    paper.rotation.set(.411-.206*lift+.58*look,.226*lift-.047+.031*cos(time*1.324),-.057-.128*lift+.048*look)
    for(const [i,{s,hem,hip,train}] of pose.sides.entries()){
      plant(i,s*.122,.105,.43-.059*s,0,.137*s,1)
      hem.bone.rotation.x=hip.bone.rotation.x*.31
      train.bone.rotation.x=.066
      hold.set(s*half,-.033+.013*s,-.011).applyQuaternion(paper.quaternion).add(paper.position)
      grasp(i,hold.x,hold.y,hold.z,-1.827+.393*look-.208*lift,-s*.468+s*.132*lift,-s*.212)
    }
    fingers(time,.244+.472*lift,-.299)
    expression(time,range,.112+.255*look,.211-.102*look)
  }
}
