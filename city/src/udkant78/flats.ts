import type {Group} from 'three'
import {Batch,along,dist,frame,random,type P} from '../geometry'
import {solid} from '../materials'
import {drives} from '../glacis/site'
import type {Grove} from '../rosenborg/walks'
import {battery,homestead,outer,yard} from './batteri'
import {marsh} from './marsh'

// Well outside the walk, one texel can cover four metres to the south.
// Reuse the tail of the existing path mask for the colour of the low land.
export const start=1024,stretch=4
export const willows:Grove[]=[]

export function flats(g:CanvasRenderingContext2D,parent:Group,groves:Grove[]){
  const rng=random(184303)
  const sway=()=>rng()-.5
  const scene=new Batch()
  const planted=new Set<number>()
  function shape(pts:P[],colour:string,width=0){
    g.beginPath()
    for(const p of pts)g.lineTo(...p)
    if(width){
      g.strokeStyle=colour
      g.lineWidth=width
      g.stroke()
    }else{
      g.fillStyle=colour
      g.fill()
    }
  }
  function trail(pts:P[],w:number){
    shape(pts,'#1b210c',w+5)
    shape(pts,'#493720',w)
  }
  function copse([x,z]:P,count:number,r:number,scale:number){
    for(let i=0;i<count;i++){
      const s=scale*(.77+.53*rng())
      const at:P=[x+sway()*r,z+sway()*r]
      const height=s*(.88+.34*rng())
      if(at[1]<1042||at[1]>2494)continue
      const id=Math.floor(at[0]/7)+Math.floor(at[1]/7)*512
      if(planted.has(id))continue
      planted.add(id)
      willows.push({at,scale:s,height})
    }
  }
  function verge(path:P[],spacing:number,scale:number){
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],f=along(a,b)
      for(let u=rng()*spacing;u<dist(a,b);u+=spacing*(.73+rng())){
        copse(f.point(u,sway()*9),1+Math.floor(4*rng()),16,scale)
      }
    }
  }
  g.save()
  g.globalCompositeOperation='source-over'
  g.translate(0,start)
  g.scale(1,1/stretch)
  g.translate(0,-start)
  g.beginPath()
  g.rect(0,start,2500,2500-start)
  g.clip()
  g.fillStyle='#19290c'
  g.fillRect(0,start,2500,2500-start)

  // Amager Fælled. Patches of drier sedge interrupt the low grazing
  // ground. Long scours follow the west shore and the defensive ditch.
  const ponds:P[][]=[
    [[245,1110],[318,1206],[357,1231],[374,1218],[408,1244],[446,1337],[431,1402]],
    [[350,1491],[376,1566],[319,1655],[289,1740],[323,1822],[313,1852]],
    [[310,1044],[396,1083],[465,1088],[606,1121],[652,1097],[709,1103],[793,1071],[905,1074]],
    [[762,1134],[722,1190],[752,1349],[791,1417],[744,1636],[781,1739],[738,1809]],
    [[243,1894],[298,2038],[251,2118],[225,2271],[243,2340],[188,2461]]
  ]
  for(const p of ponds){
    shape(p,'#101e0e',42)
    shape(p,'#0e1b14',19)
  }
  for(let i=0;i<790;i++){
    const x=175+rng()*1060,z=start+rng()*1440
    g.fillStyle=['#505423','#151e11','#583e1b','#33521a'][i%4]
    g.globalAlpha=.084+.207*rng()
    g.beginPath()
    g.ellipse(x,z,11+48*rng(),8+12*rng(),x<405?1.32+sway():sway()*.89,0,Math.PI*2)
    g.fill()
  }
  g.globalAlpha=1
  for(const p of ponds){
    shape(p,'#101b1e',6.3)
    verge(p,134,.61)
  }
  const lane:P[]=[[848,1019],[797,1081],[697,1128],[626,1228],[640,1262],[660,1320],[644,1448],[571,2047],[521,2510]]
  trail(lane,6)
  verge(lane.slice(0,6),49,.86)
  const approach:P[]=[[1180,1018],[1092,1092],[1006,1165],[924,1181],[756,1236],[635,1258]]
  trail(approach,5.1)
  verge(approach,83,.92)
  shape([[665,1340],[750,1301],[980,1268],[1265,1071]],'#303318',4.81)
  for(const p of [[341,1098],[405,1146],[539,1055],[690,1093],[286,1372],[360,1439],[431,1415],[488,1260],[512,1303],[734,1426],[812,1307],[846,1492],[986,1192]] as P[]){
    copse(p,3+Math.floor(6*rng()),33,.74+.383*rng())
  }
  const ditch=outer.map(([x,z])=>yard.point(x,z))
  shape(ditch,'#252815',15)
  shape(ditch,'#111f28')
  shape([yard.point(30,124),yard.point(43,142),[637,1259]],'#43311c',7)
  battery(scene)

  // Higher ground towards Sundby. The long property boundaries shown
  // on the 1843 plate converge on the Amager road. Breaks in the low
  // orchard belts leave the common and the causeway in view.
  const grain=['#253016','#4b3b20','#202c0d','#27220e','#384318','#334018','#3f3711']
  const high:P[]=[[982,1128],[1188,1264],[1071,1576],[831,1740],[733,2124],[692,2500]]
  const low:P[]=[[1012,1107],[1174,1264],[1063,1571],[839,1734],[741,2127],[699,2500]]
  for(let i=1;i<high.length;i++){
    const [x,z]=high[i-1],[u,v]=high[i]
    const lots=Math.ceil((v-z)/72)
    for(let j=0;j<lots;j++){
      const start:P=[x+(u-x)*j/lots,z+(v-z)*j/lots]
      const end:P=[x+(u-x)*(j+1)/lots,z+(v-z)*(j+1)/lots]
      const fields=[0,178+32*sway(),330+58*sway(),503+43*sway(),723,971,1302,1516,1944]
      const side=(p:P,d:number):P=>[p[0]+d,p[1]-d*.122]
      for(let k=1;k<fields.length;k++){
        const a=fields[k-1],b=fields[k]
        const plot=[side(start,a),side(start,b),side(end,b),side(end,a)]
        shape(plot,grain[Math.floor(rng()*grain.length)])
        shape(plot,'#0f1f0a',3.3)
      }
      if(rng()<.36)verge([start,side(start,267)],47,.811)
    }
  }
  trail(low,4.2)
  verge(low,46,.913)
  trail(drives[3],10)
  const f=along(drives[3][3],drives[3][4])
  for(const s of [-1,1]){
    const row=[f.point(189,s*11),f.point(467,s*11),[1934+s*12,2510] as P]
    verge(row,29,1.203)
  }
  for(const [x,z,a] of [
    [1246,1203,.246],[1478,1278,-.138],[1244,1478,.314],[1415,1506,-.231],
    [1564,1424,-.127],[1372,1648,-.613],[1656,1663,-.294],[1465,1829,.481],
    [1699,1812,.719],[1424,1981,-.289],[1794,1986,-.47],[1637,2070,.312],
    [1608,2200,-.18],[1833,2092,.44],[1925,1933,-.228],[2062,1488,-.172],
    [1761,1196,-.64],[2230,1263,.452],[1889,1560,-.266],[1967,1122,.343]
  ]){
    const block=frame([x,z],Math.cos(a),Math.sin(a))
    shape([block.point(-32,13),block.point(28,13),block.point(28,-26),block.point(-32,-26)],'#3e341c')
    shape([block.point(-24,8),block.point(16,8),block.point(16,-22),block.point(2,-22),
      block.point(2,-5),block.point(-24,-5)],'#171b0e')
    homestead(scene,block,22+rng()*17,-1,rng()<.29?0x85341d:0x938063)
    copse(block.point(-29,4),7,36,1.366)
    copse(block.point(24,-23),4,13,1.58)
    for(let i=0;i<4;i++)copse(block.point(-22+11*i,-40),3,11,.851)
  }

  for(const {at:[x,z],scale} of [...willows,...groves]){
    if(z<start-12||x<0)continue
    g.fillStyle='rgba(2,8,7,.58)'
    g.beginPath()
    g.ellipse(x-4*scale,z-2*scale,8*scale,4.31*scale,.41,0,2*Math.PI)
    g.fill()
  }
  g.restore()
  marsh(parent)
  const mesh=scene.mesh(parent,solid,false)!
  mesh.name='Faste Batteri og Sundbyerne'
}
