import {CanvasTexture,Color,DoubleSide,InstancedMesh,Matrix4,MeshStandardMaterial,Vector3} from 'three'
import {Batch,inside,random} from '../geometry'
import type {Work} from '../mason'
import {texture} from '../surfaces'
import {grassHeads} from '../rosenborg/grass'
import {shrubs} from '../latin/planting'
import grass from '../../assets/holmen/grass.webp'
import tufts from '../../assets/holmen/grass-n.webp'
import shingle from '../../assets/holmen/path.webp'
import grains from '../../assets/holmen/path-n.webp'
import soil from '../../assets/stone/soil.webp'
import {axis,limes,local,path,pt,tau,yard} from './site'
import {fronts} from './perimeter'
import {pathDistance,stones,walks} from './burials'

// Lay gravel on the principal ways, bare earth under trees and damp
// ground in the shadow of each stone. The blade clusters use the same
// traces as the gravel, leaving visible tracks through the long grass.
function traces(){
  const canvas=document.createElement('canvas'),s=9
  canvas.width=120*s
  canvas.height=64*s
  const p=canvas.getContext('2d')!
  p.scale(s,s)
  p.translate(37,34)
  p.lineCap=p.lineJoin='round'
  p.globalCompositeOperation='lighter'
  for(const [w,a,...points] of walks){
    p.beginPath()
    p.moveTo(...a)
    for(const q of points)p.lineTo(...q)
    p.strokeStyle='#220300'
    for(let i=0;i<8;i++){
      p.lineWidth=2*w+.8-.215*i
      p.stroke()
    }
  }
  for(const [x,n] of limes.map(local)){
    const c=p.createRadialGradient(x,n,.174,x,n,3.8)
    c.addColorStop(0,'#00cbf9')
    c.addColorStop(.24,'#009b51')
    c.addColorStop(1,'#000000')
    p.fillStyle=c
    p.fillRect(x-4,n-4,8,8)
  }
  for(const {x,n,width:w,length:d} of stones){
    p.fillStyle='#00071a'
    for(let i=0;i<8;i++){
      const r=.084*i
      p.fillRect(x-.5*(d+r),n-.5*(w+r),d+r,w+r)
    }
  }
  for(const {g,radius} of fronts){
    p.beginPath()
    p.moveTo(...local(g.point(-radius,0)))
    p.lineTo(...local(g.point(radius,0)))
    p.strokeStyle='#290619'
    for(let i=0;i<6;i++){
      p.lineWidth=1.173+i*.416
      p.stroke()
    }
  }
  const map=new CanvasTexture(canvas)
  map.flipY=false
  return map
}
function turf(){
  const field=traces()
  const m=new MeshStandardMaterial({
    side:DoubleSide,map:texture(grass,true),normalMap:texture(tufts),roughness:.914,
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      tread:{value:field},soil:{value:texture(soil)},shingle:{value:texture(shingle,true)},pebbles:{value:texture(grains)}
    })
    shader.fragmentShader='uniform sampler2D tread,soil,shingle,pebbles;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 angle=mat2(.8253,.5646,-.5646,.8253);
        vec2 st=p*.474;
        vec2 q=angle*p*.559;
        vec4 field=texture2D(soil,p*.38);
        vec4 shade=texture2D(soil,angle*p*.067);
        vec3 meadow=texture2D(map,st).rgb;
        vec3 gravel=texture2D(shingle,q).rgb;
        vec2 uv=p+vec2(37.,34.);
        vec2 noise=vec2(field.a-.489,shade.a-.477)*2.663+vec2(gravel.r,gravel.g)*.413;
        vec3 wear=texture2D(tread,(uv+noise)/vec2(120.,64.)).rgb;
        float contact=texture2D(tread,uv/vec2(120.,64.)).b;
        float road=smoothstep(.096,.899,wear.r+.387*wear.g+1.013*(shade.a-.516)+.478*(field.a-.513));
        float dry=clamp(2.4*(shade.a-.45)+2.6*(field.a-.554)+.38*wear.g,.03,.77);
        float grass=clamp(1.14-.672*wear.g-.4*dry,.142,.977)*(1.-road);
        gravel*=mix(vec3(.615,.513,.404),vec3(1.128,1.067,.918),max(road,dry));
        meadow=meadow*vec3(1.373,1.118,.941)+.079*gravel;
        meadow*=mix(vec3(.74,.863,.614),vec3(1.482,1.13,.91),dry);
        diffuseColor.rgb*=mix(gravel,meadow,grass)*(.313+.519*field.z+.486*shade.a)*(1.-contact*.764);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 track=(texture2D(pebbles,q).xy-.5)*angle;
        vec2 tufts=texture2D(normalMap,st).xy-.5;
        normal=normalize(tbn*vec3(mix(track*1.829,tufts*1.145,grass),1.));
      `)
  }
  return m
}

export function planting(b:Work,trim:Work){
  const patch=new Batch()
  patch.surface(0xffffff,path(...yard),()=>.046,local)
  const m=patch.mesh(b.group,turf(),false)
  if(m)m.name='Vor Frelsers · urtegaard'
  const {plant,row,finish}=shrubs(trim,axis,1806)
  const r=random(1853)
  const cut=grassHeads()
  const seed=new Matrix4(),tint=new Color(),v=new Vector3()
  const blades=new InstancedMesh(cut.geo,cut.material,984)
  let count=0
  function tuft(x:number,n:number){
    if(count>=984||!inside([x,n],yard)||pathDistance(x,n)<.227)return
    const [u,q]=pt(x,n)
    seed.makeRotationY(tau*r()).scale(v.set(.654+r()*.7,.688+r()*1.27,.662+r()*.65))
    seed.setPosition(u,.044,q)
    blades.setMatrixAt(count,seed)
    blades.setColorAt(count++,tint.setHex(r()<.7?0xcbd799:0xc2b572).multiplyScalar(.608+.66*r()))
  }
  for(const p of limes){
    const [x,n]=local(p)
    for(let i=0;i<17;i++)tuft(x+5.33*r()-2.673,n+5.34*r()-2.67)
    if(r()<.625)plant(x-.51,n+.17,.354+r()*.647,.81+r()*.746)
  }
  for(const {x,n,width,length,shape} of stones){
    for(let j=0;j<5;j++){
      const a=r()*tau
      tuft(x+Math.cos(a)*(length*.5+.227),n+Math.sin(a)*(width*.5+.299))
    }
    if(shape==='ledger')plant(x-.5*length-.321,n-width*.67,.192+r()*.26,.521+r()*.534)
    else if(shape!=='flat'||r()<.71)plant(x-.42*length,n-width*.47,.296+.614*r(),.613+.716*r())
  }
  blades.name='Vor Frelsers · græstuer'
  blades.count=count
  blades.receiveShadow=true
  trim.group.add(blades)
  for(const [x,n,u,h,high] of [
    [-34.6,8.48,-34.219,20.87,.719],[-34.542,-22.981,-34.569,-6.499,.683],
    [-25.711,-8.756,-25.587,-4.631,.659],[-23.184,9.744,-18.48,9.544,.667],
    [-12.282,-31.928,-26.317,-31.304,.752],[19.914,-31.124,38.436,-31.577,.842],
    [26.542,4.039,29.514,4.138,.513],[26.361,-3.681,24.917,-3.917,.797],
    [31.571,26.166,71.223,26.544,1.33],[78.278,-25.63,78.681,11.67,.951],
    [41.38,-26.491,67.617,-29.07,.865],[48.741,-16.613,49.29,-10.137,.922],
    [34.89,5.103,34.49,11.023,.644],[65.764,10.384,64.821,15.218,.759],
  ])row(x,n,u,h,high,1.09+high*.638)
  finish()
}
