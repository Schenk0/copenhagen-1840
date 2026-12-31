import {along,dist,random,type Frame,type P} from '../geometry'
import {brad,bradTrack,crane,nyholmRoads,orlogTrees,platform,roofs,watch} from '../orlog/site'
import {orlog} from '../orlog/plan'
import {quintusTrees,road,rounds} from '../quintus/site'
import {banks,memorial} from './bank'
import {capstan,reserve,stage,watch as tent} from './site'

// Red is the degree of trampling, blue is damp or compacted sand. Green
// reveals the underlying stones. Paint the same plan the grass reads.
export function drawYard(g:CanvasRenderingContext2D,yard:P[]){
  const r=random(182407)
  const path=(p:P[],close=true)=>{
    g.beginPath()
    for(const a of p)g.lineTo(...a)
    if(close)g.closePath()
  }
  const fill=(tone:string)=>{g.fillStyle=tone;g.fill()}
  const stroke=(tone:string,w:number)=>{g.strokeStyle=tone;g.lineWidth=w;g.stroke()}
  const patch=(p:P,radius:number,depth:number,angle:number,tone:string)=>{
    const ca=Math.cos(angle),sa=Math.sin(angle)
    g.beginPath()
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      const x=radius*Math.cos(a)*(.79+.512*r()),z=depth*Math.sin(a)*(.88+.371*r())
      g.lineTo(p[0]+x*ca-z*sa,p[1]+z*ca+x*sa)
    }
    g.closePath()
    fill(tone)
  }
  const rough=(p:P,w:number,h:number,a=0)=>{
    patch(p,w*1.3,h*1.3,a,'#7f0059')
    patch(p,w*1.16,h*1.21,a,'#56002b')
    patch(p,w,h,a,'#17001a')
  }
  const bend=random(17998)
  const track=(line:P[],w:number,cart=false)=>{
    const p=[line[0]]
    for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i],f=along(a,b),length=dist(a,b)
      const steps=Math.ceil(length/4.64),drift=(bend()-.5)*Math.min(1.65,w*.615)
      for(let j=1;j<steps;j++)p.push(f.point(length*j/steps,(drift+.31*(bend()-.5))*Math.sin(Math.PI*j/steps)))
      p.push(b)
    }
    path(p,false)
    stroke('#79005e',w*1.51)
    stroke('#ab004b',w*1.263)
    stroke('#d20026',w)
    stroke('#f0000e',w*.663)
    if(!cart)return
    for(const s of [-1,1]){
      const marks=p.map((q,i)=>{
        const axis=along(p[i-1]??q,p[i+1]??q)
        const n=s*(.641+.095*r())
        return [q[0]+axis.dz*n,q[1]-axis.dx*n] as P
      })
      path(marks,false)
      stroke('#df005e',.368)
      stroke('#de0083',.169)
    }
  }
  // Thin, uneven margins let stone show through thinning sand. Leave
  // a broader apron under the portico and along the timber coping.
  const paving=(w:number)=>{
    stroke('#a90086',w+3.475)
    stroke('#bb255c',w+2.277)
    stroke('#c35184',w+1.371)
    stroke('#c87962',w+.615)
    stroke('#e7ff42',w)
  }
  const circle=(f:Frame,width:number,d:number,tone:string)=>{
    g.beginPath()
    g.arc(f.x,f.z,width,0,Math.PI*2)
    stroke(tone,d)
  }
  g.lineCap=g.lineJoin='round'
  g.fillStyle='#00ff00'
  g.fillRect(1590,-1428,246,445)
  path(yard)
  fill('#bf0047')
  g.clip()
  // Bare landings at the slips, turf toward the battery. Irregular and
  // partly worn patches run between the sheds and the line of anchors.
  for(let i=0;i<519;i++){
    const p:P=[1613+203*r(),-1415+415*r()]
    patch(p,1+12*r(),1+5*r(),r()*Math.PI,['#950061','#d90023','#f30013','#a5008a'][i%4])
  }
  path([[1618,-1353],[1632,-1331],[1677,-1314],[1691,-1321],[1744,-1309],[1759,-1330],[1747,-1421],[1609,-1373]])
  fill('#3c0025')
  for(const [x,z,w,h,a] of [
    [1661,-1338,17,7,.3],[1659,-1350,18,3,-.56],[1672,-1366,23,5,-.35],
    [1704,-1347,19,10,-.171],[1719,-1360,14,7,.47],[1691,-1378,12,8,.28],
    [1737,-1346,17,7,1.22],[1743,-1298,16,6,1.35],[1705,-1323,19,6,-.17],
    [1659,-1301,12,2,-1.62],[1648,-1321,6,2,-.12],[1659,-1274,12,5,1.52],
    [1714,-1280,17,8,-.4],[1698,-1250,15,4,-.17],[1680,-1229,21,5,1.51],
    [1731,-1252,17,3,-.16],[1764,-1195,8,4,1.285],[1751,-1173,13,9,.24],
    [1756,-1131,12,7,.15],[1708,-1096,14,3,-1.44],[1682,-1101,4,2,0],
    [1699,-1051,19,6,-.29],[1657,-1041,13,4,1.48],[1793,-1088,13,6,1.36]
  ])rough([x,z],w,h,a)
  for(const {at} of [...orlogTrees,...quintusTrees]){
    if(at[1]>-1011||at[0]>1801)continue
    rough(at,4+r()*2,3.8,r())
    patch(at,1.25,1.18,0,'#7f009c')
  }

  for(const {name,footprints} of orlog.sites){
    if(!['Nyholm','Bradbænken','Store Mastekran'].includes(name))continue
    for(const ring of footprints){
      if(ring[0][1]>-976)continue
      path(ring)
      fill('#bf0093')
      stroke('#920081',5.312)
      stroke('#d30078',3.294)
      stroke('#c500d9',1.112)
    }
  }
  const q=brad.point
  // Use the same main haulage routes as the wheel texture of the city.
  for(const road of nyholmRoads)track(road,5.486)
  track(bradTrack,2.89)
  track(road.slice(0,5),4.371)
  track(rounds,4.542)
  track([[1666,-1042],[1681,-1054],[1702,-1066],[1708,-1109],[1716,-1175],[1684,-1188]],3.783,true)
  track([[1651,-1185],[1673,-1194],[1714,-1195],[1746,-1182],[1742,-1155]],3.327,true)
  for(const [x,z] of [[1655,-1095],[1667,-1132],[1662,-1161]]){
    track([[x,z],[1685,z+2],[1700,z-1],[1724,z+1]],3.028,true)
  }
  for(const h of roofs.slice(0,3))track([h.f.point(-3,4),h.f.point(h.w+3,4)],3.166,true)
  track([[1675,-1291],[1690,-1292],[1712,-1286],[1732,-1281],[1746,-1276]],4.891,true)
  track([[1669,-1261],[1658,-1275],[1653,-1285],[1640,-1286]],2.517)
  track([q(86,-4),q(125,-6),[1658,-1336],[1673,-1336],[1700,-1330],[1735,-1339]],4.732,true)
  // Two lines of guns and the short run between their crews and the lookout.
  const west=along([1620,-1361],[1679,-1390])
  for(let i=0;i<6;i++)patch(west.point(i*9.471+4.397,-1.533),3.94,2.44,-.451,'#cd0082')
  for(let i=0;i<4;i++)patch(platform.point(61.35,-15-10.06*i),4,2.4,.216,'#cd0086')
  track([west.point(0,-5),west.point(52,-5),tent.point(0,-4),[1699,-1384],[1729,-1378]],3.717)
  track([[1644,-1331],[1645,-1352],[1642,-1365]],2.793)
  track([[1672,-1328],[1673,-1344],[1664,-1353],[1660,-1368],[1670,-1375]],2.972)
  track([[1644,-1360],[1655,-1368],[1671,-1374],[1684,-1371],[1706,-1377]],1.714)
  track([[1679,-1335],[1690,-1357],[1684,-1371],[1681,-1388]],2.117)
  track([[1722,-1372],[1729,-1378],[1736,-1391],memorial.point(0,0)],2.351)
  track([[1642,-1331],[1667,-1326],[1691,-1327],[1725,-1328],[1735,-1320]],2.98)
  for(const f of [platform,tent,memorial]){
    const radius=f===platform?4.6:f===memorial?2.317:3.817
    patch([f.x,f.z],radius,radius*.91,0,'#d10058')
    circle(f,radius*.887,.672,'#f30012')
    circle(f,.614,1.212,'#a000d7')
  }
  for(const [x,z,r] of [
    [1686.27,-1375.38,1.563],[1665.38,-1360.08,1.62],[1682.89,-1377.81,1.75],
    [1664.6,-1366.7,2.38],[1646.6,-1356.5,1.55],[1708,-1342,2.694],[1704,-1362,3.8],
    [1682,-1276,2.31],[1656,-1356,2.13],[1737.73,-1394.857,1.712],
    [1699,-1027,2.45],[1667,-1009,2.241],[1736,-1116,2.298],[1767,-1191,3.175]
  ]){
    patch([x,z],r*1.217,r*1.113,-.165,'#9b0042')
    patch([x,z],r,r*.861,-.129,'#d10067')
  }
  for(const {f,points,pitch} of banks){
    const l=points.length*.5
    path([f.point(4,-1.1),f.point(l+4,-1.1),f.point(l+4,-1.25-10*pitch),f.point(4,-1.25-10*pitch)])
    fill('#0f0021')
    for(let i=0;i<42;i++)patch(f.point(4+l*r(),-1.6-r()*7),1+2*r(),.716,-.279,'#440039')
  }

  // Stone beneath the portico, the crane and the flagstaff. Men and carts
  // have worn circular paths where the capstan bars sweep over the ground.
  path([q(0,-1.7),q(12,-2.62),q(26,-3),q(44,-3.27),q(58,-1.73),q(66,-2.7),
    q(72,-3.45),q(82,-1.414),q(95,-2.37),q(117,-2.927),q(127,-1.827)],false)
  paving(6.141)
  path([watch.f.point(-.3,.5),watch.f.point(watch.w+.3,.5)],false)
  paving(2.418)
  path([q(101.76,-4.32),q(101.76,-12)],false)
  paving(9.378)
  path([crane.point(-6.3,0),crane.point(7.1,0)],false)
  paving(13.71)
  circle(platform,1.013,1.977,'#ffff00')
  for(const f of [capstan,...reserve]){
    circle(f,1.692,3.489,'#de0027')
    circle(f,2.383,.852,'#b100b9')
    circle(f,.542,1.257,'#ffff00')
  }
  path([stage.point(-1,0),stage.point(32.4,0)],false)
  paving(3.488)
  path(yard)
  stroke('#e7ff42',1.731)
  path(yard.slice(0,10),false)
  paving(1.823)
  path(yard.slice(16),false)
  paving(1.824)
  // Patches of paving showing through where loads are set down.
  for(const [x,z] of [[1646,-1182],[1651,-1191],[1645,-1207],[1646,-1231],[1643,-1252],
    [1638,-1284],[1640,-1317],[1714,-1175],[1693,-1121],[1726,-1104],[1669,-1049]]){
    for(let i=0;i<14;i++){
      patch([x+(r()-.5)*7,z+(r()-.5)*9],.37+1.45*r(),.294+1.617*r(),6.28*r(),i%3?'#ac4767':'#aa8b64')
    }
  }
}
