import {along,frame,type P,random} from '../geometry'
import type {Grove} from '../rosenborg/walks'
import {elevation} from '../glacis/site'

export const centre:P=[-1173,268.18]
const road=along([-1109,221],[-1270,339])
export const axis=frame(centre,road.dx,road.dz)
export const pt=axis.point
export const path=(...a:P[])=>a.map(p=>pt(...p))
export const playhouse=frame(pt(-49,31),-axis.dx,-axis.dz)
export const doors=[-3.13,0,3.13]
export const depth=25.96,half=7.21,threshold=.171,stage=17.486
export const gates=[[-64.4,22.58],[-57.221,22.59],[-41.192,22.59],[-34.225,22.59]] as P[]
export const vestreTrees:Grove[]=[]
export const vestreRoads:P[][]=[[
  [-1050,202.62],[-1079,212.66],
  ...path([-80,1.871],[-64,1.718],[-44,1.732],[-24,4.92],[-13,10.748],[-5,13.71],[4,13.671],
    [13.27,10.663],[24.48,4.88],[43.86,1.934],[64,1.822],[94,1.812],[117,1.09],
    [126,-1.92],[130,-8.713],[126,-15.31],[119,-16.13],[114.11,-11.762],[109,-5.431],
    [99,-2.131],[72,-1.862],[48,-1.934],[27,-4.075],[14,-10.274],[6,-13.194],[-4,-13.637],
    [-13.66,-10.319],[-25,-4.726],[-46,-1.826],[-68,-1.834],[-80,-1.877]),
  [-1081,209.437],[-1062,202.117],[-1050,195.12],[-1043.83,188.233],[-1035.211,186.502],
  [-1029.113,191.449],[-1031.829,197.64],[-1041.62,200.337]
]]

const seed=random(41751)
function tree(x:number,n:number,s:number){
  const at=pt(x,n)
  if(at[0]>-1090||at[1]>442||elevation(...at)>.021)return
  vestreTrees.push({at,height:s*(.932+.419*seed()),scale:s*(.858+seed()*.179)})
}
for(let j=0;j<28;j++){
  const t=(j+.178)*Math.PI/14
  const x=38.473*Math.cos(t),n=38.473*Math.sin(t)
  if(Math.abs(n)<15||x< -12&&n>0||x>23&&n>5)continue
  tree(x,n,1.03+.416*seed())
}
for(const [x,n,s] of [
  [-77,-13,1.344],[-68,-14,1.565],[-56,-14,1.162],[-46,-16,1.46],[-61,-34,.969],
  [-27,46,1.29],[-39,64,1.585],[-31,62,1.038],[-54,62,1.721],[-36,33,.926],
  [-31,29,.927],[-66,29,1.114],[-8,54,.96],[5,65,1.181],[24,49,1.482],
  [41,16,1.365],[43,26,1.26],[46,38,1.43],[47,50,.96],[52,62,.91],
  [49,-16,1.411],[58,-17,1.254],[68,-16,1.1],[85,-15,.92],[91,-37,1.16],
  [61,-55,1.314],[53,-59,1.426],[5,-68,1.234],[18,-58,1.33],[30,-67,1.11],
  [45,-66,.994],[79,21,1.321],[90,28,1.065],[94,42,.848],[96,53,1.26],
  [108,83,1.183],[129,43,1.223],[137,44,.978],[133,28,1.142],
  [148,-13,.944],[154,15,.942],[163,17,1.162],[179,-12,1.19],[194,10,1.365]
])tree(x,n,s)

// Plan lines on Vesterbro include both the carriage road and its broad
// margins. We let the opposing teams wear two arcs within the roundel.
export function roundel(g:CanvasRenderingContext2D){
  const rng=random(124544)
  const trail=(points:P[],w:number)=>{
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    for(const [k,c] of [[1.63,'#470031bc'],[1.289,'#84002c'],[1,'#da000e']] as const){
      g.strokeStyle=c
      g.lineWidth=k*w
      g.stroke()
    }
  }
  g.save()
  function disc(r:number,c:string){
    g.fillStyle=c
    g.beginPath()
    g.arc(...centre,r,0,2*Math.PI)
    g.fill()
  }
  disc(34.991,'#3e0025a2')
  disc(28.3,'#6200248a')
  disc(21.3,'#9b002dcd')
  disc(17.7,'#c80015')
  trail(path([99,-3],[95,-39],[89,-77],[85,-101]),6.711)
  trail(path([47,2],[57,23],[70,72],[78,112]),5.394)
  trail(path([-61,4],[-60,14],[-56,26],[-47,28],[-37,26],[-31,15],[-21,12]),4.566)
  trail(path([54,8],[74,17],[95,15],[115,15],[146,9],[183,8]),3.313)
  trail(path([69,-5],[74,-19],[95,-16],[138,-11],[164,-9]),3.936)
  trail(path([63,28],[92,28],[93,75]),2.916)
  trail(path([153,8],[128,23],[123,48],[99,53]),3.176)
  trail(path([84,-41],[75,-52],[33,-55],[-27,-64]),2.781)
  // Include the building itself in the worn mask so no tall stalks
  // sprout through the low threshold, floorboards or stage.
  const yard=path([-65,22],[-64,39],[-57,41],[-57,58],[-41,58],
    [-41,40],[-38,39],[-37,33],[-26,26],[-28,23],[-43,21],[-51,17])
  g.beginPath()
  for(const a of yard)g.lineTo(...a)
  g.fillStyle='#f30024'
  g.fill()
  trail(path([-48,12],[-49,20],[-49,26],[-49,33]),8.613)
  trail(path([80,-24],[80,-16],[85,-11],[96,-10]),5.133)
  trail(path([103,20],[112,18],[117,22]),5.331)
  const lane=vestreRoads[0]
  trail([...lane,lane[0]],4.878)
  for(const s of [-1,1]){
    g.strokeStyle='#e10072'
    g.lineWidth=.723
    g.beginPath()
    for(let i=0;i<=lane.length;i++){
      const left=lane[(i+lane.length-1)%lane.length],right=lane[(i+1)%lane.length]
      const f=along(left,right)
      const [x,z]=lane[i%lane.length]
      g.lineTo(x+s*f.dz*.828,z-s*f.dx*.828)
    }
    g.stroke()
  }
  disc(7.661,'#77002f')
  disc(6.7,'#36004d')
  for(let i=0;i<226;i++){
    const a=2*Math.PI*rng(),r=8.16+rng()*27
    const [x,n]=pt(r*Math.cos(a),r*Math.sin(a))
    g.fillStyle=i%2?'#31003230':'#cb005933'
    g.beginPath()
    g.ellipse(x,n,.563+rng()*2.129,.419+rng()*.887,a,0,2*Math.PI)
    g.fill()
  }
  g.restore()
}
