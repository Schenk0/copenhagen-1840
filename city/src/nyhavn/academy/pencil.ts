import * as T from 'three'
import type {armature} from '../../costume'
import {Batch,random,type V} from '../../geometry'
import {reaching} from '../../handwork'
import {paint} from '../../materials'
import {rod} from '../../moulding'

// A charcoal exercise drawn after the profile of SMK KAS2120, with
// construction lines, loose hatching and a few darker corrections.
function drawing(){
  const ink=paint(480,408,g=>{
    g.fillStyle='#efe1c0'
    g.fillRect(0,0,480,408)
    const rng=random(826)
    g.translate(49,19)
    const paths=[
      'M17 250 Q0 202 23 141 Q42 71 91 73 Q127 77 163 55 C184 43 184 76 211 89 Q241 122 248 122 Q283 174 320 214 Q343 230 351 253 L364 286',
      'M371 286 Q360 320 327 301 Q312 282 267 278 Q287 295 302 331 Q274 327 277 307 Q257 291 211 270 L59 266 Q21 270 17 250',
      'M207 267 Q229 238 250 212 L260 210 M222 260 Q243 281 263 277 Q271 267 300 277 L323 297',
      'M273 230 L314 265 C344 296 367 264 365 288 M348 249 Q317 248 326 265 L354 272 Q332 271 324 263',
      'M320 260 Q325 242 342 248 M295 285 Q333 286 344 309 M219 251 L235 229 M261 277 L277 278 L295 311',
      'M68 264 Q43 172 116 96 M109 212 Q113 205 125 205 Q153 276 181 269 L213 269',
      'M117 206 Q126 183 148 147 Q171 123 206 151 Q214 177 239 151',
      'M206 148 C217 126 237 128 232 147 Q225 167 206 148 M210 153 Q216 160 228 152',
      'M121 88 L145 95 Q158 123 137 116 L124 92 M149 118 L202 141 L237 180',
      'M91 266 L288 272 M142 149 L210 144 M77 102 L143 72 M176 81 L344 242'
    ]
    g.strokeStyle='#4b3929'
    for(const [j,line] of paths.entries()){
      const path=new Path2D(line)
      for(let i=0;i<5;i++){
        g.save()
        g.translate(rng()*5-2,rng()*6-3)
        g.lineWidth=i===0?2.54:.71+rng()*.56
        g.globalAlpha=j===9?.067:.263+rng()*.182
        g.stroke(path)
        g.restore()
      }
    }
    for(let i=0;i<267;i++){
      const n=i%3,x=rng()
      const a=n===0?93-x*65:n===1?238+x*79:31+x*109
      const b=n===0?86+139*x*x:n===1?239+38*x:241+rng()*17
      g.globalAlpha=.183+rng()*.213
      g.beginPath()
      g.moveTo(a,b)
      g.lineTo(a+12+11*rng(),b+7+rng()*11)
      g.stroke()
    }
  },10)
  const paper=new T.MeshStandardMaterial({map:ink,roughness:.946,side:T.DoubleSide})
  paper.userData.actor=true
  return paper
}

const {sin,cos,PI}=Math
const tool=new T.MeshStandardMaterial({roughness:.527,vertexColors:true,side:T.DoubleSide})
tool.userData.actor=true
let sheet:T.Material|undefined

// The student holds a board across his knees. Keep the point in the
// plane of the page until he pauses to compare it with the original.
export function draughtsman(root:T.Group,pose:ReturnType<typeof armature>){
  const board=new Batch(),pencil=new Batch(),paper=new Batch()
  const at=(u:number,v:number,t=0):V=>[u,.563+.819*v,.303+.574*v+t]
  const p=(s:number,t:number,d=0)=>at(s*.257,.218*(t+1),d)
  board.quad(0x92613d,p(1,-1),p(1,1),p(-1,1),p(-1,-1))
  board.quad(0x694327,p(1,-1,.017),p(1,1,.017),p(-1,1,.017),p(-1,-1,.017))
  for(const s of [-1,1]){
    board.quad(0x916145,p(s,-1),p(s,1),p(s,1,.017),p(s,-1,.017))
    board.quad(0x795335,p(-1,s),p(1,s),p(1,s,.017),p(-1,s,.017))
    for(const t of [-1,1])rod(board,0x806347,p(s*.859,t*.846,-.011),p(s*.859,t*.846),.005,6)
  }
  paper.quad(0xffffff,p(.914,-.913,-.003),p(.914,.914,-.003),p(-.914,.914,-.003),p(-.914,-.913,-.003))
  pencil.post(0x423525,[0,0],.004,.157,.0043,.0048,8)
  pencil.post(0x2d2726,[0,0],0,.021,.0007,.0048,8)
  const tip=pencil.mesh(root,tool)!
  const page=paper.mesh(root,sheet??=drawing())!
  for(const mesh of [board.mesh(root,tool)!,tip,page])mesh.layers.enable(1)
  const hands=reaching(pose)
  const up=new T.Vector3(0,1,0),axis=new T.Vector3(),palm=new T.Vector3()
  const wrist=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2)
  const q=new T.Quaternion().setFromEuler(new T.Euler(.218,.088,1.055)).multiply(wrist)
  const right=new T.Quaternion().setFromEuler(new T.Euler(-.243,.146,-.614)).multiply(wrist)
  const smooth=T.MathUtils.smoothstep
  return function draw(time:number){
    const t=time%7.281
    const gaze=smooth(t,3.535,4.264)*(1-smooth(t,5.854,6.526))
    pose.spine.bone.rotation.set(.164-.13*gaze+.016*sin(time*1.77),-.054+.163*gaze,-.042)
    pose.chest.bone.rotation.set(.084-.061*gaze,.066-.036*gaze,.017)
    pose.head.bone.rotation.set(.454-.699*gaze+.027*sin(time*2.983),-.115+.131*gaze+.061*sin(time*1.514),-.064)
    palm.set(...at(.261,.284,-.014))
    hands(1,palm,q)
    const x=-.067+.065*sin(time*1.952)+.017*sin(time*17.676)
    const v=.209+.059*cos(time*2.725)+.011*sin(time*17.676)
    tip.position.set(...at(x-.037*gaze,v-.082*gaze,-.004-.073*gaze-.007*Math.max(0,cos(time*17.676))))
    axis.set(-.577-.103*sin(time*3.91),.046+.169*gaze,-.744).normalize()
    tip.quaternion.setFromUnitVectors(up,axis)
    palm.copy(tip.position).addScaledVector(axis,.057)
    palm.x+=.016
    palm.y-=.009
    hands(0,palm,right)
    pose.sides[0].knuckle.bone.rotation.z=1.046
    pose.sides[0].tips.bone.rotation.z=1.24
  }
}
