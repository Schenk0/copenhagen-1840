import {DoubleSide,Group,MeshStandardMaterial,Vector3} from 'three'
import {Activity} from '../exercits/activity'
import {box,performer,piece,smooth} from '../gadeliv/stage'
import {Batch,dist,frame,type P,type V} from '../geometry'
import {paint} from '../materials'
import {shapeFingers} from '../posture'
import {print} from '../prints'
import {under} from '../wain'
import {master,pupil} from './plan'

const {sin,cos}=Math
const child=.819
const cover=0x6a2a27,paper=0xeeddb7

function grammar(b:Batch){
  box(b,cover,0,-.013,0,.033,.039,.216)
  for(const s of [-1,1]){
    // The boards meet at the spine, with a slight crown to the leaves.
    const slip=(t:number,z:number,off:number):V=>[s*t*.149,.024*t+off,z]
    const leaf=(t:number,z:number):V=>[s*t*.145,.008+.024*t+.014*sin(Math.PI*t),z]
    for(const z of [-.107,.107]){
      b.quad(cover,slip(0,z,-.022),slip(1,z,-.022),slip(1,z,-.014),slip(0,z,-.014))
      b.quad(paper,slip(0,z*.96,-.014),slip(1,z*.96,-.014),slip(1,z*.96,.008),slip(0,z*.96,.008))
    }
    b.quad(cover,slip(0,-.107,-.022),slip(1,-.107,-.022),slip(1,.107,-.022),slip(0,.107,-.022))
    b.quad(cover,slip(1,-.107,-.022),slip(1,.107,-.022),slip(1,.107,-.014),slip(1,-.107,-.014))
    b.quad(paper,slip(1,-.103,-.014),slip(1,.103,-.014),leaf(1,.103),leaf(1,-.103))
    for(let i=0;i<8;i++){
      const l=i/8,r=(i+1)/8
      b.quad(paper,leaf(l,-.103),leaf(r,-.103),leaf(r,.103),leaf(l,.103))
    }
    for(let i=0;i<16;i++){
      const z=.076-.01*i,end=i%5===4?.57:.863
      const mark=(x:number,v:number):V=>{
        const [u,y,q]=leaf(x,v)
        return [u,y+.00062,q]
      }
      for(const [a,d] of [[.132,.389],[.405,end]])b.quad(0x806950,mark(a,z),mark(d,z),mark(d,z+.003),mark(a,z+.003))
    }
  }
  box(b,0xa54436,0,-.009,-.119,.013,.003,.073)
}

function slate(parent:Group){
  const board=piece(parent,b=>{
    box(b,0x353934,0,0,0,.379,.271,.016)
    for(const s of [-1,1]){
      box(b,0xb57d45,s*.182,0,0,.022,.281,.029)
      box(b,0x9b6236,0,s*.128,0,.349,.023,.029)
    }
  })
  const map=paint(512,320,g=>{
    g.fillStyle='#353b39'
    g.fillRect(0,0,512,320)
    g.lineWidth=2
    g.strokeStyle='#676d66'
    for(let i=1;i<5;i++){
      g.beginPath()
      g.moveTo(17,i*62+2)
      g.lineTo(498,i*62-3)
      g.stroke()
    }
    g.fillStyle='#efe6d6'
    g.font='italic 52px Georgia, serif'
    for(const [i,[one,many]] of [['rosa','rosæ'],['rosæ','rosarum'],['rosæ','rosis'],['rosam','rosas'],['rosa','rosis']].entries()){
      g.fillText(one,36,57+i*62)
      g.fillText(many,265,54+i*62)
    }
  },19)
  const text=new Batch()
  print(text,frame([0,0],-1,0),0,0,.009,.344,.231)
  const ink=new MeshStandardMaterial({map,roughness:.84,side:DoubleSide})
  ink.userData.actor=true
  text.mesh(board,ink,false)
  return board
}

function player(parent:Group,name:string,p:P,to:P,turn:number){
  const root=new Activity(name)
  root.position.set(p[0],.004,p[1])
  root.rotation.y=Math.atan2(to[0]-p[0],to[1]-p[1])+turn
  parent.add(root)
  under(root,0,.042,.776,.942)
  return root
}

