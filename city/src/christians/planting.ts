import {CanvasTexture,Color,DoubleSide,InstancedMesh,Matrix4,MeshStandardMaterial,Vector3} from 'three'
import {Batch,inside,random} from '../geometry'
import {type Chapel} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {grassHeads} from '../rosenborg/grass'
import {texture} from '../surfaces'
import grass from '../../assets/holmen/grass.webp'
import tufts from '../../assets/holmen/grass-n.webp'
import sand from '../../assets/holmen/path.webp'
import pebbles from '../../assets/holmen/path-n.webp'
import soil from '../../assets/stone/soil.webp'
import {axis,local,pt,route,tau} from './site'
import {clear,graves,limes,precinct,tracks,walls} from './yardPlan'

function wear(){
  const p=document.createElement('canvas'),s=8
  p.width=104*s
  p.height=72*s
  const g=p.getContext('2d')!
  g.scale(s,s)
  g.translate(30,22)
  g.lineCap='round'
  g.lineJoin='round'
  g.globalCompositeOperation='lighter'
  for(const [w,a,...ps] of tracks){
    g.beginPath()
    g.moveTo(...a)
    for(const v of ps)g.lineTo(...v)
    g.strokeStyle='#200400'
    for(let i=0;i<8;i++){
      g.lineWidth=2*w+.73-i*.163
      g.stroke()
    }
  }
  g.fillStyle='#a25110'
  g.fillRect(45.276,28.951,12.882,12.179)
  for(const line of walls){
    g.beginPath()
    g.moveTo(...line[0])
    for(const v of line.slice(1))g.lineTo(...v)
    g.strokeStyle='#000453'
    g.lineWidth=.379
    g.stroke()
  }
  for(const [x,n] of limes){
    const c=g.createRadialGradient(x,n,.129,x,n,3.951)
    c.addColorStop(0,'#00cbfd')
    c.addColorStop(.21,'#00a768')
    c.addColorStop(1,'#000000')
    g.fillStyle=c
    g.fillRect(x-4,n-4,8,8)
  }
  g.fillStyle='#0c191a'
  for(const {x,n,w,d} of graves)for(let i=0;i<7;i++){
    const r=i*.131
    g.fillRect(x-(w+r)*.5,n-(d+r)*.5,w+r,d+r)
  }
  const m=new CanvasTexture(p)
  m.flipY=false
  return m
}
function turf(){
  const field=wear()
  const m=new MeshStandardMaterial({
    side:DoubleSide,map:texture(grass,true),normalMap:texture(tufts),roughness:.913,
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      wear:{value:field},soil:{value:texture(soil)},sand:{value:texture(sand,true)},grit:{value:texture(pebbles)},
    })
    shader.fragmentShader='uniform sampler2D wear,soil,sand,grit;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        mat2 angle=mat2(.867,.498,-.498,.867);
        vec2 size=vec2(104.,72.),uv=st+vec2(30.,22.);
        vec4 fineMud=texture2D(soil,st*.477),low=texture2D(soil,st*.081);
        vec2 grassUV=angle*st*.321,pathUV=angle*angle*st*.36;
        vec3 leaf=texture2D(map,grassUV).rgb;
        vec3 shingle=texture2D(sand,pathUV).rgb;
        vec2 warp=vec2(fineMud.a-.48,low.a-.491)*2.12+shingle.rg*.223;
        vec3 t=texture2D(wear,(uv+warp)/size).rgb;
        t.b=texture2D(wear,uv/size).b;
        float dry=clamp(.19+2.615*(low.a-.471)+1.533*(fineMud.a-.494)+.423*t.g,.14,.81);
        float lane=smoothstep(.16,.771,t.r+.311*t.g+.608*(low.a+fineMud.a-.976));
        vec3 grass=leaf*mix(vec3(.808,.932,.724),vec3(1.412,1.119,.907),dry)+.054*shingle;
        vec3 gravel=shingle*mix(vec3(.622,.495,.376),vec3(1.117,1.06,.921),max(lane,dry));
        float bare=clamp(lane+.582*t.g+.084*dry,0.,1.);
        diffuseColor.rgb=mix(grass,gravel,bare)*(.373+.433*fineMud.z+.381*low.g)*(1.-.708*t.b);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 a=texture2D(normalMap,grassUV).xy-.5;
        vec2 b=texture2D(grit,pathUV).xy-.5;
        vec2 n=mix(a*1.382,b*1.754,bare);
        normal=normalize(tbn*vec3(n,1.));
      `)
  }
  return m
}
export function planting(w:Chapel){
  const land=new Batch()
  land.surface(0xffffff,route(...precinct),()=>.032,local)
  const m=land.mesh(w.body.group,turf(),false)
  if(m)m.name='Frederiks · urtegaard'
  const {plant,row,finish}=shrubs(w.trim,axis,1840)
  const rnd=random(1879),seeds=grassHeads(),matrix=new Matrix4(),scale=new Vector3(),tint=new Color()
  const stems=new InstancedMesh(seeds.geo,seeds.material,1126)
  let count=0
  function tuft(x:number,n:number){
    if(count>=1126||!inside([x,n],precinct)||!clear([x,n],.181))return
    const [u,v]=pt(x,n)
    matrix.makeRotationY(tau*rnd()).scale(scale.set(.611+rnd()*.894,.653+rnd()*1.279,.599+rnd()*.693))
    matrix.setPosition(u,.032,v)
    stems.setMatrixAt(count,matrix)
    stems.setColorAt(count++,tint.setHex(rnd()<.423?0xbbb468:0x9cad65).multiplyScalar(.533+rnd()*.871))
  }
  for(const [x,n] of limes){
    for(let j=0;j<21;j++)tuft(x+rnd()*5.13-2.565,n+rnd()*5.13-2.565)
    if(rnd()<.738)plant(x-.611,n-.213,.288+.427*rnd(),.736+.786*rnd())
  }
  for(const {x,n,w,d} of graves){
    for(let j=0;j<6;j++){
      const a=rnd()*tau
      tuft(x+Math.cos(a)*(.644*w+.14),n+Math.sin(a)*(.51*d+.186))
    }
    if(rnd()<.51)plant(x-.372,n+.221,.161+rnd()*.358,.27+rnd()*.622)
  }
  for(const [x,n,u,v,y] of [
    [-21.445,34.822,-21.989,16.449,1.27],[-14.661,34.637,-21.827,34.098,.718],
    [24.546,35.218,28.988,23.89,1.113],[26.447,36.963,30.212,25.301,.739],
    [20.321,12.763,18.643,12.547,.621],[22.182,11.233,19.617,9.247,.594],
    [33.237,16.298,68.135,16.423,1.137],[34.283,-17.214,58.175,-17.657,1.471],
    [67.491,6.113,67.43,16.954,.992],[66.859,-16.385,67.082,-.21,1.273],
    [-21.987,7.672,-22.271,-13.636,.86],[-16.617,-17.692,-7.664,-17.963,1.044],
    [8.822,-17.66,16.731,-17.618,1.243],[30.394,-14.659,30.713,-4.41,1.014],
    [31.197,-17.031,32.287,-6.61,.554],[35.709,44.817,44.061,44.372,1.195],
    [42.671,25.18,45.621,25.493,.921],[36.824,25.028,31.979,27.744,.652],
    [17.849,41.914,22.129,44.924,.644],[-12.467,32.717,-19.338,30.673,.517],
  ])row(x,n,u,v,y,.726+y*.773)
  finish()
  stems.name='Frederiks · græstuer'
  stems.count=count
  stems.receiveShadow=true
  w.trim.group.add(stems)
}
