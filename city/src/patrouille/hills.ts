import {thorns} from '../frederik77/planting'
import {inside,random} from '../geometry'
import {faces,level,shoreline,court} from '../kastellet/banks'
import {shoreField} from '../langelinie/grounds'
import {esplanadeField} from '../oestervold/bank'
import {pt} from '../rosenborg/site'
import {local} from '../rosenborg/walks'
import type {Bed} from '../rosenborg/thicket'
import {voldLevel} from '../vestervold/site'
import {bower,curtains,trackFree,watchTrees} from './site'

// The grass sampler asks for thousands of elevations after each step.
// Bin the original triangles once instead of searching the full bank.
const bins=new Map<number,typeof faces>()
const cell=(x:number)=>Math.floor(x/12)
for(const face of faces){
  for(let i=cell(face.left);i<=cell(face.right);i++)for(let j=cell(face.top);j<=cell(face.bottom);j++){
    const key=i*64+j
    let row=bins.get(key)
    if(!row){row=[];bins.set(key,row)}
    row.push(face)
  }
}
function hill(x:number,z:number){
  const row=bins.get(cell(x)*64+cell(z))
  if(row)for(const {a,b,c,left,right,top,bottom,inv} of row){
    if(x<left||x>right||z<top||z>bottom)continue
    const u=x-a[0],v=z-a[2]
    const t=(u*(c[2]-a[2])-v*(c[0]-a[0]))*inv
    const s=(v*(b[0]-a[0])-u*(b[2]-a[2]))*inv
    if(t>=0&&s>=0&&t+s<=1)return a[1]+(b[1]-a[1])*t+(c[1]-a[1])*s
  }
}
export function watchGrass(u:number,n:number){
  const [x,z]=pt(u,n)
  const h=hill(x,z)
  if(h!==undefined)return h>.135&&trackFree(x,z)?h-.019:undefined
  if(x>663&&x<1181&&z< -1342&&z> -1874&&inside([x,z],shoreline)){
    // Leave the parade and the bottoms of the gate tunnels bare.
    if(x>795&&x<1031&&z> -1723&&z< -1494)return
    if(Math.abs(x-1003)<6&&z< -1710||Math.abs(x-975)<9&&z> -1494)return
    if(trackFree(x,z))return .03
    return
  }
  if(x>789&&z> -1820)return shoreField(u,n)
  if(x<818&&z> -1566)return esplanadeField(u,n)
}

export function bankPatches(){
  const patches:Bed[]=[],r=random(847991)
  function brush(x:number,z:number,w:number,h:number,count:number,west=false){
    for(let i=0;i<count;i++){
      const d=Math.sqrt(r()),a=r()*6.283
      const p=x+w*d*Math.cos(a),q=z+w*d*Math.sin(a)*.789
      const y=west?voldLevel([p,q]):level([p,q])
      if(y===undefined||y<.014||west&&y>5.283)continue
      const [u,n]=local([p,q])
      patches.push({u,n,y:y-.039,w:.57+r()*.517,h:(1.013-.731*d)*(.41+.523*r())*h,angle:r()*6.283,
        gain:.612+r()*.428,tone:r()<.64?0xb5c785:0xc9bb73})
    }
  }
  for(const {f,length}of curtains){
    for(let u=4;u<length-3;u+=10.87+r()*11.449){
      const outer=r()<.678
      const n=outer?10.12+5.623*r():-5.984-7.335*r()
      brush(...f.point(u,n),2.134+2.688*r(),.571+1.846*r(),7+8*r())
    }
  }
  for(const {at}of watchTrees)brush(...at,2.38,.784,8)
  for(const [x,n]of [[-61,-192],[-74,-168],[-12,-172],[-54,-137],[131,-91],[177,-136],[192,-97],
    [149,-133],[144,107],[168,117],[-58,168],[-76,161],[-137,-37],[-138,34]]){
    brush(...court(x,n),3.372,1.718,13)
  }
  for(const [x,z]of [[-506,376],[-501,374],[-496,379],[-485,375],[-474,370],[-518,378],[-538,374],
    [-564,373],[-544,368],[-468,361],[-457,353],[-515,366],[-491,367]]){
    brush(x,z,2.45,.721+1.169*r(),11,true)
  }
  function leaves(x:number,n:number,y:number,w:number,h:number){
    const [u,v]=local(bower.point(x,n))
    patches.push({u,n:v,y,w,h,angle:r()*6.283,tone:r()>.44?0x93bd7d:0xc2cb7c,gain:.832+.39*r()})
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)leaves(s*3.569+.177*r(),1.223,.48+i*.13,.43,.344)
    for(const n of [-1.416,1.416])for(let i=0;i<11;i++)leaves(s*2.844+.137*r(),n,.071+i*.192,.382,.422)
  }
  for(let i=0;i<86;i++){
    const x=r()*6.114-3.057,n=r()*2.983-1.487
    leaves(x,n,3.073-.86*(n/1.53)**2,.684,.29+r()*.322)
  }
  thorns(patches)
  return patches
}