// A prompt, a pause and an answer. Move the slate and the book before
// solving the arms, so both hands follow the changing angle of the work.
export function lesson(parent:Group){
  const teacher=player(parent,'Adjuncten',master,pupil,.279)
  const boy=player(parent,'Skoledrengen',pupil,master,-.449)
  const a=performer(teacher,2,2),b=performer(boy,19,1,child)
  const fingers=shapeFingers(a.pose,false,false),little=shapeFingers(b.pose,false,false)
  const book=piece(teacher,grammar),board=slate(boy)
  board.scale.setScalar(child)
  const palm=new Vector3()
  let previous=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,master)
    teacher.visible=boy.visible=range<58
    if(!teacher.visible||range>17&&time-previous<.087)return
    previous=time
    const t=time%10.87
    const cue=smooth(t,.643,1.389)-smooth(t,2.073,3.017)
    const show=smooth(t,2.474,3.692)-smooth(t,6.669,7.708)
    const check=smooth(t,3.104,4.031)-smooth(t,5.355,6.518)
    const nod=smooth(t,5.429,5.925)-smooth(t,5.966,6.409)
    const sway=sin(1.38*time),breath=.008*sin(2.449*time)
    const {pelvis,spine,chest,head}=a.pose
    pelvis.bone.position.set(.015*sway,.914-.021*check,0)
    spine.bone.rotation.set(.059+.117*check,-.059-.036*cue,.009*sway)
    chest.bone.rotation.set(.024+breath,-.029-.096*show,.014)
    head.bone.rotation.set(.53-.309*show-.238*cue+.203*nod,-.147-.091*cue+.021*sway,.034-.097*check)
    a.plant(0,-.14,.093,.11,0,-.193,1)
    a.plant(1,.147,.093,-.126,0,.258,1)
    book.position.set(-.073-.052*show,1.178+breath-.094*show,.343+.037*check)
    book.rotation.set(-.504+.328*show,-.186+.021*sway,-.103)
    palm.set(-.121,-.011,-.014).applyQuaternion(book.quaternion).add(book.position)
    a.grasp(0,palm.x,palm.y,palm.z,-1.636,.187,.178)
    palm.set(.122,.015,-.039).applyQuaternion(book.quaternion).add(book.position)
    a.grasp(1,palm.x+.078+.132*cue+.04*show,palm.y+.045+.286*cue+.115*check,
      palm.z+.04+.091*cue+.126*check,-1.257-.792*cue,-.418,-.394-.194*cue)
    a.pose.sides[1].knuckle.bone.rotation.z=-.823+.57*cue
    a.expression(time,range,.126+.391*nod,.507*check)
    b.pose.pelvis.bone.position.set(.022*cos(1.18*time),.918+.009*sway,.008*show)
    b.pose.spine.bone.rotation.set(.061-.092*show,-.013,.018*sway)
    b.pose.chest.bone.rotation.set(.021+breath,.078*show,.028)
    b.pose.head.bone.rotation.set(-.207-.132*cue+.226*check-.159*nod+.019*sway,.384-.128*show,-.047+.066*show)
    b.plant(0,-.148,.093,-.086,0,-.228,1)
    b.plant(1,.136,.093,.109,0,.108,1)
    board.position.set(.036*sway,1.017+.327*show+breath,.259+.176*show).multiplyScalar(child)
    board.rotation.set(-.084-.269*show,.085*sway,.122-.144*show)
    for(const [i,{s}] of b.pose.sides.entries()){
      palm.set(s*.183,-.029,-.004).applyQuaternion(board.quaternion).addScaledVector(board.position,1/child)
      b.grasp(i,palm.x,palm.y,palm.z,-1.563,-s*.235,-s*.113)
    }
    b.expression(time+.816,range,.198+.303*nod,.387*cue)
    if(range<9){
      fingers(time,.118,cue)
      little(time+.416,0,0)
    }
  }
}
