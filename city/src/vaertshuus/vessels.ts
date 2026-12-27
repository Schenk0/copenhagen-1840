import type {P} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {vaertshuus} from '../shopfront'
import {sphere,turnings} from '../trinity/carving'
import {table} from './plan'

const {f,pt}=vaertshuus
const pewter=0xbcb8a6,cream=0xfff0cc,blue=0x284369

// The dark squares wrap the belly of the pale jug in Friedlænder's inn.
// Keep the handle in relief against the lit table seen from the door.
export function tankard(b:Work,x:number,y:number,n:number,turn:number,size=1){
  const glaze=b.get('honed'),{iron}=b
  const at=(u:number,v:number)=>f.pos(x+size*u*Math.cos(turn),y+size*v,n+size*u*Math.sin(turn))
  const profile=(points:P[]):P[]=>points.map(([h,r])=>[y+size*h,r*size])
  const count=16
  const band=(i:number,j:number)=>{
    const a=turn+i*2*Math.PI/count
    return f.pos(x+size*.076*Math.cos(a),y+size*(.073+j*.03),n+size*.076*Math.sin(a))
  }
  turnings(glaze,cream,f,x,n,profile([[.013,.071],[.039,.078],[.052,.072],[.073,.076]]),count,turn)
  for(let i=0;i<count;i++)for(let j=0;j<3;j++)
    glaze.quad((i+j)%2?blue:cream,band(i,j),band(i,j+1),band(i+1,j+1),band(i+1,j))
  turnings(glaze,cream,f,x,n,profile([[.163,.076],[.181,.073],[.212,.079],[.222,.078]]),count,turn)
  turnings(iron,pewter,f,x,n,profile([[0,.079],[.017,.082],[.024,.072]]),count,turn)
  turnings(iron,pewter,f,x,n,profile([[.216,.078],[.223,.085],[.235,.082],[.249,.048],[.254,0]]),count,turn)
  const handle=(a:number)=>at(.066+.071*Math.sin(a),.118-.077*Math.cos(a))
  for(let i=0;i<8;i++)rod(glaze,cream,handle(i*Math.PI/8),handle((i+1)*Math.PI/8),size*.013)
  rod(iron,pewter,at(.087,.191),at(.105,.259),.008*size)
  sphere(iron,pewter,f,x+.105*size*Math.cos(turn),y+.262*size,n+.105*size*Math.sin(turn),size*.016)
}

export function clayPipe(b:Work){
  const x=3.305,n=-2.055,y=table.top,c=0xffedc8
  const clay=b.get('honed')
  const stem=f.pos(x-.479,y+.005,n+.168)
  rod(clay,c,f.pos(x,y+.017,n),stem,.006,8)
  turnings(clay,c,f,x,n,[[y,.01],[y+.021,.015],[y+.044,.026],[y+.071,.021],[y+.072,.016],[y+.053,.014]],12)
  clay.post(0x39251d,pt(x,n),y+.049,y+.056,.015,.017,12)
}

export function plate(b:Work,x:number,y:number,n:number,r:number){
  turnings(b.iron,pewter,f,x,n,[[y,.6*r],[y+.023,.947*r],[y+.029,r],[y+.033,.985*r],
    [y+.031,.858*r],[y+.01,.62*r],[y+.01,0]],20)
}
