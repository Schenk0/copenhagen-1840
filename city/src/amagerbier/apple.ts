import {ClampToEdgeWrapping,DoubleSide,Group,MeshBasicMaterial,MeshLambertMaterial,
  MeshStandardMaterial,Vector2,Vector3} from 'three'
import bark from '../../assets/trees/lime.webp'
import ridges from '../../assets/trees/lime-n.webp'
import leaf from '../../assets/trees/leaf.webp'
import sprig from '../../assets/trees/spray.webp'
import {Batch,random,type P,type V} from '../geometry'
import {waterTime} from '../materials'
import {rod} from '../moulding'
import {texture} from '../surfaces'
import {prop} from '../world'
import {fork} from './catch'
import {level,orchard,trunk} from './site'

type Joint=[x:number,h:number,z:number,r:number]
const {sin,cos,PI}=Math
const tau=2*PI
const wood=new MeshStandardMaterial({
  vertexColors:true,side:DoubleSide,map:texture(bark,true),normalMap:texture(ridges),
  normalScale:new Vector2(1.12,1.12),roughness:.868
})

function green(individual:boolean){
  const map=texture(individual?leaf:sprig,true)
  map.wrapS=map.wrapT=ClampToEdgeWrapping
  map.flipY=false
  const leaves=new MeshLambertMaterial({side:DoubleSide,vertexColors:true,map,alphaTest:individual?.427:.369})
  leaves.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float air=sin(1.911*seconds+dot(position,vec3(.62,.27,.87)));
      float rustle=sin(dot(position,vec3(6.7,3.8,5.6))+5.841*seconds);
      float bend=1.-fract(uv.y*2.);
      transformed+=bend*vec3(.041*air,.012*air+.016*rustle,.027*air);
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      diffuseColor.rgb/=max(.468,diffuseColor.a);
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.121,.168,.097);
    `)
  }
  const shade=new MeshBasicMaterial({side:DoubleSide,map,alphaTest:leaves.alphaTest})
  shade.allowOverride=false
  leaves.userData.silhouette=shade
  return leaves
}

const crown=green(false),tips=green(true)

function treePart(root:Group,seed:number){
  const b=new Batch(),cards=new Batch(),close=new Batch()
  const r=random(seed)
  // Carry one transverse axis along the changing direction of a limb.
  // This keeps the bark grain continuous up the twisted bole.
  function limb(nodes:Joint[],count=8){
    const points=nodes.map(([x,h,z])=>new Vector3(x,h,z))
    let axis=new Vector3(.06,.035,1),v=0
    const rings=points.map((a,j)=>{
      const before=points[j-1]??a,after=points[j+1]??a
      const tangent=after.clone().sub(before).normalize()
      const across=tangent.clone().cross(axis).normalize()
      axis=across.clone().cross(tangent).normalize()
      v+=a.distanceTo(before)*.743
      return {v,row:Array.from({length:count},(_,i):V=>{
        const angle=i*tau/count+.11*sin(1.71*j)
        const rad=nodes[j][3]*(1+.117*cos(3*i)+.097*sin(1.798*i+.452*j))
        return a.clone().addScaledVector(axis,rad*cos(angle)).addScaledVector(across,rad*sin(angle)).toArray()
      })}
    })
    for(let j=1;j<rings.length;j++){
      const lo=rings[j-1],hi=rings[j]
      for(let i=0;i<count;i++){
        const k=(i+1)%count,c=[0x887d73,0x939187,0x9b9792,0xa3a28c][i%4]
        const u=.672*i/count,t=.672*(i+1)/count
        b.tri(c,lo.row[i],lo.row[k],hi.row[i],[u,lo.v],[t,lo.v],[u,hi.v])
        b.tri(c,hi.row[i],lo.row[k],hi.row[k],[u,hi.v],[t,lo.v],[t,hi.v])
      }
    }
  }

  // The upper sprays use four transparent bakes from the shared grove.
  // Around the swarm each petiole carries an individual scanned leaf.
  function blade(b:Batch,p:V,yaw:number,tilt:number,size:number,one:boolean){
    const angle=r()*2.49-1.242
    const dir=new Vector3(cos(yaw)*cos(tilt),sin(tilt),sin(yaw)*cos(tilt))
    const side=new Vector3(-sin(yaw),0,cos(yaw)).applyAxisAngle(dir,angle)
    const normal=side.clone().cross(dir)
    const span=one?.309:.471
    const at=(u:number,v:number):V=>new Vector3(...p)
      .addScaledVector(side,size*span*u).addScaledVector(dir,size*v)
      .addScaledVector(normal,size*(.067*Math.abs(u)-.103*v*v)).toArray()
    const cols=one?3:2,col=Math.floor(r()*cols),row=r()>.5?1:0
    const uv=(u:number,v:number):P=>[(col+.5+.486*u)/cols,(row+.982-.964*v)/2]
    const colour=[0xa0c49c,0xa9d0ad,0xd3db9a,0xe8ecae,0xc0e391][Math.floor(r()*5)]
    for(const l of [-1,0]){
      const a=at(l,0),d=at(l+1,0),e=at(l+1,1),g=at(l,1)
      b.tri(colour,a,d,e,uv(l,0),uv(l+1,0),uv(l+1,1))
      b.tri(colour,a,e,g,uv(l,0),uv(l+1,1),uv(l,1))
    }
  }

  function twigs(x:number,h:number,z:number,w:number,count:number,small=false){
    for(let j=0;j<count;j++){
      const a=j*2.39996+r()*.292
      const span=w*(.283+r()*.655),rise=w*(r()-.139)
      const end:V=[x+span*cos(a),h+rise,z+span*sin(a)]
      const mid:V=[x+.412*span*cos(a+.137),h+rise*.631+.047,z+.445*span*sin(a+.137)]
      limb([[x,h,z,.027*w],[...mid,.015*w],[...end,.007*w]],5)
      const amount=small?8:6
      for(let k=0;k<amount;k++){
        const t=k/(amount-1)
        const p:V=[mid[0]+(end[0]-mid[0])*t,mid[1]+(end[1]-mid[1])*t,mid[2]+(end[2]-mid[2])*t]
        const yaw=a+(k%2?1:-1)*(.188+.996*r())
        const tilt=r()*1.402-.474
        if(small){
          blade(close,p,yaw,tilt,.112+.065*r(),true)
          rod(b,0x927547,p,[p[0]+.026*cos(yaw),p[1]+.026*sin(tilt),p[2]+.026*sin(yaw)],.0014,3)
        }else blade(cards,p,yaw,tilt,.57+.365*r(),false)
      }
    }
  }
  function finish(){
    b.mesh(root,wood)
    cards.mesh(root,crown)
    close.mesh(root,tips)
  }
  return {limb,twigs,finish}
}

export function apple(parent:Group){
  const tree=new Group()
  tree.name='Æbletræet'
  tree.position.set(orchard.x,level,orchard.z)
  parent.add(tree)
  const {limb,twigs,finish}=treePart(tree,3603)
  const base:Joint=[-2.629,-.072,-.196,.354]
  limb([base,[-2.645,.218,-.162,.282],[-2.784,.817,-.208,.217],[-2.739,1.156,-.246,.239],
    [-2.594,1.587,-.368,.196],[-2.536,2.053,-.472,.167],[-2.358,2.379,-.528,.142],
    [-2.296,2.714,-.406,.113],[-2.061,2.918,-.299,.105],[-1.714,3.202,-.113,.079],[...fork,.067]],15)
  for(let i=0;i<8;i++){
    const a=2.39*i
    limb([[-2.688,.449,-.17,.146],[-2.629+.25*cos(a),.096,-.196+.251*sin(a),.122],
      [-2.63+.451*cos(a),.018,-.179+.453*sin(a),.081],[-2.641+.71*cos(a+.153),-.068,-.184+.684*sin(a+.153),.027]],7)
  }
  limb([[-2.669,1.388,-.287,.171],[-3.178,1.987,-.174,.135],[-3.592,2.118,.182,.113],
    [-4.284,2.462,.182,.087],[-4.715,2.902,.269,.059],[-5.271,3.169,.149,.032]])
  limb([[-3.154,1.96,-.182,.101],[-3.399,2.707,-.372,.071],[-3.869,3.367,-.763,.042]])
  limb([[-3.54,2.134,.148,.086],[-3.773,2.369,.749,.062],[-4.143,2.921,1.248,.041]])
  limb([[-2.624,1.612,-.394,.138],[-2.213,2.419,-1.147,.108],[-2.17,2.719,-1.784,.069],[-2.149,3.135,-2.297,.041]])
  limb([[-2.532,2.041,-.475,.147],[-2.694,2.828,-.639,.129],[-2.658,3.294,-.537,.113],
    [-2.386,3.802,-.264,.098],[-2.491,4.413,.028,.072],[-2.351,4.85,.137,.036]])
  limb([[-2.636,3.284,-.541,.097],[-3.186,3.993,-.521,.072],[-3.672,4.443,-.313,.042]])
  limb([[-2.394,3.764,-.274,.079],[-1.772,4.021,-.507,.051],[-1.236,4.345,-.655,.028]])
  limb([[-2.481,2.136,-.472,.082],[-2.6,2.785,-.546,.059],[-2.706,3.144,-.338,.047],[-2.833,3.68,.723,.021]])
  for(const [x,h,z,w] of [
    [-5.271,3.169,.149,.867],[-4.143,2.921,1.248,.691],[-3.869,3.367,-.763,.831],
    [-2.149,3.135,-2.297,.981],[-2.351,4.85,.137,1.039],[-3.672,4.443,-.313,1.112],
    [-1.236,4.345,-.655,.921],[-2.833,3.68,.723,.816],[-3.124,3.936,-.51,1.093]
  ])twigs(x,h,z,w,15)
  twigs(-3.557,2.165,.167,.677,12,true)
  twigs(-4.693,2.884,.269,.58,9,true)
  twigs(-2.379,3.104,.402,.539,10,true)
  finish()
  prop(Array.from({length:11},(_,i):P=>[trunk[0]+.285*cos(tau*i/11),trunk[1]+.268*sin(tau*i/11)]))

  const hinge=new Group(),tip=new Group()
  hinge.position.set(...fork)
  tip.position.set(-fork[0],-fork[1],-fork[2])
  hinge.add(tip)
  tree.add(hinge)
  const branch=treePart(tip,6517)
  branch.limb([[...fork,.068],[-.919,3.484,-.055,.052],[-.556,3.495,-.031,.046],
    [-.073,3.54,.008,.035],[.355,3.533,.017,.031],[.738,3.589,-.057,.022],[1.083,3.702,-.281,.013]])
  branch.limb([[-.9,3.485,-.054,.037],[-.766,3.82,-.232,.026],[-.976,4.218,-.23,.017]])
  branch.limb([[.74,3.588,-.057,.022],[.966,3.712,.191,.017],[1.298,3.878,.206,.011]])
  branch.twigs(-.976,4.218,-.23,.477,9)
  branch.twigs(1.314,3.883,.211,.569,9)
  branch.twigs(.362,3.544,.029,.314,7,true)
  branch.twigs(1.078,3.709,-.276,.447,9,true)
  branch.finish()
  return hinge
}
