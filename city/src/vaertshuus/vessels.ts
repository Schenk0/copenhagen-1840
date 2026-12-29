import * as T from 'three'
import {Batch,frame,type Frame,type P} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {vaertshuus} from '../shopfront'
import {sphere,turnings} from '../trinity/carving'

const {f,pt}=vaertshuus
const pewter=0xbcb8a6,cream=0xfff0cc,blue=0x284369

// The dark squares wrap the belly of the pale jug in Friedlænder's inn.
// Keep the handle in relief against the lit table seen from the door.
function checkedMug(glaze:Batch,iron:Batch,f:Frame,x:number,y:number,n:number,turn:number,size:number,lid:boolean){
  const at=(u:number,v:number)=>f.pos(x+size*u*Math.cos(turn),y+size*v,n+size*u*Math.sin(turn))
  const profile=(points:P[]):P[]=>points.map(([h,r])=>[y+size*h,r*size])
  const count=20
  const band=(i:number,j:number)=>{
    const a=turn+i*2*Math.PI/count
    return f.pos(x+size*.076*Math.cos(a),y+size*(.068+j*.024),n+size*.076*Math.sin(a))
  }
  turnings(glaze,cream,f,x,n,profile([[.013,.071],[.039,.078],[.052,.072],[.063,.076]]),count,turn)
  for(const [a,d] of [[.063,.068],[.164,.169]])
    turnings(glaze,blue,f,x,n,profile([[a,.076],[d,.076]]),count,turn)
  for(let i=0;i<count;i++)for(let j=0;j<4;j++)
    glaze.quad((i+j)%2?blue:cream,band(i,j),band(i,j+1),band(i+1,j+1),band(i+1,j))
  turnings(glaze,cream,f,x,n,profile([[.169,.076],[.181,.073],[.212,.079],[.222,.078]]),count,turn)
  turnings(iron,pewter,f,x,n,profile([[0,0],[0,.079],[.017,.082],[.024,.072]]),count,turn)
  const handle=(a:number)=>at(.066+.071*Math.sin(a),.118-.077*Math.cos(a))
  for(let i=0;i<12;i++)rod(glaze,cream,handle(i*Math.PI/12),handle((i+1)*Math.PI/12),size*.013)
  if(!lid){
    turnings(glaze,cream,f,x,n,profile([[.222,.078],[.222,.068],[.189,.067],[.023,.065]]),count,turn)
    turnings(glaze,0x68411e,f,x,n,profile([[.036,.068],[.036,0]]),count,turn)
    return
  }
  turnings(iron,pewter,f,x,n,profile([[.216,.078],[.223,.085],[.23,.085],[.233,.079],
    [.236,.081],[.244,.066],[.245,.046],[.252,.039],[.257,0]]),count,turn)
  rod(iron,pewter,at(.087,.191),at(.105,.259),.008*size)
  sphere(iron,pewter,f,x+.105*size*Math.cos(turn),y+.262*size,n+.105*size*Math.sin(turn),size*.016)
}

export function tankard(b:Work,x:number,y:number,n:number,turn:number,size=1){
  checkedMug(b.get('honed'),b.iron,f,x,y,n,turn,size,true)
}

// Local origin at the foot, with the handle pointing along positive X.
function openMug(){
  const mug=new T.Group(),body=new Batch()
  checkedMug(body,body,frame([0,0],1,0),0,0,0,0,.87,false)
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.437})
  material.userData.actor=true
  body.mesh(mug,material)?.layers.enable(1)
  return mug
}

// Keep the buffers when the seated guest leaves the active crowd.
let model:T.Group|undefined
export function movableTankard(root:T.Group){
  const mug=(model??=openMug()).clone()
  root.add(mug)
  return mug
}

export function clayPipe(b:Work,y:number){
  const x=3.305,n=-2.055,c=0xffedc8
  const clay=b.get('honed')
  const stem=f.pos(x-.479,y+.005,n+.168)
  rod(clay,c,f.pos(x,y+.017,n),stem,.006,8)
  turnings(clay,c,f,x,n,[[y,.01],[y+.021,.015],[y+.044,.026],[y+.071,.021],[y+.072,.016],[y+.053,.014]],12)
  clay.post(0x39251d,pt(x,n),y+.049,y+.056,.015,.017,12)
  turnings(clay,0xc3894b,f,x,n,[[y+.054,.025],[y+.058,.024]],12)
  // Open tobacco box and a loose cap at the near end of the bench.
  const u=2.783,z=-2.075
  turnings(b.iron,0xd1934c,f,u,z,[[y,.058],[y+.004,.064],[y+.039,.064],[y+.042,.06],[y+.034,.058]],16)
  b.wood.post(0x57301d,pt(u,z),y+.015,y+.035,.058,.059,16)
  turnings(b.iron,0xd49d61,f,u-.116,z-.069,[[y,.067],[y+.012,.067],[y+.017,.06],
    [y+.017,.053],[y+.014,.049],[y+.019,0]],16)
}

export function change(b:Work,x:number,y:number,n:number){
  turnings(b.wood,0x744126,f,x,n,[[y,.08],[y+.018,.104],[y+.024,.106],
    [y+.026,.098],[y+.007,.076],[y+.007,0]],20)
  for(const [u,z,r,stack] of [[-.037,.021,.017,2],[.005,-.019,.016,4],[.037,.013,.014,1],
    [-.042,-.031,.014,1],[.031,.054,.014,1],[-.149,.016,.017,1],[-.169,.059,.013,1]]){
    const h=y+(u<-.1?0:.007)
    for(let i=0;i<stack;i++){
      const dy=h+.003*i
      b.iron.post(r===.014?0xe49961:0xe9e0ca,pt(x+u+i*.001,n+z),dy,dy+.003,r,r*.963,12)
    }
  }
}

export function plate(b:Work,x:number,y:number,n:number,r:number){
  turnings(b.iron,pewter,f,x,n,[[y,.6*r],[y+.023,.947*r],[y+.029,r],[y+.033,.985*r],
    [y+.031,.858*r],[y+.01,.62*r],[y+.01,0]],20)
}
