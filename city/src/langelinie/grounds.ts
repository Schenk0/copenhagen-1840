import * as T from 'three'
import {along,dist,random,type P} from '../geometry'
import {elevation} from '../glacis/site'
import {Fieldstone} from '../kongens/fieldstone'
import {soilMaterial} from '../rosenborg/meadow'
import {foliage,Row} from '../rosenborg/plants'
import {pt} from '../rosenborg/site'
import {local} from '../rosenborg/walks'
import shrub from '../../assets/rosenborg/hedgerow0.webp'
import {bank,esplanade,garden,height,hut,line,lodge,office,roads,seaBank,shoreTrees} from './site'

const west=756,north=-1836,width=606,length=705
const pathMap=new Uint8Array(width*length)

function picture(){
  const image=document.createElement('canvas')
  image.width=width*2
  image.height=length*2
  const g=image.getContext('2d',{willReadFrequently:true})!
  g.fillStyle='#00ff00'
  g.fillRect(0,0,width*2,length*2)
  g.setTransform(2,0,0,2,-west*2,-north*2)
  g.lineJoin=g.lineCap='round'
  g.beginPath()
  for(const [a,...rest] of [esplanade,seaBank]){
    g.moveTo(...a)
    for(const p of rest)g.lineTo(...p)
    g.closePath()
  }
  g.clip()
  g.fillStyle='#09000e'
  g.fillRect(west,north,width,length)
  const trail=(points:P[],size:number,colour:string)=>{
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    g.strokeStyle=colour
    g.lineWidth=size
    g.stroke()
  }
  for(const [points,w] of roads){
    trail(points,w+1.949,'#67003b')
    trail(points,w,'#ed0025')
    if(w>6)for(let s=-1;s<2;s+=2){
      const offset=points.map((a,i)=>{
        const f=along(i?points[i-1]:a,points[i+1]??a)
        return along(a,[a[0]+f.dx,a[1]+f.dz]).point(0,s*.931)
      })
      trail(offset,.418,'#eb008e')
    }
  }
  trail([[1242.3,-1584.4],[1242.84,-1592.39]],4.1,'#da003b')
  trail([garden.point(0,-7.411),garden.point(0,1.282)],4.342,'#a30034')
  trail([[1218,-1724],[1224,-1720],[1229,-1706]],10.1,'#8f0051')
  trail([[1234.878,-1387.484],[1222.434,-1371.827]],6.37,'#a20034')
  for(const {at,scale} of shoreTrees){
    g.beginPath()
    g.arc(...at,1.249*scale,0,6.284)
    g.fillStyle='#51008a'
    g.fill()
  }
  for(const h of [hut,lodge,office]){
    g.beginPath()
    for(const p of h.p)g.lineTo(...p)
    g.closePath()
    g.lineWidth=2.491
    g.strokeStyle=g.fillStyle='#8c007b'
    g.stroke()
    g.fill()
  }
  const pixels=g.getImageData(0,0,image.width,image.height).data
  for(let i=0;i<length;i++)for(let j=0;j<width;j++){
    const a=4*((i*2+1)*image.width+2*j+1)
    pathMap[i*width+j]=pixels[a+1]>75?0:pixels[a]>77?1:2
  }
  const texture=new T.CanvasTexture(image)
  texture.flipY=false
  texture.anisotropy=4
  return texture
}

function fieldAt(x:number,z:number){
  const u=Math.floor(x-west),v=Math.floor(z-north)
  return u>=0&&u<width&&v>=0&&v<length?pathMap[v*width+u]:0
}

export function shoreField(u:number,n:number){
  const [x,z]=pt(u,n)
  if(fieldAt(x,z)===2)return (z< -1399?elevation(x,z):bank(x,z))+.046
}

