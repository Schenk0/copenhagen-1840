import * as T from 'three'
import {dress,loadModel} from '../models'
import {sphere} from '../trinity/carving'
import {rod} from '../moulding'
import {sides,type Work} from '../mason'
import {front} from './site'
import {type Frame} from '../geometry'
import {centreLine,lionLine} from './water'
import asset from '../../assets/rosenborg/lions.glb'

let casting:T.Group
export async function collectLions(){
  casting=await loadModel(asset)
  casting.updateMatrixWorld()
}

const pale=0xc6b18e,edge=0xd2c6a9,gold=0xb09773
const alloy=new T.MeshStandardMaterial({color:0x548270,metalness:.318,roughness:.567,vertexColors:true})
alloy.userData.outdoors=true
alloy.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 bronzePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    bronzePoint=position;
  `)
  shader.fragmentShader='varying vec3 bronzePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float spot=sin(bronzePoint.y*39.+sin(bronzePoint.x*27.)+.67*bronzePoint.z*21.);
    float lick=sin(dot(bronzePoint,vec3(127.,67.,42.)));
    float copper=smoothstep(.22,.86,spot*.21+lick*.127+bronzePoint.y*.97);
    diffuseColor.rgb*=mix(vec3(.64,.64,.65),vec3(1.35,1.263,1.031),copper);
  `)
}

function swags(work:Work,f:Frame){
  const b=work.stone
  const carve=dress(f)
  for(const s of sides){
    const corner=(t:number,d:number)=>{
      const x=1.061*s*t
      const peak=4*t*(1-t)
      const reach=.17-.201*peak+d*.113
      return f.pos(x,1.303-peak*(.374+d*.218),reach)
    }
    for(let i=0;i<36;i++){
      const a=i/36,d=a+1/36
      for(const q of [0,.5,1]){
        b.quad(pale,corner(a,q),corner(a,q+.5),corner(d,q+.5),corner(d,q),.022,.031)
        rod(b,edge,corner(a,q),corner(d,q),q===0?.016:.024,8)
      }
    }
    carve('festoon',s*.412,.681,.09,0,[.347,.364,.497],0,-s*.827,0xdbc69e)
    for(let j=0;j<12;j++){
      const t=j/11
      const a=(.081+.613*t)*s
      const h=1.135-.858*t-.126*Math.sin(t*Math.PI)
      const n=.153-.151*Math.sin(t*Math.PI)
      const from=f.pos(a,h,n),to=f.pos(a+.099*s,h-.087,n+.016)
      rod(b,gold,from,to,.058,8)
      for(const r of sides){
        const edgeX=a+.039*r*s
        const rise=h+.048*r
        b.tri(pale,from,f.pos(edgeX,rise,n+.086),f.pos(a+.131*r*s,h-.168+.073*r,n+.038))
        b.tri(edge,from,to,f.pos(edgeX,rise,n+.086))
      }
    }
    const spiral=(i:number)=>{
      const a=i/27*Math.PI*2.35-.753,r=.194*(1-i/36)
      return f.pos(s*(.868+r*Math.cos(a)),.359+r*Math.sin(a),.128)
    }
    for(let i=0;i<27;i++)rod(b,pale,spiral(i),spiral(i+1),.027,6)
  }
  sphere(b,gold,f,0,1.217,.12,.128,9,.163)
  for(const s of sides){
    for(let j=0;j<6;j++){
      sphere(b,gold,f,s*(.092+.021*j),1.199+.036*j,.122,.042,6,.086)
      sphere(b,pale,f,s*.108,1.323-j*.032,.166,.024,6)
    }
    sphere(b,edge,f,.046*s,1.24,.232,.021,7,.009)
  }
  sphere(b,edge,f,0,1.206,.241,.016,8,.042)
}

function pedestal(body:Work,f:Frame){
  const b=body.stone
  const curve=[
    [-.164,1.142,.631],[.126,1.147,.636],[.189,1.118,.612],[.317,1.079,.579],
    [.417,1.014,.546],[.549,.973,.532],[.764,.933,.494],[1.022,.967,.527],
    [1.207,1.049,.547],[1.331,1.056,.591],[1.381,1.12,.605],[1.439,1.171,.631]
  ]
  for(let i=1;i<curve.length;i++){
    const [y,w,d]=curve[i-1],[a,r,t]=curve[i]
    for(const s of sides){
      const p=f.pos
      b.quad(pale,p(-w,y,s*d),p(-r,a,s*t),p(r,a,s*t),p(w,y,s*d),1.15,a-y)
      b.quad(pale,p(s*w,y,-d),p(s*r,a,-t),p(s*r,a,t),p(s*w,y,d),.626,a-y)
    }
  }
  for(const [h,w,d,y,c]of [[1.449,2.284,1.209,.057,pale],[1.504,2.397,1.304,.083,edge],
    [1.604,2.051,1.026,.144,0x89775f],[1.685,2.01,.989,.034,0x68604d]]){
    b.box(c,f,0,h,0,w,y,d)
  }
}

export function bronzeLions(body:Work,detail:Work){
  for(const s of sides){
    const n=centreLine+s*2.984
    const f=front(lionLine,n,90*s)
    pedestal(body,f)
    for(const face of sides)swags(detail,front(lionLine+.508*face,n,90*face))
    const statue=casting.getObjectByName(s>0?'loud':'silent')
    if(!statue)throw Error('Missing lion')
    const group=new T.Group()
    group.position.set(f.x,1.704,f.z)
    group.rotation.y=-Math.atan2(f.dz,f.dx)
    group.scale.setScalar(1.269)
    const source=statue.clone(true)
    source.traverse(m=>{
      if(m instanceof T.Mesh){
        m.material=alloy
        m.castShadow=m.receiveShadow=true
      }
    })
    group.add(source)
    body.group.add(group)
  }
}
