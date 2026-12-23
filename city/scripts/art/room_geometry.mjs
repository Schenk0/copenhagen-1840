import { build } from 'esbuild'
import {writeFile} from 'node:fs/promises'

// The authoring pass uses precisely the meshes built for play, without
// a second interior model. Only opaque, fixed surfaces take part.
const vestibule=process.argv[3]==='vestibule'
const contents=`
import {Group} from 'three'
import {axis} from './src/palace/plan'
import {mid} from './src/palace/castlePlan'
import {buildCastle} from './src/palace/castle'
import {exchange} from './src/exchange'
import {nationalBank} from './src/bank'
import {roomCoords,exchangeAxis} from './src/boursePlan'
import {crownGlass,floorboards,whitewash} from './src/interiorMaterials'
import {timber,stone,redBrick} from './src/siding'
import {glazing} from './src/windows'
const triangles=[]
const porch=${vestibule}
const {dx,dz,x,z}=porch?axis(mid,0):exchangeAxis
const palace=new Group()
if(porch){
  buildCastle(palace)
  // Low albedo for the cobbles outside both ends of the passage.
  for (const [a,b] of [[2.411,91],[-87,-26.28]]){
    const c=[.236,.187,.134]
    triangles.push(-55,a,-.02,-55,b,-.02,55,b,-.02,...c,
      -55,a,-.02,55,b,-.02,55,a,-.02,...c)
  }
}
for (const building of porch?[palace]:[exchange().group,nationalBank()]) {
  building.traverse(obj=>{
    if(!obj.isMesh||obj.material===crownGlass||obj.material===glazing)return
    const light=obj.name==='Auktionssalen skylight'||obj.name==='Vestibule transoms'
    if(!obj.castShadow&&!light)return
    const g=obj.geometry.attributes
    if(!g.color)return
    const profile=new Map([[floorboards,[.191,.163,.13]],[timber,[.81,.77,.751]],
      [stone,[.77,.793,.843]],[whitewash,[.843,.895,.91]],[redBrick,[.63,.65,.66]]])
    const gain=profile.get(obj.material)??[.79,.81,.82]
    const positions=g.position.array
    for(let i=0;i<positions.length;i+=9){
      const p=[]
      for(let j=i;j<i+9;j+=3){
        const q=positions[j]-x,r=positions[j+2]-z
        p.push(q*dx+r*dz,q*dz-r*dx,positions[j+1])
      }
      if(Math.min(p[2],p[5],p[8])>(porch?35:22))continue
      if(porch&&(Math.max(p[1],p[4],p[7])< -43||Math.min(p[0],p[3],p[6])>41||Math.max(p[0],p[3],p[6])< -31))continue
      if(Math.max(p[2],p[5],p[8])<-.1)continue
      for(let c=0;c<3;c++)p.push(light?-1:g.color.array[i+c]*gain[c])
      triangles.push(...p)
    }
  })
}
const bytes=new Uint8Array(new Float32Array(triangles).buffer)
let output=''
for(let i=0;i<bytes.length;i+=24576)output+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)))
window.roomGeometry=output
`
const result=await build({stdin:{contents,loader:'js',resolveDir:process.cwd()},loader:{
  '.glb':'empty','.bin':'empty','.hdr':'empty','.png':'empty','.mp3':'empty','.wav':'empty','.jpg':'empty','.webp':'empty'},
  bundle:true,format:'iife',target:'es2022',write:false})
await writeFile(process.argv[2],'<script>'+result.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script')+'</script>')