// Match the six-metre country grid on the long strip. Subdivide the
// smaller earthworks on the city side to keep the shoulders rounded.
export function counterscarp(parent:T.Group){
  const material=soilMaterial(picture(),-west,-north,width,length)
  function terrace(x0:number,z0:number,x1:number,z1:number,step:number){
    const verts:number[]=[],uv:number[]=[],ids:number[]=[]
    const stride=(x1-x0)/step+1
    for(let z=z0;z<=z1;z+=step)for(let x=x0;x<=x1;x+=step){
      const i=uv.length/2
      verts.push(x,(z< -1399?elevation(x,z):bank(x,z))+.052,z)
      uv.push(x,z)
      if(z===z0||x===x0)continue
      const half=step*.5
      if(!fieldAt(x-half,z-half)&&!fieldAt(x,z-step)&&!fieldAt(x-step,z)&&
        !fieldAt(x-step,z-step)&&!fieldAt(x,z))continue
      ids.push(i-stride-1,i-1,i-stride,i-stride,i-1,i)
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(ids)
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    mesh.receiveShadow=true
    mesh.userData.fixedWorld=true
    mesh.name='Kastelsgraven · græskanter'
    mesh.renderOrder=3
    parent.add(mesh)
  }
  terrace(780,-1398,1344,-1161,3)
  terrace(1122,-1818,1278,-1398,3)
  cover(parent)
}

// In Købke's landscapes the crowns of the trees give way to brush
// near the ditch, leaving the view from the top of the bank clear.
function cover(parent:T.Group){
  const r=random(716334)
  const plane=new T.PlaneGeometry(2.472,2.472)
  plane.translate(0,.82,0)
  const bushes=new Row(parent,'Slåen og pil',plane,foliage(shrub,.184,true),744,false)
  for(const [x,z,a,b] of [
    [883,-1229,9,5],[934,-1267,4,4],[945,-1287,6,6],[961,-1290,8,2],[976,-1243,9,4],
    [1037,-1286,4,5],[1056,-1322,4,7],[1069,-1330,8,3],[1081,-1327,17,5],[1106,-1346,4,4],
    [1174,-1371,11,3],[1201,-1374,7,3],[1183,-1344,12,4],[1133,-1309,8,6],[1228,-1341,6,6],
    [1248,-1325,6,7],[1255,-1372,5,4],[1273,-1357,8,3],[1204,-1289,6,4],[1242,-1454,4,8],
    [1221,-1458,6,6],[1201,-1529,6,8],[1238,-1549,4,7],[1212,-1566,5,12],
    [1177,-1577,5,12],[1139,-1609,7,3],[1164,-1637,3,7],[1202,-1612,12,4],
    [1233,-1627,5,3],[1232,-1665,6,3],[1199,-1688,11,6],[1197,-1758,6,6]
  ])for(let i=0;i<10;i++){
    const p:P=[x+(r()*2-1)*a,z+(r()*2-1)*b]
    if(fieldAt(...p)!==2)continue
    const [u,n]=local(p),size=.823+r()*.885,spin=r()*6.284
    for(const t of [0,1.34])bushes.add(u,n,spin+t,size,size*(.423+r()*.469),0xd6d092,.632+r()*.36,height(p))
  }
  bushes.upload()
  const rock=new Fieldstone()
  const bank=(points:P[],sign:number)=>{
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],f=along(a,b),l=dist(a,b)
      for(let d=r();d<l;d+=.731+1.284*r()){
        if(r()<.324)continue
        const reach=r()*.871
        rock.add(f,d,-.593-.47*reach,sign*(.558+reach),.494+.486*r())
        if(r()<.223)rock.add(f,d-.314,-.269,sign*.339,.574)
      }
    }
  }
  bank(line([1274.69,-1393.98],[1259,-1480],[1250.19,-1587],[1239,-1723],[1211.94,-1813.57]),-1)
  bank(line([1275,-1368.631],[1242,-1392.477]),-1)
  bank(line([1140.99,-1618.01],[1124.61,-1610.61],[1128.67,-1595.79],[1168.47,-1589.97]),-1)
  bank(line([1048,-1414.3],[1138,-1418.1],[1181,-1420],[1138,-1554],[1097,-1560],[1077,-1633]),-1)
  bank(line([764,-1521],[801,-1519],[824,-1478]),-1)
  bank(line([950,-1395],[945,-1440]),-1)
  const patch=new T.Group()
  rock.finish(patch)
  patch.children[0].name='Langelinie · kampesten'
  parent.add(patch)
}
