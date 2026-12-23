import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type P} from '../geometry'
import {type Chapel,ivory} from '../latin/craft'
import {capital} from '../frelsers/ornament'
import {leaf} from '../frelsers/gilding'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {texture} from '../surfaces'
import {mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import veined from '../../assets/details/marble_rock_02.webp'
import granite from '../../assets/details/marble_rock_01.webp'
import {at,axis,dais,floor,font,pt,side,tau} from './site'

export const high=floor+dais.height
export const stone=0xb4a38c,white=0xe3d6c3,shadow=0x938271,grey=0x9d9587,ivoryGold=0xffce73
const accent=0xc99a58,brass=0xb88034,slate=0x46534c
// Gjellebæk stone has a warmer ochre vein in the grey ground. The
// pulpit and canopy are pine painted to imitate the stone below them.
function polished(){
  const m=new MeshStandardMaterial({
    side:DoubleSide,vertexColors:true,map:texture(veined,true),roughness:.336,
  })
  m.onBeforeCompile=shader=>{
    shader.uniforms.inclusions={value:texture(granite,true)}
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 p=position-vec3(554.,6.,560.);
      vMapUv=vec2(dot(p.xz,vec2(.78193,.62334)),p.y+.438*dot(p.xz,vec2(.62334,-.78193)));
    `)
    shader.fragmentShader='uniform sampler2D inclusions;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 uv0=vMapUv;
        vec3 granules=texture2D(inclusions,uv0*.43).rgb;
        vec3 veins=texture2D(map,uv0*.374+granules.rg*.021).rgb;
        float crack=1.-smoothstep(.043,.235,veins.r);
        float copper=smoothstep(.317,.394,granules.r)*smoothstep(.49,.54,veins.r);
        diffuseColor.rgb*=mix(vec3(.682,.731,.747),vec3(1.18,1.116,1.068),veins.g+.63*granules.r);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.513,.389,.286),crack);
        diffuseColor.rgb+=vec3(.083,.041,.013)*copper;
      `)
  }
  return m
}
function stand(b:Batch,w:Chapel){
  const front=-7.739
  b.box(stone,axis,0,high+.527,-8.544,4.157,1.117,2.067)
  b.box(shadow,axis,0,high+.081,-8.457,4.201,.171,2.143)
  b.box(grey,axis,0,high+.219,-8.476,4.167,.106,2.076)
  raised(b,stone,axis,0,high+.689,-7.496,1.749,.704,.058,.033)
  b.box(white,axis,0,high+1.116,-8.514,4.154,.1,2.221)
  const slab:P[]=[[1.011,.036],[1.038,.162],[1.072,.22],[1.135,.24],[1.156,.289],[1.194,.289],[1.204,-.787]]
  for(const s of sides){
    b.box(stone,axis,s*2.519,high+.514,-8.979,1.041,1.116,.977)
    b.box(shadow,axis,s*2.52,high+.077,-8.944,1.107,.194,1.073)
    b.box(grey,axis,s*2.522,high+1.041,-8.999,1.147,.209,1.229)
    for(const [x,n] of [[s*1.691,front],[s*2.717,-8.726]]){
      const f=side(x,n,1,0),p=pt(x,n)
      b.box(stone,f,0,high+.653,.017,.716,1.044,.757)
      raised(b,grey,f,0,high+.642,.392,.491,.704,.033,.019)
      b.box(shadow,f,0,high+.091,.016,.831,.186,.861)
      b.box(stone,f,0,high+1.156,.027,.788,.076,.879)
      course(b,white,f,-.402,.402,high,slab.map(([y,z])=>[y,z+.172]))
      const h=high+5.798
      turnings(b,grey,f,0,0,[[high+1.188,.286],[high+1.228,.293],[high+1.265,.331],[high+1.314,.332],
        [high+1.339,.3],[high+1.361,.237],[high+1.381,.231],[high+1.405,.274],[high+1.43,.272],[high+1.454,.238]],26)
      b.post(stone,p,high+1.434,h-.364,.241,.205,27)
      capital(w.trim.stone,ivory,f,0,h,0,.231)
      b.box(grey,f,0,h+.062,0,.794,.133,.716)
      b.box(shadow,f,0,h+.141,0,.886,.074,.797)
      b.box(grey,f,0,h+.213,.015,.871,.103,.773)
      b.box(stone,f,0,h+.439,.025,.785,.369,.708)
      b.box(grey,f,0,h+.631,.044,.853,.114,.86)
    }
  }
  course(b,stone,axis,-1.323,1.323,high,slab.map(([h,n])=>[h,n+front]))
}
function wall(b:Batch){
  for(const s of sides){
    // A shadowed doorway above the suspended pulpit.
    b.box(stone,axis,s*.99,high+3.46,-8.99,.951,4.677,1.29)
    b.box(grey,axis,s*1.719,high+3.462,-9.084,.553,4.729,.983)
    b.box(grey,axis,s*.576,high+4.032,-8.293,.106,2.202,.185)
    b.box(shadow,axis,s*2.509,high+3.485,-9.51,.413,4.751,.336)
    b.box(stone,axis,s*1.168,high+3.367,-8.303,.042,3.664,.092)
  }
  b.box(stone,axis,0,high+2.036,-8.994,1.11,1.808,1.283)
  b.box(stone,axis,0,high+5.41,-8.994,1.114,.826,1.282)
  b.box(grey,axis,0,high+5.029,-8.281,1.278,.113,.171)
  b.box(shadow,axis,0,high+1.544,-8.29,2.322,.039,.096)
  b.box(0x302a22,axis,0,high+4.013,-9.588,1.441,2.357,.146)
}
function cornice(b:Batch,w:Chapel){
  const top=high+6.716
  const proj:P[]=[[-.874,.08],[-.847,.272],[-.768,.293],[-.731,.209],[-.692,.263],[-.671,.221],
    [-.321,.231],[-.238,.326],[-.219,.387],[-.131,.437],[-.093,.564],[-.033,.601],[.032,.663],[.046,-1.138]]
  for(const [l,r,n] of [[-2.084,2.084,-7.742],[-3.233,-2.066,-8.688],[2.066,3.233,-8.688]]){
    const g=side(0,n,1,0)
    course(b,stone,g,l,r,top,proj)
    b.box(shadow,g,(l+r)*.5,top-.397,-.291,r-l,.736,.994)
    b.box(grey,g,(l+r)*.5,top+.531,-.393,r-l-.168,1.076,1.716)
    b.box(white,g,(l+r)*.5,top+.978,-.369,r-l-.14,.131,1.876)
    b.box(stone,g,(l+r)*.5,top+.309,-.398,r-l-.162,.107,1.831)
    const count=Math.floor((r-l)/.098)
    for(let i=0;i<count;i++)w.trim.stone.box(white,g,l+(i+.5)*(r-l)/count,top-.202,.418,.051,.097,.116)
    if(l*r>0)raised(b,stone,g,(l+r)*.5,top+.614,.484,.559,.434,.071,.036)
  }
  const f=side(0,-7.203,1,0),arc=pointed(f,0,top-.018,2.178,.994)
  mould(b,shadow,arc,[[0,-.139],[0,.053],[.068,.111],[.099,.123],[.147,.127],[.156,.199],[.227,.201],[.253,-.373]],24)
  for(let i=0;i<36;i++)rod(w.trim.stone,white,arc(i/18-1,.034,.105),arc(i/18-1,.148,.108),.026,4)
  b.box(0x8f8475,axis,0,high+8.071,-8.984,5.47,1.298,1.314)
  b.box(0xafa38f,axis,0,high+8.769,-8.972,5.951,.191,1.646)
  b.box(0xa89b8a,axis,0,high+8.929,-8.972,6.113,.113,1.776)
}
function pulpit(b:Batch,w:Chapel){
  const y=high+2.846,n=-7.958
  const base:P[]=[[-1.126,0],[-1.108,.066],[-1.037,.091],[-.965,.083],[-.867,.213],[-.782,.181],
    [-.747,.21],[-.682,.177],[-.576,.261],[-.433,.348],[-.318,.473],[-.201,.683],[-.136,.773],
    [-.093,.832],[-.051,.845],[.053,.837],[.091,.768],[.162,.768],[.162,0]]
  turnings(b,stone,axis,0,n,base.map(([h,r])=>[h+y,r]),12,tau/24)
  const rim:P[]=[[.113,.751],[.19,.727],[.53,.653],[1.003,.653],[1.079,.701],[1.124,.752],
    [1.207,.752],[1.213,.633],[.094,.613]]
  turnings(b,grey,axis,0,n,rim.map(([h,r])=>[h+y,r]),10,tau/20)
  turnings(w.trim.wood,slate,axis,0,n,[[y+1.174,.788],[y+1.226,.802],[y+1.276,.761],[y+1.282,.646]],10,tau/20)
  for(let i=0;i<6;i++){
    const a=i/6*tau-tau/12
    const f=side(0,n,Math.cos(a),-Math.sin(a))
    const path:P[]=[[.231,-.747],[.369,-.525],[.491,-.383],[.716,-.247],[.793,-.257],
      [.849,-.176],[.798,-.144],[.735,-.182]]
    for(let j=1;j<path.length;j++){
      const p=([z,h]:P)=>f.pos(0,y+h,z)
      rod(w.trim.stone,white,p(path[j-1]),p(path[j]),.041)
    }
  }
  for(let i=-2;i<=2;i++){
    const a=i/10*tau
    const f=side(0,n,Math.cos(a),-Math.sin(a))
    tongue(w.trim.stone,stone,f,0,y,.708,[[-.209,.162],[-.192,.357],[-.147,.729],[-.173,1.011],[-.216,1.146]],.047)
    tongue(w.fine.stone,white,f,0,y,.717,[[.207,.153],[.169,.331],[.143,.754],[.172,1.008],[.211,1.144]],.033)
    raised(b,stone,f,0,y+.677,.613,.307,.727,.048,.021)
  }
  const canopy=high+5.186
  const roof:P[]=[[0,0],[0,.989],[.037,1.031],[.086,1.059],[.135,1.026],[.166,1.117],
    [.219,1.126],[.269,1.009],[.291,.947],[.431,.717],[.581,.326],[.623,.073],[.677,0]]
  turnings(b,grey,axis,0,n,roof.map(([h,r])=>[h+canopy,r]),8,tau/16)
  for(let i=0;i<8;i++){
    const f=side(0,n,Math.cos(i*tau/8),-Math.sin(i*tau/8))
    for(let j=0;j<8;j++)w.fine.stone.box(white,f,(j-3.5)*.101,canopy+.117,.994,.048,.071,.096)
    tongue(w.trim.stone,white,f,.03,canopy,.928,[[-.457,.271],[-.512,.41],[-.427,.463],
      [-.276,.386],[-.095,.59],[0,.624],[.076,.577]],.042)
  }
}

