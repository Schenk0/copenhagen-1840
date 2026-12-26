import {dist,random,type Frame,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import type {Grove} from '../rosenborg/walks'
import {avenue,bank,bridleways,foundry,garden,lanes,mill,outskirts,prospect,reeds,riding,shop,springs,terrace} from './site'

const clearings:[Frame,number][]=[[shop,34],[foundry,37],[garden,27],[springs,23],[reeds,17],[prospect,16],
  [terrace,26],[riding,32],...outskirts.map(({f}):[Frame,number]=>[f,13])]
function occupied(p:P){
  const [x,z]=p
  if(x> -1094||z< -1080||z>155)return false
  if(dist(p,mill)<37)return true
  return clearings.some(([f,r])=>(f.x-x)**2+(f.z-z)**2<r*r)
}

export function lakebankGround(g:CanvasRenderingContext2D,trees:Grove[],shrubs:Bed[]){
  for(let i=trees.length-1;i>=0;i--)if(occupied(trees[i].at))trees.splice(i,1)
  for(let i=shrubs.length-1;i>=0;i--)if(occupied(pt(shrubs[i].u,shrubs[i].n)))shrubs.splice(i,1)
  const r=random(183104)
  function tree(at:P,k=1,tall=1){
    const scale=k*(.867+r()*.292)
    trees.push({at,scale,height:scale*tall})
  }
  for(const [x,z] of [[-1265,-1019],[-1279,-1058],[-1271,-992],[-1236,-958],[-1251,-947],[-1212,-932],
    [-1283,-893],[-1283,-883],[-1238,-874],[-1230,-802],[-1283,-810],[-1289,-771],[-1296,-737],
    [-1303,-694],[-1285,-679],[-1287,-663],[-1269,-647],[-1275,-607],[-1248,-602],[-1276,-517],
    [-1295,-471],[-1291,-445],[-1297,-391],[-1261,-372],[-1253,-373],[-1244,-368],[-1263,-325],[-1263,-283],
    [-1264,-261],[-1247,-229],[-1216,-207],[-1211,-194],[-1194,-184],[-1172,-201],[-1178,-209],
    [-1217,-95],[-1182,-107],[-1186,-99],[-1148,-62],[-1156,-29],[-1131,-39],[-1156,32],[-1190,61],
    [-1213,93],[-1189,102],[-1133,121],[-1096,52],[-1133,33],[-1274,104],[-1291,124]])tree([x,z],1.2)
  for(const s of [-1,1]){
    for(let i=0;i<16;i++){
      const u=22+i*21.034
      if(u>153&&u<212||u>284&&u<330)continue
      tree(avenue.point(u+1.516*r(),s*(4.637+r())),1.177,1.336)
    }
    for(let i=0;i<6;i++)tree(garden.point(s*8.227,-7.11-i*4.396),.758,.814)
    tree(terrace.point(s*9.671,6.102),1.41,1.171)
    tree(terrace.point(s*5.511,-3.124),1.187,1.281)
    tree(prospect.point(s*11.483,2.185),1.473)
    tree([mill[0]+s*39,mill[1]+13],1.331)
  }
  for(let j=0;j<17;j++){
    const u=227+14.52*j
    if(Math.abs(u-297)<19||Math.abs(u-449)<20)continue
    for(let k=0;k<2;k++)tree(bank.point(u+4.411*k,-6-4.2*r()),.926+r()*.457)
  }
  for(let j=0;j<16;j++){
    const z=-229+j*24.13+15*r()
    if(Math.abs(z-63)<48||j===2||j===8)continue
    for(let i=0;i<1+j%4;i++){
      tree([-1512-28*r(),z-11.144*r()],.858+r()*.961,.857+.512*r())
    }
  }

  function path(points:P[],w:number,tone:string){
    g.beginPath()
    for(const a of points)g.lineTo(...a)
    g.lineWidth=w
    g.strokeStyle=tone
    g.stroke()
  }
  function yard(f:Frame,x:number,n:number,w:number,d:number,dark=false){
    const line=[f.point(x-w/2,n),f.point(x+w/2,n)]
    path(line,d+2.18,'#3b0041')
    path(line,d,dark?'#b20098':'#8c003e')
    for(let i=0;i<44;i++){
      const u=x+w*(r()-.5),v=n+d*(r()-.5)
      path([f.point(u,v),f.point(u+2.33*r(),v+.44*r())],.44+r()*1.024,dark?'#9e00a6':'#9f0036')
    }
  }
  g.save()
  g.lineJoin=g.lineCap='round'
  yard(foundry,0,-.34,27.711,22.474,true)
  yard(foundry,0,16.08,19.33,20.54)
  yard(garden,0,3.34,17,6.877)
  yard(shop,0,5.141,23.16,10.333)
  yard(reeds,0,.3,12.832,7.087)
  yard(terrace,0,1.31,8.48,6.64)
  yard(springs,0,1.74,9.816,6.24)
  yard(prospect,-.4,.267,7.16,4.833)
  yard(riding,-4.321,.35,11.632,5.13)
  for(const [i,p] of lanes.entries()){
    const k=!i?1.831:i===1||i===3?1.411:1
    path(p,4.433*k,'#350036')
    path(p,2.469*k,'#720036')
    path(p,1.417*k,'#bd0029')
  }
  for(const trail of bridleways){
    const loop=[...trail,trail[0]]
    path(loop,2.116,'#34003b')
    path(loop,1.21,'#770035')
  }
  g.restore()
}
