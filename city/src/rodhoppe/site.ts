import type {Wing} from '../courts'
import {turn} from '../faelled/site'
import {along,random} from '../geometry'
import {axis} from '../vestre/site'

// About 347 m along the road from Frihedsstøtten. Follow the bend
// of the present map here so that the avenue frames the entrance.
export const yard=turn(axis,347.4,-12.1,-.1745)
export const at=yard.point
export const mare=turn(yard,-.197,-2.433,Math.PI+.182)
export const plate=turn(yard,-3.204,-1.013,Math.PI+.046)
export const approach=at(-4.961,-7.95),helper=mare.point(2.952,1.52),close=mare.point(1.622,2.184)
export const reading=plate.point(.88,1.853)

function wing(a:number,b:number,n:number,d:number,end=n):Wing{
  const left=at(a,n),right=at(b,end),f=along(left,right)
  const span=Math.hypot(a-b,n-end)
  return {p:[left,right,f.point(span,-d),f.point(0,-d)]}
}
export const house:Wing={...wing(14.55,-14.55,2.38,7.36),gate:[12.28,12.28,4.173]}
export const rows=[
  wing(-64.717,-86.148,4.092,8.419,4.937),wing(-40.441,-63.721,2.487,8.801,4.153),
  wing(-26.714,-39.374,2.242,9.117,2.515),wing(-20.279,-25.926,2.791,7.336),
  wing(30.791,15.303,2.67,8.126),wing(45.094,35.551,3.682,9.673),
  wing(66.631,51.356,2.718,8.945),wing(84.58,67.63,3.109,8.24),
  wing(-57.313,-41.292,-27.757,8.566,-26.441),wing(-36.741,-21.665,-25.74,9.241,-24.455),
  wing(-16.881,5.384,-24.317,9.775),wing(6.521,24.645,-24.73,9.54),
  wing(33.763,48.827,-24.141,10.474),wing(61.38,86.37,-24.283,10.441)
]
export const stable=turn(yard,-9.226,15.964,-Math.PI/2)
export const stalls:Wing={p:[stable.point(-5.41,0),stable.point(5.41,0),stable.point(5.41,-4.141),stable.point(-5.41,-4.141)]}
export const frontage=[house,stalls,...rows]

export function yardMask(g:CanvasRenderingContext2D){
  g.save()
  function trail(width:number,tone:string,...p:[number,number][]){
    g.beginPath()
    for(const a of p)g.lineTo(...at(...a))
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  g.lineCap='round'
  g.fillStyle='#fe0016'
  for(const {p} of frontage){
    g.beginPath()
    for(const a of p)g.lineTo(...a)
    g.fill()
  }
  trail(5.041,'#b80027',[-94,1.74],[-69,.671],[-42,-.747],[-13,-.65],[71,-.542])
  trail(5.186,'#ba0022',[-71,-25.88],[-43,-23.178],[-14,-21.271],[69,-21.214])
  trail(6.761,'#cf003b',[-7,-8],[2,-3.7],[2.287,11.85],[-2.562,15.762],[-7.833,15.548])
  trail(7.135,'#dd0031',[-4,-2.197],[6,-2.51],[13,-6.69])
  trail(1.957,'#a60018',[6,12.054],[2.193,13.221],[-3,12.297],[-8.574,13.47],[-8,21])
  const r=random(673)
  for(let j=0;j<93;j++){
    const [x,z]=at(-7+15*r(),.941-8.389*r())
    g.fillStyle=j%3?'#41003f40':'#e400234b'
    g.beginPath()
    g.ellipse(x,z,.318+.91*r(),.21+.778*r(),r()*Math.PI,0,Math.PI*2)
    g.fill()
  }
  g.restore()
}
