import * as T from 'three'
import {Batch,type Frame,type P} from '../geometry'
import type {Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {vaertshuus} from '../shopfront'
import {cabinet,opposite,side} from './room'

const {f,floor,depth}=vaertshuus
const tau=2*Math.PI

// Two painted earthenware patterns on one sheet. Leaf-shaped dabs on
// concentric bands, with a loose sprig across the middle of the well.
function earthenware(){
  const map=paint(512,256,g=>{
    g.fillStyle='#fffae5'
    g.fillRect(0,0,512,256)
    for(const i of [0,1]){
      g.save()
      g.translate(128+256*i,128)
      const blue=i?'#3f5b50':'#1f4679',bloom=i?'#ad4929':'#346397'
      const dab=(x:number,y:number,w:number,h:number,a:number,dye:string)=>{
        g.fillStyle=dye
        g.beginPath()
        g.ellipse(x,y,w,h,a,0,tau)
        g.fill()
      }
      for(const [r,w] of [[121,3],[114,1.5],[91,4],[84,1.5],[70,1.5]]){
        g.strokeStyle=r===91?bloom:blue
        g.lineWidth=w
        g.beginPath()
        g.arc(0,0,r,0,tau)
        g.stroke()
      }
      const petals=i?12:16
      for(let j=0;j<petals;j++){
        g.rotate(tau/petals)
        dab(0,103,5,6,.32,bloom)
        dab(11,104,8,2.7,.34,blue)
        dab(-11,104,8,2.7,-.34,blue)
        dab(0,77,2,2,.37,blue)
      }
      g.strokeStyle=blue
      g.lineWidth=2.2
      g.beginPath()
      g.moveTo(-26,53)
      g.bezierCurveTo(7,28,-5,-19,41,-32)
      g.moveTo(-4,24)
      g.quadraticCurveTo(-22,5,-27,-25)
      g.moveTo(4,5)
      g.quadraticCurveTo(17,-4,40,16)
      g.stroke()
      for(const [x,y,a] of [[-25,30,1],[-32,4,.65],[-10,-6,1.25],[5,30,-.26],[18,10,1.06],[30,-10,-.62]]){
        dab(x,y,13,4.4,a,blue)
      }
      for(const [x,y,r] of [[-25,-28,14],[30,-30,10],[40,18,8]]){
        for(let j=0;j<7;j++){
          const a=tau*j/7
          dab(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.81,r*.39,a,bloom)
        }
        dab(x,y,r*.54,r*.54,0,i?'#e69a36':blue)
      }
      g.restore()
    }
  })
  return new T.MeshStandardMaterial({map,side:T.DoubleSide,vertexColors:true,roughness:.377})
}

// The same radial section works for upright dishes, the copper pans
// hung bottom out, and the round reflectors of the wall lights.
function spun(batch:Batch,c:number,wall:Frame,x:number,y:number,n:number,r:number,
              profile:P[],tilt=0,pattern=0){
  const count=24,ct=Math.cos(tilt),st=Math.sin(tilt)
  const spoke=(j:number)=>{
    const a=tau*j/count,dx=Math.cos(a),dy=Math.sin(a)
    return profile.map(([radius,z])=>{
      const u=radius*dx,v=radius*dy
      const at=wall.pos(x+r*u,y+r*(v*ct+z*st),n+r*(z*ct-v*st))
      const uv:P=[.25+.5*pattern-.242*u,.5+.484*v]
      return {at,uv}
    })
  }
  let prev=spoke(0)
  for(let j=1;j<=count;j++){
    const next=spoke(j)
    for(let i=1;i<profile.length;i++){
      const a=prev[i-1],b=prev[i],d=next[i],e=next[i-1]
      if(profile[i][0])batch.tri(c,a.at,b.at,d.at,a.uv,b.uv,d.uv)
      if(profile[i-1][0])batch.tri(c,d.at,e.at,a.at,d.uv,e.uv,a.uv)
    }
    prev=next
  }
}

export function dishes(b:Work){
  const crockery=new Batch()
  const profile:P[]=[[0,0],[.61,0],[.77,.102],[.96,.144],[1,.137],[1,.087],[.67,-.074],[.56,-.119],[0,-.119]]
  const {top:h}=cabinet
  // In each bay a low bead keeps the feet off the open edge of the shelf.
  for(const [l,r] of [[2.918,4.308],[4.418,5.896]]){
    b.wood.box(0x935835,f,(l+r)/2,h+.948,-8.139,r-l,.034,.036)
  }
  for(const [x,r,pattern] of [[3.138,.156,1],[3.549,.189,0],
    [4.733,.161,0],[5.143,.207,1],[5.563,.171,0]]){
    spun(crockery,0xfffcf6,f,x,h+.931+r,-8.202,r,profile,.196,pattern)
  }
  // The wall plate between the candles is held by three little clips.
  const at=depth-4.908,y=floor+1.846
  spun(crockery,0xffffff,opposite,at,y,.032,.222,profile,0,0)
  for(const t of [0,2.524,-2.524]){
    const x=at+Math.sin(t)*.222,h=y+Math.cos(t)*.222
    b.iron.box(0xddae68,opposite,x,h,.034,.022,.028,.074)
  }
  crockery.mesh(b.group,earthenware())
}

export function candleBrackets(b:Work){
  const y=floor+1.716,p=opposite.pos
  for(const x of [depth-4.439,depth-5.377]){
    spun(b.iron,0xdd9550,opposite,x,y+.237,.013,.147,
      [[0,0],[.57,.013],[.81,.104],[.9,.161],[.94,.137],[.987,.188],[1,.122],[.73,0]])
    b.iron.box(0x603e27,opposite,x,y+.047,.028,.041,.409,.037)
    b.iron.post(0xba864a,opposite.point(x,.125),y-.021,y,.076,.084,12)
    rod(b.iron,0x563920,p(x,y-.127,.038),p(x,y-.021,.125),.016,8)
    rod(b.iron,0xbf8841,p(x,y-.019,.034),p(x,y-.019,.131),.019,8)
  }
}

export function pans(b:Work){
  const y=floor+1.897,p=side.pos
  for(const [u,r,drop,tone] of [[2.816,.141,.32,0xc9793d],[3.239,.21,.401,0xc78044],[3.693,.163,.35,0xa65730]]){
    const h=y-drop
    spun(b.iron,tone,side,u,h,.175,r,
      [[0,0],[.71,0],[.84,-.032],[.92,-.13],[.963,-.483],[1,-.506],[1,-.567],[.94,-.567]])
    const a=u+.031
    rod(b.iron,0x49352c,p(u,h+r*.913,.116),p(a,y+.013,.163),.017,8)
    rod(b.iron,0x49352c,p(a,y+.013,.163),p(a,y+.017,.117),.012)
    b.iron.box(0xe4a45f,side,u,h+r*.917,.132,.066,.037,.042)
  }
}