function rays(w:Chapel,b:Batch){
  const y=high+7.299,n=-6.813
  const p=(a:number,r:number,z:number)=>at(Math.sin(a)*r,y+Math.cos(a)*r,n+z)
  for(let j=0;j<56;j++){
    const a=j*tau/56,r=(j%4===0?1.309:j%2===0?.997:.873)+.081*Math.cos(23*a)
    const l=p(a-.067,.437,.035),q=p(a+.051,.436,.034),o=p(a,.533,.132),tip=p(a,r,.088)
    b.tri(ivoryGold,l,tip,o)
    b.tri(accent,q,tip,o)
    b.tri(brass,l,o,q)
  }
  for(let j=0;j<15;j++){
    const a=j*tau/15,x=Math.cos(a)*.441,h=Math.sin(a)*.427
    sphere(w.trim.stone,j%2?white:grey,axis,x,y+h,n+.118,.157+.034*(j%3),8)
    if(j%2===1){
      const spiral:P[]=Array.from({length:14},(_,k)=>{
        const v=k/13,q=.151*(1-.82*v)
        return [q*Math.sin(v*tau*1.641),q*Math.cos(v*tau*1.641)]
      })
      tongue(w.fine.stone,ivory,axis,x,y+h,n+.318,spiral,.025)
    }
  }
  const tri:P[]=[[-.322,-.166],[0,.38],[.322,-.166],[-.322,-.166]]
  const vertex=(i:number)=>at(tri[i][0],y+tri[i][1],n+.21)
  b.tri(0xe4a94c,vertex(0),vertex(1),vertex(2))
  tongue(b,ivoryGold,axis,0,y,n+.236,tri,.024)
  // The divine name, as carved at the centre of the altar glory.
  for(const x of [-.084,.079]){
    tongue(w.fine.wood,0x523111,axis,x,y,n+.251,[[-.033,.032],[-.037,.061],[.033,.055],[.039,-.046]],.009)
    tongue(w.fine.wood,0x523111,axis,x,y,n+.251,[[-.027,.007],[-.034,-.047]],.009)
  }
  for(const x of [-.157,.002])tongue(w.fine.wood,0x523111,axis,x,y,n+.249,[[-.016,.053],[.012,.041],[.014,x===.002?-.047:.014]],.009)
}
function baptism(w:Chapel,b:Batch){
  const [x,n]=font
  const line:P[]=[[.061,.278],[.146,.278],[.196,.244],[.277,.148],[.436,.132],[.506,.165],[.596,.252],
    [.649,.278],[.687,.327],[.742,.366],[.839,.373],[.887,.352],[.927,.401],[.959,.393],[.961,.318],[.854,.282],[.829,0]]
  b.box(white,axis,x,high+.051,n,.553,.105,.554)
  turnings(b,stone,axis,x,n,line.map(([k,a])=>[k+high,a]),28)
  turnings(w.trim.iron,0xd4d3c9,axis,x,n,[[high+.901,0],[high+.918,.215],[high+.947,.291],[high+.968,.329],[high+.949,.348]],28)
  for(let i=0;i<8;i++){
    const a=i*tau/8,g=side(x,n,Math.cos(a),-Math.sin(a))
    outline(w.fine.stone,white,g,0,high+.784,.371,.097,.039,.008,12)
    if(i%2!==0)continue
    for(const s of sides){
      const points:P[]=[[.268,.252],[.294,.211],[.23,.174],[.214,.22],[.223,.342],[.286,.479],[.339,.517],
        [.366,.476],[.327,.451],[.312,.483]]
      const p=([z,y]:P)=>g.pos(s*.026,high+y,z)
      for(let j=1;j<points.length;j++)rod(w.fine.stone,stone,p(points[j-1]),p(points[j]),.024)
    }
  }
}
export function altar(w:Chapel){
  const b=new Batch(),radiance=new Batch()
  wall(b)
  stand(b,w)
  pulpit(b,w)
  cornice(b,w)
  rays(w,radiance)
  baptism(w,b)
  const m=b.mesh(w.body.group,polished())
  if(m)m.name='Frederiks · Gjellebæk'
  const sun=radiance.mesh(w.body.group,leaf())
  if(sun)sun.name='Frederiks · stråleglans'
}
